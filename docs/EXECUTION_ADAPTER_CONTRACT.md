# CAIPCC Execution Adapter Contract

This document explains the TypeScript contract in [src/execution/contract.ts](../src/execution/contract.ts).

## Why an adapter boundary exists

CAIPCC must be able to change execution systems without changing mission records, workspaces, approval policy, or Command HQ. Codex, OpenHands, T3, and Paradev are adapters, not authorities over CAIPCC state.

## Required behavior

Every adapter must:
- Accept a CAIPCC task ID, mission ID, workspace reference, prompt, and explicit execution policy.
- Return a stable external execution ID that CAIPCC persists.
- Expose a normalized status.
- Never widen workspace access or bypass CAIPCC approval requirements.
- Return artifacts with inspectable references.
- Report unsupported capabilities honestly.

Optional capabilities include event streaming, follow-up messages, interruption, resumption, approval events, artifact collection, and remote workspaces. Command HQ must display capability gaps rather than pretend every backend supports the same lifecycle.

## Event normalization

External events are translated to a small CAIPCC vocabulary:
- Lifecycle: queued, started, status_changed, completed, failed, interrupted, cancelled.
- Communication: message, progress.
- Execution visibility: tool_activity.
- Governance: approval_required.
- Outputs: artifact.

Raw provider events may be retained as diagnostic metadata, but provider-specific event shapes must not leak into mission/task records.

## Authority and safety

CAIPCC remains the source of truth for:
- Mission and task state.
- Workspace authorization.
- Approval decisions.
- User-visible audit history.
- Retry and escalation policy.

An adapter's own permission prompt is not proof that the user authorized an action. The adapter must receive a policy already evaluated by CAIPCC, and consequential actions remain subject to CAIPCC approval.
