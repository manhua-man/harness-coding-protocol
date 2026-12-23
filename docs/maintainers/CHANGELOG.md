# Changelog

## Unreleased

- 2026-12-24 — Map user and project guidance. Allow project navigation to include configured specialists, teams and knowledge bases where useful. Omit empty categories and distinguish recommendations from host availability.

- 2026-12-22 — Add an independent `harness-global` entry for shared user instructions with per-host adaptation, preview, scoped updates and private backups. Keep project initialization separate.

## 2.7.0 — 2026-12-22

### Changed

- 2026-12-22 — Organize new protocols into seven chapters with eight independently named engineering principles. Check actionable decisions before confirmation and after writing. Preserve useful existing structure during audit and revision. Select recovery guidance from observed state or artifact lifecycles.
- 2026-12-21 — Restore the AGENTS.md tool index for project AI skills and slash commands, task-specific external recommendations and related technical references. Keep native commands with verification. Check adoption before classifying archived skill files.
- 2026-12-21 — Align project entry templates, initialization, audit and revision around the decisions a reader must make. Keep routes to owners, commands and checks. Preserve the five engineering principles, authorization, recovery, requirement and verification boundaries without requiring duplicate headings or tool inventories.
- 2026-12-21 — Reuse approved purpose and experience guidance. Cover UI, game, CLI and API/SDK decisions where relevant. Limit requested design token changes to verified existing YAML scalars, protect unrelated bytes and skip stale drafts. An unchanged initialization needs no approval.

- 2026-12-15 — Treat AI entries as navigation for project evidence. Check current behavior against applicable source, configuration and results. Preserve agreed requirements and permissions when the implementation diverges. Align init, audit, revision, human docs sync and the Cursor adapter.
- 2026-12-15 — Skip documentation by default for one-off scripts. Distinguish a usage gap from a recurring decision before proposing direction, regardless of project size.
- 2026-12-15 — Add optional project direction (愿) alongside facts (事), protocol (法) and design (设). Init reuses an existing purpose, proposes a compact section or a standalone vision when justified, and skips unsupported goals. Projects keep their own release plans. Treat changes to one README as one confirmed draft and verify the destination before moving direction text.
- 2026-12-15 — Route approved direction through revision, audit, human documentation sync and the Cursor adapter. Protect shared sections and leave unresolved goals for human review. Fix invalid YAML in the audit skill description.

### Verification

- 2026-12-21 — Isolated agent exercises with simulated approvals covered a CLI with existing guidance, a game with a palette mismatch and a ledger with a read-only snapshot. Verified decline without edits, unchanged repeat initialization, read-only audit, scoped token and body updates, and two focused ledger checks. These exercises did not run a live IDE slash command or establish game behavior.
- 2026-12-21 — Repository link and template readability checks, five static contracts and Claude Code strict validation passed. An isolated Codex project discovered all eight skills. The general validator still rejects the pre-existing Claude-specific `argument-hint` on init.
- Claude Code strict validation passed for both manifests and the skill directory. Local Claude Code initialization and Codex project skill discovery exposed all eight entries in isolated environments. The general skill validator does not accept Claude’s existing `argument-hint` field. The remaining fields passed separately.
- Isolated agent exercises with simulated replies covered two small utilities, a maintained library and an export UI. They tested existing purpose reuse, a standalone vision without UI, design without a separate vision, refusal without edits, two README sections in one write, a read-only audit and a repeated direction update. A fifth fixture kept the original purpose and dependent links intact after a simulated destination failure, then completed the move on retry. Discovery was tested separately from these simulations. No live model was invoked through either host.

## 2.6.0 — 2026-12-08

### Changed

- 2026-12-08 — Record check ownership, coverage, and evidenced execution paths in AI-doc audits and initialization. Verify that rule changes select their regression tests, and add an optional two-case probe for one rule or skill.

- 2026-12-08 — Apply the check-first rule to ordinary AI-doc maintenance through the default protocol template. Put enforcement routing in Step 3 of `revise-ai-docs` and verify coverage and the execution path before retiring prose.

- 2026-12-07 — Rename `project-ai-docs-steward` (`ai-ide/skills/project-ai-docs-steward/`) to `audit-ai-docs` (`ai-ide/skills/audit-ai-docs/`) with no duplicate compatibility wrapper, adding byte-sized inventory, three-bucket claim classification (`Restates code / types / configs`, `Mechanically enforceable`, `Irreducible judgment call`), evidence-backed `Grep`/`Read` spot-checks, a Hot-vs-Cold executive summary, and an actionable-only grouped per-item user decision table while preserving pure-doc permissions (`Read, Glob, Grep, Write, Edit`). Split code enforcement and empirical benchmarking into two dedicated skills registered in `.claude-plugin/plugin.json`: `enforce-ai-rules` (convert enforceable prose rules into compiler checks, typed APIs, linters, CI scripts, or tests after per-item approval) and `ablate-ai-docs` (blinded A/B/C worktree ablations, transcript open-rate audits, pre-registered `+2` pruning, failure-to-check ratcheting, and a 4-panel visual scorecard). Update `harness-init` to detect existing automated enforcement and avoid duplicating it in root docs, and add the `Can a check hold it?` gate to `revise-ai-docs`.

