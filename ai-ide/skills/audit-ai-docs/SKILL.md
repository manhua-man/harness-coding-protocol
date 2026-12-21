---
name: audit-ai-docs
description: Audit project facts, collaboration rules, direction, design and feature catalogs. Report conflicts and apply only individually approved documentation changes.
allowed-tools: Read, Glob, Grep, Write, Edit
---

# Audit AI Docs

Audit the target project workspace. Maintain **structured entry documentation** so every AI tool reading it gets a consistent stack.

Use **事** for facts and **法** for working rules. Check **愿** for purpose and **设** for experience when applicable. Evaluate the roles independently. Missing optional files alone are never a defect.

**This skill edits target-repo entry Markdown, identified purpose sections and scoped feature documentation only after a quality report and explicit user approval.** An in-scope entry can be inspected for a read-only report without gaining permission to modify it. Files created by a confirmed `/harness-init` run may still be untracked and remain eligible for approved edits. Exclude unrelated files and preserve unknown untracked content unless the user names it. Update an existing owner before creating a new one.

## Layer model

Use the [entry coverage questions](../harness-init/SKILL.md#entry-coverage) to assess decisions, independent of heading count, file length or which host opened the project. A reader starting at either core entry should be able to reach the applicable constraints, facts and checks. Inspect the relevant links only. Do not run initialization.

| Tier | Role | Typical paths |
|------|------|----------------|
| 1 · Entry routing | What to read first | `.cursor/rules/*.mdc` |
| 2 · 法 + 事 | Working rules and evidence index | `CLAUDE.md`, `AGENTS.md` |
| On demand · 愿 / 设 | Direction and design, independently | Resolved purpose owner, `DESIGN.md` where applicable |
| 3 · Overrides + human docs | Steering; long-form specs | `steering/*.md` or `.kiro/steering/*.md`, `docs/**` |

**Steering path resolution:** If `.kiro/steering/` exists, use it; else `steering/`. If both exist, audit both; index file may be `project.md` or `README.md` inside that folder.

**Evidence check.** Flag claims that make any AI entry conclusive by itself. Match disputed statements to the right version, configuration and source or observed result. Distinguish stale descriptions from implementation gaps against approved requirements. Preserve valid constraints, identify unverified claims and never treat working code as permission.

## Locale

During maintenance, preserve the language of the affected section by default.

1. **Explicit user locale instruction this session** — hard override; switch language when the user asks.
2. Otherwise preserve each file's existing body locale; new bullets match the file being edited and the target repo's entry-doc language.
3. Do not anglicize a Chinese repo or sinicize an English repo unless the user requests it.

## Workflow

### Phase 1: Discovery & Byte-Sized Inventory

Locate AI-facing files and existing automated enforcement in the **target workspace** (Glob/Read only):

- `AGENTS.md`, `CLAUDE.md`, existing direction owner (including a purpose section or `VISION.md`), the resolved design guidance (including scoped sections and token sources), `.claude.local.md`
- `.cursor/rules/*.mdc`, `.cursor/commands/`
- `steering/**/*.md` and/or `.kiro/steering/**/*.md`
- Applicable nested `AGENTS.md` and `CLAUDE.md` files, including monorepo overrides
- Existing feature catalog, detailed feature owners, and current status summary; resolve existing paths before considering new ones
- Candidate skills/commands/agents (verify project discovery or explicit adoption before counting archives or examples as active): `**/SKILL.md`, `.claude/commands/`, `.claude/agents/`, `.claude/workflows/`, `ai-ide/commands/`, `.agents/skills/` (as present)
- Existing automated checks: `tsconfig*.json`, `.eslintrc*`, `biome.json`, `ruff.toml`, CI configs/scripts, and git hook configs

Record each entry's path, role, byte size, inclusion scope, broken links and relevant skill description overlap. Distinguish unconditional loading from path-matched or on-demand loading. File size alone cannot establish which bytes entered a session. Label estimates and unknowns if the host exposes no size or loading evidence.

### Phase 2: Quality assessment

Score each file (adapt claude-md-improver rubric):

- **Vision (愿):** follow the [direction decision](../harness-init/SKILL.md#choose-the-direction-owner). Accept a concise tool purpose or a justified skip. Never deduct for absent optional files or unused template headings. Check duplicate owners, guessed goals, proposals shown as commitments and whether the guidance resolves an actual choice. Flag drift for human review. Do not convert a vision into a test of current implementation or erase it as a code restatement.
- **Facts (事):** trace a representative change from public entry to its responsible module, state owner and validation command. Check working directory, manifests, defaults vs overrides, scoped rules and the actual trigger for each gate. Keep native commands at the relevant checks.
- **[AI Assistant Tool Index](../../../templates/AGENTS.md#ai-assistant-tool-index):** Can a reader find the project skill or slash command, a useful optional external skill and the relevant producer, consumer or upstream reference where supported? Flag missing evidenced routes, archived skills presented as active, unscoped recommendations and repeated command lists. Preserve equivalent labels and useful pointers to archives when removing copied text. A different host catalog alone does not invalidate a recommendation.
- **Protocol (法):** apply the [protocol coverage check](../harness-init/SKILL.md#protocol-coverage-check) to the actual text. Cite the missing or obscured decision and its practical consequence. A nominal heading with no usable rule is a gap. Preserve the seven chapters and separate engineering headings where present. Accept existing equivalents when decisions remain findable. Avoid cosmetic rewrites. Check shared rules without relying on personal skills.
- **Design (设):** follow [design selection](../harness-init/SKILL.md#choose-the-design-owner). Check the reader can find the approved interaction, its source and a relevant observation for each affected surface. Compare visual tokens with their owner, game timing with interaction evidence, CLI streams with transcripts or SDK guidance with consumer examples as applicable. Flag invented defaults, duplicate palettes and behavior that conflicts with approved intent. Report missing evidence separately from a demonstrated defect. Do not penalize a non-visual surface for omitting visual sections.
- **Steering:** verify the local trigger and owner. Keep shared approval, recovery and verification obligations in the protocol. Check inclusion scope (`always` / `fileMatch` / `manual`); overlap with AGENTS/CLAUDE; broken frontmatter; large `always` files that should be `manual` or `fileMatch`
- **Skills/commands:** short narrow descriptions (target **under ~200 characters**, flag over **~300**); progressive disclosure (router root → deeper docs); overlapping "pick me" descriptions; recipe-style itineraries in root `SKILL.md`; contradictions with AGENTS/CLAUDE on autonomy, approval, reading, testing, or completion
- **Rule value:** each durable rule has current evidence, an owner/caller, demonstrated recurrence or future decision value, and lower ongoing cost than the problem it prevents
- **Cursor rules:** index table paths resolvable
- **Human scannability (dual-reader baseline):** check `AGENTS.md`, `CLAUDE.md`, `steering/`, and inspected `docs/` for dense walls of text (long multi-sentence paragraphs without bullets/subheadings), overly wide table cells, and validation/migration logs mixed into main design prose.

**Grades:** A–F (90+ = A).

### Feature documentation assessment

When a catalog exists or the user requests one, read [the feature documentation contract](../../contracts/feature-documentation.md). Check coverage against inspected product surfaces, duplicate/missing owners, source/test entry links, result provenance, review dates, and current summaries. Specifically check whether a newer issue is only prepended above an obsolete success claim. Include exact paths, conflicting claims, and inspected coverage in the quality report; unknown or historical results cannot become current passes through documentation edits.

Missing pages may be proposed with concrete paths and evidence; do not force a new tree onto existing adequate documentation. Use the shared assets for approved new pages.

### Phase 2a: Three-Bucket Claim Classification

Before scoring style or friction, classify every claim/section in the inventoried AI-facing text into one of three buckets. Treat approved goals, experience decisions and their rationale as judgment even when behavior already matches. Separate a useful route from copied detail. Keep a short pointer when removing it would make a contributor guess the owner, command, environment, risk or check. Classify that selection as judgment and the redundant detail separately. For a shared owner, audit only the in-scope sections:

| Bucket | Criteria | Default Proposal |
|---|---|---|
| **Restates code / types / configs** | Copies readily available detail without guiding a decision, or embeds disabled, vendor or historical logs | **Delete** (or move non-AI logs/tutorials to human `docs/`) |
| **Mechanically enforceable** | Can be checked deterministically by ESLint/linter rules, compiler checks, typed APIs, CI scripts, link checkers, or tests | **Enforce first, then delete only the prose the check covers** |
| **Irreducible judgment call** | Trade-offs, irreversible ops boundaries, business policies, or non-local invariants that static checks cannot hold | **Keep concisely** (or narrow scope) |

For each enforceable candidate, record the source location, the existing check or proposed check owner, and what the check covers or leaves open. Mark a rule **already enforced** only when repository evidence establishes both its coverage and the entry point that runs it. If the check exists but its execution path is unclear, mark it **check exists, execution unconfirmed** and retain the prose pending verification. Keep the wording that covers remaining cases. Route authorized implementation of a missing check to [`/enforce-ai-rules`](../enforce-ai-rules/SKILL.md). Use [`/ablate-ai-docs`](../ablate-ai-docs/SKILL.md) for empirical evaluation.

**Evidence-backed `Grep`/`Read` spot-check (no `Bash`):** actively inspect source code with `Grep` and `Read` to gather concrete evidence before writing the report — check relative Markdown links, verify manifest script/port parity (`package.json`, `docker-compose*`, etc.), and spot-check representative grep-able violations (e.g. `fs.*Sync` in request paths, `:param` routes declared before static sibling routes) so `Handoff to Code Check` rows cite real violations rather than vague speculation. When interpreting `0` hits, distinguish **retired historical migration remnants** (e.g. removed legacy paths/packages -> delete stale prose directly) from **currently compliant anti-patterns or high-risk bans** (e.g. forbidden libraries, unsafe config flags, banned payment/refund APIs, footgun DTO transforms -> `0` legacy debt makes locking in a check trivial, so still classify as **`Mechanically enforceable`** / `Handoff to Code Check, Then Delete` instead of deleting prose unprotected). **High-risk `intentional safeguards` and `Mechanically enforceable` are not mutually exclusive:** if a safety, payment, or boundary rule can be checked deterministically by a linter, grep check, or test, route it to [`/enforce-ai-rules`](../enforce-ai-rules/SKILL.md) rather than leaving it prose-only. Whenever `Grep`/`Read` exposes broken links or violations escaping an existing script's scope (e.g. a link checker skipping `.claude/` or `.kiro/`), include a `Handoff to Code Check, Then Delete` row to expand that check's coverage. Keep script-based dry-runs and linter/AST probes in [`/enforce-ai-rules`](../enforce-ai-rules/SKILL.md) Step 2 (`Read-Only Codebase Probe`).

### Phase 2b: Autonomy & friction audit (mandatory)

Audit instructions that may cause unnecessary stops, extra confirmations, incomplete work, over-reading, or over-testing. For each finding:

1. Quote the exact instruction and name the file
2. Explain the likely behavioral effect
3. Label **`intentional safeguard`** (keep) vs **`accidental friction`** (narrow or remove)
4. Propose a minimal edit; flag any edit that **expands agent permissions**

Check these axes:

| Axis | Look for | Typical fix |
|------|----------|-------------|
| **Reading** | "read X before every edit", full repo map pre-read, session-wide doc stack | Task-scoped reading; link routes in AGENTS |
| **Testing** | blanket "always run CI/full suite" for all edits | Risk-tiered targeted validation in AGENTS |
| **Approval** | blanket "ask before continuing" for reversible/local work | Reuse existing authority and preserve explicit project gates for high-risk changes |
| **Completion** | stop after plan/partial implementation; RIPER/mode ceremony pulling early stop | Define done in CLAUDE; keep RIPER risk-tiered only |
| **Skills** | long descriptions, overlapping triggers, recipe-style itineraries | Short when-to-use (under ~200 chars); router root; move detail downstream; merge overlapping skills |
| **Gates** | review/audit tools listed as mandatory for all commits; flat skill table | Distinguish mandatory checks, user-invoked operations and on-demand tools where applicable. Match the project's actual risk rules |
| **Duplication** | same topic in AGENTS, CLAUDE, always steering, and skills | One owner per topic; merge or delete duplicates |

Prioritize fixes with the largest practical impact. Do not remove intentional production, payment, migration, auth, or destructive-action safeguards.

Optional bibliography: [`docs/maintainers/REFERENCES.md`](../../../docs/maintainers/REFERENCES.md).

### Phase 3: Quality Report & Per-Item Decision Table (mandatory before any edits)

Follow this exact reading order (**`1. Hot vs Cold Executive Summary` -> `2. Autonomy & Friction Findings` -> `3. Action-Grouped Decision Table` -> `4. Confirmation & 3-Stage Handoff`**) so the user reads friction context before approving items. Never place Phase 2b after Phase 3, and do not force directory-byte or byte-weighted-bucket `xychart-beta` charts in pre-edit audits.

1. **Hot vs Cold Executive Summary**:
   - Present a compact **4–6 row table** separating **Hot auto-injected context** (confirmed always-loaded bytes, plus conditional matches shown separately) from **Cold on-demand / stagnant repo bloat** (`references/` logs, disabled plugins, dead templates), plus exact counts of broken links, accidental friction findings, and `Grep`-verified violation samples.
   - Summarize healthy/passing files by **count only** (do not dump a full-file A–F score table or a multi-line wall of healthy file links), and list rules already covered by existing compiler/linter/CI checks concisely.
2. **Autonomy & Friction Findings** (before the decision table):
   - Tabulate only **`accidental friction`** findings (`Axis`, `File & Quote`, `Behavioral Effect`, `Minimal Fix`, `Expands Agent Permissions?`).
   - Summarize confirmed **`intentional safeguards`** in one concise sentence.
   - Surface conflicting goals or experience requirements as unresolved decisions for the user. Do not schedule deletions or choose a new direction on their behalf.
3. **Action-Grouped Per-Item Decision Table (actionable items only)**:
   - Group **only** actionable items by action name (**`Restore missing guidance`**, **`Delete`**, **`Narrow`**, **`Handoff to Code Check, Then Delete`** — never label them `Group A / B / C` to avoid confusion with three-bucket labels) with consecutive `#` numbering across sections so the user can approve by section or number. Detail each finding once (never repeat the same item across sections). Do **not** add unchanged `Keep` files as numbered rows; note surviving `Keep` judgment docs in one line as candidates for optional `/ablate-ai-docs`:
   - For `Restore missing guidance`, identify the missing decision, the applicable requirement or protocol rule, and the smallest edit to its owner. Classify the proposed claim. Never infer new permissions or demand a heading change alone.
   - Omit empty sections. Use `Claim / Section` for the source location and the evidence column for the current or proposed check owner, execution evidence, and coverage limits of each enforceable candidate.

| # | Target File (Bytes) | Claim / Section | Bucket | Proposed Action | Evidence / Spot-Check / Already Enforced By |
|---|---|---|---|---|---|

4. **Confirmation & 3-Stage Handoff**: for report-only audits or no actionable findings, finish with the result and make no edits or approval request. Otherwise ask the user to choose by group or number (e.g. `approve Delete group`, `#1,#3`, `skip #2`, or `handoff #12-#15`). **No silent writes** — never delete or edit docs without item-level confirmation, and never modify source or lint configs under this `audit-ai-docs` run. State the handoff clearly: approved doc edits stay in `audit-ai-docs`, approved `Mechanically enforceable` items (plus script-level `Bash` dry-run probes) move to [`/enforce-ai-rules`](../enforce-ai-rules/SKILL.md), and optional empirical benchmarking of surviving `Keep` judgment docs moves to [`/ablate-ai-docs`](../ablate-ai-docs/SKILL.md).

### Phase 4: Proposed diffs

For each user-approved documentation change: target markdown/rule file, one-line **why**, and minimal diff.

### Phase 5: Apply (Approved Doc Edits Only)

Edit **only** the user-approved documentation targets within scope. Do not remove prose for an unimplemented "mechanically enforceable" rule until the user confirms the check already exists or confirms removing the prose anyway. Preserve unrelated sections and metadata. Recheck the approved target before editing and leave concurrent changes intact.

Route requests to change design token values to [revision](../revise-ai-docs/SKILL.md) with the identified source and conflict. Audit approval alone cannot authorize token changes. Validate changed links, section preservation, and detailed-owner/summary consistency. Recheck affected protocol decisions after edits, especially when deleting duplicate wording. Stable repository facts belong in **AGENTS**; volatile feature results belong in their detailed feature owners, with short entry routes.

## Routing learnings (quick reference)

| Learning type | Target |
|---------------|--------|
| Approved purpose and trade-offs | Existing purpose section or `VISION.md` |
| Experience and visual choices | Existing design guidance, when applicable |
| Commands, ports, layout | `AGENTS.md` |
| Project AI skills, optional external skills and related technical references | The task-oriented index in `AGENTS.md` |
| Shared principles, permissions, recovery and verification | `CLAUDE.md` |
| Stack-specific conventions | Matching steering file |
| Operation-specific procedure | Existing scoped guidance with a trigger and owner |
| Feature capability, validation, issues | Resolved feature owner; sync affected catalog/status summary |
| Long narratives | `docs/` + link from AGENTS |

## Common issues

1. **Missing steering index** — rules point to `project.md` that does not exist
2. **Duplicate content** — same port list in AGENTS and CLAUDE
3. **Stale scripts** — manifest scripts drift vs AGENTS
4. **Always-on steering bloat** — large `inclusion: always` files; prefer `fileMatch`
5. **Broken frontmatter** — invalid YAML on steering files
6. **Incident promotion** — a one-off failure, temporary workaround, or uncertain note became durable protocol without recurrence evidence
7. **Governance overgrowth** — a rule adds more permanent state, gates, hashes, receipts, or maintenance than the observed problem
8. **Accidental friction** — blanket pre-read, over-test, over-ask, or early-stop wording left over from older models
9. **Skill pollution** — too many skills, long descriptions, overlapping triggers, or recipe-style skill bodies
10. **Completion gaps** — protocol stops at plans/partials where the user expects end-to-end delivery

When recommending removal or consolidation, identify the simpler counterfactual and the rule owner that becomes unnecessary. Do not retain a rule merely because it once had a plausible rationale.

## Related commands

- **`/enforce-ai-rules`** — convert approved mechanically enforceable rules into compiler checks, typed APIs, linters, CI scripts, or tests (and delete redundant prose afterward)
- **`/ablate-ai-docs`** — run blinded A/B/C worktree ablations, transcript open-rate audits, and pre-registered pruning on remaining judgment docs
- **`/revise-ai-docs`** — session incremental write-back (lighter than full audit)
- **`/update-docs`** — sync current behavior in human documentation
- **`/harness-init`** — initialize project entries
