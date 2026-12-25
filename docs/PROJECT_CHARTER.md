# CAIPCC — Project Charter and Context

> **Working repository/project label:** CAIPC-C  
> **Expanded working acronym:** Custom AI Personal Command and Control (CAIPCC)  
> **Product/brand name:** undecided  
> **Status:** discovery and architecture definition  
> **Last updated:** 2026-12-25

## 1. What this project is

CAIPCC is a custom personal AI command-and-control environment: a unified system for operating, coordinating, and supervising AI agents across the user's personal life, university learning, software development, research, and organizational work (including ZND/Imerion).

The ambition is not simply to install a chatbot, connect a few MCP servers, or make a generic "AI agent team." The goal is to build a carefully designed environment that reflects the user's actual workflows, responsibilities, preferences, and standards.

It should eventually support a broad digital workflow:
- Learning and tutoring (including computer science and general learning).
- Software development, debugging, testing, architecture, and project management.
- Personal planning and administration.
- Research and synthesis.
- ZND/Imerion operations, strategy, recruitment, content, and development.
- A chief-of-staff-style assistant that understands priorities and coordinates specialized agents.
- Voice interaction, remote access, notifications, and carefully governed escalation.
- Potential autonomous response to narrowly defined crises when the user is unavailable.
- Potential future evolution into a configurable product for other people. This is a long-term possibility, not a current requirement.

## 2. Naming

"NEXUS" was introduced in conversation as a convenient architectural codename, not as an existing product or a confirmed brand. It is a common name used by unrelated products and projects and should not be treated as unique or final.

For now, use **CAIPCC** as the working project concept and **CAIPC-C** as the repository name. The acronym "Custom AI Personal Command and Control" maps to CAIPCC. It is acceptable as a working expansion, but naming can be revisited later. Avoid spending project time on branding before the architecture and prototype are proven.

## 3. Core vision

The system should act as a unified command structure and environment for operating, coordinating, and supervising AI agents across personal, academic, technical, and organizational work—and potentially more.

The user should be able to express an objective, have a chief-of-staff/primary assistant clarify and structure it, delegate bounded work to specialized agents, monitor progress, intervene when needed, approve consequential actions, and receive verifiable results.

The system should make existing AI tools work together rather than force the user into one provider's ecosystem.

## 4. Design principles

1. **Unified experience, separated authority.** One ecosystem and command interface, but distinct workspaces, permissions, and context boundaries.
2. **Custom coordination, reused execution.** Build the system-specific orchestration, data model, memory organization, interfaces, and governance. Reuse mature models, harnesses, and execution environments.
3. **Replaceable agents.** Codex, Claude Code, Hermes, OpenHands, or future agents should be replaceable behind adapters.
4. **No slop-by-default.** Broad requests must not be treated as sufficiently specified work orders. The system should clarify goals, constraints, requirements, acceptance criteria, references, and tradeoffs before substantial execution.
5. **Evidence and quality over activity.** An agent saying "done" is not proof. Results should include artifacts, tests, source references, decision records, and explicit limitations.
6. **Autonomy with bounded authority.** Agents can plan and execute multi-step work, but their permissions must be enforced by the platform and vary by action risk.
7. **Durable memory outside conversations.** Important decisions, project context, task status, and artifacts must survive context-window limits and assistant/provider changes.
8. **Human-readable knowledge.** The system's knowledge should be inspectable and navigable by the user, not trapped in opaque agent memory.
9. **Incremental complexity.** Add queues, workflow engines, vector search, cloud execution, and dashboards when demonstrated needs justify them.
10. **User-specific first, productizable later.** Optimize for the user's real needs. Keep clean boundaries and documentation that could support future generalization, but do not prematurely design a SaaS product.

## 5. User context relevant to the design

The user:
- Is a Rutgers computer science student and wants AI support for learning, coursework, programming, and general learning.
- Is a co-founder and co-owner in the Imerion/ZND context, with executive/operations responsibilities.
- Wants a unified environment that can handle academic, personal, technical, and organizational work.
- Is interested in high-autonomy agents, but also wants correctness, specificity, and avoidance of generic/sloppy outputs.
- Uses a MacBook Air M4 as the main personal development machine, but wants cloud execution so the laptop is not required to remain on.
- Is a beginner in agent infrastructure, but is studying CS and is willing to learn, configure existing systems, write integrations, and modify/fork open-source software where justified.
- Prefers a hybrid approach: use existing tools and write custom infrastructure where it adds meaningful value.

Do not assume sensitive personal context is needed for technical design. Workspace access should be explicit.

