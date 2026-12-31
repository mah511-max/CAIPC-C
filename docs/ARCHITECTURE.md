# CAIPCC — Architecture and Technical Specification

> Version: 0.2  
> Status: proposed target architecture; implementation not yet started  
> Last updated: 2026-12-25  
> Naming: CAIPCC is a working project label; "NEXUS" was only a conversational codename.

## 1. Executive architecture

CAIPCC is a **custom control plane built around existing agent execution frameworks**.

The system should own:
- User/workspace identity and access boundaries.
- Agent registry and capability descriptions.
- Task intake, specification, assignment, state, and history.
- Workflow coordination and delegation.
- Policy enforcement, approvals, budgets, and audit.
- Cross-agent context packaging and memory retrieval.
- Unified notifications and eventually a dashboard/voice interface.

External systems should provide:
- Model inference.
- Agent harnesses and tool loops.
- Coding environments and isolated workspaces.
- Browser and application automation.
- Specialist integrations.

This is a deliberate middle ground between merely wiring T3 Code into everything and building a complete custom agent harness.

### The simple analogy

- **Control plane:** air traffic control / dispatch. It knows what work exists, who is allowed to do it, where it should go, and whether it is complete.
- **Execution framework/harness:** the aircraft/engine/factory. It actually runs an agent, gives it tools and a workspace, and manages its execution loop.
- **Agent/model:** the worker/intelligence performing the task.
- **CAIPCC:** owns the overall operation and system of record.

A coding manager such as T3 Code may itself coordinate coding agents and sessions. It can be a coding-specific subsystem, but CAIPCC should not rely on it as the only source of task state or as the authority for non-coding workflows.

## 2. Architectural decision: custom control plane + existing execution

### Option A — CAIPCC as a custom control plane

CAIPCC creates and owns tasks, chooses an execution target, sends work to an adapter, receives events/results, enforces policy, and stores the authoritative record. Existing systems such as T3, Paradev, Codex App Server, or OpenHands execute the work.

Advantages:
- One task and permission model across learning, research, software, and operations.
- Agents and providers are replaceable.
- CAIPCC owns durable history and context.
- Can integrate multiple execution environments.
- Avoids implementing the agent loop and every tool integration from scratch.

Costs:
- We must implement task lifecycle, adapters, event normalization, approvals, and reliable orchestration.
- External systems have different APIs and capabilities.
- Some manager integrations may expose only part of their native functionality.

### Option B — build on an existing execution framework

Use an existing framework such as OpenHands or a manager such as T3 as the main place where tasks are launched and managed. CAIPCC adds custom memory, workspaces, integrations, and a user-specific interface around it.

Advantages:
- Faster initial coding execution.
- Reuses mature session, workspace, and execution behavior.
- Less initial infrastructure to write.

Costs:
- The selected framework may dictate task/session semantics.
- Non-coding work may fit poorly.
- Data, permissions, and recovery may be split across tools.
- Replacing the framework later may be difficult if it owns the authoritative state.

### Chosen direction: hybrid, with CAIPCC as authority

CAIPCC owns cross-domain task records, workspaces, policies, and audit. It delegates execution to external frameworks. Initially, it may use manager MCP interfaces where practical. Over time, it can add direct SDK/API adapters for systems that justify deeper integration.

Do **not** build a full custom harness initially. Do **not** make T3 a permanent mandatory execution layer. Keep T3 as a replaceable coding control plane and a useful human interface.

## 3. Logical system layers

### 3.1 User interfaces
- Hermes conversation: initial primary conversational interface candidate.
- Web dashboard: future unified task/agent/workspace control surface.
- Mobile/phone: future remote access, notifications, approvals, voice.
- Coding manager UIs: T3, Paradev, OpenHands Canvas remain useful specialized interfaces.

Interfaces should call CAIPCC APIs rather than independently becoming sources of task truth.

### 3.2 Chief-of-staff / assistant layer
The primary assistant receives the user's requests, maintains conversational continuity, identifies intent, asks clarifying questions, proposes plans, delegates tasks, follows up, and reports results.

It should not treat a vague request as a complete specification. For substantial work, it should help produce a structured brief containing:
- Desired outcome and purpose.
- Users/stakeholders.
- Scope and non-scope.
- Requirements and constraints.
- Existing systems/references.
- Acceptance criteria and verification.
- Risks, dependencies, and unknowns.
- Permission level and actions requiring approval.

### 3.3 CAIPCC control plane
Custom services:
- API gateway and authentication.
- Workspace and membership service.
- Agent registry and capability router.
- Task and execution lifecycle service.
- Workflow/delegation coordinator.
- Policy/approval service.
- Context and memory broker.
- Artifact and event index.
- Notification/escalation service.

Build as a modular monolith initially, not a distributed microservice fleet.

### 3.4 Execution layer
Candidate systems:
- T3 Code: coding-agent manager/control surface.
- Paradev: coding-agent manager and cloud workspace execution environment.
- OpenHands: programmable coding agent framework and Agent Server; optional isolated execution engine.
- Codex: coding harness; SDK and App Server enable direct programmatic integration.
- Claude Code: coding harness with subagents, hooks, and other agent workflows.
- Hermes: general assistant/agent candidate and potential coding/research agent.
- Other CLI/MCP agents as future adapters.

### 3.5 Knowledge and storage
- PostgreSQL: authoritative operational database.
- Markdown/Obsidian: inspectable human knowledge network.
- Agent memory: agent-specific continuity/skills, not system-of-record.
- Artifact storage: source outputs, reports, documents, logs, and generated files.
- pgvector: optional later semantic retrieval.
- Search/indexing layer: later, if knowledge volume warrants it.

### 3.6 Integrations
MCP, REST APIs, SDKs, browser automation, GitHub, messaging, calendar, and other connected services. Integration permissions must be scoped by workspace and action.

### 3.7 Infrastructure
- MacBook Air M4: local development, interaction, local tools, and local execution when useful.
- Cloud workspaces/VPS: persistent remote execution and always-on services.
- Docker: reproducible development and isolated execution.
- Tailscale/private networking: secure machine connectivity.
- GitHub: source control, issue tracking, CI, and backups.

## 4. Workspaces and domain boundaries

Initial workspaces:
1. Personal.
2. University.
3. ZND/Imerion.
4. CAIPCC Development.
5. Additional independent projects as needed.

Each workspace has members, agent allowlists, data references, repositories, instructions, secrets policy, and action permissions.

