# CAIPCC — Decisions, Evaluations, and Open Questions

> Last updated: 2026-12-25  
> This document distinguishes accepted direction from candidates and unresolved decisions.

## 1. Accepted direction

### D-001 — Hybrid architecture
**Status:** Accepted  
Build a custom CAIPCC control plane around existing agent harnesses and execution platforms. Do not build a complete custom harness at the outset.

### D-002 — CAIPCC owns cross-domain state
**Status:** Accepted  
CAIPCC should own workspaces, task records, permissions, execution history, approvals, and cross-agent coordination. External products remain execution systems and specialist interfaces.

### D-003 — Unified environment with separated workspaces
**Status:** Accepted  
Personal, University, ZND/Imerion, and Development contexts should be accessible through one ecosystem but separated by explicit authorization.

### D-004 — Agent replaceability
**Status:** Accepted  
Avoid making T3, Paradev, Hermes, Codex, or another provider the sole owner of task state or memory.

### D-005 — No full custom harness initially
**Status:** Accepted  
A custom harness would require implementing the agent loop, context management, tools, sessions, streaming, approvals, error recovery, and provider integrations. This is unnecessary scope until a specific limitation justifies it.

### D-006 — Quality through task specification
**Status:** Accepted  
Substantial tasks need clear briefs, scope, requirements, constraints, references, acceptance criteria, and verification. Avoid dispatching vague prompts and expecting high-quality results.

### D-007 — Human-readable knowledge network
**Status:** Accepted as direction  
Explore Obsidian/Markdown as an interconnected knowledge layer, with PostgreSQL as the structured operational source of truth.

### D-008 — Cloud execution matters
**Status:** Accepted as requirement  
The user's Mac should not need to remain on for long-running work. Remote execution is an important design goal. Paradev cloud workspaces are a candidate, not yet selected.

## 2. Working naming

- Repository: `CAIPC-C`.
- Expanded acronym candidate: **Custom AI Personal Command and Control (CAIPCC)**.
- "NEXUS" was a temporary architecture codename suggested in conversation, not an existing product or final brand.
- Final product/project name remains open.

## 3. Harness and platform roles

### T3 Code
**Role candidate:** coding-agent manager/control plane and human-facing coding cockpit.

Potential value:
- Organizes coding projects and threads.
- Runs/coordinates multiple coding providers.
- Supports worktrees and coding-focused workflows.
- MCP interface lets external agents interact with T3 projects/threads, start/message threads, and monitor events.

Limitations/risks:
- It is focused on software development, not the universal CAIPCC orchestrator.
- Its external MCP interface may not expose every capability available to agents started inside T3.
- Do not make it the authoritative cross-domain task database.

### OpenHands
**Role candidate:** programmable coding agent runtime/execution framework.

Potential value:
- SDK and Agent Server offer programmatic access to agent conversations, tools, events, and workspaces.
- Can provide isolated execution backends, including Docker/VM/cloud patterns depending on deployment.
- Could be useful for custom coding agents or direct CAIPCC execution adapters.

Limitations:
- Not a general personal chief-of-staff platform.
- More infrastructure and configuration may be required.
- Evaluate its actual current Agent Server/Canvas capabilities before committing.

### Paradev
**Role candidate:** coding-agent manager plus persistent cloud coding workspaces.

Potential value:
- Parallel agent workspaces with separate Git worktrees/branches.
- Cloud machines keep working when the laptop is closed.
- Desktop and mobile access.
- Supports multiple coding agents including Codex, Claude Code, OpenCode, and Hermes according to current docs.
- Cloud workspace machine sizes and usage are plan-dependent.

Important nuance:
Cloud workspaces remove the Mac as the execution host for those tasks, but do not remove provider quotas, cloud compute limits, cost, network dependencies, repository setup, credential limits, or human review. Confirm how external CAIPCC dispatch/status/cancel operations are exposed before relying on Paradev as a fully autonomous backend.

### Codex SDK
**Role candidate:** direct programmatic coding-task adapter.

Use for:
- Bounded coding jobs and automation.
- CI or scripted workflows.
- Starting and resuming Codex threads through the SDK.

### Codex App Server
**Role candidate:** deeper Codex integration inside a custom application.

Use for:
- Authentication/session lifecycle.
- Conversation history.
- Streaming events.
- Approval interactions.
- Custom client integration.

SDK is simpler for many programmatic jobs; App Server gives more lifecycle control. They are not interchangeable in every scenario.

### Claude Code
**Role candidate:** coding agent, independent reviewer, specialist subagent environment.

Potential value:
- Strong coding harness.
- Hooks and specialized subagents.
- Could be used alongside Codex for implementation/review or alternative approaches.

### Hermes
**Role candidate:** primary conversational assistant/chief-of-staff candidate and general agent.

Potential value:
- Persistent assistant experience, memory, tools, messaging/scheduling integrations (subject to actual supported features and configuration).
- Could interact with CAIPCC through a narrow API/tool adapter.
- Do not make Hermes the authoritative database.

### LangGraph
**Role candidate:** later workflow orchestration engine for durable, stateful workflows with checkpoints and human approval interrupts. Do not use for every ordinary task.

### n8n
**Role candidate:** later deterministic automation and external service integration engine. It is not a substitute for the AI task coordinator.

### Obsidian
**Role candidate:** human-readable knowledge base and linked notes/knowledge graph.

### PostgreSQL
**Role:** structured source of truth for workspaces, tasks, agents, approvals, and execution history.

## 4. Manager comparison experiment

Do not decide from feature lists alone. Compare T3 Code, OpenHands Agent Canvas/Server, and Paradev against the same realistic test.

