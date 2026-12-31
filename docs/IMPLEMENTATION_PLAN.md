# CAIPCC — Immediate Implementation Plan

> Updated: 2026-12-31  
> Status: proposed execution plan; implementation begins with Stage 2.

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

## Stage 2 — execution adapter (three steps)

### 1. Define the contract

Define typed operations for start, status, event streaming, follow-up messages, interrupt, resume, artifact collection, and close. Normalize provider events into a CAIPCC event model. Persist external session IDs and keep CAIPCC authoritative.

### 2. Build the Codex TypeScript SDK proof of concept

Run a bounded task in a disposable repository/worktree. Persist the thread ID, stream progress, continue/resume, collect diffs and results, and test sandbox boundaries and recovery.

### 3. Compare Codex App Server and OpenHands Agent Server

Run the same acceptance tests against both. Compare streaming, approvals, steering, cancellation, workspace isolation, remote execution, recovery, artifacts, cost, and operational burden. Select one initial adapter; do not implement every backend at once.

## Following stages

### Stage 3 — Chief of Staff
Prototype Hermes as a replaceable runtime. Expose a narrow CAIPCC tool interface. CAIPCC owns mission authority, policies, task state, and approvals.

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

These are estimates, not guarantees. The first MVP is not a fully autonomous organization. Begin with bounded research, monitoring, analysis, and draft preparation.

## Subscription and cost

ChatGPT Plus is useful for direct ChatGPT and Codex use. It does not include general API usage for a separately deployed CAIPCC service. A local Codex CLI/SDK workflow may use the signed-in ChatGPT plan allowance, subject to plan limits. Unattended cloud services should use explicit provider credentials and spend limits.

## Safety and operational requirements

- Separate personal, university, and ZND workspaces.
- Restrict agent filesystem and tool access to the active workspace.
- Store secrets outside source control and agent-visible prompts.
- Log agent actions and execution events.
- Require approval for public communications, financial commitments, deployments, destructive changes, and account/security changes.
- Test interruption, restart recovery, and remote-host failure before trusting unattended work.
