/**
 * CAIPCC's provider-neutral execution contract.
 * CAIPCC owns task identity, policy, authorization, and durable event history.
 * Adapters translate to provider-specific session and event formats.
 */

export type ExecutionCapability =
  | "start" | "resume" | "stream-events" | "follow-up"
  | "status" | "interrupt" | "artifacts" | "close";

export type ExecutionStatus =
  | "queued" | "running" | "waiting_approval" | "waiting_user"
  | "completed" | "failed" | "interrupted" | "cancelled" | "unknown";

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
  /** Supplying this ID resumes a provider-native session. */
  externalSessionId?: string;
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

  /** Start a new run, or continue a session when externalSessionId is supplied. */
  execute(
    request: ExecutionRequest,
    onEvent: (event: ExecutionEvent) => void | Promise<void>,
  ): Promise<ExecutionResult>;

  /** Query live adapter state. Durable history belongs in CAIPCC's database. */
  getStatus(executionId: string): Promise<ExecutionStatus>;

  /** Interrupt an active execution when the provider supports it. */
  interrupt(executionId: string): Promise<boolean>;

  /** Collect changed/untracked workspace files as artifact references. */
  collectArtifacts(executionId: string): Promise<ExecutionArtifact[]>;

  /** Release active runtime resources without deleting provider history. */
  close(executionId: string): Promise<void>;

  healthCheck(): Promise<{ ok: boolean; detail?: string }>;
}