Test scenario:
1. Use one small real repository.
2. Start two coding agents at once.
3. Give each a separate branch/worktree.
4. Ask one to implement a bounded feature.
5. Ask the other to inspect requirements, investigate risks, or review independently.
6. Interrupt one execution and resume it.
7. Inspect status, logs, diffs, and artifacts.
8. Test external control from a separate process or MCP client.
9. Test remote/cloud execution with the Mac shut down, where supported.
10. Test cancel, failure recovery, and credential/permission boundaries.

Score each on:
- Agent/provider compatibility.
- Ease of use and supervision.
- Parallel isolation.
- Remote/cloud persistence.
- External API/MCP/CLI control.
- Ability to resume and cancel.
- Logs and observability.
- Permissions and security.
- Cost and usage constraints.
- Fit with CAIPCC adapters and durable task records.

Do not award a winner until the test is actually run.

## 5. ChatGPT vs Codex subscription decision

They serve different roles:
- **ChatGPT:** general assistant for learning, tutoring, research, reasoning, planning, architecture discussions, document work, and broad interaction.
- **Codex:** coding harness/agent for repository-level implementation, debugging, tests, code review, and software engineering tasks.

They are complementary, not mutually exclusive. Current OpenAI plan documentation says Codex is included in ChatGPT plans, with usage varying by plan; ChatGPT Plus includes Codex access and broader ChatGPT capabilities. ChatGPT and Codex usage allowances are shared on relevant plans. API-key usage is billed separately.

Working recommendation for a single initial paid subscription: start by evaluating **ChatGPT Plus** if the user wants both a general-purpose assistant and meaningful Codex access. It gives access to the broader ChatGPT product and Codex under one plan. It is not unlimited coding capacity; usage limits are shared and long coding sessions consume more allowance. Consider a higher-usage Pro tier only after real usage shows Plus is consistently restrictive. Do not buy a separate API plan just to start the architecture; use the subscription for interactive usage and add API billing only when a server-side automation needs it.

The Codex SDK/App Server integration is a technical integration path; subscription allowance and API billing are separate concerns. Verify current plan limits and account eligibility before purchase.

## 6. Important open question explained simply

**Question:** Should CAIPCC directly launch and supervise coding agents, or should T3/Paradev/OpenHands remain the system that launches and supervises them?

Plain-language version:

- **Manager-mediated approach:** CAIPCC tells T3, "Please start this coding task." T3 launches the agent and manages the coding session. CAIPCC records the larger task and receives updates/results. T3 is the coding operations room.
- **Direct-execution approach:** CAIPCC talks directly to Codex App Server, OpenHands Agent Server, or another runtime. CAIPCC itself starts the coding session, receives events, pauses/resumes/cancels it, and manages the lifecycle. T3 becomes an optional interface for the human to inspect coding work.
- **Hybrid approach:** use T3/Paradev when their interfaces provide a good experience, while CAIPCC also gains direct adapters to Codex/OpenHands for workflows where deeper control or cloud execution is useful.

**Current recommendation:** hybrid. CAIPCC should own the task and policy; execution may be delegated through a manager or launched directly through a runtime. Start with the easiest reliable integration and avoid making any one manager permanent.

The user has not yet chosen the final level of direct execution. This is intentionally open.

## 7. Open questions to resolve over time

1. Which name should replace the working CAIPCC label, if any?
2. Which primary assistant should serve as chief of staff: Hermes, ChatGPT as interface, a custom assistant layer, or a combination?
3. Which coding manager wins the practical T3 vs OpenHands vs Paradev experiment?
4. Which system provides the first real execution adapter?
5. Should Codex App Server become a direct execution adapter in the MVP or a later phase?
6. What is the preferred always-on hosting model: Paradev cloud workspaces, a VPS, a self-managed cloud account, or a combination?
7. Which workflows should be built first: CS learning, software development, ZND operations, research, or personal administration?
8. What are the user's acceptable monthly costs for subscriptions, cloud compute, models, and communications?
9. What information sources and external apps should be connected, and with what permissions?
10. Which voice and phone escalation mechanisms are acceptable?
11. Which crisis playbooks, if any, are safe and valuable enough to automate?
12. What data should be retained, for how long, and how can the user export/delete it?

## 8. Research and verification rules

Product capabilities, APIs, plans, pricing, and usage limits change. Before choosing a product or implementing an adapter:
- Read official docs and current release notes.
- Distinguish supported API features from UI-only features.
- Verify cloud workspace behavior and billing.
- Verify whether an API can create, monitor, resume, and cancel sessions.
- Record date, docs URL, test results, and limitations.
- Do not infer an integration exists just because a product has MCP support.


## 9. Current product and subscription verification — 2026-12-25

### ChatGPT vs Codex for one subscription

Official OpenAI Help Center documentation currently states:
- Codex is included across ChatGPT plans, including Free and Go; usage limits vary by plan.
- Codex Cloud is available to eligible Plus and higher plans, subject to rollout and workspace settings.
- ChatGPT Plus is currently listed at US$20/month.
- Plus has a shared ChatGPT/Codex allowance with both five-hour and weekly limits. Instant text chats do not consume that shared allowance, while Codex tasks and higher-reasoning/advanced activity do.
- API usage is billed separately from the ChatGPT subscription.

Sources:
- https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus
- https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits

**Recommendation remains ChatGPT Plus as the one initial paid subscription** if the user wants a broad assistant for learning/research/planning and access to Codex for coding. This is not a claim that Plus provides unlimited Codex capacity. Start with the user's current Free access and upgrade only when the additional general ChatGPT capabilities and Codex allowance justify the cost. Do not buy a separate Codex/API subscription just to prototype CAIPCC.