- 2026-11-30 — Absorb `unslop` prose-hygiene rules directly into `doc-governance` (`ai-ide/skills/doc-governance/SKILL.md`) for incremental sync and convergence, adding bilingual AI-tell checks without adding a new skill or file.

- 2026-11-29 — Register Update Docs and Revise AI Docs as skills. Codex can discover each directly and resolve Revise AI Docs' link to Project AI Docs Steward from the installed skill directory.

- 2026-11-29 — Clarify the plugin's two capabilities and their owners. Centralize the feature documentation contract and output templates, consolidate human docs guidance in Doc Governance, and separate optional engineering references from generated content. Retire the unregistered init and steward command wrappers and two redundant navigation files. Remove the media pipeline quality skill from plugin distribution. Strict Claude Code manifest validation and local runtime discovery passed for all six remaining entries. Isolated Grok installs discovered init and steward as skills before and after the change. Local Markdown links and anchors passed.

- 2026-10-27 — Register the incremental-maintenance and human-doc commands in the plugin manifest. A native Claude Code session loaded the installed plugin but omitted these two commands from its actual slash-command catalog; the init and steward entries already come from registered skills. Document Claude Code's namespaced invocation to distinguish this plugin from global aliases. Native generation validation is tracked separately from command discovery because the configured default model was unavailable.

- 2026-10-27 — Make `templates/` the single source for root-entry templates and adapters. Init reads it directly; remove the duplicate AGENTS, CLAUDE, and DESIGN scaffolds and move the unique Cursor pair and conditional steering template into it. Preserve source-evidence precedence in the CLAUDE template, replace copied Cursor sample facts with grounding instructions, and align Cursor routing with task-scoped reads. Update both README languages and maintainer ownership/checks. Validation: init skill quick validation, 62 local links, 6 heading anchors, all five static contracts, five registered skill paths, and diff whitespace checks pass. An isolated agent run on a Python CLI with Cursor configuration made no writes before the simulated confirmation, then applied four confirmed drafts with read-back equality; DESIGN, generic steering, and duplicate feature docs were skipped. This is local agent evidence, not installed-plugin discovery or real Cursor/Claude host verification; those probes were not run.
- 2026-10-21 — Establish engineering rule ownership across the default CLAUDE mold, synchronized init scaffold, and generation checks: five core principles with individual subheadings, requirement/simplification gates, completion boundaries, and proportional verification. Move optional detailed methods to the existing M5 reference; scope state/data recovery and Karpathy examples to actual contracts. Adopt core sections for plugin maintenance through CONTRIBUTING and update README, steering index, steward checks, and real-IDE smoke probes. No project-specific migration, auth, or batch-performance policy is installed by default. Validation: both changed skills pass quick validation; 58 local link targets and 3 heading anchors resolve; all five static contracts, plugin skill paths, mold/scaffold required-block parity, and diff whitespace checks pass. Real IDE generation and behavioral probes have not been run; generated behavior remains unverified.

- 2026-10-21 — Add `--audit-corpus` routing across update-docs, documentation-architecture, and public indexes. Retain full-text corpus auditing, bidirectional code/document inventory, completed-plan retirement, and deliverable checks while making coverage, examples, historical retention, approvals, and validation proportional to the requested scope. Distinguish internal configuration preservation from external credential sharing. Integrate upstream plugin skill registrations, dual-axis guidance, and the optional layout checker; document its limitations. Validation: both edited skills pass quick validation; all 45 local links in changed files resolve; all five static contracts, plugin skill paths, and diff whitespace checks pass. Real IDE behavior probes were not run; runtime behavior remains unverified.

- Add evidence-backed feature catalog generation to init, feature/result consistency assessment to steward, and affected-owner synchronization to update-docs. Restore the declared documentation-architecture skill with a shared contract and adaptable catalog/page assets; preserve existing ownership and project-specific evidence retention. Root molds route to detailed feature owners without copying volatile status.

