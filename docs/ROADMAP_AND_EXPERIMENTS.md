# CAIPCC — Roadmap and Experiments

> Last updated: 2026-12-25  
> Roadmap is intentionally dependency-driven, not date-driven.

## 1. Guiding approach

Build the smallest real system that proves the architecture. Avoid collecting tools or creating agent personas before there are concrete workflows. Every phase should produce something usable and tested.

## 2. Phase 0 — Discovery and tool evaluation

Goals:
- Understand candidate harnesses and managers.
- Select one initial execution path.
- Understand subscription and cloud costs.
- Define first real user workflows.

Tasks:
- Compare T3 Code, OpenHands Agent Canvas/Server, and Paradev.
- Read Codex SDK and App Server docs.
- Evaluate Hermes as primary assistant/chief-of-staff candidate.
- Verify Paradev cloud workspace lifecycle, pricing, and external control.
- Choose a bounded first workflow (likely a small software project or learning workflow).
- Define acceptance criteria before building.

Deliverable: recorded evaluation and initial implementation decision.

## 3. Phase 1 — Development foundation

- Create repository structure.
- Set up Python project and tooling.
- Set up FastAPI skeleton.
- Set up PostgreSQL with Docker Compose.
- Add SQLAlchemy and Alembic.
- Add pytest and basic CI.
- Add configuration and secret handling.
- Write initial architecture decision records.

Deliverable: reproducible development environment.

## 4. Phase 2 — Core control plane MVP

Implement:
- Workspaces and workspace authorization.
- Agent registry.
- Capability declarations.
- Structured task brief.
- Task lifecycle and state transitions.
- Execution records and event history.
- Basic task API.
- Audit records.

Do not build the dashboard yet.

Deliverable: CAIPCC can store and manage structured tasks and agents without executing them.

## 5. Phase 3 — First execution adapter

Choose the simplest reliable adapter after Phase 0.

Candidate paths:
- T3 MCP integration.
- Codex SDK.
- Codex App Server.
- OpenHands Agent Server.
- Paradev MCP/CLI/API, depending on verified support.

Implement:
- Start execution.
- Receive events/progress.
- Store external session IDs.
- Collect artifacts/results.
- Cancel where supported.
- Record failures and retries.

Deliverable: a task can be dispatched to a real agent and tracked durably.

## 6. Phase 4 — Primary assistant integration

- Choose Hermes or another primary interface.
- Expose a narrow CAIPCC API/tool surface.
- Allow task creation and clarification.
- Allow status retrieval and result summaries.
- Enforce workspace permissions.
- Keep conversational memory separate from operational state.

Deliverable: a user can delegate from a conversation and track work through CAIPCC.

## 7. Phase 5 — Quality, governance, and reliability

- Add approval workflows.
- Add permission enforcement at execution boundaries.
- Add budgets and timeouts.
- Add retry policy.
- Add task cancellation.
- Add artifact validation.
- Add workspace isolation tests.
- Add restart/recovery tests.
- Add audit inspection.

Deliverable: safe, inspectable execution rather than a fragile demo.

## 8. Phase 6 — Multi-agent and remote execution

- Add second coding agent.
- Add independent code review.
- Test parallel worktrees.
- Add remote execution target.
- Test Paradev cloud workspaces or another persistent remote environment.
- Ensure tasks continue while Mac is off.
- Add GitHub branch/PR workflows.

Deliverable: multiple agents can work in parallel on isolated branches and return reviewable artifacts.

## 9. Phase 7 — Knowledge and learning workflows

- Create workspace-specific Markdown/Obsidian structure.
- Add source/context references to tasks.
- Add decision records.
- Add curated learning notes and tutor workflow.
- Add controlled retrieval.
- Consider pgvector only when keyword/link retrieval is inadequate.

Deliverable: durable, navigable knowledge that supports agents without leaking across workspaces.

## 10. Phase 8 — Command HQ dashboard and communications

- Workspace selector.
- Task board.
- Agent registry view.
- Live execution events.
- Approval inbox.
- Artifact browser.
- Notification preferences.
- Mobile-friendly interface.
- Voice interaction experiments.

Deliverable: unified Command HQ providing system-wide situational awareness and drill-down into mission/specialist views.