### Codex integration guidance

OpenAI's current Codex-as-a-platform guidance distinguishes:
- `codex exec` for bounded noninteractive jobs.
- Codex SDK for programmatic workflows.
- Codex App Server for an application that needs persistent conversations, streamed events, interruption, tool exposure, and approval handling.

Official source:
- https://developers.openai.com/blog/codex-as-a-platform

Treat the SDK and App Server as separate integration choices. Prototype them before selecting the first CAIPCC adapter; do not assume that subscription access is equivalent to API billing or unrestricted production service access.

### Paradev cloud workspace verification

Current Paradev documentation says Cloud Workspaces run on a cloud machine and continue when the laptop is closed; users can reopen them from desktop or mobile. The product page lists Small/Medium/Large sizes up to 8 vCPU and 16 GB, and its documentation says cloud workspaces require a paid plan and are subject to organization usage limits.

Sources:
- https://paradev.com/cloud
- https://docs.paradev.com/cloud-workspaces
- https://paradev.com/changelog

This validates the user's core hypothesis: remote cloud workspaces can remove the Mac as the execution host for supported coding tasks. They do not remove model/provider limits, cloud usage costs, concurrency limits, external service dependencies, or the need to verify how CAIPCC can programmatically create, inspect, resume, and cancel workspaces.



## 10. Newly accepted architectural direction — 2026-12-25

### D-009 — Mission-Oriented AI Command & Control
**Status:** Accepted working concept  
CAIPCC is a mission-oriented command-and-control environment. Its purpose is to organize, coordinate, and supervise work across domains, not merely route prompts to agents.

### D-010 — One primary Command HQ
**Status:** Accepted design direction  
The user should normally open one primary interface that serves as Command HQ and the single point of contact with the Chief of Staff. Specialist mission views and external tools can be opened when needed, but the normal experience should not require managing many disconnected AI applications.

### D-011 — Dynamic mission formations
**Status:** Accepted design direction  
Different mission categories may require different organizational formations and command relationships. A universal fixed hierarchy is rejected. Reconnaissance, bounded direct execution, sustained engineering, research, learning, operations, creative production, and incident response are examples of distinct patterns to investigate. The military analogy informs specialization and command thinking but does not prescribe literal military ranks or software units.

### D-012 — Modular mission templates
**Status:** Accepted design direction  
Mission templates are reusable, configurable blueprints for roles, workflows, tools, handoffs, permissions, verification, approvals, and outputs. They can be selected, resized, combined, adapted, and proposed when needed. Formation and template are distinct: formation is the broad organizational pattern; template is the specific operational blueprint.

### D-013 — Live Command HQ dashboard
**Status:** Accepted long-term requirement  
A live dashboard should show missions, organization/role assignments, agent activity, task dependencies, progress, blockers, approvals, alerts, resources, artifacts, and after-action knowledge. It should provide system-wide situational awareness and drill-down into specialist mission views. Build it after the underlying mission/task/event models stabilize, but preserve it as a core destination in the architecture and roadmap.

### D-014 — Separation of interface, Chief of Staff runtime, and model
**Status:** Accepted architectural separation  
The user-facing interface, the runtime that performs Chief of Staff duties, and the model/provider are separate choices. Do not assume ChatGPT or Claude consumer apps are themselves embeddable runtimes. CAIPCC should retain a replaceable model/provider boundary. Hermes is a candidate, not a decision.

### D-015 — Hybrid execution remains the direction
**Status:** Accepted  
Support both manager-mediated execution (e.g. through T3 or Paradev) and direct execution (e.g. Codex SDK/App Server or OpenHands). Select the path per mission/task based on required control, capabilities, cloud persistence, reliability, and cost. CAIPCC remains the system of record and policy authority.

## 11. Governing principles

The following nine principles are accepted and should be kept prominent in all major project documents and used to evaluate design decisions:

1. **You retain ultimate authority.** The system is accountable to you, not autonomous for its own sake.
2. **Mission-oriented organization.** Structure is determined by the objective, scale, complexity, and risk.
3. **Right-sized teams.** Don't create unnecessary agents, managers, or workflows.
4. **Separation of responsibilities.** Planning, execution, verification, and authorization should not automatically be the same responsibility.
5. **Independent execution.** Missions should continue when you are unavailable, within their authorized limits.
6. **Replaceable infrastructure.** Changing a model, harness, or provider shouldn't require redesigning the whole system.
7. **Persistent institutional knowledge.** Lessons, decisions, procedures, and mission history should accumulate.
8. **Human oversight where it matters.** Financial commitments, public communications, deployments, and other consequential actions need appropriate authorization.
9. **Adaptability.** The system should be able to propose new mission structures when existing templates don't fit.

These are governing constraints, not optional preferences. An implementation proposal that conflicts with them must identify the conflict and justify it.

## 12. Evaluation sequence — next research track

The user has agreed to proceed with a structured evaluation sequence. Keep the sequence explicit and evaluate with current documentation and practical tests, not marketing claims alone.

1. **Development management:** T3 versus OpenHands versus Paradev. Compare their actual roles carefully: coding manager/interface, programmable agent runtime, cloud workspace provider, external control surface, and lifecycle management are not identical categories.
2. **Direct coding execution:** Codex App Server versus Codex SDK versus OpenHands execution. Compare persistent interactive sessions, bounded jobs, event streaming, approvals, interruption/resume, external control, isolation, and billing.
3. **Chief of Staff runtime:** Hermes versus a minimal custom Chief of Staff runtime. Compare autonomy, memory, tool integration, control over mission lifecycle, security boundaries, maintainability, and model/provider flexibility.
4. **Models by role:** OpenAI versus Anthropic models for Chief of Staff/planning, tutoring, research, coding, code review, and routine lower-cost tasks. Do not assume one provider must serve every role.
5. **Consumer subscription choice:** separately evaluate ChatGPT versus Claude subscriptions for the user's day-to-day personal use. Do not conflate consumer subscriptions with API access or CAIPCC production inference. The earlier ChatGPT-versus-Codex-only framing was incomplete; the intended comparison is OpenAI's ChatGPT/Codex ecosystem versus Anthropic's Claude/Claude Code ecosystem.

