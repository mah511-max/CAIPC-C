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

## 10. Phase 8 — Dashboard and communications

- Workspace selector.
- Task board.
- Agent registry view.
- Live execution events.
- Approval inbox.
- Artifact browser.
- Notification preferences.
- Mobile-friendly interface.
- Voice interaction experiments.

Deliverable: unified human command surface.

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