A unified interface does not mean shared access to everything. Context must be scoped. Cross-workspace tasks require explicit context references and authorization.

## 5. Agent roles and registry

Potential roles:
- Chief of Staff / Primary Assistant.
- Learning Tutor.
- Research Analyst.
- Software Architect / Technical Lead.
- Developer.
- Code Reviewer / QA.
- Operations Coordinator.
- Content/Media Assistant.
- Browser/Integration Operator.
- Personal Administration Assistant.

These are capability profiles, not necessarily distinct models or permanently running bots.

Each agent registry entry should define:
- Stable ID and display name.
- Provider and runtime.
- Adapter type and connection reference.
- Capabilities and supported task types.
- Supported workspaces.
- Permission ceiling.
- Execution locations (local/cloud/container).
- Model/configuration reference.
- Availability and health.
- Cost/budget policy.
- Version and last validation date.

The router chooses based on capabilities, workspace authorization, availability, latency, cost, and task needs—not merely the agent's name.

## 6. Task specification and quality gate

Avoid vague "do everything" prompts. A task may start as a conversational request, but substantial work should be refined before dispatch.

Task brief fields:
- Goal / desired outcome.
- Background and rationale.
- Scope and explicit non-goals.
- Deliverables.
- Functional and non-functional requirements.
- Constraints and dependencies.
- Context references.
- Acceptance criteria.
- Verification plan.
- Risks and assumptions.
- Assigned role/capability.
- Deadline/priority.
- Permission level.
- Approval gates.

If key details are missing, the chief-of-staff assistant should ask focused questions or propose a draft brief for confirmation. Low-risk exploratory tasks can proceed with declared assumptions. High-impact tasks require explicit specification and approval.

## 7. Task lifecycle

Suggested states:
- `draft`
- `needs_clarification`
- `ready`
- `queued`
- `assigned`
- `running`
- `blocked`
- `waiting_approval`
- `waiting_user`
- `completed`
- `failed`
- `cancelled`

Tasks can have child tasks and dependencies. Execution attempts are separate records; retries must not erase prior attempts.

Example workflow:
1. User request enters through assistant/interface.
2. Assistant structures the task and asks clarifying questions if needed.
3. CAIPCC validates workspace, scope, capabilities, and permissions.
4. Task is stored as authoritative record.
5. Router selects an agent/runtime/location.
6. Adapter dispatches task.
7. Normalized events update task/execution records.
8. Approval or user-input requests pause execution.
9. Result is collected, verified against acceptance criteria, and stored.
10. Assistant reports outcome, evidence, and unresolved issues.

## 8. Data model (initial relational design)

Core tables:
- `users`
- `workspaces`
- `workspace_memberships`
- `agents`
- `agent_capabilities` (or normalized capability JSON initially)
- `tasks`
- `task_dependencies`
- `executions`
- `task_events`
- `approvals`
- `artifacts`
- `context_sources`
- `policies`
- `audit_logs`
- `notifications`

Important fields:
- UUID primary keys.
- UTC timestamps.
- Foreign keys for relationships.
- JSONB for flexible metadata only where justified.
- Secret references rather than raw credentials.
- Provider-native session/thread IDs stored as external references.
- Immutable or append-only audit/event history where feasible.

Example task fields:
`id, workspace_id, parent_task_id, title, objective, brief, status, priority, requested_by, assigned_agent_id, permission_level, context_refs, acceptance_criteria, created_at, updated_at, completed_at`.

Execution fields:
`id, task_id, agent_id, runtime, location, external_session_id, status, started_at, ended_at, error, result_ref`.

## 9. API and event contracts

Initial API: Python + FastAPI, versioned under `/api/v1`.

Candidate endpoints:
- `POST /tasks`
- `GET /tasks`
- `GET /tasks/{id}`
- `POST /tasks/{id}/clarify`
- `POST /tasks/{id}/dispatch`
- `POST /tasks/{id}/cancel`
- `POST /tasks/{id}/retry`
- `GET /tasks/{id}/events`
- `GET /agents`
- `POST /agents`
- `GET /workspaces`
- `POST /approvals/{id}/approve`
- `POST /approvals/{id}/reject`

Normalize events such as:
- `execution.started`
- `execution.progress`
- `execution.output`
- `execution.blocked`
- `approval.requested`
- `user_input.requested`
- `artifact.created`
- `execution.completed`
- `execution.failed`
- `execution.cancelled`

Use REST for commands and queries initially. Add WebSockets/SSE for live updates when needed. MCP is a tool/capability protocol, not the database or task scheduler.

## 10. Agent adapter contract

Define a provider-neutral interface. Conceptual methods:
- `health_check()`
- `capabilities()`
- `start_task(task, context, policy)`
- `get_status(execution_id)`
- `stream_events(execution_id)`
- `send_message(execution_id, message)`
- `request_cancel(execution_id)`
- `collect_result(execution_id)`

Adapters translate CAIPCC task envelopes to native provider protocols. A runtime may support only a subset. Capabilities must be explicit.

Candidate integration paths:
- Codex SDK for bounded programmatic coding jobs.
- Codex App Server for richer session lifecycle, approvals, streaming, and custom-client integration.
- T3 MCP for managing coding projects/threads through T3.
- Paradev CLI/MCP and cloud workspace features, subject to validation of external dispatch and status control.
- OpenHands Agent Server/SDK for API-oriented agent execution.
- Claude Code CLI/hooks or other supported documented interface.
- Hermes through its supported tools/API/MCP or messaging interfaces, to be investigated.

Do not assume all products expose equivalent control. Prototype each adapter and record unsupported operations.

## 11. Execution locations and cloud strategy

Execution location should be an attribute of the task/agent:
- Local Mac.
- Remote cloud workspace.
- VPS/container.
- External managed service.

Paradev Cloud Workspaces are especially relevant: they run in cloud sandboxes, keep agents working when the laptop is closed, and can be accessed from desktop/mobile. Each workspace has its own cloud machine and Git branch/worktree. Current documentation describes machine sizes up to 8 vCPU and 16 GB, subject to plan and usage limits.

This removes the Mac as the execution host/bottleneck for those tasks, but does not remove all bottlenecks:
- Cloud compute size and concurrency.
- Subscription/usage limits and billing.
- Model/provider rate limits.
- Repository setup and build times.
- Network and external service availability.
- Credential and permission restrictions.
- Human review and merge/deploy gates.

Cloud workspaces are a coding execution option, not a replacement for the whole CAIPCC control plane. Validate how CAIPCC can create, observe, resume, and cancel Paradev workspaces before relying on them for autonomous dispatch.

