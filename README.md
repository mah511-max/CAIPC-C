# CAIPCC

**Custom AI Personal Command and Control** — working project concept and repository label.

CAIPCC is a proposed personal AI command-and-control environment for coordinating agents across learning, software development, research, personal work, and organizational operations.

The project is in architecture discovery. The name is provisional; "NEXUS" was only a conversational codename, not an existing product or final brand.

## Current architectural direction

Build a **custom control plane around existing execution frameworks**.

CAIPCC should own workspaces, task records, agent registry, permissions, orchestration, memory organization, approvals, and audit history. Existing systems such as T3 Code, Paradev, OpenHands, Codex, Claude Code, and Hermes can provide specialized interfaces or execution runtimes.

Do not build a complete custom agent harness at the outset. Do not make any one coding manager the permanent source of truth.

## Start here

- [Project charter and durable context](docs/PROJECT_CHARTER.md)
- [Architecture and technical specification](docs/ARCHITECTURE.md)
- [Decisions and open questions](docs/DECISIONS_AND_OPEN_QUESTIONS.md)
- [Roadmap and experiments](docs/ROADMAP_AND_EXPERIMENTS.md)

## Working principles

- One unified environment; separate workspaces and permissions.
- Custom coordination and governance; reuse mature execution systems.
- Replaceable agents and providers.
- Specific task briefs and acceptance criteria to avoid low-quality generic output.
- Durable operational memory outside chat context.
- Human-readable linked knowledge, potentially with Obsidian.
- High autonomy with action-based limits, approvals, and audit.
- Remote/cloud execution so the Mac does not have to remain on.
- Personal system first; possible productization only after it works.

## Status

No final product name, primary assistant, coding manager, cloud provider, or subscription has been selected. See the decisions document for current recommendations and unresolved questions.
