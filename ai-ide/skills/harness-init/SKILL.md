---
name: harness-init
description: Initialize AI entries and feature catalogs with one confirmation. Reuse existing purpose sections and propose vision or design docs only when needed. No project runtime required.
argument-hint: <project-path>
---

# Harness Init — agent-native

Use this skill for project initialization. A request to write or run a one-off script alone does not call for initialization or documentation. Follow any explicit documentation request or existing project obligation within its own scope.

`/harness-init` runs in five phases against the user's target repository:

**Phase 1 — Ground → Phase 2 — Read → Phase 3 — Judge & Write Drafts → Phase 4 — Show & Confirm → Phase 5 — Apply**

All five phases are agent-native. Do not require Node.js, npm, npx, tsx, a package manager, or a project-local runtime. You read the project, judge what each project entry should say, produce Drafts in working memory, ask for one confirmation when there are changes, and write only confirmed targets. Nothing lands on disk until the user types `yes` in Phase 4.

Use the supplied project path (`$ARGUMENTS`) when present. Otherwise, use the current working directory.

---

## Targets (core entries and conditional documents)

The allowed targets below are agent-written outputs (no template-only bytes):

1. `<target>/AGENTS.md` — project facts
2. `<target>/CLAUDE.md` — collaboration protocol
3. `<target>/DESIGN.md` — product, visual, interaction, brand, content, or DX design system; conditional, see [design selection](#choose-the-design-owner)
4. `<target>/steering/harness-recommendations.md` — local steering overrides; conditional, see steering gate below
5. **Optional Cursor adapter** (one logical project entry, two physical paths) — only when `.cursor/` is already present or the user asks for Cursor rules:
   - `<target>/.cursor/rules/harness.mdc`
   - `<target>/.cursor/commands/harness-init.md`

   **Slash commands in target repos:** the user chooses where IDE slash commands live (`ai-ide/commands/`, `commands/`, `.cursor/commands/`, `.claude/commands/`, etc.). Do **not** scaffold duplicate command trees across paths unless the user requests it. Reference the chosen path from `AGENTS.md`; skip the Cursor pair when `.cursor/` is absent and the user keeps commands elsewhere.

6. **Conditional feature documentation** — when existing feature docs, implementation evidence, or explicit requirements support a useful catalog: the resolved documentation index, named feature pages, and an existing status summary only when affected. Read [the feature documentation contract](../../contracts/feature-documentation.md) before selecting paths. Skip one-off tasks without a documentation requirement. For a small maintained project, reuse its README when a real gap exists. For an empty project without requirements, skip with a reason. Each actual path must appear separately in the Phase 4 summary. This is not authorization to write arbitrary `docs/**`.

7. **Conditional Vision (愿)** — at most one owner selected by the [direction decision](#choose-the-direction-owner). Propose a standalone `<target>/VISION.md` or a named section of the existing README or project-designated Markdown direction document within the target repository. No general permission to edit other sections or create planning files.

Draft, action, summary and write-set checks cover all resolved targets. Group changes to one physical path into a single draft and action, including README sections shared by direction and feature documentation. Keep skip reasons for conditional entries. Feature details remain human documentation. A goal cannot establish current facts or authorize work.

You write nothing else. Anything outside this set is forbidden (see Anti-Patterns below). Conditional targets still appear in the Phase 4 summary with their chosen action or `skip`.

---

## Phase 1 — Ground

Inspect the target repository directly with the IDE/harness tools available to you. Do not call `npx`, `tsx`, `node`, a bundled detector script, or any project install command as a prerequisite for `/harness-init`.

### Grounding checklist

Build a short internal `Grounding_Summary` from repo evidence. It is not a file and must not be written to `.harness/runs/`.

Capture at least:

- `targetPath`
- repo shape: empty / single-package / monorepo / layered / unknown
- detected stacks and package managers, based only on files you saw
- detected frameworks, based only on manifests, configs, README, or source evidence you saw
- detected AI tool traces: `.claude/`, `.claude-plugin/`, `.cursor/`, `.kiro/`, `AGENTS.md`, `CLAUDE.md`, `mcp.json`, etc.
- detected automated enforcement: compiler strictness (`tsconfig*.json`), linters (`.eslintrc*`, `biome.json`, `ruff.toml`), CI scripts, pre-commit hooks, and repo invariant tests
- intended user or caller, agreed outcome, limits and sources of those decisions, if available. Locate existing purpose or vision sections separately from release plans and tentative ideas
- experience decisions and their existing owners across graphical UI, games, CLI, API and SDK surfaces, including token sources or evidence that no independent guidance is needed
- existing project entries, nested instructions on the paths in scope and evidence of which sections Harness manages
- existing assets and product surfaces that should be reused rather than recreated
- feature groups, existing documentation index/detail owners, status consumers, and uninspected product surfaces
- current-vs-archive documentation boundaries when the repo contains legacy, recovery, generated, or mirrored docs
- capability boundaries visible from repo evidence: external network calls, secrets, user data, auth/license/update, deployment, or destructive operations
- stateful-operation evidence: installers or update commands, database migrations, build caches, resumable jobs, generated artifacts, persistent service state, cleanup commands, or none detected
- current product or delivery stage when an authoritative roadmap, execution plan, or release checklist exists
- dirty-worktree status when available; treat uncommitted changes as user-owned evidence, never disposable scratch
- project AI entries (including any specialist or team configurations), activation evidence, relevant host skill descriptions and user or project recommendations. Use available metadata without installing or invoking skills
- related repositories and upstream references identified by project docs, manifests or shared contracts. Capture the direction of each handoff and the source that establishes it
- evidence paths for each claim

If the user asked for detection/grounding only ("just show me what you found"), stop after Phase 1 and report the `Grounding_Summary`. Phases 2–5 are skipped.

### Failure modes

- IF the target path does not exist or cannot be read, stop and report the path or permission problem.
- IF you cannot read any target repo files at all, classify the run as `Grounding_Failure`, stop, and report that no repo evidence was available.
- Do not invent project facts that are not supported by a file path you read or listed.

---

## Phase 2 — Read

Use `Grounding_Summary` as your sanity floor for everything that follows.

### Progress feedback

Before reading, tell the user what you are about to do:

> Phase 2: reading existing project entries and project evidence...

### Read_Budget

Optional reads from the target repo are capped at **30 files / 200 KB total**. Mandatory reads (always read, may exceed the cap if needed):

- existing `AGENTS.md`, `CLAUDE.md`, `VISION.md`, `DESIGN.md` at the repo root (if any exist)
- `<target>/steering/harness-recommendations.md` and any other `steering/*.md` (depth 1, max 10 files)
- existing `.cursor/rules/*` and `.cursor/commands/*` (depth 1)
- existing `.kiro/steering/*` (depth 1)
- the top `README` of the repo (`README.md`, `README.*`, or whatever the repo uses)
- every package manifest or config found during Phase 1 — root and any monorepo workspace roots (`package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`, etc.)
- files that directly support `Grounding_Summary` claims, including design-surface claims

Optional reads (grep / read of source, fixtures, internal docs) count against the 30-file / 200 KB cap. Track your own reads.

### Failure modes

- IF you reach the Read_Budget cap before optional evidence-gathering is complete, stop reading and proceed to Phase 3 with what you have.
- IF you read **zero files** in Phase 2 (mandatory list empty AND no optional reads), classify the run as `Read_Phase_Failure`, stop before Phase 3, and report that no evidence was gathered.

---

## Phase 3 — Judge & Write Drafts

For each resolved target (Cursor pair counted as one logical target), produce a Draft in working memory unless its action is `skip`. Nothing goes to disk yet.

Read the relevant [output templates](#output-templates) before drafting. Resolve those paths from this installed plugin, not from the target repository.

### Progress feedback

Before drafting, tell the user:

> Phase 3: judging actions and drafting project entries...

Keep Draft contents internal during Phase 3. Do not print complete `AGENTS.md`, `CLAUDE.md`, `VISION.md`, `DESIGN.md`, `steering/harness-recommendations.md`, or Cursor file Drafts by default. You may print a compact action decision list (`path / action / evidence`) before Phase 4, but full Draft text or diffs are shown only if the user explicitly asks to inspect them.

### Choose the direction owner

**Vision (愿)** answers who benefits, what outcome matters, and what to preserve when goals conflict. Before proposing new text, name the future reader and the decision it would change. Look for explicit intent, recurring trade-offs or commitments to maintainers or callers. File count, language and commercial status are weak proxies. If the task ends with delivery and no lasting choice is evidenced, skip direction unless explicitly requested. Keep data safeguards in effect regardless.

1. **Reuse first.** Find the approved direction in `VISION.md`, a README section or another project-designated owner. Route to its real path and heading. If it suffices, keep it unless the user requests a change. With conflicting owners or goals, leave disputed content intact and surface the decision for the user. Continue independent work.
2. **Distinguish usage from direction.** A handoff may need only a usage example. Repeated runs alone do not justify a vision. If an agreed trade-off will matter again, use the smallest suitable existing section. Never create a README solely for direction or move a one-off task description into AGENTS.
3. **Standalone when warranted.** Propose `VISION.md` when explicitly requested, or when approved choices recur across tasks and the existing description cannot express them clearly. Use the [vision template](../../../templates/VISION.md) selectively. A maintained CLI can qualify. A product with an adequate existing section can skip. For a move, include the original section and its replacement link in the same confirmation. If the original text is outside a permitted section (for example a README introduction), link to it and report the proposed move without creating a second copy.
4. **Insufficient evidence.** Use explicit direction from the user or approved project materials. Code can establish what a tool does, not what it should become. With no supported decision, skip and say why. If explicitly asked to draft a vision, identify the open decision for the user. Never write invented goals, template prompts or a guess presented as settled direction.

Keep proposals and commercial experiments separate from approved direction. Scheduling is project-specific. Never require or generate `ROADMAP.md`. Resolve DESIGN independently. Routine fixes do not trigger direction review.

### Choose the design owner

Resolve experience independently of direction. Identify an actual task, a design decision that would change it, and where the project already maintains that decision. Inspect applicable design docs, components, assets, token sources, CLI examples or consumer contracts. Distinguish approved guidance from the current implementation. When they conflict, preserve the decision and report the gap.

- Reuse the existing owner. Link a sufficient style guide, CLI help contract or SDK guide from `AGENTS.md` rather than duplicating it in a new file. This does not authorize editing arbitrary design sources.
- Propose `DESIGN.md` when explicitly requested or when supported experience choices need a home. Use the [design template](../../../templates/DESIGN.md) for the applicable surfaces only. A CLI or API can warrant guidance without a GUI. An existing stylesheet or screenshot alone does not require a new document.
- If no useful decision is supported, skip with a reason or identify the open question for an explicit design request. Never infer a brand palette or API guarantee. For mixed products, state shared decisions once and describe only relevant differences.

### Scoped design token edits

For existing root `DESIGN.md` only, use `patch-design` when the user requests a change to a specific existing YAML token value. Show every exact `tokens.*` path and old → new scalar value before approval, plus any named `##` sections in the same draft. Confirm the authoritative source and value type. A copied token from a separate source requires an evidenced value from that source. Do not edit source code or invent defaults under this action.

Patch the unique scalar spans in place. Preserve every other byte outside approved sections, including comments, metadata, quoting, line endings and unrelated tokens. Use the same body boundaries as `patch-section`. Verify the resulting YAML, the changed paths and types, and the unchanged surrounding bytes. Prove this on the draft before proposing a write.

If the source is disputed, YAML is ambiguous, keys are missing or duplicated, a value is shared through aliases or merges, or the host cannot verify byte preservation, omit that edit and explain the gap. Do not install a parser as a prerequisite. Never regenerate the entire header. Plain section edits still preserve all frontmatter.

### Per_File_Action decision tree

Pick exactly one action per physical path. Apply the narrower restrictions for shared documents below.

| File state | Allowed actions |
| --- | --- |
| File does not exist on disk | `create` or conditional `skip` |
| Existing root `DESIGN.md` | `patch-section`, [`patch-design`](#scoped-design-token-edits) or `skip` |
| Other existing file, no harness-managed `##` sections | `patch-section` or `skip` (NEVER `overwrite`) |
| Other existing file, has harness-managed `##` sections | `overwrite`, `patch-section`, or `skip` |

Prefer `skip` for equivalent content. Avoid heading, order or date churn on a repeat run. A matching heading alone does not prove Harness owns a file. Reserve `overwrite` for a confirmed whole-file replacement with no unrelated user content.

Rules:

- `patch-section`: a missing `##` section may be appended without altering existing bytes. If more than one section matches, resolve the intended section before proposing a change. For an existing section, write only within the target `##` heading section. Bytes outside that section (including other `##` sections, optional YAML frontmatter if present, and any content above the first `##` heading) MUST be preserved verbatim from the prior file.
- Direction and feature documents always use `create`, `patch-section`, or `skip`, never whole-file `overwrite`. Multiple named sections may be patched in one file; preserve bytes outside them.
- `skip`: record a one-sentence reason. No Draft is produced.
- For every non-skip file: record a one-line evidence reason naming what supports the chosen action.
- `steering/harness-recommendations.md`: do not create this file solely because it is part of the Harness structure. Create it only when there are project-specific recommendations or local overrides that do not belong in `AGENTS.md` or `CLAUDE.md`. If it would be empty or generic, choose `skip`. Never create placeholder text such as `(no harness-managed overrides for this project yet)`.
- Keep shared recovery decisions in `CLAUDE.md`. Propose steering only for a recurring procedure tied to a specific path or operation. Name the trigger, owner, preconditions and relevant check. Link its scope from `AGENTS.md`. Reuse an existing owner and skip duplicate or generic guidance.

### Entry coverage

Use each [output template](#output-templates) as the definition of its role. The tests below concern decisions a new contributor can make. Respect equivalent existing guidance. For a new protocol use the [protocol coverage check](#protocol-coverage-check). Keep each fact or rule at one owner and link it from other entry points only where a task needs it.

| Starting point | What the reader should be able to do |
| --- | --- |
| `AGENTS.md` · 事 | Identify the current project and first useful command, locate a capability's entry and responsible module, recognize misleading state or environment boundaries, and select the check that protects the affected contract. Find applicable working rules and any relevant AI or reference entry for a recurring task. |
| `CLAUDE.md` · 法 | Resolve conflicts between intent, observed behavior and permission. Decide what to preserve, what can proceed, which changes need authority, how to simplify and what evidence is sufficient. Find concrete commands via the facts entry. |
| Approved purpose · 愿 | Resolve a recurring trade-off without treating a proposal, current implementation or delivery schedule as a commitment. Reuse the [chosen owner](#choose-the-direction-owner). |
| Experience guidance · 设 | Apply a real design choice on the affected surface and know how to observe it. Reuse the [chosen owner](#choose-the-design-owner) and identify any discrepancy with implementation. |

For `CLAUDE.md`, follow the [protocol coverage check](#protocol-coverage-check). Keep shared constraints usable without a personal setup.

Lead with project-specific answers. In a small utility, one short section in `AGENTS.md` may cover usage, ownership and verification. Add data scale, storage, deployment, compatibility, API or service boundaries only where they change decisions. Distinguish current facts, approved targets and historical material. Omit empty headings, lists of absent tools and copied workflows. A brief finding about local AI skills can clarify ownership.

### Protocol coverage check

Use the [protocol template](../../../templates/CLAUDE.md) as the outline and source of shared rules. For a new or explicitly authorized full rewrite of `CLAUDE.md`, keep its seven numbered `##` chapters in order and give each applicable `###` decision its own short rule. Translate headings and prose together. Keep all eight engineering principles individually addressable. Omit only the conditional state subsection when there is no relevant lifecycle. Remove template comments.

For an existing protocol, preserve useful local structure, links and user additions. Keep independently named principles separate. If decisions are missing or buried together, propose the smallest change to the affected sections. Do not renumber or replace a file for style. Leave out-of-scope gaps for the report.

After drafting, map each applicable template decision to an actual rule in the result. Test the following questions on a representative change. A heading, slogan or link alone cannot answer one.

| Chapter | What must a reader be able to decide? |
| --- | --- |
| 1. Collaboration | How to communicate disagreement, continue authorized work and split independent tasks. |
| 2. Sources | Where to look, how to resolve intent versus current behavior, and which priority wins. |
| 3. Engineering | What assumptions to check, how to keep correctness, scale protection, reuse primitives, justify complexity, limit edits, expose dependencies and fix the cause. |
| 4. Boundaries | Which requirement authorizes the change, what stays out, what must disappear on withdrawal and whether an added layer can be removed. |
| 5. Risk | When a focused check suffices, when to apply all five RIPER steps, who may write and how to handle partial progress where relevant. |
| 6. Verification | What proves success, what to check, which evidence can be shared or needs fresh samples, and what remains unverified. |
| 7. Maintenance | When a skill applies, what can be enforced automatically, and where a recurring decision belongs. |

Use these references for the relevant decisions. Keep the resulting rules self-contained in the target.

- [Coding examples](../../../references/engineering/karpathy-examples.md) illustrate assumptions, simple solutions, surgical edits, observable outcomes and explicit dependencies. Check that a reader can trace inputs, writers and consumers without guessing hidden state.
- [Engineering decisions](../../../references/engineering/engineering-decision-methods.md) cover the real need and caller, simpler option, limiting invariant or risk, added costs and failure paths. Check what breaks if a layer is inlined. Preserve useful diagnostics without exposing sensitive data. No alternate implementation or documentation experiment is required.
- For an observed state or artifact lifecycle, [state and recovery](../../../references/engineering/stateful-operations.md) guides selection. Check applicable primitives, authority and lifecycle, input versus artifact identity, safe re-entry, recovery unit, cleanup ownership and concurrent writers. Use the project's actual failure boundary. Do not infer idempotency or invent cleanup from a file's existence.

Fix unsupported or missing decisions within the proposed scope before confirmation. Recheck after writing. Keep this comparison internal unless a gap remains or the user asks for it. Do not create checklists in the target or copy reference files.

### Skill discovery quality contract

Treat `**/SKILL.md`, `.claude/commands/`, `.cursor/commands/`, `ai-ide/commands/`, `.agents/skills/` and project-specific locations as candidates. Check discovery paths, manifests or explicit project instructions. Examples, vendored copies and archives belong under references unless the project actively registers or adopts them. A host plugin alone does not establish project ownership.

For confirmed project skills and commands:

- Record each path and the `description` frontmatter length.
- Flag descriptions over **~300 characters** (target under **~200**) or with overlapping when-to-use triggers.
- In Phase 4, surface flagged skills as **recommended narrowing** — suggest shorter descriptions, router-style root `SKILL.md`, and downstream detail files. Skill files are outside the init write set. Leave changes to a separately authorized task.
- Do not copy recipe-style step lists from skills into `AGENTS.md`; link the actual skill path and its trigger only.

### Subtraction signals (existing project entries)

When root `AGENTS.md` or `CLAUDE.md` already exists:

- Scan for duplicated goals, facts, rules or design constraints across the relevant entries, `always` steering, and skills.
- Flag `steering` or `.kiro/steering` files with `inclusion: always` (or equivalent) over **~100 lines**.
- Flag blanket pre-read, full-suite test, or always-ask wording not tied to a risk tier.
- Include findings in the Phase 4 summary as **recommended narrowing** (`merge`, `narrow`, `manual` scope, or `delete` duplicate) — not auto-applied.
- Prefer `patch-section` over `overwrite` when narrowing accidental friction; preserve intentional production, payment, migration, and auth safeguards.

### Keep useful routes

When root `AGENTS.md` already exists:

- Flag sections such as **Current status**, **Roadmap**, **Frozen decisions**, or long phase narratives that belong in human `docs/` (implementation truth, ADRs, roadmaps) — not in always-loaded **事**.
- In Phase 4, recommend **move to `docs/`** with a one-line summary + link left in `AGENTS.md`; do not invent ad-hoc filenames like `00-*.md` unless the target repo already uses that pattern.
- Keep a concise route when removing it would force the reader to guess an owner, working directory, environment, command or check. Move only the duplicated detail.

For new and existing entries, use the [AI Assistant Tool Index](../../../templates/AGENTS.md#ai-assistant-tool-index) guidance in `AGENTS.md`. Consider each route independently. Reuse equivalent navigation, omit unsupported categories and skip the index if nothing useful applies. Keep native commands with the checks they support.

Start from a recurring task. Prefer its project entry when available. Recommend a matching external skill when it adds distinct coverage, even without an explicit request. Use the name exposed by the host or cited by the user or project. If discovery is incomplete, qualify the scope or omit unsupported claims. Avoid changes driven solely by a different host catalog or ordering.

Use real paths to distinguish application hooks from IDE hooks (for example `src/hooks/` versus `.claude/hooks/`). Separate mandatory checks, user-invoked operations and on-demand tools by trigger when present.

- **Cursor pair contract**: `.cursor/rules/harness.mdc` and `.cursor/commands/harness-init.md` must describe the agent-native five-phase flow. They must **not** instruct users or agents to require Node/npm/npx/tsx or `.harness/runs/` for onboarding.

Treat the Cursor pair as one logical project entry but select each physical action from its own file state. Show both paths. Never overwrite an existing file just because its companion is missing.

### Draft locale

Resolve one **resolved locale** for body prose before drafting.

**Priority — explicit user locale instruction is a hard override (overrides 2–4):**

1. **Explicit user locale instruction this session** — e.g. "write AGENTS in Japanese", "switch all entry docs to English". Applies even when existing `AGENTS.md` / `CLAUDE.md` use another language.
2. Primary language of existing root `AGENTS.md`, `CLAUDE.md`, `VISION.md` or `DESIGN.md` body prose (when the user did not specify).
3. Evidence from `README`, `docs/`, source comments, commit/PR/issue samples you read in Phase 2.
4. Language of the current `/harness-init` conversation.
5. Still unclear → ask the user once before Phase 4; **do not silently default** to Chinese or English.

**Hard constraints:**

- Within this run, newly drafted body prose in `AGENTS.md`, `CLAUDE.md`, conditional `VISION.md` and `DESIGN.md`, and `steering/harness-recommendations.md` must use the **same** resolved locale.
- Role labels **愿 / 事 / 法 / 设** remain Harness layer notation regardless of body locale.
- `patch-section`: preserve bytes outside the named `##` sections verbatim. New or rewritten prose follows the resolved locale. Preserve unrelated sections in their original language. The same scope applies to approved body sections in `patch-design`.

### Sanity_Floor self-check

For every Draft, cross-reference it against `Grounding_Summary` and the evidence paths you read. The Draft's claims about declared languages, frameworks, package managers, repo shape, detected AI-tool traces, and design-surface evidence MUST be supported by those repo facts. Ground optional external recommendations separately in the available skill descriptions or explicit guidance. If a Draft contradicts grounded evidence, either patch the Draft to match or classify the run as `Sanity_Floor_Violation`, stop before Phase 4, and report which file and which fact diverged.

### Draft Quality Check

Before Phase 4, review the completed Drafts. Fix every detected issue before showing the summary:

1. Verify every referenced project path exists or is an explicit new document in the same draft write set; verify links and anchors again after apply.
2. Check dynamic claims against their sources. Distinguish defaults from effective settings, test definitions from runs and approved requirements from observed behavior. Preserve unresolved discrepancies with their scope. Reject wording that treats an entry file as conclusive evidence.
3. Do not present roadmap, target design, historical, deprecated, generated, or compatibility-only material as current implementation.
4. Omit unsupported claims and empty conditional headings from generated content. Report gaps in existing user-owned sections outside the write set without editing them.
5. When current repository evidence defines owners or responsibility boundaries, ensure the Draft preserves them instead of listing directories alone.
6. When current repository evidence defines validation gates, record which contract each gate protects in `AGENTS.md`. Note when an automatic check runs, including relevant path or event conditions, where repository configuration establishes the trigger.
7. Check the index against project entry points, task-specific optional recommendations and related technical sources. Verify ownership, use case and limits. Reject archived skills labelled as active, invented availability, broken sibling links and duplicate native command lists.
8. Keep copied iteration logs, large test output, stale snapshots, and fast-changing status out of root entry drafts. Feature pages retain scoped validation results under their own contract. Do not include sensitive credentials in generated content.
9. Check that the drafts introduce no duplicate owners, placeholder steering or phantom links. For a new vision, identify a decision it would help resolve or the explicit request. Keep the smaller form when neither applies.
10. For feature documents, check coverage limits, unique owners, version-qualified validation, and synchronization of current issues with summaries using the feature documentation contract.
11. For every proposed operational rule, confirm a current owner/caller and recurring decision value; reject a rule that adds more permanent state or maintenance than the observed problem.
12. **Do not duplicate enforced checks:** Confirm the Draft does not restate rules already held deterministically by the repository's detected compiler flags, linters, CI scripts, or pre-commit hooks — route to the check command in `AGENTS.md` instead. (Keep `/harness-init` lightweight and independent: do not require a full steward audit or ablation eval as a prerequisite for initialization.)
13. Test [entry coverage](#entry-coverage) from either core entry. Check that the owner, applicable constraint and verification route can be found. Run the [protocol coverage check](#protocol-coverage-check) on the completed protocol draft. Report gaps outside the write set. Verify [design token boundaries](#scoped-design-token-edits) for any token patch. Resolve generated links inside the target.

Checks 5 and 6 are evidence-conditional: do not invent owners, boundaries, or gates when the repository does not define them. If an issue cannot be corrected from the evidence already read, classify the run as `Draft_Quality_Failure`, stop before Phase 4, and report the failed check without writing files.

### Empty_Draft_Failure

If any non-skipped target produces an empty or zero-length Draft, classify the run as `Empty_Draft_Failure`, stop before Phase 4, and report the empty Draft list. Do not present empty Drafts for confirmation.

### Root_Frontmatter_Failure

If a new plain Markdown entry (`AGENTS.md`, `CLAUDE.md`, `VISION.md` or `steering/*.md`) starts with YAML frontmatter (`---`, `description:`, `alwaysApply:`), classify the run as `Root_Frontmatter_Failure`, strip the frontmatter, and rerun Sanity_Floor before Phase 4. Frontmatter is allowed only for `DESIGN.md` design tokens and `.cursor/rules/*.mdc`.

---

## Phase 4 — Show & Confirm

Render a per-file summary. If every action is `skip`, finish with the result and any unresolved gaps. Otherwise ask for one yes/no and apply the displayed drafts only on `yes`.

### Progress feedback

Before rendering the summary:

> Phase 4: rendering summary for your review...

### Summary template

One line per physical path (two for the Cursor pair). Name every affected section, including any reused direction owner. For a design token patch include each old and new value beside its exact path. For a skipped standalone vision, state where the purpose already lives or why it was omitted. Use absolute paths. The format is:

```text
<absolute-path> | action: <create|overwrite|patch-section|patch-design|skip> | evidence: <one sentence>
```

For `skip` entries, set `evidence:` to the one-sentence reason. The summary does NOT include full Draft contents or full diffs by default. If the user asks to inspect a specific Draft or diff, provide it on demand.

When there are proposed writes, ask exactly one question after the summary:

> Apply these changes? Reply **yes** or **no**.

If the user replies anything other than `yes`, treat the run as cancelled and write nothing.

### On `yes` — confirm the write set

Before writing, create an internal `Confirmed_Write_Set` from the exact Draft bytes:

```text
entries: [ { path, action, inspectedBytesOrAbsence, content, evidenceReason } ]
skipped: [ { path, reason } ]
summary: <summary-string shown to the user>
```

Validate internally that every entry path is one of the allowed root entries or explicitly resolved direction or feature documentation targets and that every non-skip content value is non-empty. If validation fails, write nothing.

After validation passes, tell the user you are entering Phase 5.

---

## Phase 5 — Apply

Write only the entries in `Confirmed_Write_Set`. No re-grounding and no recomputation of Drafts after the user's `yes`.

Behaviour:

- For each entry: if the file already exists, preserve the prior bytes in memory long enough to restore on immediate failure when the harness supports it.
- Create parent directories only for confirmed entry paths.
- Before writing, compare each target to its inspected state, including expected absence for new files. If it changed, leave it untouched, report the conflict and skip dependent writes. Do not silently recompute a confirmed draft.
- Write `entry.content` verbatim.
- Re-read each written file when possible and verify that the landed text matches `entry.content`. For `patch-design`, also verify the approved scalar values, types and preserved bytes against the original.
- For a written `CLAUDE.md`, verify the [protocol coverage check](#protocol-coverage-check) against the saved sections. Report missing decisions or unexpected edits. Never patch beyond the confirmed bytes.
- When moving a purpose section, write and verify its new home before replacing the original text or redirecting links. If verification fails, leave those dependent files untouched and report them as blocked.
- Continue independent writes after per-entry failures and report each failed path.

Report the following after applying the changes.

- counts: `applied`, `skipped`, `failed`
- written paths
- any per-entry failures: each path and its error
- any post-write mismatch or remaining gap in protocol coverage, with its affected section
- changed document link/anchor checks and any incomplete direction moves, catalog or summary updates after a write failure

### Rollback

If the user requests rollback after a successful apply, restore captured pre-write bytes only when the current file still matches the applied draft. Leave subsequent edits intact and report conflicts. If the current session no longer has recoverable pre-write bytes, say so and ask before making any destructive change. Never run a broad git reset.

---

## Failure summary

| Failure | Detected at | Action |
| --- | --- | --- |
| `Grounding_Failure` | end of Phase 1 | report unreadable target or zero repo evidence, stop |
| `Read_Phase_Failure` (zero reads) | start of Phase 3 | report, write nothing, stop |
| `Sanity_Floor_Violation` | end of Phase 3 | name file + diverging fact, write nothing, stop |
| `Draft_Quality_Failure` | end of Phase 3 | name the failed quality check, write nothing, stop |
| `Empty_Draft_Failure` | end of Phase 3 | report empty Drafts, write nothing, stop |
| `Root_Frontmatter_Failure` | end of Phase 3 | remove root Markdown frontmatter, rerun checks, no write until fixed |
| User declines | Phase 4 | write nothing |
| Per-entry write failure | inside Phase 5 | continue independent writes and report failures and blocked moves |
| Post-write mismatch | Phase 5 post-write | report path and mismatch |

---

## Anti-Patterns (read once, internalise)

These rules override everything else. Stop and report if you find yourself doing any of them.

| # | Anti-Pattern | Why it is wrong |
| --- | --- | --- |
| 1 | Hand-editing or hand-creating any file under `.harness/runs/` (via `Write`, `Edit`, `mkdir`, shell `echo >`, etc.) | `/harness-init` no longer needs user-facing run artifacts. Hand-built artifacts produce fake evidence and break the contract. |
| 2 | Writing any file outside the allowed root entries and explicitly resolved direction or feature documentation targets | Out-of-target writes are not authorised by `/harness-init`. The Confirmed_Write_Set enumerates exactly which paths land. |
| 3 | Calling a third-party LLM API or external service during the run | The IDE_Agent IS the LLM and does the writing in-process. No `openai`, `anthropic`, `claude`, `gpt`, or `llm` clients. |
| 4 | Synthesising `detection.json` from gathered evidence | User-facing `/harness-init` does not use `detection.json`. Use `Grounding_Summary` internally instead of fabricating detector output. |
| 5 | Writing any project entry before the user answers `yes` in Phase 4 | The write set is confirmed before apply. Pre-yes writes bypass user consent. |
| 6 | Changing existing bytes outside the named `##` sections when the action is `patch-section` (appending a missing section is allowed) | `patch-section` is the safe boundary between user-owned and harness-owned content. Preserves all content outside the target section verbatim. |
| 6a | Editing metadata outside approved scalar spans or named body sections in `patch-design` | Only explicitly reviewed token values and sections may change. |
| 7 | Running Node/npm/npx/tsx as a required user onboarding step | `/harness-init` must work through agent file inspection and file writes. Maintainer smoke scripts are separate from the user path. |
| 8 | Treating every skill file or installed plugin as a project tool | Check activation. Keep project skills, optional external recommendations and technical references distinct. A plugin command such as `/harness-init` stays external unless adopted by the target. |
| 9 | Adding helper files like `.gitkeep`, unlisted supplementary docs, or "integration markers" to round out the apply | The Confirmed_Write_Set is the contract. Anything not in it does not get written. |
| 10 | Writing Node/script onboarding steps into Cursor pair or user-facing docs | User path is agent-native writes after one `yes`; no npx/tsx prerequisite |
| 11 | Mislabeling React `lib/hooks` as "Dynamic Workflow Hooks" | Read the evidence path. Application code hooks are not Harness workflow adapters. |
| 12 | Creating empty or placeholder `steering/harness-recommendations.md` | Steering is conditional. Skip until there is project-specific override content. |
| 13 | Copying generic stateful-operation rules into a repo with no installer, migration, cache, resumable job, or persistent service evidence | Operational steering is opt-in and evidence-driven; do not manufacture lifecycle complexity. |

Reporting an anti-pattern that you considered but did not attempt is allowed and does not stop the run.

---

## Markdown layout (project entries)

Root-level `AGENTS.md`, `CLAUDE.md`, `VISION.md` and `steering/*.md` are plain Markdown for agents and human preview — **not** Cursor rule files. `DESIGN.md` may include YAML frontmatter when used for design tokens.

- **Do not** add YAML frontmatter (`---` / `description` / `alwaysApply`) to `AGENTS.md`, `CLAUDE.md`, `VISION.md` or `steering/*.md`. Reserve frontmatter for `DESIGN.md` design tokens and `.cursor/rules/*.mdc` only. Leading `---` blocks confuse many previews when they are unrelated to project content.
- **Tables:** Use only when rows are short. Put a blank line before the table. Separator row must use spaced pipes: `| --- | --- |`, never tight `|---|---|`.
- **Prefer lists** for Quick Reference, skill indexes, conflict/decision priority, and any cell with long Chinese prose. Ordered lists for ranked rules; bullet lists for paths and tools.

## Output Templates

`templates/` at the plugin root is the single source for root-entry templates and adapters. Read the relevant file completely before drafting its target:

- [VISION.md](../../../templates/VISION.md) — optional direction prompts for the selected owner, scaled to the actual decisions
- [AGENTS.md](../../../templates/AGENTS.md) — project facts, responsible owners, checks and tool routes
- [CLAUDE.md](../../../templates/CLAUDE.md) — working rules, engineering decisions and risk-tiered safeguards
- [DESIGN.md](../../../templates/DESIGN.md) — experience decisions by surface and how to verify them
- [harness-recommendations.md](../../../templates/steering/harness-recommendations.md) — conditional project-specific overrides
- [cursor-pair.md](../../../templates/adapters/cursor-pair.md) — optional Cursor adapter

Adapt each template to target-repo evidence and the resolved locale. Preserve required concepts, replace placeholders, and omit unsupported conditional sections, example tools, and sample tokens; do not copy these files wholesale. Generated target links must resolve within the target repo, not point back to plugin templates. An existing target document is patched under the section-boundary rules above, not replaced merely to match a template.

Read [engineering references](../../../references/engineering/) only when the task needs them. Draft target files from the relevant templates and project evidence.