## 12. Permissions and autonomy

Suggested risk levels:
- Level 0 Observe: read authorized information.
- Level 1 Prepare: draft and propose changes.
- Level 2 Execute: modify scoped workspaces, run tests, create branches/PRs.
- Level 3 Commit/External: publish, deploy, send external messages, spend, alter production or critical settings.

The policy engine must enforce permissions outside the model. Agent instructions are not a security boundary.

Checks include workspace membership, agent allowlist, capability, resource, action type, task-level authority, budget, and approval state.

Controls:
- Explicit allowlists.
- Least privilege.
- Isolated workspaces/containers.
- Timeouts and retry limits.
- Token/tool/compute budgets.
- Secret manager or protected credential broker.
- Audit events.
- Cancellation and emergency stop.
- Credential revocation.
- Human approval for irreversible/high-impact actions.

Long-term crisis automation must use pre-defined playbooks, limited action scopes, escalation trees, and time-bounded authority. Do not give an agent broad discretionary authority over financial, legal, public, safety-critical, or third-party-impacting actions.

## 13. Memory and knowledge architecture

Four distinct memory domains:
1. Personal memory: durable preferences and context.
2. Workspace knowledge: domain/project documents and notes.
3. Agent memory: skills, procedures, and agent-specific continuity.
4. Operational records: tasks, execution events, approvals, decisions, owners, and status.

Storage roles:
- PostgreSQL: authoritative structured records.
- Obsidian/Markdown: human-readable linked knowledge.
- Hermes memory: conversational continuity, not source of truth.
- Agent memory: scoped procedures and reusable context.
- Artifact store: files and outputs.
- pgvector: optional later semantic retrieval.

Potential Obsidian graph:
- Projects link to goals, people, decisions, systems, tasks, SOPs, and research.
- Decision records link to alternatives, rationale, and consequences.
- Notes include workspace metadata and access classification.
- Agents can propose updates, but sensitive or canonical knowledge may require review.
- Operational state should be pulled from PostgreSQL, not manually duplicated in prose.

Retrieval must enforce permissions before content is supplied to an agent. Semantic similarity does not grant authorization.

## 14. Chief of Staff and specialist workflows

The chief-of-staff role should:
- Understand goals and active commitments.
- Maintain a prioritized view of tasks.
- Break down large objectives into bounded work.
- Route tasks to specialists.
- Track dependencies and blockers.
- Request missing information.
- Escalate decisions that need the user.
- Provide concise status and decision briefs.

It should not manufacture requirements or silently decide important tradeoffs. It should preserve the user's intent and ask when ambiguity materially affects the outcome.

Learning workflows should optimize for understanding, practice, and feedback—not only answer generation. Operations workflows should use structured records, clear owners, due dates, and status. Development workflows should require specs, tests, and review.

## 15. Voice, mobile, notifications, and escalation

Future capabilities:
- Speech-to-text and text-to-speech interface.
- Mobile chat/command surface.
- Push notifications for task updates.
- Approval prompts from phone.
- Optional phone-call escalation for critical events.
- User-defined quiet hours and severity thresholds.

Treat voice as an interface to the same policy-controlled system, not a separate privileged path. Verify identity for sensitive commands. Require confirmation for consequential actions. Phone-call escalation requires explicit opt-in, allowlists, rate limits, and an auditable trigger policy.

## 16. Technology choices

### MVP
- Python 3.x.
- FastAPI.
- Pydantic.
- PostgreSQL.
- SQLAlchemy + Alembic.
- pytest.
- Docker Compose.
- Git/GitHub.
- One execution adapter.
- Structured logging.

### Add when justified
- Redis/background queue: when asynchronous concurrency and worker isolation require it.
- LangGraph: for complex stateful workflows with checkpoints, branching, and resumable approval interrupts.
- n8n: deterministic scheduled/event-driven integrations.
- pgvector: semantic retrieval after a curated knowledge base exists.
- Langfuse: tracing/evaluation when agent volume warrants it.
- React/TypeScript dashboard: after API/task lifecycle stabilizes.
- Tailscale/VPS: when always-on remote deployment is needed.

Start as a modular monolith. Avoid Kubernetes and premature microservices.

## 17. Repository structure (proposed)

```text
caipcc/
  apps/
    api/
    dashboard/                 # later
  core/
    tasks/
    agents/
    orchestration/
    policies/
    workspaces/
    memory/
    artifacts/
    notifications/
  adapters/
    codex/
    t3/
    paradev/
    openhands/
    claude_code/
    hermes/
    github/
    browser/
  infrastructure/
    docker/
    database/
    deployment/
  tests/
    unit/
    integration/
    security/
  docs/
    PROJECT_CHARTER.md
    ARCHITECTURE.md
    DECISIONS_AND_OPEN_QUESTIONS.md
    ROADMAP_AND_EXPERIMENTS.md
```

## 18. Acceptance criteria for first useful MVP

1. Create and authorize a workspace.
2. Register an agent and declared capabilities.
3. Create a structured task through the API.
4. Dispatch to one real execution adapter.
5. Receive progress and terminal events.
6. Store execution attempts and results durably.
7. Enforce workspace and capability authorization.
8. Pause for a restricted action approval.
9. Cancel and retry safely.
10. Retrieve task state after a process restart.
11. Allow Hermes or another assistant to submit and inspect tasks.
12. Keep the system's task records usable if an external manager is unavailable.

## 19. Open design constraint

The exact boundary between manager-mediated execution and direct runtime execution remains open. The target is not to choose one permanent coding manager. Start with the lowest-friction reliable adapter, then add direct SDK/API execution where it improves control, recovery, or cloud operation.


## 20. Mission-oriented organization and command model

### 20.1 Command relationship

The user's authority is at the top of the system. The Chief of Staff is the primary collaborator and coordinator. Below that, each mission receives an organization designed for its objective and risk. Mission leads, functional teams, specialist roles, workflows, and execution agents are assembled as needed.

This is a logical command/responsibility model, not necessarily a permanent tree of individual AI instances:

- **User / mission authority:** sets objectives, retains ultimate authority, and approves consequential decisions.
- **Chief of Staff:** clarifies intent, advises on feasibility, designs the mission organization, coordinates, monitors, and reports.
- **Mission command / mission lead:** owns a mission's plan and coordination within delegated authority. This may be an agent, workflow, or combined responsibility.
- **Functional groups / specialist teams:** provide capabilities required by that mission.
- **Execution agents and tools:** perform scoped tasks using selected models, harnesses, and workspaces.
- **Independent verification:** tests or reviews outcomes where risk or complexity warrants separation.