## 11. Phase 9 — Always-on and operations automation

- VPS or cloud deployment.
- Backups and restore tests.
- Tailscale/private network.
- Background workers and queue if required.
- n8n for deterministic external workflows.
- Monitoring and traces.
- Scheduled tasks.
- Escalation and phone notification proof-of-concept.

Deliverable: reliable persistent environment.

## 12. Phase 10 — Specialized agents and workflows

Only after the foundation is stable:
- Chief of Staff.
- CS learning/tutor.
- Research analyst.
- Software architect.
- Developer and reviewer.
- ZND/Imerion operations coordinator.
- Content/media assistant.
- Personal administration.
- Browser and integrations agent.

For each role, define actual inputs, outputs, tools, permissions, success measures, and escalation rules.

## 13. Manager bake-off test

Run the same controlled project in T3, OpenHands, and Paradev.

Test matrix:
- Can two agents run concurrently?
- Does each get an isolated branch/worktree?
- Can the manager launch Codex and Claude Code?
- Can an external process create a task?
- Can an external process inspect progress?
- Can it send a follow-up message?
- Can it cancel a task?
- Can it resume after interruption?
- Are logs and diffs inspectable?
- Can cloud work continue while the Mac is off?
- What are the cloud limits and costs?
- How are credentials passed and scoped?
- What happens when the provider or workspace fails?

Record evidence and limitations. Do not decide based only on marketing pages.

## 14. First candidate user workflows

### A. CS learning
Input: topic, course material, current understanding, learning goal, exam constraints.
Workflow: tutor assesses baseline → explains → asks user to solve → evaluates reasoning → identifies gaps → creates practice.
Success: user demonstrates understanding, not merely receives a solution.

### B. Software development
Input: project brief, repo, requirements, constraints, acceptance criteria.
Workflow: clarify/specify → architect breaks down work → coding agent implements in isolated branch → tests → independent review → user approves merge/deploy.
Success: verified changes and transparent limitations.

### C. ZND/Imerion operations
Input: initiative, business context, owner, target, constraints, timeline.
Workflow: chief of staff structures objective → operations agent creates plan/tasks → specialists produce deliverables → progress and dependencies tracked → user receives decision/status brief.
Success: clear accountability, useful artifacts, and accurate state.

### D. Research
Input: question, scope, evidence standard, output format.
Workflow: research agent searches sources → verifies claims → compares evidence → produces cited brief → reviewer checks gaps.
Success: traceable, balanced research rather than generic summary.

## 15. Future product possibility

A product for other users may emerge after the personal system works. Do not optimize for multi-tenancy, billing, onboarding, or generic configurability now. However, keep modular adapters, explicit workspace boundaries, documented APIs, and clean configuration so later productization remains possible.


## 16. Mission-oriented design and Command HQ workstream

The following direction is accepted and should shape the roadmap:

- One primary Command HQ is the normal user entry point and interface to the Chief of Staff.
- The Chief of Staff helps clarify objectives, assess feasibility and risk, choose a mission category/formation, and select or adapt a template.
- Different mission types can use different formations; do not assume one universal hierarchy.
- Mission templates are modular and versioned. They define roles, reporting, workflow, tools, permissions, verification, approvals, and outputs.
- Teams are right-sized and temporary where possible. Roles do not automatically mean permanent agents.
- The user can drill into specialist areas or external tools when useful, without being required to manage a fleet of disconnected applications.
- A live dashboard is a core long-term requirement, implemented after mission/task/event state is reliable.

### Suggested implementation order for Command HQ

1. Stabilize mission, formation, template, role-assignment, and task data models.
2. Expose read APIs for missions, active organization, task tree, events, approvals, and artifacts.
3. Build a modest Command HQ overview with active missions, status, blockers, and approvals.
4. Add mission detail with formation/roles, task dependencies, event feed, and artifacts.
5. Add live updates via SSE/WebSockets when the event stream is reliable.
6. Add deeper specialist views, resource/logistics monitoring, mobile access, and richer visual organization maps based on observed use.

Do not delay the dashboard as an idea, but do not build a visually elaborate dashboard before the data and workflows it represents exist.

## 17. Next evaluation sequence

