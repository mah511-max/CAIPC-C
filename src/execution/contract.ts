/**
 * CAIPCC execution boundary.
 *
 * Adapters translate this stable, provider-neutral contract to Codex,
 * OpenHands, T3, Paradev, or another execution system. CAIPCC remains the
 * system of record for missions, tasks, permissions, and approvals.
 */

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

export type ExecutionStatus =
  | "queued"
  | "starting"
  | "running"
  | "waiting_for_approval"
  | "succeeded"
  | "failed"
  | "interrupted"
  | "cancelled"
  | "unknown";

export type SandboxLevel = "read_only" | "workspace_write" | "managed_workspace";

export interface WorkspaceRef {
  id: string;
  /** Absolute path for local execution; opaque provider reference for remote workspaces. */
  location: string;
  kind: "local" | "container" | "remote";
}

export interface ExecutionPolicy {
  sandbox: SandboxLevel;
  /** CAIPCC evaluates approvals; adapters must not silently broaden authority. */
  approvalRequiredFor: Array<
    "external_communication" | "financial_commitment" | "deployment" |
    "destructive_change" | "credential_or_access_change"
  >;
  networkAccess: "disabled" | "allowlisted" | "unrestricted";
  timeoutSeconds?: number;
  allowedTools?: string[];
  deniedPaths?: string[];
}

export interface ExecutionRequest {
  taskId: string;
  missionId: string;
  workspace: WorkspaceRef;
  prompt: string;
  policy: ExecutionPolicy;
  metadata?: Record<string, JsonValue>;
}

export interface ExecutionRef {
  adapterId: string;
  externalExecutionId: string;
  taskId: string;
  status: ExecutionStatus;
  createdAt: string;
}

export interface ExecutionSnapshot extends ExecutionRef {
  updatedAt: string;
  startedAt?: string;
  finishedAt?: string;
  summary?: string;
  error?: {
    code?: string;
    message: string;
    retryable: boolean;
  };
}

export interface ExecutionArtifact {
  id: string;
  name: string;
  kind: "file" | "patch" | "log" | "report" | "url" | "other";
  uri: string;
  mediaType?: string;
  metadata?: Record<string, JsonValue>;
}

export type ExecutionEvent =
  | { type: "queued" | "started" | "completed" | "failed" | "interrupted" | "cancelled"; eventId: string; executionId: string; occurredAt: string; data?: Record<string, JsonValue> }
  | { type: "message"; eventId: string; executionId: string; occurredAt: string; role: "assistant" | "user" | "system"; text: string }
  | { type: "tool_activity"; eventId: string; executionId: string; occurredAt: string; toolName: string; summary: string; state: "started" | "completed" | "failed" }
  | { type: "progress"; eventId: string; executionId: string; occurredAt: string; summary: string; percent?: number }
  | { type: "approval_required"; eventId: string; executionId: string; occurredAt: string; approvalId: string; action: string; description: string }
  | { type: "artifact"; eventId: string; executionId: string; occurredAt: string; artifact: ExecutionArtifact }
  | { type: "status_changed"; eventId: string; executionId: string; occurredAt: string; status: ExecutionStatus };

export interface AdapterCapabilities {
  eventStreaming: boolean;
  followUpMessages: boolean;
  interruption: boolean;
  resumption: boolean;
  approvalEvents: boolean;
  artifactCollection: boolean;
  remoteWorkspaces: boolean;
}

export interface ExecutionAdapter {
  readonly id: string;
  readonly capabilities: AdapterCapabilities;

  start(request: ExecutionRequest): Promise<ExecutionRef>;
  getStatus(externalExecutionId: string): Promise<ExecutionSnapshot>;

  /** Optional capabilities must be checked before calling these methods. */
  streamEvents?(externalExecutionId: string, signal?: AbortSignal): AsyncIterable<ExecutionEvent>;
  sendMessage?(externalExecutionId: string, message: string): Promise<void>;
  interrupt?(externalExecutionId: string): Promise<void>;
  resume?(externalExecutionId: string): Promise<ExecutionRef>;
  collectArtifacts?(externalExecutionId: string): Promise<ExecutionArtifact[]>;
}

export class ExecutionAdapterError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly retryable = false,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "ExecutionAdapterError";
  }
}

export function assertCapability(
  adapter: ExecutionAdapter,
  capability: keyof AdapterCapabilities,
): void {
  if (!adapter.capabilities[capability]) {
    throw new ExecutionAdapterError(
      `Adapter "${adapter.id}" does not support "${capability}".`,
      "UNSUPPORTED_CAPABILITY",
    );
  }
}