- `templates/CLAUDE.md` and init scaffold: add **Precise and Relaxed** (精准且宽松) — scope read/review/test/edit to task risk; precise on contracts/invariants/implementation detail; relaxed on unrelated pre-read and full-suite tests; consolidate Completion friction/testing bullets under it.
- Add `Communication` section to `templates/CLAUDE.md` and init scaffold (conclusion-first, direct disagreement, no hypothetical disclaimers); soften default list/table preference.
- Gate tiering in `templates/AGENTS.md` (mandatory / user-invoked ops / on-demand); `templates/CLAUDE.md` Specialized Tool Gates example table; init anti-bloat for frozen planning prose in AGENTS; steward Gates audit axis.
- `harness-init`: skill discovery quality contract, subtraction signals for existing root truth, communication habits in required conceptual blocks.
- M4 steward: skill description budget (~200 target, ~300 flag); plugin command/skill descriptions shortened; CONTRIBUTING dogfood rule for short frontmatter.
- `REFERENCES.md`: community practice section for subtract-first and skill description diet.
- M1 contract: task-scoped entry reading, routing-not-recipes `AGENTS.md`, completion/approval boundaries and skill precedence in `CLAUDE.md`; remove blanket "read both every session" and "Context First".
- M4 steward: mandatory autonomy & friction audit (reading, testing, approval, completion, skills, duplication); discovery includes repository-owned skills/commands.
- M3 `/revise-ai-docs`: dedupe/merge/delete before add; route safe autonomous zones and targeted validation to AGENTS.
- README M1/M4 descriptions updated for always-on constraints and friction audit.
- Add `docs/maintainers/REFERENCES.md` (external source bibliography only; with CHANGELOG in `docs/maintainers/`).
- Rewrite root `README.md` around M1–M5 capability modules instead of repository directory structure.
- Collapse `docs/maintainers/` to `CHANGELOG.md` only; merge maintainer rules, smoke probes, roadmap, and capability notes into `CONTRIBUTING.md`.
- Add Ablation Verification (消融推演) to the opt-in M5 mold as the operating procedure for Counterfactual Deletion: after a first draft, inline or delete the extra layer if core logic and tests still hold and there is no real polymorphism.
- Rewrite `pipeline-quality-audit` around detect → repair/retry/fallback → quarantine/diagnose → terminal non-delivery, removing project incident dumps and generic hard-rejection doctrine.
- Make always-on protocol prioritize correctness, explicit authorization, user-owned data, and complexity that is justified by observed recurring work.
- Add opt-in stateful-operation guidance for idempotent install, path-independent artifact identity, short recoverable units, cancellation, clean, automatic GC, and scoped writers; `/harness-init` suggests it only from repository evidence.
- Require `/revise-ai-docs` and the docs steward to prove recurrence, future decision value, and net simplicity before promoting a learning into durable rules.
- Preserve the full Facts (事) / Protocol (法) / Design (设) division and layered model as required `/harness-init` output concepts rather than optional style hints.
- Split `AGENTS.md` tool routing into repository-owned tools and explicitly labelled recommended external/global tools.
- Move M5 to an opt-in, reference-only steering mold at the same level as Karpathy examples; replace mandatory RIPER mode declarations with a risk-tiered RIPER Gate in core protocol.
- Keep `templates/` as full human-readable reference molds while removing plain-Markdown frontmatter conflicts and the whole-document fence around `karpathy-examples.md`.
- Allow the docs steward to maintain confirmed `/harness-init` outputs before their first git commit while preserving unknown untracked files.
- Rename the docs steward skill metadata key from `tools` to the valid `allowed-tools` field.
- Allow `/revise-ai-docs` to create an explicitly approved, project-adapted, reference-only steering file without auto-copying generic examples.
- Move duplicated inline scaffold bodies out of `harness-init/SKILL.md`; the skill now routes to the standalone scaffold files.
- Add the `documentation-architecture` skill for lifecycle-aware human-doc inventory, ownership convergence, migration, and relative-link validation without imposing a preset directory tree.

## 2.5.0 — 2026-07-16

### Changed

- `/update-docs` (`ai-ide/commands/update-docs.md`): add **doc-governance rules** (generic norms only):
  1. single source of truth + split by duty  
  2. prefer update over create; current line only  
  3. align with implementation; tight scope  
  4. precise and brief (no preach / no double restatement)  
  5. do not rewrite existing sensitive config presentation without user request  
  6. conflict order: user turn > code/`AGENTS.md` > mainline human truth > archive  
- Writing layout table tightened; task/output mention governance and de-duplication.
- Path-association note: optional mapping tables stay in the **target repo**, not in this protocol command.

### Not included

- Domain-specific truth sources (identity fields, project path maps, stage roadmaps) — those belong in each app repo’s `docs/` / steering.

## 2.4.0 — 2026-07-08

Lean plugin layout: user path is README + `ai-ide/` (AI IDE); maintainer notes live under `docs/maintainers/` only.

### Removed

- `scripts/`, `.github/workflows/`, `tsconfig.json`, `templates/auto-detect/`
- Root `AGENTS.md` / `CLAUDE.md` (output molds stay in `templates/`)
- Root `commands/` — merged into `ai-ide/commands/` (AI IDE folder)
- Renamed `.claude/` → `ai-ide/` (vendor-neutral AI IDE surface)
- Maintainer theory tree: `bundles/`, `run-contract.md`, `architecture.md`, and related indexes
- `docs/maintainers/dogfood/`, `benchmarks/`, redundant capability stubs

### Changed

- README: two-repo clarity, shared IDE install, bilingual
- Templates: 事/法 stack aligned with target-repo best practice
- Maintainer hub: `docs/maintainers/README.md` + `maintenance.md` + `entry-smoke-probes.md`
- `/harness-init`: optional Cursor adapter only; target repos choose command path
- Verification: IDE `/harness-init` on a target repo (see `CONTRIBUTING.md`)

## Earlier versions

Pre-2.4.0 release notes were dropped during this cleanup. For archaeology, see git history before the v2.4.0 squash commit.