Proceed in this order, recording evidence and unresolved questions in `DECISIONS_AND_OPEN_QUESTIONS.md`:

1. T3 versus OpenHands versus Paradev for development management.
2. Codex App Server versus Codex SDK versus OpenHands for direct execution.
3. Hermes versus a minimal custom Chief of Staff runtime.
4. OpenAI versus Anthropic models for different roles (Chief of Staff, tutoring, research, coding, review, routine tasks).
5. ChatGPT versus Claude consumer subscriptions for everyday personal use, kept separate from API/provider choices for CAIPCC.

For each stage: inspect current official docs, identify actual integration surfaces, distinguish UI features from API/SDK capabilities, compare cost and limits, and design a realistic hands-on test. Do not declare a winner from feature lists alone.

## 18. Governing design principles

Every roadmap decision and experiment must be evaluated against these nine principles:

1. **You retain ultimate authority.** The system is accountable to you, not autonomous for its own sake.
2. **Mission-oriented organization.** Structure is determined by the objective, scale, complexity, and risk.
3. **Right-sized teams.** Don't create unnecessary agents, managers, or workflows.
4. **Separation of responsibilities.** Planning, execution, verification, and authorization should not automatically be the same responsibility.
5. **Independent execution.** Missions should continue when you are unavailable, within their authorized limits.
6. **Replaceable infrastructure.** Changing a model, harness, or provider shouldn't require redesigning the whole system.
7. **Persistent institutional knowledge.** Lessons, decisions, procedures, and mission history should accumulate.
8. **Human oversight where it matters.** Financial commitments, public communications, deployments, and other consequential actions need appropriate authorization.
9. **Adaptability.** The system should be able to propose new mission structures when existing templates don't fit.


## 19. Stage 1 — development management research findings

Documentation-based preliminary assessment:
- T3 Code has become a stronger candidate than earlier notes suggested: current docs describe delegated cross-provider agents, isolated worktrees, MCP external control, permission modes, and checkpointed TypeScript workflows. Workflows are currently a Labs feature. For unattended use, the host must remain online; macOS service behavior stops at logout, while Linux can run as a systemd service.
- OpenHands is especially relevant as a programmable execution foundation: Agent Canvas is its UI, the Software Agent SDK defines agent behavior, and Agent Server exposes conversations/execution/workspaces over REST and WebSocket. It supports local, Docker, VM, Cloud, and Enterprise deployment patterns.
- Paradev is especially relevant as a parallel development manager and remote workspace platform. Its MCP and CLI can manage tasks, workspaces, agents, and terminals. Cloud workspaces continue when the Mac is closed. Its TypeScript SDK is currently early alpha, and its API keys are broad organization-level credentials.

Current hypothesis, not final decision:
- Investigate OpenHands first for direct programmable execution.
- Investigate Paradev first for managed parallel coding workspaces and cloud execution.
- Keep T3 in the running as a coding cockpit and manager-mediated workflow layer.
- Do not make any of these the universal CAIPCC command structure. Do not integrate all three unless a real workflow demonstrates the need.

Official documentation reviewed:
- T3: https://t3.codes/docs/subagents ; https://t3.codes/docs/workflows ; https://t3.codes/docs/outside-agents ; https://t3.codes/docs/background-service ; https://t3.codes/docs/permission-modes
- OpenHands: https://docs.openhands.dev/overview/introduction ; https://docs.openhands.dev/openhands/usage/agent-canvas/overview ; https://docs.openhands.dev/sdk/arch/agent-server ; https://docs.openhands.dev/sdk/guides/agent-server/docker-sandbox
- Paradev: https://docs.paradev.com/ ; https://docs.paradev.com/mcp-server ; https://docs.paradev.com/agent-integration ; https://docs.paradev.com/cloud-workspaces ; https://docs.paradev.com/orchestration ; https://docs.paradev.com/sdk/getting-started

The practical bake-off must test parallel isolation, outside control, event/progress visibility, follow-up messages, pause/resume/cancel, crash recovery, unattended cloud operation, permissions, artifact/PR collection, cost, and operational burden. Documentation alone is insufficient to select a winner.


## 20. Stage 2 — direct execution adapter evaluation