For each comparison, record: current official documentation, capability evidence, limitations, pricing/usage model, API availability, integration feasibility, security implications, and a practical test plan. Keep recommendations provisional until the same realistic tasks have been tested.

## 13. Open questions added

- What mission categories and formation taxonomy are useful in practice, and which should remain merely examples?
- What is the minimum schema for a versioned mission template?
- Which template modules should be composable (research, engineering, QA, deployment preparation, communications, etc.)?
- Which mission changes can the Chief of Staff make autonomously, and which require user approval?
- What Command HQ dashboard views are essential for the first usable version?
- Should Command HQ be web-first, desktop-first, or a responsive web application with mobile support?
- Which mission events must be streamed live versus summarized?
- How should formation/template version changes affect active missions?


## 14. Stage 1 research notes — development management candidates — 2026-12-25

This is a documentation-based preliminary assessment, not a final selection or hands-on test.

### T3 Code — coding operations cockpit and workflow manager

Current official documentation confirms:
- T3 supports provider-native and T3-delegated parallel subagents. Delegated agents can use another provider/model, isolated Git worktrees, and linked machines. Child permissions cannot exceed the parent thread's permission mode.
- T3 Workflows (currently labelled Labs) are TypeScript-defined multi-stage runs with agents, code steps, schedules, webhooks, issue/PR triggers, human approval questions, concurrency pools, checkpoints, and resume/cancel operations.
- The external MCP interface lets authorized outside agents inspect projects/threads and launch, message, stop, and monitor threads. Some advanced T3 tools only work for agents running inside T3; external control is not identical to full internal capability.
- T3 can run as a background service. On macOS it starts at login and stops at logout, so unattended use requires the Mac to remain logged in and awake. Linux systemd user services can be configured to start at boot and survive logout.

Strengths for CAIPCC:
- Strong interactive coding cockpit and human-supervision experience.
- Cross-provider agent delegation and worktree isolation.
- Potentially useful workflow engine for coding-specific pipelines.
- MCP integration gives CAIPCC a practical manager-mediated route.

Risks/limitations:
- It remains coding-focused, not the universal mission control plane.
- Workflows are a Labs feature and should be tested for maturity/reliability.
- External MCP tools have capability boundaries; do not assume every internal action is exposed.
- A local Mac-hosted T3 service does not meet the always-on requirement if the user logs out or the machine sleeps. A remote Linux host may address this, but adds hosting and operations work.

Official docs:
- https://t3.codes/docs/subagents
- https://t3.codes/docs/workflows
- https://t3.codes/docs/outside-agents
- https://t3.codes/docs/background-service
- https://t3.codes/docs/permission-modes

### OpenHands — programmable agent platform and execution foundation

Current official documentation describes:
- Agent Canvas as an open-source user-facing control surface.
- Software Agent SDK as the agent-building foundation.
- Agent Server as a REST/WebSocket API for remote execution, conversations, tools, and workspaces.
- Automation Server for scheduled/event-driven workflows.
- Local, Docker, VM, managed Cloud, and Enterprise deployment paths.
- ACP integration for external agents such as Claude Code and Codex.

Strengths for CAIPCC:
- Strongest architectural fit of these three for a custom execution adapter and future custom developer experience.
- API-oriented design supports CAIPCC retaining its own mission/task state and UI.
- Multiple deployment/trust-boundary choices, including isolated Docker workspaces and remote servers.
- Model/provider flexibility and ability to run OpenHands or external ACP agents.

Risks/limitations:
- More infrastructure and integration responsibility may fall on CAIPCC.
- Agent Canvas is a separate interface; if used as the primary coding UI, it may compete with the future Command HQ experience.
- Managed Cloud conversation limits and Enterprise requirements must be evaluated against actual usage.
- SDK and Agent Server lifecycle, security, persistence, and cancellation behavior must be tested directly.

Official docs:
- https://docs.openhands.dev/overview/introduction
- https://docs.openhands.dev/openhands/usage/agent-canvas/overview
- https://docs.openhands.dev/sdk/arch/agent-server
- https://docs.openhands.dev/sdk/guides/agent-server/docker-sandbox
- https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents

### Paradev — parallel development workspaces and agent manager

Current official documentation confirms:
- Separate Git worktree/branch per workspace and support for many coding agents.
- Local, remote-host, and managed cloud workspace options.
- CLI, TypeScript SDK, and MCP server for programmatic control.
- MCP tools for tasks, workspaces, agents, terminals, automations, and hosts; tools include workspace creation, agent launch, transcript reading, wait/state inspection, terminal interaction, and cloud workspace lifecycle.
- Coordinator agents can fan work out across separate workspaces, monitor remote workers, and verify structured completion/blocked reports.
- Cloud workspaces continue when the user's laptop is closed.

Strengths for CAIPCC:
- Strong fit for parallel coding missions and isolated workstreams.
- Particularly attractive for the user's requirement that development continue while the Mac is unavailable.
- Broad agent compatibility reduces provider lock-in.
- MCP/CLI/SDK interfaces make it more than a standalone UI; CAIPCC can potentially use it as a managed execution/workspace service.

