import { Codex } from "@openai/codex-sdk";
import type {
  ExecutionAdapter, ExecutionCapability, ExecutionEvent,
  ExecutionRequest, ExecutionResult,
} from "../../core/execution/contracts.js";
import { createExecutionEvent } from "../../core/execution/normalize.js";

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord | undefined {
  return typeof value === "object" && value !== null
    ? value as UnknownRecord
    : undefined;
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
    return createExecutionEvent(executionId, "execution.output", {
      message: "Codex completed an execution item.",
      data: { providerEventType: eventType, item: record?.item },
    });
  }
  return createExecutionEvent(executionId, "execution.progress", {
    message: eventType === "unknown" ? "Codex emitted an event." : eventType,
    data: { providerEventType: eventType },
  });
}

/**
 * Initial local Codex adapter.
 * Requires a pre-created, isolated Git workspace and a signed-in Codex CLI.
 * CAIPCC must validate workspace ownership and permissions before calling it.
 */
export class CodexSdkAdapter implements ExecutionAdapter {
  readonly id = "codex-sdk";
  readonly capabilities: ReadonlySet<ExecutionCapability> = new Set([
    "start", "resume", "stream-events", "follow-up", "interrupt", "close",
  ]);

  async healthCheck(): Promise<{ ok: boolean; detail?: string }> {
    return {
      ok: true,
      detail: "Adapter loaded. CLI authentication is verified on first execution.",
    };
  }

  async execute(
    request: ExecutionRequest,
    onEvent: (event: ExecutionEvent) => void | Promise<void>,
  ): Promise<ExecutionResult> {
    const startedAt = new Date().toISOString();
    const executionId = request.taskId;
    const codex = new Codex();

    const thread = request.externalSessionId
      ? codex.resumeThread(request.externalSessionId, {
          workingDirectory: request.workspacePath,
          sandboxMode: "workspace-write",
        })
      : codex.startThread({
          workingDirectory: request.workspacePath,
          sandboxMode: "workspace-write",
        });

    await onEvent(createExecutionEvent(executionId, "execution.started", {
      message: "Codex execution started.",
      data: { adapterId: this.id },
    }));

    let status: ExecutionResult["status"] = "completed";
    let finalResponse: string | undefined;

    try {
      const { events } = await thread.runStreamed(request.prompt, {
        ...(request.signal ? { signal: request.signal } : {}),
      });

      for await (const event of events) {
        const normalized = normalizeSdkEvent(executionId, event);
        if (normalized.type === "execution.failed") status = "failed";
        if (normalized.type === "execution.interrupted") status = "interrupted";
        if (normalized.type === "execution.output" && normalized.message) {
          finalResponse = normalized.message;
        }
        await onEvent(normalized);
      }
    } catch (error) {
      status = request.signal?.aborted ? "interrupted" : "failed";
      const message = error instanceof Error ? error.message : String(error);
      await onEvent(createExecutionEvent(
        executionId,
        status === "interrupted" ? "execution.interrupted" : "execution.failed",
        { message },
      ));
    } finally {
      await thread.close().catch(() => undefined);
    }

    return {
      executionId,
      adapterId: this.id,
      status,
      ...(thread.id ? { externalSessionId: thread.id } : {}),
      ...(finalResponse ? { finalResponse } : {}),
      artifacts: [],
      startedAt,
      completedAt: new Date().toISOString(),
    };
  }
}
