import assert from "node:assert/strict";
import test from "node:test";
import {
  assertCapability,
  ExecutionAdapterError,
  type ExecutionAdapter,
} from "../src/execution/contract.js";

const adapter: ExecutionAdapter = {
  id: "test-adapter",
  capabilities: {
    eventStreaming: false,
    followUpMessages: false,
    interruption: false,
    resumption: false,
    approvalEvents: false,
    artifactCollection: false,
    remoteWorkspaces: false,
  },
  async start() {
    return {
      adapterId: this.id,
      externalExecutionId: "external-1",
      taskId: "task-1",
      status: "queued",
      createdAt: new Date().toISOString(),
    };
  },
  async getStatus() {
    return {
      adapterId: this.id,
      externalExecutionId: "external-1",
      taskId: "task-1",
      status: "queued",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },
};

test("capability guard rejects unsupported adapter operations", () => {
  assert.throws(
    () => assertCapability(adapter, "interruption"),
    (error: unknown) =>
      error instanceof ExecutionAdapterError &&
      error.code === "UNSUPPORTED_CAPABILITY",
  );
});

test("adapter contract exposes stable identity and capability metadata", () => {
  assert.equal(adapter.id, "test-adapter");
  assert.equal(adapter.capabilities.eventStreaming, false);
});