Risks/limitations:
- The TypeScript SDK documentation currently labels it early alpha and not intended for production use.
- API keys grant full organization access; credentials must remain server-side and be protected by a CAIPCC broker.
- Cloud workspaces require paid plans and consume organization cloud usage; model/provider quotas and costs remain separate.
- Verify exact create/launch/monitor/resume/cancel semantics, cloud-host lifecycle, and event delivery in a hands-on integration test.

Official docs:
- https://docs.paradev.com/
- https://docs.paradev.com/mcp-server
- https://docs.paradev.com/agent-integration
- https://docs.paradev.com/cloud-workspaces
- https://docs.paradev.com/orchestration
- https://docs.paradev.com/sdk/getting-started

### Preliminary role assessment — not a winner selection

| Dimension | T3 Code | OpenHands | Paradev |
|---|---|---|---|
| Human coding cockpit | Strong | Strong via Agent Canvas | Strong |
| Parallel agent/worktree management | Strong | Supported; setup depends on backend/Canvas | Core strength |
| Direct programmatic execution | MCP/CLI/workflows, with boundaries | Strong SDK + Agent Server APIs | MCP/CLI/SDK, SDK early alpha |
| Cloud/remote execution | Remote host; requires always-on host | VM, Docker, Cloud, Enterprise | Managed cloud and remote hosts |
| Workflow automation | T3 Workflows (Labs) | Automation Server | Automations |
| Custom CAIPCC adapter potential | Good manager adapter | Very strong execution adapter | Good manager/workspace adapter |
| Main concern | Coding-specific; server availability | More integration/operations responsibility | SDK maturity and broad API-key scope |

### Current working hypothesis

Do not choose one of these as the CAIPCC command structure. CAIPCC remains the authority and Command HQ.

- **OpenHands** is the strongest candidate to investigate as a programmable execution foundation.
- **Paradev** is the strongest candidate to investigate as a ready-made parallel development manager and cloud workspace provider.
- **T3 Code** is a strong candidate for a human-facing coding cockpit and coding-specific workflow layer, especially if its Labs workflows prove reliable.

It may ultimately make sense to use only one of these at first. The architecture should permit more than one adapter, but the user should not be forced to operate multiple specialist interfaces. Do not integrate all three merely because they are available.

### Required hands-on bake-off before selection

Use the same nontrivial but bounded repository task in each platform:
1. Launch an implementation agent and an independent reviewer.
2. Give them separate branches/worktrees.
3. Require a structured task brief and acceptance criteria.
4. Inspect progress and receive events from an external CAIPCC-like process.
5. Send a follow-up instruction while work is running.
6. Pause/interrupt and resume an execution.
7. Cancel an execution and verify child workers stop correctly.
8. Simulate a failed agent, lost connection, and host restart.
9. Verify artifact collection, branch/PR creation, and review evidence.
10. Run unattended with the Mac shut down or logged out, where supported.
11. Test approval boundaries and least-privilege credentials.
12. Record setup time, reliability, usability, concurrency, cost, and integration effort.

Do not call a product the winner until the actual test has been run.


## 15. Stage 2 research notes — direct execution interfaces — 2026-12-25

Documentation-based assessment; no hands-on bake-off has been performed yet.

### Codex App Server
**Role:** lower-level interactive integration protocol for a custom client/application.

Confirmed capabilities include thread start/resume/fork/read/list, turn start/steer/interrupt, streamed item and progress events, command/file-change/permission approval requests, and tool interactions. The default transport is stdio; Unix sockets are supported. WebSocket transport is documented as experimental/unsupported, and remote exposure requires authentication and TLS.

**Strength:** most complete Codex-specific interface for a future Command HQ that needs live progress, interactive control, and approval prompts.

**Caveat:** it is a Codex runtime hosted on a machine, not a managed cloud workspace. CAIPCC must host and supervise the process and its environment. It is more work to integrate than the SDK.

### Codex SDK
**Role:** higher-level programmatic interface for starting, continuing, and resuming Codex threads in application code.

The TypeScript SDK provides a simple thread-oriented interface. The Python SDK controls the local App Server over JSON-RPC and is documented as a stable release. The SDK supports model, working-directory, and sandbox configuration. Use `codex exec` for simple noninteractive CI/script jobs with JSONL progress output and explicit sandbox settings.

**Strength:** likely the lowest-friction first Codex adapter for a Python CAIPCC backend and bounded coding tasks.

**Caveat:** the SDK is intentionally simpler than the App Server protocol. If Command HQ needs direct event handling, approval orchestration, live steering, and richer session controls, the App Server is the more appropriate interface.

### OpenHands SDK / Agent Server
**Role:** provider-flexible programmable agent and workspace execution platform.

The SDK defines agents, LLMs, tools, conversations, workspaces, events, and security policies. Agent Server exposes remote execution through REST/WebSocket. It can run locally, in Docker, on a VM, or through managed Cloud/Enterprise infrastructure. Agent Canvas is a UI client that connects to backends. OpenHands can also launch external ACP agents such as Codex and Claude Code.

**Strength:** best candidate here for a provider-flexible execution environment and isolated workspace abstraction.

**Caveat:** more operational complexity than a direct Codex SDK integration. Conversation history persistence and execution runtime availability are separate; the runtime may expire or become unavailable while history remains.

### Preliminary integration order

- Keep a provider-neutral CAIPCC adapter contract.
- Prototype the Python Codex SDK for a bounded first task if using Codex.
- Add Codex App Server when rich interactive Command HQ control is needed.
- Evaluate OpenHands as a separate provider-flexible execution backend, not merely as another UI.
- Reserve `codex exec` for simple noninteractive jobs.

