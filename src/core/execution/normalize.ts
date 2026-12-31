import { randomUUID } from "node:crypto";
import type { ExecutionEvent, NormalizedEventType } from "./contracts.js";

export function createExecutionEvent(
  executionId: string,
  type: NormalizedEventType,
  options: { message?: string; data?: Record<string, unknown> } = {},
): ExecutionEvent {
  return {
    id: randomUUID(),
    executionId,
    occurredAt: new Date().toISOString(),
    type,
    ...(options.message === undefined ? {} : { message: options.message }),
    ...(options.data === undefined ? {} : { data: options.data }),
  };
}
