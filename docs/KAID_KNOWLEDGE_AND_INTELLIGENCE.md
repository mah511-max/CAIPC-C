# KAID — Knowledge and Intelligence Directorate

> Status: architectural direction; implementation is deliberately staged.
> Scope: a core CAIPCC capability, not a prerequisite or gate for the first operational Command HQ.

## 1. Mission

KAID is the persistent knowledge, context, and intelligence capability of CAIPCC. It turns authorized information from the user's digital environment into a durable, traceable, useful understanding that can support the Chief of Staff and mission teams.

The goal is broader than importing ChatGPT conversations or creating an Obsidian vault. KAID should help CAIPCC understand relevant history, projects, decisions, preferences, working patterns, relationships, and changes over time—while keeping the source material, derived knowledge, and permissions under CAIPCC governance.

KAID is not a single model's memory. Its records must remain usable when models, agent runtimes, interfaces, or providers change.

## 2. Design decision: optimize the knowledge architecture, not the note-taking brand

Obsidian is a candidate interface, not a foundational dependency. The preferred direction is a layered, portable design:

1. **Original source archive:** immutable or versioned source material, kept in private storage with access controls.
2. **Canonical knowledge records:** structured, provenance-aware records in PostgreSQL, with portable Markdown/JSON exports where useful.
3. **Human-readable knowledge workspace:** Markdown files and optionally Obsidian, giving the user inspectable, editable views.
4. **Search and retrieval:** metadata, full-text search, and later semantic/vector retrieval when measured needs justify it.
5. **Relationship and temporal layer:** explicit links between people, projects, decisions, events, claims, and sources; add graph-specific infrastructure only if relational queries become insufficient.
6. **AI synthesis and maintenance:** models and agents extract, reconcile, summarize, and propose updates, but do not silently turn guesses into facts.

Do not begin with a complex graph database, vector platform, or a large collection of knowledge tools. Start with PostgreSQL, portable files, explicit provenance, and good retrieval. Add infrastructure only after a concrete workload demonstrates a benefit.

## 3. Knowledge record and provenance model

A knowledge item should be more than a sentence in a note. It should carry enough metadata to assess where it came from and whether it remains valid.

Candidate record fields:
- Stable ID and record type: fact, preference, project, decision, event, relationship, procedure, open loop, or hypothesis.
- Claim/content and normalized subject/predicate/object where appropriate.
- Source reference(s), source account/workspace, and source location or conversation ID.
- Origin classification: explicitly user-stated, observed, agent-inferred, or externally sourced.
- Confidence and evidence strength, with a short rationale.
- First observed, last confirmed, effective-from, and superseded/expired timestamps where applicable.
- Workspace and sensitivity classification.
- Visibility and use policy: which roles/agents may retrieve it, for what purpose.
- Status: proposed, verified, disputed, stale, superseded, or rejected.
- Links to related records and decisions.

Important rules:
- User statements and observed behavior are not interchangeable.
- An assistant's past assertion is not proof that the user said or did something.
- Repeated evidence can increase confidence, but repetition caused by copied summaries should not be counted as independent evidence.
- Preserve conflicting accounts and chronology; do not flatten evolution into a timeless profile.
- Current user corrections supersede older assumptions, while preserving the history where useful.
- Sensitive material receives stricter access and retention treatment; do not ingest everything merely because a connector makes it technically available.

## 4. Sources and ingestion

Potential sources, enabled individually and only with explicit authorization:
- ChatGPT exports from accounts the user controls.
- User-selected local folders and files.
- GitHub repositories, issues, pull requests, and project history.
- Obsidian/Markdown notes.
- Approved Discord servers/channels and other messaging sources.
- Browser pages and connected applications.
- Future calendar, email, and other systems where an integration is justified.

Ingestion should be connector-based and incremental:
1. Register the source and its owner/workspace.
2. Define exactly which locations and data classes may be read.
3. Acquire data through official exports, documented APIs, or supported connectors where possible.
4. Preserve source identifiers, timestamps, and original content references.
5. Parse and index without modifying the source.
6. Extract candidate claims and relationships.
7. Run deduplication, temporal reconciliation, contradiction checks, and provenance validation.
8. Store proposed knowledge updates for review or policy-governed acceptance.
9. Record ingestion status, errors, and audit events.

Prefer official exports and supported APIs over brittle UI scraping. Browser/computer use is a fallback for user-authorized tasks, not a blanket entitlement to inspect every logged-in account. The system must not bypass access controls or service restrictions.

## 5. Retrieval and context delivery

KAID should not dump a user's entire history into every agent prompt. It should provide a scoped context package based on:
- Mission objective and task.
- Workspace and data classification.
- Agent identity, role, and permission ceiling.
- Relevance, recency, confidence, and source quality.
- Explicit context references selected by the user or Chief of Staff.

Every material knowledge item delivered to an agent should retain a source reference and, where practical, a short evidence excerpt. Agents should be able to distinguish confirmed facts, user preferences, historical facts, inferences, and unresolved conflicts.

Retrieval must enforce authorization before content is returned—not merely tell the model not to reveal content after retrieval. Cross-workspace context requires an explicit policy decision and auditable authorization.

## 6. Security and trust architecture

KAID and the broader CAIPCC system must follow defense in depth. Broad access is a capability to be carefully brokered, not a default property of every agent.

### Least privilege and scoped grants
- Default deny.
- Grant access to a specific agent or mission, workspace, resource, operation, and time window.
- Separate read, analyze, organize/write, execute, and authorize capabilities.
- Prefer read-only access for research and reconstruction.
- Use just-in-time grants for elevated or temporary access.
- Expire grants automatically and support immediate revocation.
- Never infer permission to access one account or workspace from access to another.

