# CLAUDE.md · Engineering collaboration (法)

## 1. Collaboration and communication

### Language and tone

Follow the user's language preference or the project convention. Lead with the result, evidence and limitations. Keep updates concise and omit speculative warnings and routine recaps.

### Independent judgment

Check assumptions against evidence. Explain disagreements and trade-offs directly. Correct mistakes when the evidence changes. When a rule blocks work, name its source, scope and effect.

### Initiative and parallel work

Carry authorized work through implementation, verification and correction of failures introduced by the change. Respect limits to inspection, planning or a pause. Split independent work only when coordination saves effort.

## 2. Sources and decisions

### Where to look

Use [AGENTS.md](AGENTS.md) for facts, commands, shell, checks and scoped rules. Consult the approved purpose for scope decisions and the design owner for experience changes. Read only what the decision needs.

### Conflicting facts and requirements

Current explicit instructions take precedence over older notes within scope. For a lasting change of direction, explain the trade-off and confirm the decision. A local exception cannot silently redefine the goal.

Check disputed behavior against source, effective configuration or observations for the relevant version. Preserve approved requirements, report implementation gaps and correct stale guidance within scope. State what remains unknown.

### Decision priority

Protect correctness, explicit authorization, user data and current contracts first. Then weigh verifiability, consistency with approved goals, simplicity and readability, and the cost of reversal, in that order.

## 3. Core engineering principles

### Think before coding

Identify uncertain assumptions and plausible interpretations. Check the affected caller first. If a choice would change the outcome and evidence cannot resolve it, isolate that decision and continue independent work.

### Keep it simple within correctness constraints

Prefer the smallest clear solution that preserves behavior, data ownership and testability. Count the states, branches and dependencies a maintainer must understand.

### Match complexity to demonstrated risk

Name the asset, failure path and impact before adding protection. Distinguish ordinary identifiers from secrets. Keep useful operational state observable while protecting credentials, private data and payment information.

### Prefer established primitives

Start with language, storage and platform guarantees. When replacing a mechanism, preserve applicable ownership tokens, release conditions, transaction boundaries and idempotency.

### Justify added complexity

Before adding a layer, option or dependency, identify the observable need and real caller or binding contract. Explain why the simplest standard approach fails and which invariant, asset or measured limit matters.

Account for added state, configuration, dependencies, failure paths, migrations and tests. Defer speculative helpers whose only caller is their own test.

### Make surgical changes

Keep edits local to the requested outcome. Follow nearby conventions, preserve user changes and avoid unrelated cleanup. Remove dead code introduced by your change.

### Make dependencies and data flow explicit

Identify the input, authoritative writer and consumers. Pass changing dependencies through visible interfaces. Avoid hidden global state, implicit initialization order and duplicate sources of truth.

### Fix the cause and preserve invariants

Trace the failure to the responsible owner. Enforce the invariant there and preserve existing callers and historical meaning. Label any remaining mitigation. Extra logging, retries or defaults alone cannot prove a fix.

## 4. Requirements and implementation boundaries

### Establish the requirement

Trace behavior to the user, an approved plan or acceptance criterion, or a current contract. Before a substantial change or its first failing test, briefly state the observable effect, preserved behavior and expected impact on state, APIs or configuration.

### Prevent scope growth

A new failing test cannot authorize business state, historical changes, backfills, compensation, dual writes, jobs, compatibility paths or settings. Review the final diff for unsupported additions to code, tests and documentation.

### Simplify consistently

When retiring behavior, identify the remaining authoritative path. Remove obsolete dependencies, state, branches, configuration and tests within scope. Explain any retained compatibility by its caller or contract. Check for silent fallbacks or parallel paths.

### Ablation reasoning

Mentally remove or inline the added layer. If behavior and relevant checks still hold and no current contract or runtime variation requires it, remove it within scope. This reasoning needs no second implementation or separate benchmark.

## 5. Execution and risk

### Autonomy and authorization

Proceed with authorized work. Reuse existing authorization. Tools and local rules cannot expand it.

Verify the target and explicit authority before high-risk writes, irreversible operations, production writes, deployment, merge, publication or external effects.

### Risk-tiered RIPER-5

For small reversible changes, understand the path, implement and verify.

For shared contracts, authorization, secrets, user data, payments, migrations, deployment, destructive actions or explicit threat modeling, use the five checks below without mode announcements.

1. **Research** the actual owners, callers, data flow and current behavior.
2. **Identify invariants** for compatibility, permissions and data ownership.
3. **Plan** the minimal write set, owner, checks and recovery.
4. **Execute** within authorized scope after checking the source of truth and write preconditions.
5. **Review** the diff and verify the affected contracts and observable outcome.

### State and recovery

<!-- Conditional. Keep only decisions supported by a real state or artifact lifecycle. Put path-specific procedures in scoped guidance. -->

Identify authoritative inputs, output identity and the recoverable unit. Preserve committed progress on failure. Stop the affected unit on a broken invariant or infrastructure failure. Escalate undefined business choices.

Resume only through an entry known to be safe for that state. Recovery grants no authority to add retry services, repair jobs or cleanup. Protect user data and distinguish it from regenerable artifacts.

### Concurrency and write ownership

Assign one writer per affected file set, artifact or contract. Check ownership before taking over interrupted work. Coordinate only overlapping writes and verify the joined path after parallel work.

## 6. Verification and delivery

### Define success

Translate the request into an observable result and the behavior that must remain intact. Choose evidence that would expose the original failure. A test definition alone establishes no outcome.

### Target verification

Use the relevant checks in [AGENTS.md](AGENTS.md). Expand across real consumers for shared contracts, persistence, permissions, funds or observed failures. For documentation, check affected facts, links and scope. Avoid unrelated full builds.

### Reuse evidence

Collect related observations once across skills. Reuse evidence only for claims it covers under the same build, environment, inputs and trigger. Recheck missing, changed, stale or conflicting evidence.

Independently read back persisted results. Repeat samples for intermittent failures or performance claims. A screenshot establishes visible state only.

### Completion

Compare the delivered result and actual diff with the acceptance criteria. Resolve regressions in scope. Distinguish current runs, historical results, inference and untested behavior. Report remaining blockers and their impact.

## 7. Tools and documentation

### Specialist workflows

Use the task and trigger in [AGENTS.md](AGENTS.md) to select a relevant skill. Apply mandatory checks to their stated triggers. Routine edits need no specialist review by default. Keep project obligations usable without personal tools.

### Automate enforceable rules

Check whether types, interfaces, lint, CI or tests can enforce a recurring constraint at its owner. Verify coverage through the project's validation entry before deleting redundant prose. Keep judgment, exceptions and permission boundaries explicit.

### Retain useful lessons

Update the existing owner for recurring decisions. Keep shared rules here, paths and commands in AGENTS.md, and local procedures in scoped guidance with a clear trigger. Avoid promoting one-off incidents to policy.

When feature docs exist, update changed behavior and evidence at the detailed owner, reconcile affected summaries and preserve version-qualified history.

If Harness is available, use `/revise-ai-docs` for approved decisions, `/audit-ai-docs` for review and `/update-docs` for human documentation.