This does not select OpenAI as the only provider. It selects a sensible experiment order based on the current Python backend direction and integration complexity.

Official documentation reviewed:
- https://learn.chatgpt.com/docs/app-server
- https://learn.chatgpt.com/docs/codex-sdk
- https://learn.chatgpt.com/docs/non-interactive-mode
- https://developers.openai.com/blog/codex-as-a-platform
- https://docs.openhands.dev/overview/introduction
- https://docs.openhands.dev/openhands/usage/agent-canvas/overview
- https://docs.openhands.dev/sdk/arch/agent-server
- https://docs.openhands.dev/sdk/arch/conversation
- https://docs.openhands.dev/sdk/guides/agent-server/docker-sandbox
- https://docs.openhands.dev/sdk/guides/agent-server/public-key-auth

### Required hands-on tests

1. Start a task, capture its external execution ID, and persist it in CAIPCC.
2. Stream progress and normalize events into CAIPCC's event model.
3. Send a follow-up while work is active.
4. Interrupt/cancel, then resume or fork as appropriate.
5. Trigger a command/file permission request and route it through a CAIPCC approval record.
6. Verify workspace boundaries and secret isolation.
7. Restart the CAIPCC process and execution backend; verify what resumes automatically and what requires recovery.
8. Test a long-running task on a remote always-on host.
9. Collect diffs, test results, logs, and final artifacts.
10. Compare setup complexity, reliability, provider flexibility, and cost.


## 16. Stage 3 research notes — Hermes versus a custom Chief of Staff runtime — 2026-12-25

Documentation-based assessment; not yet a hands-on integration test.

### Hermes
**Role:** candidate initial Chief of Staff agent runtime.

Confirmed integration surfaces:
- API Server: HTTP/OpenAI-compatible API and SSE; supports run lifecycle, status, events, steering, stopping, approval/clarification resolution, and jobs.
- TUI Gateway: JSON-RPC for fine-grained custom clients.
- ACP: editor integration.
All use the same AIAgent core.

Strengths:
- Existing agent loop, provider/model routing, tool registry, MCP, skills, plugins, session persistence, memory, subagents, and scheduling.
- API is suitable for a custom UI; the user does not need to use Hermes' own interface.
- Model/provider hot-swapping helps avoid provider lock-in.
- Named profiles allow distinct Hermes configurations and histories.

Limitations:
- Hermes is not the CAIPCC mission/task/workspace/permission system.
- Profiles isolate Hermes data but do not themselves provide OS-level filesystem isolation.
- Built-in curated memory is intentionally small; use CAIPCC's own knowledge and operational records.
- Subagents inherit parent toolsets and have restrictions; this does not replace dynamic mission formations or CAIPCC policy enforcement.
- API Server access includes Hermes tools, including terminal commands. Protect its bearer key, restrict toolsets, and use OS/container isolation.
- Unattended dangerous-command approval defaults to deny; setting unattended mode to approve can automatically approve dangerous commands. Do not treat Hermes' approval heuristics as CAIPCC's governance system.

### Custom Chief of Staff runtime
**Role:** CAIPCC-owned model/agent execution layer.

A full custom agent harness would duplicate session management, tool loops, provider routing, memory, streaming, delegation, retries, approvals, scheduling, and recovery. That is too much to build before proving a need.

A thin CAIPCC-owned Chief of Staff service is still valuable and likely necessary. It owns mission-specific logic and policies, retrieves CAIPCC context, exposes a narrow tool surface, and uses a replaceable runtime/model provider.

### Current recommendation
**Hybrid, with Hermes as the leading initial runtime candidate and CAIPCC as the authority.**

Do not build a full custom agent harness now. Do build the CAIPCC mission/control plane and a thin runtime adapter. Prototype Hermes API Server or TUI Gateway with:
- One Command HQ client.
- A narrow CAIPCC MCP/tool surface.
- A test workspace in Docker or a remote VM.
- No broad host filesystem access.
- CAIPCC-owned approval records and mission/task state.
- Hermes sessions linked to, but not authoritative over, CAIPCC missions.

Official docs reviewed:
- https://hermesagent.com/docs/developer-guide/programmatic-integration
- https://hermesagent.com/docs/user-guide/features/api-server
- https://hermesagent.com/docs/developer-guide/architecture
- https://hermesagent.com/docs/user-guide/features/delegation
- https://hermesagent.com/docs/user-guide/features/memory
- https://hermesagent.com/docs/user-guide/profiles
- https://hermesagent.com/docs/user-guide/security
- https://hermesagent.com/docs/reference/toolsets-reference

### Required hands-on tests
1. Connect a prototype client to Hermes API Server or TUI Gateway.
2. Start, continue, steer, stop, and resume a session.
3. Stream tool and lifecycle events into a CAIPCC-style event feed.
4. Trigger an approval and clarification; resolve them through a mock Command HQ approval UI.
5. Expose only the CAIPCC tools needed by the Chief of Staff.
6. Verify toolset restrictions and container/VM boundaries.
7. Test delegated child behavior, tool inheritance, cancellation, and completion delivery.
8. Restart the gateway mid-run and inspect interruption/unknown recovery.
9. Verify Hermes memory/session state is separate from CAIPCC institutional records.
10. Test provider/model switching without changing mission records or Command HQ.


## 17. Stage 4 research notes — OpenAI versus Anthropic models by role — 2026-12-25

Documentation and independent-benchmark assessment; no CAIPCC-specific model bake-off has been run.

### Current candidate tiers

