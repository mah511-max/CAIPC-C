# CAIPCC — Immediate Implementation Plan

> Updated: 2026-12-31
> Status: implementation started; Stage 2 source scaffold committed, local execution verification pending.

## Objective

Get a small but genuinely useful CAIPCC system operational quickly, then expand it toward the full mission-oriented AI command-and-control architecture.

The first system should let the user create a bounded mission, dispatch it to an agent, observe progress, interrupt or resume where supported, inspect results/artifacts, and retain a durable record.

## Language and stack

Use a TypeScript-first modular monolith:
- Node.js + TypeScript backend/API.
- TypeScript web frontend for Command HQ.
- PostgreSQL for structured operational state.
- Docker Compose for local development.
- Typed execution adapter interfaces.
- Structured logs and event streaming.

Python is not required for the first build. Add Python workers only when a specific Python-native capability makes them worthwhile. The choice is for maintainability and integration fit, not model readability.

## Stage 2 — execution adapter

### Step 1 — define the contract

**Source scaffold committed.** Typed request/result/event/artifact/status contracts now live under src/core/execution. The contract separates provider-native sessions from CAIPCC task IDs and defines normalized events. The adapter boundary exposes execution, status, interruption, artifact collection, and resource cleanup. Follow-up/resume uses the provider session ID.

Still required: review the contract against the first real Codex run and ensure lifecycle state is persisted by the future CAIPCC control plane, not only in adapter memory.

### Step 2 — Codex TypeScript SDK proof of concept

**Initial adapter and disposable smoke test committed. GitHub Actions type-check passes; the live Codex smoke test remains unrun.**

The smoke test creates a temporary Git repository, asks Codex to create one TypeScript file, streams normalized events, inspects workspace changes, and removes the temporary directory. It requires Node.js, Git, the Codex CLI, and an authenticated Codex session.

Local setup:
1. Install Node.js 20 or later and Git.
2. Install and sign in to the Codex CLI using the account you intend to use.
3. Clone this repository and run:
   - npm install
   - npm run typecheck
   - npm run smoke:codex

The test uses a disposable workspace. Do not point it at a real project. It does not yet constitute production-grade isolation or durable database persistence.

### Step 3 — compare Codex App Server and OpenHands Agent Server

**Test design documented; implementation and execution pending.**

Run the same acceptance scenario against:
- Codex SDK (baseline).
- Codex App Server (deeper interactive integration).
- OpenHands Agent Server (provider-flexible remote execution).

See [Execution Adapter Bake-off](EXECUTION_ADAPTER_BAKEOFF.md). Select one initial production path only after tests.

## Following stages

### Stage 3 — Chief of Staff

Prototype Hermes as a replaceable runtime. Expose a narrow CAIPCC tool interface. CAIPCC owns mission authority, policies, task state, and approvals. Compare against a minimal custom runtime before committing.

### Stage 4 — Command HQ

Build one web interface: mission overview, task and agent status, timeline, approvals, workspace selector, and mission detail. External coding tools are optional specialist drill-downs, not required daily destinations.

### Stage 5 — ZND pilot

Start with one ZND workspace and one useful workflow such as recurring research/monitoring and report drafting. Add schedules, notifications, and an always-on remote execution target. Require approval for public communications, spending, deployments, destructive operations, and account/security changes.

### Stage 6 — expand

Add mission templates, dynamic formations, independent verification, additional execution backends, more ZND workflows, then university/personal workspaces. Voice/mobile/phone escalation comes later.

## Delivery estimates

For focused solo development with AI coding assistance, assuming access and credentials are ready:
- 1–3 focused days: technical proof of dispatch, event streaming, and result capture.
- 1–2 weeks: useful local MVP with one workspace, task records, one agent adapter, live status, and basic controls.
- 2–4 weeks: ZND pilot with unattended remote execution, if hosting and provider credentials are available.
- 4–8+ weeks: more dependable multi-agent automation with tested permissions, recovery, and several workflows.

These are estimates, not guarantees. The first MVP is not a fully autonomous organization. Begin with bounded research, monitoring, analysis, and report drafting.

## Subscription and cost

ChatGPT Plus is useful for direct ChatGPT and Codex use. It does not include general API usage for a separately deployed CAIPCC service. The local Codex SDK can use the signed-in CLI account and plan allowance, subject to current plan limits. Unattended cloud services need explicit provider credentials, budgets, and spending controls.

## Safety and operational requirements

- Separate personal, university, ZND, and CAIPCC development workspaces.
- Restrict agent filesystem and tool access to the active workspace.
- Store secrets outside source control and agent-visible prompts.
- Log agent actions and execution events.
- Require approval for public communications, financial commitments, deployments, destructive changes, and account/security changes.
- Test interruption, restart recovery, and remote-host failure before trusting unattended work.
- Treat the first Codex adapter as a local proof of concept, not a security boundary by itself.