A role is a responsibility and capability definition. It does not automatically require a dedicated persistent agent.

### 20.2 Mission categories and formations

Do not impose one universal organization on every task. A mission category may select a different formation: different command/reporting relationships, specialist groupings, support elements, operating procedures, and quality gates.

Illustrative categories (not a final taxonomy):
- Reconnaissance / discovery: source gathering, environment assessment, uncertainty reduction, independent validation.
- Direct-action / bounded execution: tightly scoped execution team, clear objective, fast coordination, explicit authorization limits.
- Sustained engineering: architecture, implementation teams, infrastructure, QA, release management, and long-running dependencies.
- Research and analysis: research direction, subject specialists, source verification, synthesis, and review.
- Learning and training: tutor, diagnostic assessment, guided practice, and feedback; the system must not replace the learner's work when the goal is learning.
- Business/organizational operations: operations coordination, functional owners, communications preparation, reporting, and decision support.
- Creative production: creative direction, production specialists, editorial review, and delivery.
- Infrastructure/incident response: triage, diagnostics, containment, recovery, verification, and escalation, with strict pre-authorized actions.

The Chief of Staff may combine mission categories for a hybrid objective. For example, a website initiative may combine engineering, research, creative production, and business operations.

### 20.3 Formation versus mission template

Keep these concepts distinct:

- **Formation:** the broad organizational pattern appropriate to a category of mission. It defines typical command relationships, functional groupings, and support structure.
- **Mission template:** a configurable blueprint for executing a specific recurring type of mission within one or more formations. It defines roles, workflows, task patterns, tools, gates, and outputs.

A mission template can be used with different scales and providers. A formation can host multiple templates. Templates may be composed from reusable modules such as research, implementation, review, deployment preparation, or communications.

### 20.4 Template schema

A future template record should support:
- ID, name, version, description, and mission category.
- Intended outcomes, scope assumptions, and suitability criteria.
- Formation reference and command/reporting graph.
- Roles, capabilities, required/optional status, and role limits.
- Workflows, task blueprints, dependencies, and handoff contracts.
- Tool/runtime requirements and acceptable adapter alternatives.
- Workspace scope, data classifications, and permission ceilings.
- Budget/time limits and execution constraints.
- Verification and acceptance criteria.
- Approval gates, escalation policy, and user-notification rules.
- Expected artifacts, reporting format, and completion conditions.
- Lessons-learned prompts and version/deprecation metadata.

Templates should be data/configuration where practical, not hard-coded control flow. The platform must validate templates before use. The Chief of Staff may draft a new template, but changes to canonical templates should be versioned and auditable.

### 20.5 Dynamic organization lifecycle

1. Intake objective and context.
2. Clarify requirements and determine risk/complexity.
3. Classify mission and recommend a formation.
4. Select, compose, or draft a mission template.
5. Right-size roles and select agents/capabilities.
6. Validate workspace, tools, budget, and permission limits.
7. Present the proposed plan and approval gates to the user when required.
8. Instantiate the mission and dispatch work.
9. Monitor, resize, reorganize, or reassign as circumstances change.
10. Verify completion and capture an after-action record.
11. Release temporary assignments while retaining mission history and reusable lessons.

### 20.6 One Command HQ and specialist destinations

The normal user experience should be one primary application/interface: **Command HQ**. It is the single point of access to the Chief of Staff and the overall mission picture.

From Command HQ, the user can drill into:
- Mission command views.
- Specialist team/workspace views.
- Development frontlines and coding sessions.
- Forward operations posts for a specific mission.
- Logistics views for resources, artifacts, integrations, and execution capacity.
- Research, learning, or business-operations areas.

These are conceptual destinations and UI views, not necessarily separate applications or infrastructure services. The user should not need to open every specialist product to supervise ordinary work. External specialist applications remain optional when they provide meaningful capabilities.

### 20.7 Live command dashboard

The dashboard is the principal visual expression of Command HQ. It should be event-driven and show current operational state, not simply aggregate chat transcripts.

Core dashboard domains:
- **Command overview:** mission status, priorities, health, upcoming deadlines, and alerts.
- **Organization:** active formation, reporting relationships, role assignments, agent status, and capacity.
- **Mission board:** objectives, task tree, dependencies, owners, handoffs, and milestones.
- **Operations feed:** progress events, blockers, exceptions, retries, and recent decisions.
- **Approvals:** user decisions, permission requests, budget exceptions, and consequential actions.
- **Logistics/resources:** execution environments, provider availability, budgets/usage, integrations, artifacts, and credentials status (never expose secrets).
- **Mission room:** focused view of a single mission with its plan, team, tasks, artifacts, and discussion.
- **Knowledge/after-action:** decisions, lessons, procedures, and reusable templates.

The dashboard should support drill-down and return to the system-wide picture. Live updates can use SSE or WebSockets once the event model is stable. The first dashboard should be deliberately modest: overview, mission detail, task state, event feed, and approvals. More elaborate visual organization maps can follow actual use.

### 20.8 Organizational model versus execution infrastructure

Keep the organizational model independent of the execution layer. A Development Formation or Research Cell is a CAIPCC concept; T3 is a coding manager; Paradev is a workspace/manager candidate; Codex and Claude Code are execution harnesses; OpenHands is a programmable runtime. A mission formation should be able to use different adapters without changing its meaning or history.

CAIPCC's system of record must retain mission identity, formation/template versions, assignments, work orders, permissions, approvals, execution links, artifacts, and after-action outcomes.

## 21. Separation of interface, Chief of Staff, and model provider

These are separate architectural choices:

1. **Interface:** where the user interacts (Command HQ web app, mobile, voice, or a connected conversational surface).
2. **Chief of Staff runtime:** the service/process responsible for conversation state, planning, tool use, delegation, and mission supervision.
3. **Model provider/model:** the inference engine selected for a particular role or task.

Do not assume that the ChatGPT or Claude consumer application is itself an embeddable Chief of Staff runtime. Consumer subscriptions, developer APIs, and custom application runtimes are separate products and billing paths. A provider-neutral CAIPCC Chief of Staff service can use different models for planning, research, coding, review, or lower-cost routine tasks. Model routing should be an implementation detail behind a stable interface.

