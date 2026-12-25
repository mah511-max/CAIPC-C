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