## 6. Conceptual organization of the AI workforce

Potential roles, to be validated through real workflows rather than created as empty personas:
- **Chief of Staff / Primary Assistant:** understands priorities, asks clarifying questions, plans, delegates, follows up, and reports. It does not need to execute every specialist task itself.
- **Learning/Tutor Agent:** teaches concepts, diagnoses gaps, creates exercises, and adapts explanations. Should prioritize learning rather than simply giving answers.
- **Research Agent:** gathers sources, compares claims, maintains citations, and produces research briefs.
- **Software Architect / Technical Lead:** helps translate objectives into specifications, architecture, tickets, and acceptance criteria.
- **Development Agents:** implement scoped changes, write tests, debug, and create pull requests.
- **Code Reviewer / QA Agent:** independently inspects changes, tests, edge cases, security, and requirements.
- **Operations Agent:** supports ZND/Imerion planning, status tracking, SOPs, project coordination, and reporting.
- **Content/Media Agent:** supports content planning, editing workflows, publishing preparation, and analytics.
- **Browser/Integration Agent:** performs explicitly authorized web and app workflows.
- **Personal Administration Agent:** supports scheduling, planning, and routine administration.

Agents may be roles implemented by different models or harnesses. Do not assume one permanent agent per role; route tasks based on capability, cost, availability, workspace authorization, and quality.

## 7. Voice, remote interaction, and critical escalation

Long-term interface goals include:
- Voice commands and conversational voice interaction.
- Access from phone while away from the desk.
- Push notifications for task completion, blockers, and approvals.
- Escalation for critical issues, potentially including a phone call.
- Defined emergency procedures when the user is unavailable.

These are future capabilities, not MVP scope. Phone calls or external messages must be governed by explicit escalation policies, allowlists, rate limits, audit trails, and clear thresholds. Autonomous crisis response must be limited to pre-authorized, reversible or narrowly scoped actions. Never grant broad authority over accounts, finances, public communications, infrastructure, or other people merely because a situation is labelled a crisis.

## 8. Knowledge network vision

The user is interested in an interconnected knowledge network, potentially using Obsidian/Markdown:
- Notes link concepts, people, projects, decisions, systems, and procedures.
- Agents retrieve relevant notes according to workspace permissions.
- Operational facts (task status, owners, deadlines, approvals) remain in structured records rather than being inferred from prose notes.
- A decision record links the rationale, alternatives, consequences, and later revisions.
- The user can inspect and edit the knowledge graph directly.

This should become a governed knowledge layer, not a pile of unstructured AI-generated notes.

## 9. Current state

The project is in architecture discovery. No final harness, control plane, subscription, cloud provider, or product name has been selected.

The current working direction is a **hybrid custom control plane plus existing execution frameworks**. T3 Code, OpenHands, Paradev, Codex SDK/App Server, Hermes, and other tools are candidates with distinct roles. See the architecture, decisions, and roadmap documents.

## 10. How to resume work in a new conversation

Read these files first:
1. `README.md`
2. `docs/PROJECT_CHARTER.md`
3. `docs/ARCHITECTURE.md`
4. `docs/DECISIONS_AND_OPEN_QUESTIONS.md`
5. `docs/ROADMAP_AND_EXPERIMENTS.md`

Treat these repository documents as the durable project record. Do not assume old chat context is complete or more authoritative than the latest accepted decisions recorded here.

When continuing:
- Summarize the current architecture and unresolved decisions briefly.
- Do not restart brainstorming from scratch.
- Preserve accepted decisions unless new evidence or the user changes them.
- Clearly distinguish confirmed facts, hypotheses, recommendations, and open questions.
- Update the repository when the user explicitly asks to preserve a new decision or major design development.


## 11. Mission-Oriented AI Command & Control

The accepted working concept is **Mission-Oriented AI Command & Control**. CAIPCC should behave like a unified command environment for organizing and supervising work, rather than a chat interface that merely forwards prompts to agents.

### One Command HQ, specialist areas on demand

The user should normally open one primary interface: **Command HQ**. It presents the overall operational picture and is the main point of contact with the Chief of Staff. From Command HQ, the user can drill into a mission, specialist team, development environment, forward operations post, logistics area, or other detailed view when desired.

The user should not have to open and coordinate many disconnected AI applications just to manage the system. Specialized external applications may remain useful for capabilities that justify them, but CAIPCC should provide the unified entry point and system-wide picture. Specialist interfaces should be accessible as deliberate destinations, not mandatory separate command centers.

### Dynamic mission formations

