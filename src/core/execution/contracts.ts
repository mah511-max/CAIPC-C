/**
 * CAIPCC's provider-neutral execution contract.
 * CAIPCC owns task identity, policy, authorization, and durable event history.
 * Adapters translate to provider-specific session and event formats.
 */

export type ExecutionCapability =
  | "start" | "resume" | "stream-events" | "follow-up"
  | "interrupt" | "artifacts" | "close";

export type ExecutionStatus =
  | "queued" | "running" | "waiting_approval" | "waiting_user"
  | "completed" | "failed" | "interrupted" | "cancelled";

export type NormalizedEventType =
  | "execution.started" | "execution.progress" | "execution.output"
  | "execution.waiting_approval" | "execution.waiting_user"
  | "execution.completed" | "execution.failed" | "execution.interrupted"
  | "artifact.created";

export interface ExecutionEvent {
  id: string;
  executionId: string;
  occurredAt: string;
  type: NormalizedEventType;
  message?: string;
  data?: Record<string, unknown>;
}

export interface ExecutionArtifact {
  name: string;
  path?: string;
  mediaType?: string;
  uri?: string;
  metadata?: Record<string, unknown>;
}

export interface ExecutionRequest {
  taskId: string;
  /** Absolute path to an isolated, authorized workspace. */
  workspacePath: string;
  prompt: string;
  externalSessionId?: string;
  timeoutMs?: number;
  signal?: AbortSignal;
}

export interface ExecutionResult {
  executionId: string;
  adapterId: string;
  status: ExecutionStatus;
  externalSessionId?: string;
  finalResponse?: string;
  artifacts: ExecutionArtifact[];
  startedAt: string;
  completedAt: string;
}

export interface ExecutionAdapter {
  readonly id: string;
  readonly capabilities: ReadonlySet<ExecutionCapability>;
  execute(
    request: ExecutionRequest,
    onEvent: (event: ExecutionEvent) => void | Promise<void>,
  ): Promise<ExecutionResult>;
  healthCheck(): Promise<{ ok: boolean; detail?: string }>;
}
