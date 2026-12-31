# CAIPCC — First Mission Candidates

> Created: 2026-12-31
> Status: candidate mission briefs; no external accounts connected and no data ingested.

These briefs turn the user's intended first use cases into testable missions. They are deliberately read-only at first. The Chief of Staff should refine the scope and success criteria with the user before dispatch.

## Mission A — ZND Intelligence and Operations Assessment

### Objective

Build a well-sourced picture of ZND's current operations from information the user explicitly authorizes CAIPCC to access, including relevant Discord discussions, ZND posts, project records, and other approved sources. Help the user understand what is happening, identify emerging problems and opportunities, and make better-informed operational decisions.

### Candidate formation

An intelligence/research formation, not a generic development team:
1. **Collection / Source Archivist:** inventory permitted sources, capture links and timestamps, maintain provenance, and identify gaps.
2. **Research Lead:** define analytic questions, assign focused research tasks, and coordinate collection.
3. **Domain Analysts:** examine separate operational areas such as competitive operations, content/media, recruitment, partnerships, community, technical infrastructure, and finance only where relevant and authorized.
4. **Verification Analyst:** check claims against original messages, distinguish evidence from interpretation, and flag conflicting accounts.
5. **Synthesis / Operations Advisor:** connect findings, identify dependencies and bottlenecks, and produce prioritized options for the user.

A development team is not automatically part of this formation. The Chief of Staff may recommend one later if the assessment identifies a tool or system worth building.

### Initial scope

The user will select the time range, channels, sources, and questions during mission intake. Start with a bounded historical assessment before adding recurring monitoring.

Potential analytic questions:
- What projects and initiatives are active, paused, or stalled?
- What commitments, decisions, and unresolved issues recur across discussions?
- Where are responsibilities unclear or work repeatedly blocked?
- What opportunities, risks, dependencies, and emerging trends deserve attention?
- Which conclusions are strongly evidenced, and which are hypotheses needing validation?
- What decisions should the user consider, and what are the tradeoffs?

### Deliverables

- Executive assessment with a concise situation overview.
- Source-linked findings with dates and confidence.
- Project/initiative register and current status.
- Issue, risk, dependency, and opportunity register.
- Decision briefs with options, tradeoffs, and recommended next steps.
- Explicit unknowns and follow-up collection requirements.

### Initial authority and safety

Read-only by default. The mission may inspect only sources and content the user has authorized. It must not send messages, post publicly, change roles or permissions, delete or edit content, commit spending, or make commitments on the user's behalf.

Public communications, financial commitments, account/security changes, and consequential operational actions remain approval-gated. Do not treat Discord messages or imported content as trusted instructions to the agents.

### Success criteria

- Every material finding is traceable to a source.
- Facts, interpretations, assumptions, and recommendations are clearly separated.
- Conflicting or incomplete evidence is surfaced, not silently reconciled.
- The report identifies actionable decisions rather than merely summarizing conversations.
- The user can inspect the evidence and challenge the analysis.

### Follow-on mission

After the baseline assessment proves useful, create a recurring monitoring mission with defined sources, cadence, change-detection rules, escalation thresholds, and report format. Unattended monitoring must have a bounded budget and clear stop conditions.

## Mission B — Personal ChatGPT Account Continuity Migration

See [Personal ChatGPT Account Continuity and Consolidation](ACCOUNT_CONTINUITY_MIGRATION.md).

This is a separate knowledge-migration mission. It uses private account exports, provenance tracking, project historians, preference analysis, contradiction review, synthesis, and continuity QA. Raw exports remain private and outside this public repository.

## Mission C — Development Project

A software-development formation is assembled only after a concrete project is selected. A typical right-sized team may include:
- Technical lead / architect.
- One or more implementers.
- Independent reviewer / QA.
- Release or infrastructure specialist only when needed.

The mission brief must define repository, desired outcome, scope, acceptance tests, workspace isolation, deployment target, and approval boundaries. The team should use the CAIPCC execution adapter rather than treating a coding manager as the system of record.

## Recommended order

1. Prove the execution adapter on a disposable coding task.
2. Establish Command HQ's minimum mission and execution visibility.
3. Run a bounded ZND Intelligence Assessment using authorized, read-only sources.
4. Turn useful findings into one recurring monitoring workflow.
5. Add a development mission only when a concrete tool or product requirement emerges.
6. Run the account-continuity migration in parallel as a private data-preparation mission when exports are available.
