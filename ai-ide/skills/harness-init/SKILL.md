---
name: harness-init
description: Initialize AI entries and feature catalogs with one confirmation. Reuse existing purpose sections and propose vision or design docs only when needed. No project runtime required.
argument-hint: <project-path>
---

# Harness Init — agent-native

Use this skill for project initialization. A request to write or run a one-off script alone does not call for initialization or documentation. Follow any explicit documentation request or existing project obligation within its own scope.

`/harness-init` runs in five phases against the user's target repository:

**Phase 1 — Ground → Phase 2 — Read → Phase 3 — Judge & Write Drafts → Phase 4 — Show & Confirm → Phase 5 — Apply**

All five phases are agent-native. Do not require Node.js, npm, npx, tsx, a package manager, or a project-local runtime. You read the project, judge what each project entry should say, produce Drafts in working memory, ask for one confirmation, and then write only the confirmed targets listed below. Nothing lands on disk until the user types `yes` in Phase 4.

Use the supplied project path (`$ARGUMENTS`) when present. Otherwise, use the current working directory.

---

## Targets (core entries and conditional documents)

The allowed targets below are agent-written outputs (no template-only bytes):

1. `<target>/AGENTS.md` — project facts
2. `<target>/CLAUDE.md` — collaboration protocol
3. `<target>/DESIGN.md` — product, visual, interaction, brand, content, or DX design system; conditional, see DESIGN gate below
4. `<target>/steering/harness-recommendations.md` — local steering overrides; conditional, see steering gate below
5. **Optional Cursor adapter** (one logical project entry, two physical paths) — only when `.cursor/` is already present or the user asks for Cursor rules:
   - `<target>/.cursor/rules/harness.mdc`
   - `<target>/.cursor/commands/harness-init.md`

   **Slash commands in target repos:** the user chooses where IDE slash commands live (`ai-ide/commands/`, `commands/`, `.cursor/commands/`, `.claude/commands/`, etc.). Do **not** scaffold duplicate command trees across paths unless the user requests it. Reference the chosen path from `AGENTS.md`; skip the Cursor pair when `.cursor/` is absent and the user keeps commands elsewhere.

6. **Conditional feature documentation** — when existing feature docs, implementation evidence, or explicit requirements support a useful catalog: the resolved documentation index, named feature pages, and an existing status summary only when affected. Read [the feature documentation contract](../../contracts/feature-documentation.md) before selecting paths. Skip one-off tasks without a documentation requirement. For a small maintained project, reuse its README when a real gap exists. For an empty project without requirements, skip with a reason. Each actual path must appear separately in the Phase 4 summary. This is not authorization to write arbitrary `docs/**`.