Hermes remains a candidate runtime/foundation, not a settled architecture. A custom Chief of Staff runtime is also an option, but should be minimal and reuse existing agent frameworks rather than rebuilding the full agent loop. The interface should remain replaceable.

## 22. Foundational design principles

These principles govern architecture and implementation:

1. **You retain ultimate authority.** The system is accountable to you, not autonomous for its own sake.
2. **Mission-oriented organization.** Structure is determined by the objective, scale, complexity, and risk.
3. **Right-sized teams.** Don't create unnecessary agents, managers, or workflows.
4. **Separation of responsibilities.** Planning, execution, verification, and authorization should not automatically be the same responsibility.
5. **Independent execution.** Missions should continue when you are unavailable, within their authorized limits.
6. **Replaceable infrastructure.** Changing a model, harness, or provider shouldn't require redesigning the whole system.
7. **Persistent institutional knowledge.** Lessons, decisions, procedures, and mission history should accumulate.
8. **Human oversight where it matters.** Financial commitments, public communications, deployments, and other consequential actions need appropriate authorization.
9. **Adaptability.** The system should be able to propose new mission structures when existing templates don't fit.

These principles are normative design constraints. Policy enforcement must live in CAIPCC, not only in model prompts. Autonomy is scoped by workspace, mission, action type, budget, duration, and approval policy.

## 23. Updated user-facing architecture summary

The intended experience is: the user opens Command HQ, discusses an objective with the Chief of Staff, and collaborates on a viable plan. The Chief of Staff recommends a mission category and formation, selects or adapts a mission template, and assembles a right-sized team. CAIPCC dispatches work through manager-mediated or direct execution adapters. The mission continues within its authority when the user is away. Command HQ shows progress, blockers, organization, approvals, and results. The user can drill into any part of the operation but remains the final authority for consequential decisions.


## 24. Direct coding execution adapters: Codex and OpenHands — research notes (2026-12-25)

The following execution interfaces have distinct responsibilities and should not be treated as interchangeable.

### Codex App Server

Codex App Server is the lower-level bidirectional JSON-RPC interface used by rich Codex clients. It is suited to a custom CAIPCC application that needs:
- Thread creation, listing, reading, resumption, archiving, and branching.
- Turn creation, progress streaming, steering, and interruption.
- Detailed item events for agent messages, commands, file changes, and tool activity.
- Client-handled approval requests for command execution, file changes, permission requests, and supported tool interactions.
- Custom tools and MCP integration (some dynamic-tool features are experimental).
- Model/provider and permission-profile discovery.

The normal local transport is stdio; Unix sockets are also supported. WebSocket transport is currently documented as experimental/unsupported, and non-loopback exposure requires careful authentication and TLS configuration. The App Server is a Codex runtime hosted on a machine; it is not itself a cloud workspace service.

Best role: a deeper Codex adapter for Command HQ when custom interactive control, streaming, approvals, and lifecycle management are needed.

Official docs:
- https://learn.chatgpt.com/docs/app-server
- https://developers.openai.com/blog/codex-as-a-platform
- https://openai.com/index/unlocking-the-codex-harness/

### Codex SDK

The Codex SDK is the higher-level programmatic interface for common coding workflows:
- Start a thread and run a task.
- Continue a thread or resume it by ID.
- Configure model, reasoning effort, working directory, and sandbox/permissions.
- Integrate Codex into server-side applications, CI, and automation.

The TypeScript SDK provides a simple thread-oriented interface. The Python SDK controls the local Codex App Server over JSON-RPC and is documented as a stable release. The SDK is easier for bounded application jobs; it does not expose the entire App Server protocol as the primary abstraction.

Use `codex exec` for simple noninteractive command-line/CI tasks that need structured JSONL events and explicit sandbox settings.

Best role: likely the simplest initial Codex adapter for bounded tasks, especially if CAIPCC's first backend remains Python. Upgrade or add App Server when a richer interactive Command HQ experience justifies it.

Official docs:
- https://learn.chatgpt.com/docs/codex-sdk
- https://learn.chatgpt.com/docs/non-interactive-mode
- https://learn.chatgpt.com/docs/app-server

### OpenHands Software Agent SDK and Agent Server

OpenHands is a broader programmable execution platform:
- The SDK defines agents, LLM connections, tools, conversations, workspaces, events, and security policies.
- Agent Server exposes remote execution, conversations, tools, and workspaces over REST and WebSocket.
- Agent Canvas is a client UI, not the execution engine itself.
- Backends can be local, Docker, VM/self-hosted, or managed cloud.
- OpenHands can run its own agent or connect external ACP agents such as Codex and Claude Code.

Best role: a provider-flexible execution adapter and sandbox/workspace option when CAIPCC needs to control the runtime environment rather than simply call Codex.

Risks:
- More components and infrastructure to operate than a Codex SDK integration.
- Must deliberately configure Docker/VM isolation, credentials, persistence, retention, and authentication.
- OpenHands' own execution and external ACP agent execution have different credential/runtime requirements.
- Agent Server persistence and runtime lifecycle need integration tests; retained conversation history does not guarantee the execution runtime remains available.

Official docs:
- https://docs.openhands.dev/overview/introduction
- https://docs.openhands.dev/openhands/usage/agent-canvas/overview
- https://docs.openhands.dev/sdk/arch/agent-server
- https://docs.openhands.dev/sdk/arch/conversation
- https://docs.openhands.dev/sdk/guides/agent-server/docker-sandbox
- https://docs.openhands.dev/sdk/guides/agent-server/public-key-auth

### Preliminary adapter recommendation

Do not implement all three at once.

1. Keep the CAIPCC adapter contract provider-neutral.
2. For a first bounded Codex integration, prototype the Python SDK because the planned CAIPCC backend is Python and the SDK simplifies thread/task execution.
3. Design the adapter boundary so Codex App Server can be added when Command HQ needs rich streaming, approvals, interruption, and direct interactive session control.
4. Evaluate OpenHands as a separate provider-flexible execution backend, especially for isolated remote workspaces and non-OpenAI coding agents.
5. Use `codex exec` only for simple one-shot or CI-style jobs where a persistent interactive session is unnecessary.

This is a provisional integration order, not a commitment to OpenAI as the only model provider.

### Important security and hosting constraints

