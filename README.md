# CAIPCC

**Custom AI Personal Command and Control** — working project concept and repository label.

CAIPCC is a personal AI command-and-control environment for coordinating agents across learning, software development, research, personal work, and organizational operations.

The project name is provisional; "NEXUS" was only a conversational codename, not an existing product or final brand.

## Current architectural direction

Build a **custom control plane around existing execution frameworks**.

CAIPCC owns workspaces, task records, agent registry, permissions, orchestration, memory organization, approvals, and audit history. Existing systems such as T3 Code, Paradev, OpenHands, Codex, Claude Code, and Hermes can provide specialized interfaces or execution runtimes.

Do not build a complete custom agent harness at the outset. Do not make any one coding manager the permanent source of truth.

## Start here

- [Project charter and durable context](docs/PROJECT_CHARTER.md)
- [Architecture and technical specification](docs/ARCHITECTURE.md)
- [Decisions and open questions](docs/DECISIONS_AND_OPEN_QUESTIONS.md)
- [Roadmap and experiments](docs/ROADMAP_AND_EXPERIMENTS.md)
- [Immediate implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Execution adapter bake-off](docs/EXECUTION_ADAPTER_BAKEOFF.md)
- [KAID — Knowledge and Intelligence Directorate](docs/KAID_KNOWLEDGE_AND_INTELLIGENCE.md)
- [Personal account continuity migration](docs/ACCOUNT_CONTINUITY_MIGRATION.md)
- [First mission candidates](docs/FIRST_MISSION_CANDIDATES.md)

## Foundational design principles

These are the project's governing principles and should guide architecture, implementation, and future tradeoffs:

1. **You retain ultimate authority.** The system is accountable to you, not autonomous for its own sake.
2. **Mission-oriented organization.** Structure is determined by the objective, scale, complexity, and risk.
3. **Right-sized teams.** Don't create unnecessary agents, managers, or workflows.
4. **Separation of responsibilities.** Planning, execution, verification, and authorization should not automatically be the same responsibility.
5. **Independent execution.** Missions should continue when you are unavailable, within their authorized limits.
6. **Replaceable infrastructure.** Changing a model, harness, or provider shouldn't require redesigning the whole system.
7. **Persistent institutional knowledge.** Lessons, decisions, procedures, and mission history should accumulate.
8. **Human oversight where it matters.** Financial commitments, public communications, deployments, and other consequential actions need appropriate authorization.
9. **Adaptability.** The system should be able to propose new mission structures when existing templates don't fit.

## Mission-oriented command model

CAIPCC is a **Mission-Oriented AI Command & Control** environment. One primary Command HQ is the normal user interface. From it, the user can inspect and enter specialist mission views, development workspaces, forward operations views, logistics, or other functional areas when useful. Separate specialist products may still be opened when their capabilities justify it, but the user should not have to operate a collection of disconnected AI apps.

Mission organization is dynamic. Different mission types may need fundamentally different formations, not merely different agents in an identical hierarchy. Mission templates are modular blueprints that can be selected, combined, customized, or proposed when a new structure is needed. The military analogy is a design aid for specialization and command relationships, not a literal software hierarchy.

## Current working architecture

- One primary Command HQ/interface; specialist views are available on demand.
- CAIPCC owns cross-domain task state, workspaces, permissions, coordination, approvals, and audit.
- KAID provides the persistent, provenance-aware knowledge and intelligence capability across approved sources and workspaces.
- A Chief of Staff collaborates with the user to clarify objectives, design missions, organize teams, and supervise execution.
- Mission-specific formations and templates determine roles, reporting, workflows, tools, and approval boundaries.
- Execution can be manager-mediated (e.g. T3/Paradev) or direct (e.g. Codex App Server/SDK, OpenHands), or a hybrid.
- Existing models, runtimes, and execution systems remain replaceable.
- A live command dashboard is a core interface requirement: missions, formations, agents, dependencies, progress, blockers, approvals, alerts, and artifacts.

## Implementation status — 2026-12-31

The repository now contains the first TypeScript source scaffold:
- Provider-neutral execution contracts and normalized events.
- Initial Codex TypeScript SDK adapter.
- Disposable-workspace Codex smoke test.
- TypeScript compiler configuration and package scripts.

This is committed source and the GitHub Actions TypeScript type-check now passes. The Codex smoke test has not yet been run against a signed-in user environment; do that locally before treating the adapter as operational.

The initial stack is **TypeScript-first modular monolith** (Node.js backend + TypeScript web UI), PostgreSQL for operational state, and Docker Compose for local development. Add Python workers only when a specific Python-native capability justifies another runtime. Language choice is for maintainability and ecosystem fit, not model readability.

## Current priorities

1. Run the TypeScript check and Codex smoke test locally.
2. Fix integration issues and persist provider thread IDs in CAIPCC state.
3. Run the same execution tests against Codex App Server and OpenHands Agent Server.
4. Prototype the Chief of Staff runtime behind a narrow CAIPCC tool interface.
5. Build the first Command HQ mission view.
6. Establish KAID's minimum viable knowledge model and secure ingestion boundaries in parallel, without blocking Command HQ or execution work.
7. Pilot a bounded ZND research/monitoring workflow.

See [Immediate Implementation Plan](docs/IMPLEMENTATION_PLAN.md).