7. **Conditional Vision (愿)** — at most one owner selected by the [direction decision](#choose-the-direction-owner). Propose a standalone `<target>/VISION.md` or a named section of the existing README or project-designated Markdown direction document within the target repository. No general permission to edit other sections or create planning files.

Draft, action, summary and write-set checks cover all resolved targets. Group changes to one physical path into a single draft and action, including README sections shared by direction and feature documentation. Keep skip reasons for conditional entries. Feature details remain human documentation. A goal cannot establish current facts or authorize work.

You write nothing else. Anything outside this set is forbidden (see Anti-Patterns below). Conditional targets still appear in the Phase 4 summary as `create`, `patch-section`, `overwrite`, or `skip`.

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
- detected design-surface evidence: UI/frontend/game/documentation site/plugin UI/design system/DX-experience signals, or no such evidence
- existing project entries and whether they contain harness-managed sections
- existing assets and product surfaces that should be reused rather than recreated
- feature groups, existing documentation index/detail owners, status consumers, and uninspected product surfaces
- current-vs-archive documentation boundaries when the repo contains legacy, recovery, generated, or mirrored docs
- capability boundaries visible from repo evidence: external network calls, secrets, user data, auth/license/update, deployment, or destructive operations
- stateful-operation evidence: installers or update commands, database migrations, build caches, resumable jobs, generated artifacts, persistent service state, cleanup commands, or none detected
- current product or delivery stage when an authoritative roadmap, execution plan, or release checklist exists
- dirty-worktree status when available; treat uncommitted changes as user-owned evidence, never disposable scratch
- active/global tool capabilities separately from repository-owned tools; availability in the current IDE does not make a tool part of the target repo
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

### Per_File_Action decision tree

Pick exactly one action per resolved file. Conditional targets can also skip when absent:

| File state | Allowed actions |
| --- | --- |
| File does not exist on disk | `create` or conditional `skip` |
| File exists, no harness-managed `##` sections | `patch-section` or `skip` (NEVER `overwrite`) |
| File exists, has harness-managed `##` sections | `overwrite`, `patch-section`, or `skip` |

Rules:

- `patch-section`: a missing `##` section may be appended without altering existing bytes. For an existing section, write only within the target `##` heading section. Bytes outside that section (including other `##` sections, optional YAML frontmatter if present, and any content above the first `##` heading) MUST be preserved verbatim from the prior file.
- Direction and feature documents always use `create`, `patch-section`, or `skip`, never whole-file `overwrite`. Multiple named sections may be patched in one file; preserve bytes outside them.
- `skip`: record a one-sentence reason. No Draft is produced.
- For every non-skip file: record a one-line evidence reason naming what supports the chosen action.
- `DESIGN.md`: create or patch only when at least one condition is true:
  - the target already has root `DESIGN.md`;
  - the user explicitly asked for a design entry, UI guidance, brand guidance, product experience guidance, or DX design guidance;
  - repo evidence shows a user-facing surface such as frontend UI, mobile UI, game UI, documentation site, browser extension, IDE/plugin UI, design system, component library, storybook, visual assets, CSS/theme tokens, or substantial screenshots.
- If the target is a pure backend service, library, CLI, infrastructure repo, data pipeline, or unknown project with no design-surface evidence, choose `skip` for `DESIGN.md` with a concrete reason. Do not create generic design boilerplate.
- `steering/harness-recommendations.md`: do not create this file solely because it is part of the Harness structure. Create it only when there are project-specific recommendations or local overrides that do not belong in `AGENTS.md` or `CLAUDE.md`. If it would be empty or generic, choose `skip`. Never create placeholder text such as `(no harness-managed overrides for this project yet)`.
- Recommend stateful-operation steering only when Phase 1 found a real installer, migration, build/cache lifecycle, resumable job, persistent service state, or cleanup owner. Adapt the [stateful operations reference](../../../references/engineering/stateful-operations.md) to the observed commands and files.

### AGENTS generation quality contract

The final `AGENTS.md` must help an unfamiliar Agent answer these questions from current repository evidence:

1. What is this project now?
2. Where do Vision (愿), Facts (事), Protocol (法), Design (设) and supporting docs belong?
3. Where is the owner for a capability that needs to change?
4. Which current boundary is easiest to misread?
5. Which commands should be run?
6. Which gate protects which contract?
7. Which project tool should be used for a given task?
8. Which capabilities are repository-owned, and which are only recommended external/global tools?
9. Which long-form documents describe current truth, target design, or historical material?

Section titles and ordering may vary with the resolved locale and project evidence. The Draft must answer the questions, not reproduce a fixed essay.

Cover these topics in new `AGENTS.md` files using locale-matched headings. For a small utility combine overlapping sections, omit ceremonial headings and keep a short, factual overview, usage, verification and tool routing:

- Project Overview
- AI entry documentation / division of labor
- Workspace Layout
- Key Technologies
- Commands
- Quick Reference
- Tool and Documentation Routing

Add these **conditional sections only when current repository evidence supports them**:

- Module Architecture
- Architecture Contract
- Runtime Boundaries
- Storage and Truth Boundaries
- Service Ports
- Deployment Boundaries
- Targeted Validation
- Current Trusted Baseline
- Data Scale
- Configuration and Secrets
- UI/DX Design Surface

Do not emit an empty conditional heading or generic placeholder to make the Draft look complete.

Long-form material is omitted by default. Do not copy roadmaps, iteration logs, historical validation snapshots, full design/release manuals, large test output, fast-changing runtime status, or sensitive credentials into `AGENTS.md`. Link a long-form document only when an unfamiliar Agent needs it as an authority or navigation entry; when linked, label its role and status, such as current truth, target design, or historical material.

### Required conceptual blocks

For new `AGENTS.md` and `CLAUDE.md` files, preserve the following concepts from the reference templates even though the final prose is project-adapted:

- `CLAUDE.md (Protocol · 法)` defines how work is done and routes facts to sibling `AGENTS.md` and design/experience decisions to conditional `DESIGN.md`.
- Explain `法 → 事 → steering → docs` as task-scoped navigation. No document alone proves current behavior. Preserve the [evidence and conflict guidance](../../../templates/CLAUDE.md#where-to-read-project-facts) in the target language, using local paths only.
- Core protocol keeps correctness, explicit authorization, user-owned data, and current contracts ahead of optional methods. Preserve **Core Engineering Principles** with five individually addressable third-level headings: Correctness-Constrained KISS; Complexity Must Match Asset Value And Proven Risk; Choose The Boring Solution; YAGNI And Complexity Proof; Fix Root Causes And Preserve Invariants. Translate headings consistently with the resolved locale. Include these default obligations in the protocol draft.
- Preserve **Requirement Boundary Gate** and its **Simplification Consistency Gate** subsection: requirements precede tests, business/state expansion needs an external anchor, and simplification removes withdrawn structure rather than adding permanent fallbacks. Preserve **Verification Principles**: observable evidence proportional to risk, concrete commands owned by `AGENTS.md`, and honest unrun checks.
- Preserve completion boundaries, including human-authorized direction and program-owned handling of expected partial states. Do not infer permission to add retries, backfills, cleanup, or durable state from the obligation to complete an authorized task. Use module/file-set single-writer boundaries, **Precise and Relaxed** scope, and distinguish high-risk safeguards from accidental friction.
- Preserve the template's rule in **Development Practices** for checking enforceable constraints before writing them into AI docs. Keep the task-scoped route from `AGENTS.md` to `CLAUDE.md` for new rules and session learnings.
- Communication habits: conclusion first; paragraphs over decorative lists; direct disagreement when a suggestion conflicts with correctness or scope; no hypothetical disclaimers outside the current task.
- Distinguish Vision (愿), Facts (事), Protocol (法) and Design (设) concisely. Use the actual direction owner and omit links to absent files. The four roles do not require four files. Consult direction for scope, priorities or conflicting outcomes. A vision never overrides authorization, safety or current evidence.
- `AGENTS.md (Facts · 事)` states that it contains verifiable repository facts and routes collaboration rules back to `CLAUDE.md`.
- `AGENTS.md` contains Tool and Documentation Routing, including an `AI Assistant Tool Index`, even when the honest project-local result is “none detected.” Keep repository-native commands/scripts, repository-owned AI skills/commands, and recommended external/global tools distinct. `AGENTS.md` routes facts and validation entry points; it does not store step-by-step recipes, blanket pre-read requirements, or collaboration philosophy.

Do not collapse these concepts into a single generic sentence. Do not copy placeholder project values from a template.

### Skill discovery quality contract

When Phase 1 or Phase 2 found repository-owned skills or commands (`**/*SKILL.md`, `.claude/commands/`, `.cursor/commands/`, `ai-ide/commands/`, `.agents/skills/`):

- Record each path and the `description` frontmatter length.
- Flag descriptions over **~300 characters** (target under **~200**) or with overlapping when-to-use triggers.
- In Phase 4, surface flagged skills as **recommended narrowing** — suggest shorter descriptions, router-style root `SKILL.md`, and downstream detail files. Do **not** edit skill files unless the user confirms in Phase 4/5.
- Do not copy recipe-style step lists from skills into `AGENTS.md`; the tool index routes to named skills only.

### Subtraction signals (existing project entries)

When root `AGENTS.md` or `CLAUDE.md` already exists:

- Scan for duplicated goals, facts, rules or design constraints across the relevant entries, `always` steering, and skills.
- Flag `steering` or `.kiro/steering` files with `inclusion: always` (or equivalent) over **~100 lines**.
- Flag blanket pre-read, full-suite test, or always-ask wording not tied to a risk tier.
- Include findings in the Phase 4 summary as **recommended narrowing** (`merge`, `narrow`, `manual` scope, or `delete` duplicate) — not auto-applied.
- Prefer `patch-section` over `overwrite` when narrowing accidental friction; preserve intentional production, payment, migration, and auth safeguards.

### AGENTS anti-bloat (frozen / planning prose)

When root `AGENTS.md` already exists:

- Flag sections such as **Current status**, **Roadmap**, **Frozen decisions**, or long phase narratives that belong in human `docs/` (implementation truth, ADRs, roadmaps) — not in always-loaded **事**.
- In Phase 4, recommend **move to `docs/`** with a one-line summary + link left in `AGENTS.md`; do not invent ad-hoc filenames like `00-*.md` unless the target repo already uses that pattern.
- `AGENTS.md` should keep ports, commands, layout, runtime contracts, and **tiered** tool routing — not full multi-phase construction history.

When repository-owned skills exist, draft **three-tier** tool tables (mandatory gates / user-invoked ops / on-demand tools) per the `AGENTS.md` mold; never imply every skill runs before every commit.

- **AI trace and tool-index disambiguation** (read evidence paths before naming `AGENTS.md` sections):
  - `hooks` under `lib/hooks/`, `src/hooks/`, `hooks/`, or React/Next component source → label as **Code Hooks (React)** (or equivalent factual heading). These are application hooks, not Harness workflow adapters.
  - `hooks` under `.claude/hooks/`, `.codex/hooks/`, or explicit IDE/tool hook config → workflow/IDE hooks; only then use workflow-adapter wording.
  - Use a heading labelled `AI Assistant Tool Index`; a locale-matched explanatory suffix such as `（技能工具箱）` is allowed. Nest it under Tool and Documentation Routing when that core section is present, and split it into three evidence classes:
    - **Repository-native commands and scripts**: executable commands or scripts declared by target-repo manifests, CI, or authoritative ops docs.
    - **Repository-owned AI skills and commands**: Skill/command/workflow files that physically exist under the target repo. If none exist, say so briefly.
    - **Recommended external/global tools**: include only when the user explicitly selects them, authoritative project docs route to them, or the active IDE exposes them and the user asks to preserve that toolbox. Label them as not bundled and availability-dependent; never claim they are installed project dependencies.
  - Plugin-provided commands such as `/harness-init` may appear only in the external/global subsection unless the target repo contains its own copy.
  - If no project-local skills exist, say so briefly instead of omitting the tool index.
  - If a trace is ambiguous, prefer a factual path-based description over inventing adapter terminology.

- **Cursor pair contract**: `.cursor/rules/harness.mdc` and `.cursor/commands/harness-init.md` must describe the agent-native five-phase flow. They must **not** instruct users or agents to require Node/npm/npx/tsx or `.harness/runs/` for onboarding.

The Cursor pair is one logical project entry but two physical paths; both files carry the same Per_File_Action and surface as two summary/write entries.

### Draft locale

Resolve one **resolved locale** for body prose before drafting.

**Priority — explicit user locale instruction is a hard override (overrides 2–4):**

1. **Explicit user locale instruction this session** — e.g. "write AGENTS in Japanese", "switch all entry docs to English". Applies even when existing `AGENTS.md` / `CLAUDE.md` use another language.
2. Primary language of existing root `AGENTS.md`, `CLAUDE.md`, `VISION.md` or `DESIGN.md` body prose (when the user did not specify).
3. Evidence from `README`, `docs/`, source comments, commit/PR/issue samples you read in Phase 2.
4. Language of the current `/harness-init` conversation.
5. Still unclear → ask the user once before Phase 4; **do not silently default** to Chinese or English.

**Hard constraints:**

- Within this run, body prose in `AGENTS.md`, `CLAUDE.md`, conditional `VISION.md` and `DESIGN.md`, and `steering/harness-recommendations.md` must use the **same** resolved locale.
- Role labels **愿 / 事 / 法 / 设** remain Harness layer notation regardless of body locale.
- `patch-section`: preserve bytes outside the named `##` sections verbatim. New or rewritten bytes inside follow the resolved locale (priority 1 wins over legacy section language).

### Sanity_Floor self-check

For every Draft, cross-reference it against `Grounding_Summary` and the evidence paths you read. The Draft's claims about declared languages, frameworks, package managers, repo shape, detected AI-tool traces, and design-surface evidence MUST be supported by those repo facts. If a Draft contradicts grounded evidence, either patch the Draft to match or classify the run as `Sanity_Floor_Violation`, stop before Phase 4, and report which file and which fact diverged.

### Draft Quality Check

Before Phase 4, review the completed Drafts. Fix every detected issue before showing the summary:

1. Verify every referenced project path exists or is an explicit new document in the same draft write set; verify links and anchors again after apply.
2. Check dynamic claims against their sources. Distinguish defaults from effective settings, test definitions from runs and approved requirements from observed behavior. Preserve unresolved discrepancies with their scope. Reject wording that treats an entry file as conclusive evidence.
3. Do not present roadmap, target design, historical, deprecated, generated, or compatibility-only material as current implementation.
4. Remove any section that lacks project evidence; do not preserve empty conditional headings.
5. When current repository evidence defines owners or responsibility boundaries, ensure the Draft preserves them instead of listing directories alone.
6. When current repository evidence defines validation gates, record which contract each gate protects in `AGENTS.md`. Note when an automatic check runs, including relevant path or event conditions, where repository configuration establishes the trigger.
7. Keep external/plugin/global tools out of repository-owned subsections.
8. Keep copied iteration logs, large test output, stale snapshots, and fast-changing status out of root entry drafts. Feature pages retain scoped validation results under their own contract. Do not include sensitive credentials in generated content.
9. Check that the drafts introduce no duplicate owners, placeholder steering or phantom links. For a new vision, identify a decision it would help resolve or the explicit request. Keep the smaller form when neither applies.
10. For feature documents, check coverage limits, unique owners, version-qualified validation, and synchronization of current issues with summaries using the feature documentation contract.
11. For every proposed operational rule, confirm a current owner/caller and recurring decision value; reject a rule that adds more permanent state or maintenance than the observed problem.
12. **Do not duplicate enforced checks:** Confirm the Draft does not restate rules already held deterministically by the repository's detected compiler flags, linters, CI scripts, or pre-commit hooks — route to the check command in `AGENTS.md` instead. (Keep `/harness-init` lightweight and independent: do not require a full steward audit or ablation eval as a prerequisite for initialization.)
13. For a new `CLAUDE.md`, verify five separate core-principle subheadings, a requirement gate with a simplification subsection, completion boundaries, and risk-proportional verification. For existing files, preserve their approved scope and equivalent project-specific structure; report missing obligations rather than silently overwriting unrelated sections. Detailed methods remain task-scoped references, and generated links must resolve in the target rather than point at plugin-only template paths.

Checks 5 and 6 are evidence-conditional: do not invent owners, boundaries, or gates when the repository does not define them. If an issue cannot be corrected from the evidence already read, classify the run as `Draft_Quality_Failure`, stop before Phase 4, and report the failed check without writing files.

### Empty_Draft_Failure

If any resolved file whose Per_File_Action is `create`, `overwrite`, or `patch-section` produces an empty or zero-length Draft, classify the run as `Empty_Draft_Failure`, stop before Phase 4, and report the empty Draft list. Do not present empty Drafts for confirmation.

### Root_Frontmatter_Failure

If a new plain Markdown entry (`AGENTS.md`, `CLAUDE.md`, `VISION.md` or `steering/*.md`) starts with YAML frontmatter (`---`, `description:`, `alwaysApply:`), classify the run as `Root_Frontmatter_Failure`, strip the frontmatter, and rerun Sanity_Floor before Phase 4. Frontmatter is allowed only for `DESIGN.md` design tokens and `.cursor/rules/*.mdc`.

---

## Phase 4 — Show & Confirm

Render a per-file summary, ask for one yes/no, and only on `yes` apply the confirmed Drafts.

### Progress feedback

Before rendering the summary:

> Phase 4: rendering summary for your review...

### Summary template

One line per physical path (two for the Cursor pair). Name every affected section in the evidence, including any reused direction owner. For a skipped standalone vision, state where the purpose already lives or why it was omitted. Use absolute paths. The format is:

```text
<absolute-path> | action: <create|overwrite|patch-section|skip> | evidence: <one sentence>
```

For `skip` entries, set `evidence:` to the one-sentence reason. The summary does NOT include full Draft contents or full diffs by default. If the user asks to inspect a specific Draft or diff, provide it on demand.

After the summary, ask exactly one question:

> Apply these changes? Reply **yes** or **no**.

If the user replies anything other than `yes`, treat the run as cancelled and write nothing.

### On `yes` — confirm the write set

Before writing, create an internal `Confirmed_Write_Set` from the exact Draft bytes:

```text
entries: [ { path, action, content, evidenceReason } ]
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
- Write `entry.content` verbatim.
- Re-read each written file when possible and verify that the landed text matches `entry.content`.
- When moving a purpose section, write and verify its new home before replacing the original text or redirecting links. If verification fails, leave those dependent files untouched and report them as blocked.
- Continue independent writes after per-entry failures and report each failed path.

After the function returns, report to the user:

- counts: `applied`, `skipped`, `failed`
- written paths
- any per-entry failures: each path and its error
- any post-write mismatch where re-read content differs from the confirmed Draft
- changed document link/anchor checks and any incomplete direction moves, catalog or summary updates after a write failure

### Rollback

If the user says "undo", "revert", "rollback", or similar after a successful apply, restore from the pre-write bytes you captured when the harness still has them in context. If the current session no longer has recoverable pre-write bytes, say so and ask before making any destructive change. Never run a broad git reset.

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
| 7 | Running Node/npm/npx/tsx as a required user onboarding step | `/harness-init` must work through agent file inspection and file writes. Maintainer smoke scripts are separate from the user path. |
| 8 | Treating plugin-provided or global skills as target-repo installed skills | Keep repository-native commands/scripts, repository-owned AI skills/commands, and recommended external/global tools in separate labelled subsections. External tools may be recommended, but they are not bundled project dependencies. |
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
- [AGENTS.md](../../../templates/AGENTS.md) — required Facts (事) core structure, evidence-conditional sections, and three-class tool/document routing
- [CLAUDE.md](../../../templates/CLAUDE.md) — required Protocol (法) structure, layered model, decision priorities, and risk-tiered RIPER Gate
- [DESIGN.md](../../../templates/DESIGN.md) — conditional Design (设) structure
- [harness-recommendations.md](../../../templates/steering/harness-recommendations.md) — conditional project-specific overrides
- [cursor-pair.md](../../../templates/adapters/cursor-pair.md) — optional Cursor adapter

Adapt each template to target-repo evidence and the resolved locale. Preserve required concepts, replace placeholders, and omit unsupported conditional sections, example tools, and sample tokens; do not copy these files wholesale. Generated target links must resolve within the target repo, not point back to plugin templates. An existing target document is patched under the section-boundary rules above, not replaced merely to match a template.

Read [engineering references](../../../references/engineering/) only when the task needs them. Draft target files from the relevant templates and project evidence.
