import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { Codex } from "@openai/codex-sdk";
import type {
  ExecutionAdapter, ExecutionCapability, ExecutionEvent, ExecutionRequest,
  ExecutionResult, ExecutionStatus, ExecutionArtifact,
} from "../../core/execution/contracts.js";
import { createExecutionEvent } from "../../core/execution/normalize.js";

const execFileAsync = promisify(execFile);
type UnknownRecord = Record<string, unknown>;
type CodexThread = ReturnType<Codex["startThread"]>;

function asRecord(value: unknown): UnknownRecord | undefined {
  return typeof value === "object" && value !== null ? value as UnknownRecord : undefined;
}

function extractText(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  const record = asRecord(value);
  if (!record) return undefined;
  if (typeof record.text === "string") return record.text;
  if (Array.isArray(record.content)) {
    const parts = record.content.map(extractText).filter((part): part is string => Boolean(part));
    if (parts.length) return parts.join("\n");
  }
  return undefined;
}

function normalizeSdkEvent(executionId: string, event: unknown): ExecutionEvent {
  const record = asRecord(event);
  const eventType = typeof record?.type === "string" ? record.type : "unknown";

  if (eventType === "turn.completed") {
    return createExecutionEvent(executionId, "execution.completed", {
      message: "Codex turn completed.",
      data: { providerEventType: eventType },
    });
  }
  if (eventType === "turn.failed") {
    return createExecutionEvent(executionId, "execution.failed", {
      message: "Codex reported a failed turn.",
      data: { providerEventType: eventType },
    });
  }
  if (eventType === "item.completed") {
    const item = asRecord(record?.item);
    return createExecutionEvent(executionId, "execution.output", {
      message: extractText(item) ?? "Codex completed an execution item.",
      data: { providerEventType: eventType, itemType: item?.type },
    });
  }
  return createExecutionEvent(executionId, "execution.progress", {
    message: eventType === "unknown" ? "Codex emitted an event." : eventType,
    data: { providerEventType: eventType },
  });
}

/**
 * Initial local Codex adapter. It requires a pre-created, isolated Git workspace
 * and a signed-in Codex CLI. The control plane must authorize the workspace first.
 */
export class CodexSdkAdapter implements ExecutionAdapter {
  readonly id = "codex-sdk";
  readonly capabilities: ReadonlySet<ExecutionCapability> = new Set([
    "start", "resume", "stream-events", "follow-up", "status",
    "interrupt", "artifacts", "close",
  ]);

  private readonly statuses = new Map<string, ExecutionStatus>();
  private readonly controllers = new Map<string, AbortController>();
  private readonly workspaces = new Map<string, string>();
  private readonly threads = new Map<string, CodexThread>();

  async healthCheck(): Promise<{ ok: boolean; detail?: string }> {
    return {
      ok: true,
      detail: "Adapter loaded. CLI authentication is verified on first execution.",
    };
  }

  async getStatus(executionId: string): Promise<ExecutionStatus> {
    return this.statuses.get(executionId) ?? "unknown";
  }

  async interrupt(executionId: string): Promise<boolean> {
    const controller = this.controllers.get(executionId);
    if (!controller) return false;
    controller.abort();
    this.statuses.set(executionId, "interrupted");
    return true;
  }

  async collectArtifacts(executionId: string): Promise<ExecutionArtifact[]> {
    const workspacePath = this.workspaces.get(executionId);
    if (!workspacePath) return [];

    const [tracked, untracked] = await Promise.all([
      execFileAsync("git", ["diff", "--name-only", "HEAD"], { cwd: workspacePath }),
      execFileAsync("git", ["ls-files", "--others", "--exclude-standard"], { cwd: workspacePath }),
    ]);

    const paths = new Set(
      [...tracked.stdout.split("\n"), ...untracked.stdout.split("\n")]
        .map((path) => path.trim())
        .filter(Boolean),
    );
    return [...paths].map((path) => ({
      name: path.split("/").at(-1) ?? path,
      path,
      metadata: { workspacePath },
    }));
  }

  async close(executionId: string): Promise<void> {
    const thread = this.threads.get(executionId);
    if (thread) {
      // Some published SDK type declarations omit close() although the
      // runtime Thread handle exposes it. Treat it as an optional capability.
      const close = (thread as unknown as { close?: () => Promise<void> }).close;
      if (typeof close === "function") await close.call(thread).catch(() => undefined);
    }
    this.threads.delete(executionId);
    this.controllers.delete(executionId);
  }

  async execute(
    request: ExecutionRequest,
    onEvent: (event: ExecutionEvent) => void | Promise<void>,
  ): Promise<ExecutionResult> {
    const startedAt = new Date().toISOString();
    const executionId = request.taskId;
    const codex = new Codex();
    const controller = new AbortController();
    const signal = request.signal
      ? AbortSignal.any([request.signal, controller.signal])
      : controller.signal;

    const thread = request.externalSessionId
      ? codex.resumeThread(request.externalSessionId, {
          workingDirectory: request.workspacePath,
          sandboxMode: "workspace-write",
        })
      : codex.startThread({
          workingDirectory: request.workspacePath,
          sandboxMode: "workspace-write",
        });

    this.controllers.set(executionId, controller);
    this.workspaces.set(executionId, request.workspacePath);
    this.threads.set(executionId, thread);
    this.statuses.set(executionId, "running");

    await onEvent(createExecutionEvent(executionId, "execution.started", {
      message: "Codex execution started.",
      data: { adapterId: this.id },
    }));

    let status: ExecutionStatus = "completed";
    let finalResponse: string | undefined;

    try {
      const { events } = await thread.runStreamed(request.prompt, { signal });
      for await (const event of events) {
        const normalized = normalizeSdkEvent(executionId, event);
        if (normalized.type === "execution.failed") status = "failed";
        if (normalized.type === "execution.interrupted") status = "interrupted";
        if (normalized.type === "execution.output" && normalized.message) {
          finalResponse = normalized.message;
        }
        if (normalized.type === "execution.completed") status = "completed";
        await onEvent(normalized);
      }
    } catch (error) {
      status = signal.aborted ? "interrupted" : "failed";
      const message = error instanceof Error ? error.message : String(error);
      await onEvent(createExecutionEvent(
        executionId,
        status === "interrupted" ? "execution.interrupted" : "execution.failed",
        { message },
      ));
    }

    this.statuses.set(executionId, status);
    const artifacts = await this.collectArtifacts(executionId).catch(() => []);
    const externalSessionId = thread.id;
    await this.close(executionId);

    return {
      executionId,
      adapterId: this.id,
      status,
      ...(externalSessionId ? { externalSessionId } : {}),
      ...(finalResponse ? { finalResponse } : {}),
      artifacts,
      startedAt,
      completedAt: new Date().toISOString(),
    };
  }
}