### Credential and session protection
- Never store raw passwords, session cookies, or API secrets in prompts, Markdown notes, source control, or ordinary agent memory.
- Use an OS keychain or dedicated secret manager, with references passed to narrowly scoped adapters.
- Prefer OAuth scopes, short-lived tokens, and per-integration credentials.
- Keep secrets out of logs, traces, artifacts, crash reports, and model context.
- Do not expose a user's full browser profile or authenticated session to arbitrary agents by default.

### Execution isolation
- Run agent work in isolated workspaces, containers, or managed sandboxes according to risk.
- Separate the control plane from execution environments.
- Restrict filesystem mounts, network egress, process execution, and inter-workspace access.
- Treat downloaded files, web pages, repository content, and messages as untrusted data.
- Defend against prompt injection: source content must never be allowed to redefine system policy, grant permissions, or authorize actions.
- Use allowlisted tools and destinations for sensitive missions.

### Governance and audit
- Enforce policy in CAIPCC services/adapters, not only in natural-language prompts.
- Record the principal, agent, mission, resource, action, authorization basis, result, and timestamp for access and mutations.
- Keep append-only or tamper-evident audit history where feasible.
- Separate planning, execution, verification, and authorization for consequential actions.
- Require human approval for public communications, spending, security/account changes, destructive operations, production deployments, and other high-impact actions unless the user explicitly establishes a bounded delegated policy.
- Provide a kill switch to pause agents, revoke grants, and stop active executions.
- Define retention, deletion, backup, and recovery policies for source archives and derived knowledge.

### Security validation
Before enabling broad integrations, test:
- Cross-workspace access denial.
- Expired and revoked grants.
- Prompt-injection resistance.
- Secret leakage into prompts/logs/artifacts.
- Tool and network allowlist enforcement.
- Agent compromise containment.
- Audit completeness and recovery.
- Backup confidentiality and restore procedures.

No design can mathematically guarantee perfect security. The goal is a defensible, testable risk model with layered controls, narrow permissions, monitoring, and recoverability.

## 7. KAID organizational capability

KAID is a functional directorate within CAIPCC, not necessarily a permanently running hierarchy of agents. It may assemble a small or large formation depending on the mission.

Potential capabilities:
- Archive intake and source preservation.
- Domain/project history reconstruction.
- Research and source verification.
- Knowledge architecture and relationship mapping.
- Temporal and contradiction auditing.
- Working-style and preference analysis.
- Retrieval/context packaging.
- Knowledge quality assurance and maintenance.

For a small task, one agent may perform several roles. For a large multi-account migration, roles can be separated for independent analysis and verification. The Chief of Staff coordinates priorities and resolves scope; the user retains authority over access and material knowledge decisions.

## 8. Relationship to the ChatGPT account migration

The account migration described in [ACCOUNT_CONTINUITY_MIGRATION.md](ACCOUNT_CONTINUITY_MIGRATION.md) is the first major KAID ingestion mission, not the entire KAID system.

It should:
- Preserve each account export as a separate source.
- Reconstruct projects and history across accounts.
- Track contradictions and changes over time.
- Produce a reviewed continuity package for the selected destination account.
- Test whether the destination account can resume representative work.
- Keep canonical knowledge in CAIPCC so the process is repeatable and provider-neutral.

Raw exports and private records must remain outside the public GitHub repository. GitHub stores schemas, code, documentation, and non-sensitive fixtures—not the user's personal archive.

## 9. Staged implementation — do not block CAIPCC

KAID develops in parallel with the core command system. It must not delay the first working execution adapter, Command HQ, or a bounded mission.

### KAID-0: security and data contracts
- Define source, knowledge-item, provenance, access-grant, and audit-event contracts.
- Define workspace and sensitivity boundaries.
- Establish private storage and secret-handling rules.
- Build synthetic test fixtures only.

### KAID-1: useful minimum knowledge service
- PostgreSQL-backed source registry and knowledge records.
- Markdown export/import for human inspection.
- Basic full-text search and scoped retrieval.
- Explicit versus inferred claim labeling.
- Provenance links and audit events.

### KAID-2: first historical reconstruction
- Ingest the user's CAIPCC project history and selected ChatGPT exports.
- Reconstruct project decisions and current state.
- Produce a reviewable continuity package.
- Run destination-account continuity tests.

### KAID-3: additional authorized connectors
- Add GitHub, local file, Obsidian/Markdown, and other connectors one at a time.
- Start read-only and narrow.
- Validate authorization, audit, revocation, and prompt-injection boundaries before expanding scope.

### KAID-4: continuous knowledge operations
- Incremental ingestion and change detection.
- Staleness and contradiction review.
- User correction workflow.
- Context delivery to mission teams.
- Optional semantic retrieval or graph tooling based on measured need.

## 10. Acceptance criteria

KAID's first useful release should demonstrate:
- Source records remain traceable to original material.
- Explicit user statements are distinguishable from agent inference.
- Old and current information can coexist without silently overwriting history.
- Retrieval is workspace-scoped and permission-checked before content delivery.
- Revoked access is denied.
- Agents receive only mission-relevant context.
- Sensitive source data is absent from the public repository and ordinary logs.
- The user can inspect, correct, export, and delete eligible derived records.
- A model/runtime can be replaced without losing the knowledge base.

The long-term goal is continuity and useful intelligence—not indiscriminate surveillance or maximum data collection.