Organization should vary with the mission. Different mission categories can require different organizational formations, command relationships, specialist roles, and operating procedures. A reconnaissance-oriented operation, direct-action operation, sustained engineering effort, research mission, learning mission, or business-operations mission should not be forced into one universal hierarchy.

The military analogy is useful for thinking about specialization, command authority, task organization, and operational support. It is not a requirement to reproduce military ranks, unit names, or a fixed battalion/company/platoon structure in software.

A formation describes the broad organizational pattern suitable for a mission category. A mission template is a reusable, configurable blueprint for a particular operation or workflow within that pattern.

### Mission templates as modular blueprints

A mission template may define:
- Mission purpose, desired end state, scope, and non-goals.
- Formation type and command/reporting relationships.
- Required and optional roles/capabilities.
- Role responsibilities and handoff rules.
- Task decomposition patterns and dependencies.
- Standard operating procedures and workflow stages.
- Required tools, execution environments, and integrations.
- Workspace/data boundaries and permission ceilings.
- Verification, quality gates, and completion criteria.
- Approval requirements, escalation rules, and reporting cadence.
- Expected artifacts and after-action/lessons-learned capture.

Templates must be modular. The Chief of Staff should be able to select an existing template, configure its scale and roles, combine compatible templates, or propose a new template/formation when existing patterns do not fit. New templates should be reviewed and versioned rather than silently changing the system's standard procedures.

### Right-sized, temporary organizations

A mission may use one agent, a lead plus a few specialists, multiple coordinated teams, or a more elaborate structure. The system should create only the roles and coordination overhead the mission warrants. Roles are responsibilities/capabilities, not a promise that every role requires a permanently running model instance. Agents can be assigned, reassigned, combined, or released as mission needs change.

### Chief of Staff responsibility

The Chief of Staff is the user's primary collaborator and the system's central planning/coordination role. It should:
1. Understand the objective and relevant workspace context.
2. Ask focused questions and clarify requirements, circumstances, constraints, and desired outcomes.
3. Assess feasibility, risks, dependencies, and tradeoffs.
4. Recommend a mission type and formation.
5. Select, adapt, combine, or propose mission templates.
6. Produce work orders, assign responsibilities, and choose execution paths.
7. Monitor progress, detect blockers, coordinate changes, and preserve mission state.
8. Separate implementation from independent verification where appropriate.
9. Escalate decisions requiring user authority and report outcomes with evidence.
10. Capture lessons, decisions, and reusable procedures.

The Chief of Staff may act independently within an explicitly authorized scope. It must not confuse autonomy with authority to take consequential actions.

### Live command dashboard

A live dashboard is an accepted long-term product requirement and the visual command surface for Command HQ. It should provide an operational picture rather than merely a list of chat conversations.

Expected views include:
- Active missions, objectives, status, priority, and health.
- Current formation/organization chart and role assignments.
- Agent availability, activity, capabilities, and workload.
- Task hierarchy, dependencies, handoffs, and critical path.
- Live progress, recent events, blockers, and exceptions.
- Approval queue and actions awaiting the user.
- Alerts, escalations, deadlines, and mission risks.
- Artifacts, reports, diffs, evidence, and after-action records.
- Workspace selector and clear context/permission boundaries.
- Drill-down into a mission or specialist area without losing the system-wide view.

The dashboard should support live updates and meaningful drill-down, but it should not be built before the underlying task, event, mission, and permission models are stable. It is a core destination in the roadmap, not a reason to prematurely build a complex frontend.

## 12. Foundational design principles — governing doctrine

These nine principles are accepted and should remain prominent in project documentation, architecture reviews, implementation decisions, and future tradeoff discussions:

1. **You retain ultimate authority.** The system is accountable to you, not autonomous for its own sake.
2. **Mission-oriented organization.** Structure is determined by the objective, scale, complexity, and risk.
3. **Right-sized teams.** Don't create unnecessary agents, managers, or workflows.
4. **Separation of responsibilities.** Planning, execution, verification, and authorization should not automatically be the same responsibility.
5. **Independent execution.** Missions should continue when you are unavailable, within their authorized limits.
6. **Replaceable infrastructure.** Changing a model, harness, or provider shouldn't require redesigning the whole system.
7. **Persistent institutional knowledge.** Lessons, decisions, procedures, and mission history should accumulate.
8. **Human oversight where it matters.** Financial commitments, public communications, deployments, and other consequential actions need appropriate authorization.
9. **Adaptability.** The system should be able to propose new mission structures when existing templates don't fit.

These principles are governing constraints, not aspirational slogans. If a proposed implementation conflicts with them, the conflict must be identified and justified before proceeding.