| Tier | OpenAI | Anthropic |
|---|---|---|
| Flagship | GPT-6.3 Astra — $8/$40 per MTok | Claude Opus 5.6 — $4/$20 per MTok |
| Highest long-horizon tier | GPT-6.3 Astra | Claude Fable 5.2 — $8/$40 per MTok |
| General purpose | GPT-6.2 Sol — $2/$10 | Claude Sonnet 5.6 — $2/$10 |
| High volume | GPT-6 Luna — $0.10/$0.50 base | Claude Haiku 5.5 — $0.10/$0.50 up to 100K input |

All listed current candidates have roughly 1M context and 128K max output. Haiku's rate increases substantially above 100K input. OpenAI's long-context pricing tiers should also be checked before large-context workloads.

Official docs:
- https://developers.openai.com/api/docs/models
- https://developers.openai.com/api/docs/pricing
- https://platform.claude.com/docs/en/models/overview
- https://platform.claude.com/docs/en/about-claude/pricing

### Preliminary role hypotheses

- **Chief of Staff:** Sonnet 5.6 or GPT-6.2 Sol for ordinary collaboration and planning; escalate to Opus 5.6 or GPT-6.3 Astra for difficult mission design, ambiguity, or consequential analysis. Fable 5.2 is an additional candidate for long-horizon/high-complexity tasks.
- **Development lead:** Opus 5.6 and GPT-6.3 Astra are leading candidates. Sonnet 5.6 and GPT-6.2 Sol are candidates for routine coding and smaller work orders.
- **Research:** Opus 5.6 and Astra for difficult source-heavy synthesis; Sonnet/Sol for routine research.
- **Tutor:** Sonnet 5.6 and GPT-6.2 Sol. Must be judged on teaching quality, diagnosis of misconceptions, Socratic practice, and retention—not generic benchmark rank.
- **Independent reviewer:** consider a model from the other provider than the implementer, but rely first on deterministic tests, static analysis, type checking, and security scanning.
- **Routine subagents:** Haiku 5.5 and GPT-6 Luna for bounded classification, extraction, summaries, and mechanical tasks, once quality is validated.
- **Visual/computer-use roles:** evaluate GPT-6.1 Terra/Astra and Claude Opus/Sonnet against the actual UI workflow.

These are test candidates, not fixed assignments. A model router should select by role, mission risk, capability, budget, provider health, and measured task performance.

### Benchmark signal

Artificial Analysis' current direct comparisons show:
- Opus 5.6 Max scores 65 versus GPT-6.3 Astra Max at 61 on the Intelligence Index.
- Sonnet 5.6 Max scores 59 versus GPT-6.2 Sol Max at 54.
- On the same benchmark suite, Claude's cost per completed benchmark task is materially higher at maximum effort: Opus $11.54 versus Astra $8.71; Sonnet $7.96 versus Sol $1.14. Time per task also differs.

Interpretation: Claude's latest models are very competitive on capability, but higher output-token consumption and latency can make real task cost differ substantially from the identical or lower token price. Benchmark results are not a substitute for our own mission-specific tests.

Independent comparison pages:
- https://artificialanalysis.ai/models/comparisons/
- https://artificialanalysis.ai/models/comparisons/claude-sonnet-5-6-vs-gpt-6-2-sol

### Tool ecosystem

OpenAI Responses API supports function calling, remote MCP, web search, file search, computer use, code execution, shell, skills, and tool search. GPT-6.3 Astra and GPT-6.2 Sol require Responses API for tool calling.

Anthropic Messages API supports client-defined tools and server tools such as web search, web fetch, code execution, and tool search, plus MCP and structured outputs. Claude Managed Agents is a separate managed agent product, not simply a model capability.

Official docs:
- https://developers.openai.com/api/docs/guides/tools
- https://developers.openai.com/api/docs/guides/function-calling
- https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
- https://platform.claude.com/docs/en/agents-and-tools/mcp-connector

### Current architecture position

Do not select one provider as the universal model. Hermes and CAIPCC should support multiple providers. CAIPCC owns stable role definitions and mission state; the model router resolves a role to a provider/model profile. Provider changes must not alter mission identity, template, permissions, or history.

Keep model quality, API tool ecosystem, coding harness, and consumer subscription as separate evaluation dimensions. The next consumer-subscription comparison is Stage 5 and must not be conflated with API pricing.


## 18. Stage 5 research notes — consumer subscription comparison — 2026-12-25

This decision is separate from CAIPCC's API/model-provider architecture. The subscription is for the user's everyday work and direct access to coding agents; it does not determine which provider CAIPCC will use.

### ChatGPT Plus — $20/month
Includes expanded ChatGPT model/tool access, Chat and Work capabilities, voice, image generation, file uploads/analysis, deep research where available, and Codex. Codex Cloud is available to eligible Plus accounts. ChatGPT Plus API usage is billed separately.

Usage:
- ChatGPT and Codex share one allowance as the new experience rolls out to Plus.
- Current published limits include both five-hour and weekly periods.
- Higher reasoning, advanced models, Voice, image generation, and Codex consume allowance.
- Text chats on Instant are unlimited (subject to safeguards) and do not consume the shared allowance.
- Eligible users can buy credits for additional supported tasks.

The desktop experience brings Chat and Work together in the ChatGPT experience; Codex remains a separate desktop view with separate history. Codex is included across ChatGPT plans, including Free, but Codex Cloud is not included on Free/Go.

Official docs:
- https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus
- https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits
- https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt
- https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app

### Claude Pro — $20/month (or $200 annually)
Includes Claude chat on web/desktop/mobile, Projects, Research, connectors, artifacts and document tools, scheduled handoffs, and Claude Code. Claude Code is available in the Claude desktop app's Code tab as well as terminal and IDE integrations. Claude Pro API usage through Claude Console is billed separately.