Compare Codex App Server, Codex SDK, and OpenHands SDK/Agent Server.

Test dimensions:
- Start/continue/resume/fork semantics.
- Progress/event streaming and normalization.
- Follow-up steering while a task is running.
- Interrupt and cancellation behavior.
- Approval request/response integration.
- Sandbox and workspace permissions.
- Persistence across process and host restarts.
- Local versus remote/always-on execution.
- Provider/model flexibility.
- Artifact and diff collection.
- Credential handling and security.
- Implementation complexity in the planned Python CAIPCC backend.

Provisional experiment order:
1. Codex Python SDK for a bounded task.
2. Codex App Server for interactive lifecycle/approval integration.
3. OpenHands Agent Server for a provider-flexible isolated execution backend.

Do not treat the experiment order as a final technology selection. The adapter contract must remain provider-neutral.


## 21. Stage 3 — Chief of Staff runtime evaluation

Prototype Hermes as a replaceable Chief of Staff runtime behind CAIPCC, rather than immediately building a full custom agent loop.

Acceptance tests:
- Command HQ can submit a user request to the Chief of Staff and receive streamed progress.
- The Chief of Staff can use a narrow CAIPCC tool interface to read workspace context, draft a mission, and propose a formation/template.
- CAIPCC—not Hermes—validates workspace permissions and records mission/task/approval state.
- The user can steer, interrupt, and approve from the Command HQ interface.
- The system can resume or reconcile after a gateway restart.
- Hermes has no broad host access; execution is isolated and toolsets are restricted.
- Hermes session/memory storage can be rebuilt or replaced without losing CAIPCC's institutional knowledge.

Compare Hermes with a thin custom runtime only after this prototype reveals concrete gaps. Do not build a complete custom agent harness unless the required capabilities cannot be achieved safely and reliably with an existing runtime.


## 22. Stage 4 — provider/model routing evaluation

Build a provider-neutral model registry and role router only after the basic runtime adapter exists. Do not hard-code one model as the Chief of Staff or one provider as the system default.

Evaluate these roles:
- Chief of Staff / mission planning.
- Development lead and routine implementation worker.
- Research lead and source-verification specialist.
- Tutor / learning assistant.
- Independent code reviewer.
- Routine high-volume subagent.
- Visual reasoning / computer-use specialist.

Use the same prompts, context, tools, and execution environment for each provider. Compare equivalent effort settings and both equal-budget and best-quality configurations.

Scoring:
- Correctness and completeness.
- Instruction and scope adherence.
- Clarification quality and requirement gathering.
- Source quality and factual grounding.
- Tool selection/argument accuracy.
- Ability to respect permissions and approval gates.
- Recovery from tool failures and interruptions.
- User learning outcomes for tutoring.
- Cost and latency per accepted result.
- Token use and retry frequency.

Keep pure model tests separate from native agent-harness tests (Codex versus Claude Code). Consumer subscriptions are a separate Stage 5 decision; API usage is separately billed and should be budgeted independently.


## 23. Stage 5 — consumer subscription bake-off

Compare ChatGPT Plus ($20/month) with Claude Pro ($20/month; $200/year annual option). The user's subscription is for direct personal work; CAIPCC API/model usage is separately budgeted.

Compare:
- Everyday learning and tutoring.
- Long-term brainstorming/project continuity.
- Research and source verification.
- Writing and document/file workflows.
- Coding agent experience (Codex versus Claude Code).
- Desktop integration and number of separate surfaces.
- Usage limits, reset windows, and actual exhaustion frequency.
- Speed, output quality, reliability, and overall workflow friction.

Current provisional recommendation: ChatGPT Plus narrowly for broad daily usage and its integrated Chat/Work + Codex + Codex Cloud ecosystem; Claude Pro if coding-agent work and Claude Code/Opus access become the dominant priority. This is reversible and must be validated through a short real-task trial.

Do not upgrade to high-tier Pro/Max/Ultra plans until actual usage demonstrates the need. Do not treat consumer subscription usage as the production API budget for CAIPCC.


## 24. Immediate build plan — first operational CAIPCC slice (2026-12-31)

### Stage 2: execution adapter — three steps