- The Codex App Server's local sandbox and approval settings must be configured explicitly. Never treat a model's request for approval as authorization from the user.
- The App Server's WebSocket transport is documented as experimental/unsupported; use local stdio/Unix socket or a properly secured tunnel rather than exposing an unauthenticated listener.
- OpenHands Agent Server should be protected with session keys or scoped short-lived JWTs as appropriate. Keep secrets out of agent prompts and workspaces.
- Long-running tasks need an always-on execution host or managed workspace. A local Mac process is not sufficient when the user expects work to continue while logged out or away.
- CAIPCC must own the authoritative mission/task/approval record even when an external runtime stores its own thread history.


## 25. Chief of Staff runtime evaluation: Hermes versus custom runtime (2026-12-25)

### Hermes as a candidate Chief of Staff runtime

Hermes is a mature, provider-flexible agent runtime with multiple programmatic integration surfaces:
- API Server: HTTP/OpenAI-compatible interface and SSE event streams.
- TUI Gateway: JSON-RPC over stdio/WebSocket for custom clients requiring fine-grained sessions, slash commands, approvals, and streaming.
- ACP: IDE/editor integration.
- All three surfaces use the same AIAgent core.

The API Server currently exposes run creation/status/events, steer, stop, queued-run cancellation, approval and clarification resolution, scheduled-job management, and machine-readable capability discovery. This is sufficient to prototype a custom Command HQ client without using Hermes' own desktop UI.

Hermes also provides:
- Provider/model selection and hot-swapping.
- Named agents/profiles with separate Hermes state directories.
- SQLite session persistence and full-text session search.
- Bounded curated memory and optional external memory providers.
- Skills, MCP servers, plugins, toolsets, cron, and subagent delegation.
- Local, Docker, SSH, Modal, Daytona, Vercel Sandbox, and other terminal backends.

Official docs:
- https://hermesagent.com/docs/developer-guide/programmatic-integration
- https://hermesagent.com/docs/user-guide/features/api-server
- https://hermesagent.com/docs/developer-guide/architecture
- https://hermesagent.com/docs/user-guide/features/delegation
- https://hermesagent.com/docs/user-guide/features/memory
- https://hermesagent.com/docs/user-guide/profiles

### Important limits relative to CAIPCC

Hermes is an agent runtime, not a complete mission command platform.

It does not replace CAIPCC's need to own:
- Mission, formation, and versioned template records.
- Cross-domain workspace boundaries and access policy.
- Authoritative task/dependency/approval state.
- Mission organization, role assignments, reporting relationships, and after-action history.
- System-wide resource/budget controls and audit.
- The Command HQ dashboard and its cross-runtime operational picture.

Hermes profiles isolate Hermes configuration, sessions, skills, credentials, memory, and related state, but profiles are not operating-system sandboxes. On a local terminal backend, an agent can still access files available to the operating-system user. Use OS-level isolation (Docker/VM/dedicated account), explicit workspace mounts, and tool restrictions for real boundaries.

Hermes' persistent MEMORY.md and USER.md are deliberately bounded (2,200 and 1,375 characters). Session history/search is larger, but neither should become CAIPCC's institutional knowledge system. CAIPCC must own durable mission history, decisions, SOPs, and structured operational state.

Delegated subagents inherit the parent's enabled toolsets, with some tools blocked from children. This is useful for capability ceilings, but it is not a substitute for CAIPCC's per-mission policy engine. Hermes' delegation model is a tree of agent runs, not the full dynamic formation/template system.

Security caveat: the API Server gives access to Hermes' toolset, including terminal commands, and requires a bearer key. Toolsets can be configured, but the server must not be exposed with unrestricted host access. Dangerous-command approval defaults to deny in unattended API/webhook contexts; changing unattended mode to approve can automatically approve dangerous commands. Do not use that setting as a substitute for CAIPCC's action-specific authorization. Use a restricted toolset, isolated execution backend, and CAIPCC-controlled approval tools/policies.

Official security/profile/toolset docs:
- https://hermesagent.com/docs/user-guide/security
- https://hermesagent.com/docs/user-guide/profiles
- https://hermesagent.com/docs/reference/toolsets-reference
- https://hermesagent.com/docs/user-guide/configuration

### Custom Chief of Staff runtime — what this should mean

Do not confuse a custom Chief of Staff role with building a complete custom agent harness.

A full custom runtime would need to implement or integrate:
- Model/provider calls and routing.
- Conversation/session management.
- Prompt and context assembly.
- Tool discovery and execution.
- Streaming and interruption.
- Persistent state and memory.
- Delegation and child-run lifecycle.
- Approval and clarification handling.
- Retries, timeouts, cancellation, and recovery.
- Scheduling and unattended execution.
- Sandboxing, credentials, audit, and observability.

This is substantial work and duplicates mature runtime capabilities. It is not the preferred starting point.

A **thin CAIPCC-owned Chief of Staff service** is different and remains necessary. It should own the Chief of Staff's CAIPCC-specific mission logic, policies, context retrieval, and tool surface while delegating the actual model/tool loop to a replaceable runtime such as Hermes. It can later replace or augment Hermes without changing mission records or Command HQ.

### Recommended architecture hypothesis

Use a hybrid:
1. CAIPCC owns mission authority, mission templates/formations, task state, permissions, approvals, durable knowledge, and audit.
2. Hermes is a leading candidate for the initial Chief of Staff agent runtime, accessed through its API Server or TUI Gateway.
3. The Chief of Staff receives a narrow CAIPCC MCP/tool interface for mission planning, task creation, status, context retrieval, and approval requests.
4. The Command HQ frontend talks to CAIPCC, not directly to every Hermes endpoint or external runtime.
5. Hermes session IDs and events are linked to CAIPCC records, but Hermes memory/session storage is not the source of truth.
6. Keep the Chief of Staff runtime adapter replaceable. A custom runtime or another framework should be introduced only when a concrete limitation justifies it.

This preserves the user's one-Command-HQ goal while avoiding premature construction of a new agent harness.


## 26. Provider-neutral model routing and role-specific model assignments (2026-12-25)

### Core principle

CAIPCC must not assume one model provider is best for every role. Model selection is a runtime decision based on mission type, role, task difficulty, latency/cost budget, context needs, tool compatibility, and measured performance.

The model is not the Chief of Staff. The Chief of Staff is a role defined by CAIPCC's responsibilities, context, tools, and governance. OpenAI and Anthropic models are replaceable inference providers behind the same role and task contracts.

### Current candidate model tiers