Usage:
- Pro has a five-hour session limit and a weekly limit across models.
- Usage depends on prompt length, attachments, conversation length, model, and feature; there is no fixed message count.
- Pro includes Opus, Sonnet, and Haiku access; Fable is usage-credit based.
- Max is $100/month with 5x Pro usage and $100 monthly API credits.
- Ultra is $200/month with 10x weekly Pro usage, no five-hour limit for verified accounts, and $200 monthly API credits.

Official docs:
- https://claude.com/pricing
- https://support.claude.com/en/articles/8325606-what-is-the-pro-plan
- https://support.claude.com/en/articles/14554922-claude-code-user-faq
- https://support.claude.com/en/articles/11049741-what-is-the-max-plan
- https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan

### Important distinctions

- ChatGPT Plus and Claude Pro are similarly priced at $20/month.
- Both include a coding agent, but the interfaces differ: Codex is a separate desktop view in ChatGPT; Claude Code is built into the Claude desktop app's Code tab.
- Both have usage limits shared across conversational and coding activity. Exact allowances are not directly comparable and depend on task/model usage.
- ChatGPT Plus has unlimited Instant text chats after the shared advanced usage allowance is exhausted, subject to safeguards.
- Claude Pro includes Opus and Claude Code; Fable is usage-credit based. Max/Ultra add monthly Claude API credits, but Pro does not.
- Neither Plus nor Pro provides ordinary API usage as part of the $20 subscription. API usage is a separate billing path. Claude Max/Ultra's credits are a separate plan benefit.
- Consumer subscriptions must not be used as the assumed billing foundation for unattended CAIPCC services. CAIPCC should have explicit API budgets, spend caps, and provider credentials.

### Provisional recommendation

For a single subscription covering broad everyday use (learning, research, brainstorming, writing, files, voice, and coding), **ChatGPT Plus is the provisional first choice**, narrowly, because of its broad integrated Chat/Work experience, Codex inclusion, Codex Cloud eligibility, and unlimited Instant text chats after shared advanced usage limits.

**Claude Pro is a very strong alternative** if the user's primary priority becomes coding-agent work and direct access to Claude Code/Opus in one desktop application. Current independent model benchmarks favor Opus 5.6 and Sonnet 5.6 on several composite and agentic evaluations, but task-level cost and latency can differ materially. The subscription should be selected by actual workflow value, not a single model leaderboard.

Do not upgrade to ChatGPT Pro 100/200/500, Claude Max, or Ultra until the user repeatedly encounters the lower-tier usage limits. Do not buy a high-tier plan just to obtain API credits; budget API use separately.

### Practical subscription bake-off

Before committing long-term, compare the $20 tiers using the same real tasks:
1. A long project-planning conversation and follow-up after several days.
2. A Rutgers CS tutoring session that diagnoses misconceptions and teaches rather than merely giving answers.
3. A source-heavy research task with citation checking.
4. A CAIPCC repository task using Codex and Claude Code, with identical acceptance criteria.
5. A document/file task and a multi-step Work/Research task.
6. Track usage exhaustion, resets, response quality, latency, context continuity, and how often the user must switch applications.

The subscription choice is reversible and should be revisited after real use. It does not lock CAIPCC into that provider.


## 19. Language and Stage 2 implementation decision — 2026-12-31

### Language decision

The original Python + FastAPI proposal was a reasonable default, but it was not selected because models perform better in Python. That is not a valid language-selection criterion.

**Revised working choice: TypeScript-first modular monolith.** Use TypeScript for both the backend/API and Command HQ web UI, with PostgreSQL for operational state. The official Codex TypeScript SDK fits the Node.js backend; Hermes, T3, and Paradev expose HTTP/MCP integration surfaces; OpenHands offers Python, TypeScript, and REST APIs. Add Python only for a concrete Python-native integration or worker that justifies the additional runtime.

This reduces the number of languages the owner must learn and maintain. Revisit only if hands-on testing shows a material advantage elsewhere.

References:
- https://learn.chatgpt.com/docs/codex-sdk
- https://learn.chatgpt.com/docs/app-server
- https://github.com/OpenHands/software-agent-sdk
- https://t3.codes/docs/outside-agents
- https://docs.paradev.com/mcp-server

### Stage 2: three implementation steps

1. **Adapter contract:** define provider-neutral execution lifecycle, normalized events, artifact references, interruption/resumption semantics, and durable external IDs.
2. **Codex TypeScript SDK proof of concept:** execute a bounded task in a disposable workspace; persist thread ID; stream events; resume; collect diffs/results; test cancellation and restart recovery.
3. **App Server and OpenHands comparison:** run the same acceptance suite against Codex App Server and OpenHands Agent Server; choose the first operational adapter based on safety, reliability, recovery, and cloud execution needs.

The TypeScript SDK is the first experiment, not an irreversible backend commitment. No adapter should become the CAIPCC system of record.

### ChatGPT Plus and unattended execution

ChatGPT Plus at $20/month is useful for direct ChatGPT and Codex usage. It does not include general OpenAI API usage for a separately deployed CAIPCC service. API usage and budgets must be configured separately. A locally signed-in Codex CLI/SDK workflow may use the ChatGPT plan's Codex allowance, but it depends on the signed-in environment and its usage limits; it should not be treated as an unlimited unattended cloud backend.

Before unattended ZND missions, CAIPCC needs:
- An always-on remote execution host or managed workspace.
- Separate API/provider credentials where needed.
- Per-workspace tool permissions and spend caps.
- Durable logs and mission state.
- Explicit approval gates for public communications, financial commitments, deployments, account/security changes, and other consequential actions.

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
