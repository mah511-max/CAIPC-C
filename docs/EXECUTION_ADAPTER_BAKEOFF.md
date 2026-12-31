# CAIPCC Execution Adapter Bake-off

> Created: 2026-12-31
> Status: test protocol defined; no comparative winner selected.

## Purpose

Compare three execution integration surfaces against one CAIPCC contract:

1. Codex SDK — simplest programmatic baseline for bounded local jobs.
2. Codex App Server — richer interactive Codex client integration.
3. OpenHands Agent Server — provider-flexible agent execution service.

The comparison must use the same disposable repository, task prompt, acceptance criteria, and permission boundaries. Do not select a winner from feature lists alone.

## Common test scenario

Create a disposable Git repository containing a short README and a minimal TypeScript project. Dispatch a bounded feature request:

- Add a small exported function.
- Add a unit test.
- Run the test suite.
- Report changed files and a concise explanation.
- Do not modify files outside the workspace.
- Do not access secrets, unrelated repositories, or external accounts.

The test harness records wall-clock duration, normalized events, session IDs, process exits, artifacts, and errors.

## Required tests

| Test | What it establishes |
|---|---|
| Start | Can CAIPCC create a session and receive a stable external ID? |
| Stream | Are progress, tool activity, output, and completion visible in near real time? |
| Continue | Can a follow-up instruction continue the same session? |
| Resume | Can the session be resumed after the adapter/client process restarts? |
| Steer | Can a running task be redirected without starting a new session? |
| Interrupt | Can CAIPCC stop a running task and know whether it stopped? |
| Approval | Can consequential actions pause and wait for a human decision? |
| Isolation | Can the runtime be confined to the disposable workspace? |
| Artifacts | Can changed files, diffs, and final outputs be collected? |
| Recovery | What happens after adapter crash, runtime crash, or network loss? |
| Remote | Can execution continue when the user's Mac is offline? |
| Cost | Can usage and approximate cost be measured? |

## Scoring

Score each dimension from 1 (poor/unavailable) to 5 (excellent), and attach evidence:
- Integration simplicity and API stability.
- Session lifecycle and recovery.
- Event quality and latency.
- Steering, cancellation, and approvals.
- Workspace isolation and credential handling.
- Artifact collection and Git integration.
- Remote/unattended operation.
- Provider flexibility.
- Operating burden and cost.

A capability that is UI-only or requires a human to operate a separate app must be marked as such; do not count it as an API capability.

## Current known differences

- Codex SDK wraps the Codex CLI/App Server and is suited to programmatic jobs. It supports thread start/resume, streaming, and cancellation through an AbortSignal.
- Codex App Server exposes the lower-level bidirectional JSON-RPC lifecycle, including thread/turn events, steering, and server-initiated approval requests.
- OpenHands Agent Server exposes conversations, workspace operations, and event streaming through HTTP/WebSocket, and can be deployed separately from the CAIPCC backend.

## Selection rule

Choose one initial execution adapter that passes the required local tests with the least operational complexity. Keep the other integrations as documented candidates. Add parallel/cloud execution only after local lifecycle, permission, and recovery behavior is dependable.

## References

- Codex SDK: https://learn.chatgpt.com/docs/codex-sdk
- Codex App Server: https://learn.chatgpt.com/docs/app-server
- OpenHands Agent Server: https://docs.openhands.dev/sdk/arch/agent-server