OpenAI's current model catalog:
- GPT-6.3 Astra: flagship for hardest reasoning and coding; 1.05M context, 128K max output; base API rates $8 input / $40 output per million tokens.
- GPT-6.2 Sol: general-purpose coding and agent work; 1.05M context, 128K output; $2 / $10.
- GPT-6.1 Terra: efficient visual reasoning, computer use, and writing; 1.05M context, 128K output; $1 / $5.
- GPT-6 Luna: high-volume focused work; 1.05M context, 128K output; $0.10 / $0.50 base rates (long-context pricing tiers apply).

Anthropic's current model catalog:
- Claude Opus 5.6: complex coding and knowledge work; 1M context, 128K output; $4 / $20.
- Claude Fable 5.2: demanding reasoning and long-horizon agentic work; 1M context, 128K output; $8 / $40.
- Claude Sonnet 5.6: everyday coding, agents, and knowledge work; 1M context, 128K output; $2 / $10.
- Claude Haiku 5.5: high-volume, latency-sensitive work; 1M context, 128K output; $0.10 / $0.50 up to 100K input, higher rates above 100K.

Model IDs, prices, availability, and specifications change. Recheck official model catalogs before implementation or budget decisions.

Official docs:
- https://developers.openai.com/api/docs/models
- https://developers.openai.com/api/docs/pricing
- https://platform.claude.com/docs/en/models/overview
- https://platform.claude.com/docs/en/about-claude/pricing

### Initial role-to-model hypotheses

These are candidates for evaluation, not fixed assignments:

| CAIPCC role | Primary candidates | Escalation / alternate |
|---|---|---|
| Chief of Staff / mission planning | GPT-6.2 Sol; Claude Sonnet 5.6 | GPT-6.3 Astra; Claude Opus 5.6; Claude Fable 5.2 for hardest long-horizon work |
| Development lead / complex engineering | Claude Opus 5.6; GPT-6.3 Astra | Sonnet 5.6; GPT-6.2 Sol |
| Routine implementation worker | Claude Sonnet 5.6; GPT-6.2 Sol | Haiku 5.5 or GPT-6 Luna for tightly scoped changes |
| Research lead / synthesis | Claude Opus 5.6; GPT-6.3 Astra | Sonnet 5.6; GPT-6.2 Sol |
| Tutor / learning assistant | Claude Sonnet 5.6; GPT-6.2 Sol | Opus/Astra for unusually difficult conceptual work |
| Independent code reviewer | Prefer a different provider from the implementation agent when useful | Use deterministic tests, linters, type checks, and security scanners as the first verification layer |
| Routine classification / extraction / summaries | Claude Haiku 5.5; GPT-6 Luna | Sonnet/Sol when nuance or reliability demands it |
| Visual/GUI reasoning | GPT-6.1 Terra; GPT-6.3 Astra; Claude Opus/Sonnet | Select by tested computer-use workflow and environment |

The Chief of Staff should not always use the most expensive model. A practical pattern is a general-purpose model for normal collaboration and mission planning, with escalation to a flagship model for high-complexity decisions. Cheap models can handle bounded subagent tasks only after they pass role-specific accuracy tests.

### Provider tool ecosystems

OpenAI's Responses API supports function calling, remote MCP, web search, file search, computer use, code execution, shell, skills, and tool search. GPT-6.3 Astra and GPT-6.2 Sol require Responses API for tool calling.

Anthropic's Messages API supports client-defined tools and server tools including web search, web fetch, code execution, and tool search, plus MCP and structured outputs. Claude Managed Agents is a separate managed agent product and should not be confused with the underlying model API.

Both providers have sufficient tool interfaces for CAIPCC. Tool/harness support and model intelligence must be evaluated separately.

Official docs:
- https://developers.openai.com/api/docs/guides/tools
- https://developers.openai.com/api/docs/guides/function-calling
- https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
- https://platform.claude.com/docs/en/agents-and-tools/mcp-connector

### Benchmark evidence and limitations

Artificial Analysis' current release comparisons show:
- Opus 5.6 Max: Intelligence Index 65; GPT-6.3 Astra Max: 61.
- Sonnet 5.6 Max: 59; GPT-6.2 Sol Max: 54.
- On its benchmark suite, cost per task was higher for Claude at the highest effort levels: Opus $11.54 vs Astra $8.71; Sonnet $7.96 vs Sol $1.14. The models also differed in time per task and token usage.

These are independent benchmark measurements, not a prediction of CAIPCC's actual task costs. Benchmark suites, effort settings, token usage, and task mix matter. Per-token pricing alone is not a reliable measure of cost per completed mission.

Benchmark references:
- https://artificialanalysis.ai/models/comparisons/
- https://artificialanalysis.ai/models/comparisons/claude-sonnet-5-6-vs-gpt-6-2-sol

### Model routing policy

A future model router should select by:
- Role and mission category.
- Task difficulty and required reliability.
- Need for vision, computer use, structured output, tool search, or long context.
- Latency and cost budget.
- Provider health, rate limits, and availability.
- Measured task-specific performance.
- Workspace/data policy and approved provider list.

Store provider/model identifiers and reasoning settings in versioned role profiles. Keep mission records independent of those IDs so a provider can be changed without rewriting mission history. Log actual model/provider, token use, latency, tool calls, and outcome for every run.

### Evaluation plan

Run the same tasks through OpenAI and Anthropic with equivalent tools and execution environments:
1. Chief of Staff: clarify an ambiguous objective, assess feasibility, identify risks, propose a formation/template, and create a staged mission plan.
2. Learning: teach a new concept, diagnose misconceptions, and run a Socratic practice session without simply giving answers.
3. Research: synthesize multiple primary sources, distinguish fact from inference, cite evidence, and report uncertainty.
4. Software development: implement a bounded feature in the same repository, run tests, and explain tradeoffs.
5. Code review: identify seeded bugs/security issues and avoid false positives.
6. Routine subagent: classify, extract, summarize, or perform a tightly scoped change.
7. Tool use: use CAIPCC tools correctly, respect permissions, handle failures, and recover from interrupted work.

Measure correctness, instruction adherence, completeness, source quality, clarification quality, autonomy, tool-call accuracy, failure recovery, latency, token usage, and cost per accepted result. Run at multiple effort levels and compare both equal-budget and best-quality settings.

Separate pure model evaluation from native harness evaluation. Codex versus Claude Code is a different comparison from GPT versus Claude model quality.


## 27. Implementation language and initial stack revision (2026-12-31)

### Why Python was originally proposed

Python was proposed because it has a mature ecosystem for agent frameworks, data processing, orchestration, and integrations, and because it is approachable for the owner to learn. It was **not** selected because an AI model is inherently better at reading or writing Python. Model capability is not a meaningful reason to choose a programming language.