**Step 1: Adapter contract and event model**
- Define typed interfaces for start/status/stream/message/interrupt/resume/artifacts/close.
- Define normalized event types and external execution record.
- Define workspace and policy inputs.
- Add mock adapter tests before connecting a real agent.

**Step 2: Codex TypeScript SDK prototype**
- Use a disposable repository/worktree.
- Dispatch one bounded coding task.
- Persist the Codex thread ID.
- Stream events and record them.
- Continue/resume the thread.
- Test sandbox boundaries, cancellation, artifact collection, and process restart behavior.

**Step 3: App Server and OpenHands bake-off**
- Run the same task and acceptance suite against Codex App Server and OpenHands Agent Server.
- Test approval interaction, steering, isolation, remote workspace lifecycle, recovery, and costs.
- Select one initial operational adapter; retain the others as candidates.

### Next stages after Stage 2

**Stage 3 — Chief of Staff connection**
- Prototype Hermes through its API Server or TUI Gateway.
- Expose only a narrow CAIPCC tool interface.
- Let it propose missions and formations; CAIPCC validates and stores them.
- Stream progress and route approvals through CAIPCC.

**Stage 4 — Command HQ dashboard**
- Build one web application with mission overview, task/agent status, event timeline, approvals, workspace selector, and mission detail.
- Avoid separate dashboards for every runtime; specialized tools remain optional drill-downs, not required daily destinations.

**Stage 5 — ZND pilot and safe autonomy**
- Start with a ZND workspace and one recurring research/monitoring workflow.
- Add scheduled runs and notifications.
- Allow autonomous read/research/report/draft work within scoped permissions.
- Require approval for public posting/sending, spending, deployments, destructive changes, or account/security changes.
- Test a long-running task on an always-on remote host.

**Stage 6 — Expand**
- Add reusable mission templates, dynamic formations, second execution backend, independent verification, more ZND workflows, then personal/university workspaces.
- Add voice/mobile/phone escalation only after the core is dependable.

### Indicative delivery windows

These are planning estimates for a focused solo build with AI coding assistance, not guarantees:
- **First technical proof:** 1–3 focused days once local development is set up and credentials are available.
- **Useful local MVP:** roughly 1–2 weeks: one workspace, mission/task records, one agent adapter, live event/status view, and basic controls.
- **Useful ZND pilot with unattended remote execution:** roughly 2–4 weeks, assuming provider credentials, remote hosting, and the required integrations are available.
- **More dependable multi-agent automation:** roughly 4–8+ weeks, depending on recovery, permission boundaries, integrations, and the number of workflows.

The first MVP is not a fully autonomous digital organization. Start with bounded research, monitoring, analysis, report generation, and draft preparation. Expand autonomy only after logs, permissions, approvals, and recovery have been tested.

### Operational dependency checklist
- Local development environment and repository checkout.
- Node.js LTS, package manager, Docker, Git.
- PostgreSQL in Docker Compose.
- Codex CLI signed in for the initial subscription-backed prototype, or API credentials for a separately billed API path.
- Later: remote Linux host/managed workspace, provider API credentials, encrypted secret handling, backup and monitoring.
- No production secrets in source control, prompts, or agent-visible workspaces.

## 2026-12-31 Codex TypeScript SDK capability clarification

The current TypeScript SDK supports both buffered turns and streamed turns:
- run() returns a completed result with finalResponse, items, and usage.
- runStreamed() yields structured events, including completed items and turn completion/failure.
- A supplied AbortSignal can cancel a turn.
- onTurnStarted provides an active turn handle that can be steered while work is running.
- Threads can be continued and resumed by their persisted thread ID.
- Thread handles should be closed when finished to release local execution resources.

This means the TypeScript SDK is capable of a useful first event-streaming prototype; App Server is not required merely to see progress. App Server remains the deeper integration choice when CAIPCC needs to own the full client protocol, approvals, authentication/session controls, and direct event handling.

References:
- https://learn.chatgpt.com/docs/codex-sdk
- https://github.com/openai/codex/blob/main/sdk/typescript/README.md
- https://learn.chatgpt.com/docs/app-server

The first smoke test uses read-only workspace permissions and intentionally does not make edits. A later adapter must preserve this safe default and expose unsupported capabilities honestly.