### Revised recommendation: TypeScript-first

For the first CAIPCC implementation, use a **TypeScript-first modular monolith**:
- Node.js + TypeScript backend/API.
- TypeScript web application for Command HQ.
- PostgreSQL for authoritative operational state.
- A typed database/query layer and migrations.
- Docker Compose for reproducible local development.
- A provider-neutral execution adapter interface.
- Structured logs and an event stream from the beginning.

Reasons:
1. Command HQ is fundamentally a real-time web application, so TypeScript is already required for the interface.
2. The official Codex TypeScript SDK is a direct fit for a Node.js backend and supports starting, continuing, resuming, and streaming Codex threads.
3. T3 and Paradev expose MCP integration surfaces; Hermes exposes HTTP/SSE and gateway interfaces. These can be integrated from TypeScript without adopting their internal implementation language.
4. OpenHands provides Python, TypeScript, and REST APIs, so a TypeScript-first system does not exclude it.
5. One primary language across backend and frontend reduces context switching and makes the codebase easier for the owner to navigate.

Python remains a supported option for isolated workers or specific integrations where its ecosystem offers a concrete advantage. Do not introduce a second runtime merely because agent tooling often uses Python.

This is a working stack decision, not a claim that TypeScript is universally superior. Reassess if a real integration or reliability test demonstrates a meaningful advantage for Python.

### Official integration references
- https://learn.chatgpt.com/docs/codex-sdk
- https://learn.chatgpt.com/docs/app-server
- https://github.com/OpenHands/software-agent-sdk
- https://t3.codes/docs/outside-agents
- https://docs.paradev.com/mcp-server

## 28. Stage 2 implementation sequence: three concrete steps

Stage 2 is now an implementation experiment, not just a paper comparison.

### Step 1 — Define the execution adapter contract

CAIPCC defines its own stable interface, independent of Codex/OpenHands/T3/Paradev. Minimum operations:
- start(task, workspace, policy) -> execution_id
- getStatus(execution_id)
- streamEvents(execution_id)
- sendMessage(execution_id, message)
- interrupt(execution_id)
- resume(execution_id) where supported
- collectArtifacts(execution_id)
- close(execution_id)

Normalize external events into CAIPCC event types: queued, started, assistant message, tool activity, approval required, progress, artifact produced, completed, failed, interrupted, and unknown/reconciliation required.

Each execution record stores adapter name/version, external session/thread ID, workspace ID, policy profile, timestamps, status, and artifact references. The CAIPCC task record remains authoritative.

### Step 2 — Prototype the Codex TypeScript SDK adapter

Use the official TypeScript SDK for a bounded task in a disposable test repository/worktree. Validate:
- Start a task and persist its thread ID.
- Stream progress and collect the final response/items.
- Continue and resume the thread.
- Apply an explicit workspace and sandbox policy.
- Cancel/interrupt where supported.
- Collect diffs/artifacts and test output.
- Recover or mark the execution for reconciliation after backend restart.

The SDK is the first prototype because it is the shortest route to a programmatic Codex task from the chosen TypeScript backend. This does not mean the SDK is the final product integration.

### Step 3 — Compare App Server and OpenHands using the same contract

- Codex App Server: test interactive event streaming, steering, interruption, approvals, and session lifecycle.
- OpenHands Agent Server: test remote workspace creation, execution lifecycle, event streaming, artifacts, security boundaries, and provider flexibility.

Do not build all adapters simultaneously. Reuse the same contract and acceptance tests. Choose the first production adapter based on reliability, permissions, recoverability, operational burden, and cost—not feature count.

### Stage 2 exit criteria

A real bounded task can be dispatched from CAIPCC, tracked durably, interrupted or resumed where supported, and returned with inspectable artifacts and logs. A restart must not silently lose task state. The user can see what the agent did and what remains uncertain.


## 29. KAID — Knowledge and Intelligence Directorate (2026-12-31)

KAID is a first-class CAIPCC capability for persistent, provenance-aware knowledge and intelligence. It is not a prerequisite for the initial Command HQ or execution adapter and must be developed in parallel without becoming a delivery roadblock.

KAID's purpose is to ingest authorized sources, preserve their provenance, reconstruct history, maintain structured knowledge over time, and deliver relevant context to the Chief of Staff and mission teams. It is not synonymous with Obsidian, a vector database, or a model's memory.

### Recommended knowledge architecture

Use a layered, portable design:
- Private source archive for original exports and source material.
- PostgreSQL for canonical structured records, provenance, temporal state, permissions, and audit.
- Portable Markdown/JSON representations for human inspection and interchange.
- Obsidian as an optional interface over Markdown, not a required database or source of truth.
- PostgreSQL full-text search first; add semantic/vector retrieval only when a measured use case warrants it.
- Explicit relationships and temporal links in the relational model first; adopt a graph database only if real query needs justify it.
- Replaceable model-based extraction, synthesis, and maintenance workers.

Knowledge records must distinguish user-stated facts, observations, agent inferences, and external sources; carry confidence, timestamps, workspace/sensitivity, source references, and status; and preserve contradictions and superseded history.

### Security architecture

Apply default-deny, least-privilege access. Grants should be scoped by agent, mission, workspace, resource, operation, and duration. Separate read, analyze, organize/write, execute, and authorize capabilities. Enforce permissions before retrieval and at execution adapters, not only in prompts.

Keep credentials in a dedicated secret store or OS keychain and pass narrowly scoped references to adapters. Do not expose browser profiles, cookies, passwords, or broad filesystem access to arbitrary agents. Isolate execution workspaces, restrict network/filesystem access, treat source content as untrusted against prompt injection, and maintain auditable access and action logs. Provide revocation, expiry, and an emergency pause mechanism. Require approvals for consequential actions.

KAID must validate cross-workspace denial, revocation, prompt-injection resistance, secret-leak prevention, network/tool restrictions, containment, and audit completeness before broad connector access is enabled.

### Storage and delivery principle

The knowledge base belongs to CAIPCC, not a ChatGPT account, provider, model, or agent runtime. ChatGPT account consolidation is one historical ingestion mission. The resulting continuity package can be imported into a selected account, but CAIPCC retains the canonical source-linked records and can supply context to any approved runtime.

See [KAID — Knowledge and Intelligence Directorate](KAID_KNOWLEDGE_AND_INTELLIGENCE.md) for the detailed design, source ingestion, data model, permissions, security validation, and staged rollout.
