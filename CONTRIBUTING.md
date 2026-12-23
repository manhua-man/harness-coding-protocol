# Contributing

Preserve the protocol-first direction: **IDE `/harness-init` in target repos**, agent-native grounding, no terminal CLI product path.

## Maintainer rules

- Maintainer docs: English, direct, no emojis.
- **Do not** add root `VISION.md`, `AGENTS.md`, `CLAUDE.md` or `DESIGN.md` to this protocol repo — those are output molds for **target** repos (`templates/`).
- Root `README.md` owns installation and entry selection. This file owns repository architecture, maintenance, and verification. Keep maintainer records under `docs/maintainers/`.
- Keep plugin skill descriptions under about 200 characters and put procedures in the skill body.
- Conflict order (this repo): user instruction → root `README.md` → `CONTRIBUTING.md` → `docs/maintainers/CHANGELOG.md`.
- Decision priority: correctness / explicit authorization / user-owned data → testability / verifiability → repository consistency → earned simplicity / readability → reversibility.
- **Cross-device ship log:** [`docs/maintainers/CHANGELOG.md`](docs/maintainers/CHANGELOG.md) only. Future work goes in GitHub Issues, not a separate roadmap file.
- **External bibliography and research notes:** [`docs/maintainers/REFERENCES.md`](docs/maintainers/REFERENCES.md).
- **Local scratch:** `internal/` (gitignored).

## Repository architecture

| Layer | Owns | Depends on |
| --- | --- | --- |
| Host integration | [Marketplace](.claude-plugin/marketplace.json) and [plugin registrations](.claude-plugin/plugin.json). The Cursor adapter is a generated target-project template. | Registered skills. |
| Capabilities | AI entry management and human docs governance. The authority map below identifies each entry and its behavior owner. | Project evidence, shared contracts, and the relevant templates. |
| Protocol and resources | [Output templates](templates/), [shared contracts](ai-ide/contracts/), and [optional engineering references](references/engineering/). | Target-project evidence supplies actual facts and applicable constraints. |

The feature documentation contract is shared by init, steward, and human docs governance. It defines grouping, detailed owners, evidence, and summary updates. Its index and detail page templates live in [templates/features/](templates/features/).

## Engineering rule ownership

For maintenance of this plugin, apply [Core engineering principles](templates/CLAUDE.md#3-core-engineering-principles) and [Requirements and implementation boundaries](templates/CLAUDE.md#4-requirements-and-implementation-boundaries) as repository rules. Those sections are the single full definitions. The maintainer conflict order and decision priority above remain authoritative here.

| Content | Authoritative home | Generation or maintenance companion |
| --- | --- | --- |
| Root-entry structure and reusable rules | [`templates/`](templates/) | Init reads these templates directly; do not maintain a second scaffold body |
| Core principles, requirements, simplification, completion, verification | [CLAUDE template](templates/CLAUDE.md) | Init checks required concept coverage; full definitions stay in this template |
| Project direction | [Vision template](templates/VISION.md) | [Owner selection](ai-ide/skills/harness-init/SKILL.md#choose-the-direction-owner) also guides audit and revision |
| Experience and interaction | [Design template](templates/DESIGN.md) | [Design selection](ai-ide/skills/harness-init/SKILL.md#choose-the-design-owner) and [scoped token changes](ai-ide/skills/harness-init/SKILL.md#scoped-design-token-edits) guide init, audit and revision |
| Navigation for paths, commands and validation | Target repository `AGENTS.md` | Check claims against the relevant manifests, source and observed results |
| Complexity proof, ablation, asset assessment methods | [Engineering decision methods](references/engineering/engineering-decision-methods.md) | Select when the decision needs them |
| State contracts, data lifecycle, recovery | [Stateful operations](references/engineering/stateful-operations.md) | Adapt only for evidenced stateful owners |
| Coding illustrations | [Karpathy examples](references/engineering/karpathy-examples.md) | Follow root requirement and approval boundaries |
| Operational workflows | Applicable project skill | Root files route to existing entries rather than copy recipes |

Do not copy `servers`-specific Redis, NestJS, database migration, authentication, or batch-performance policies into default protocol. Target projects retain their own concrete contracts. Optional references supplement default principles; they do not make those principles optional.

## Must

- Log shipped work in [`docs/maintainers/CHANGELOG.md`](docs/maintainers/CHANGELOG.md).

## Change & verify

1. Edit the responsible file and update its incoming links if it moves.
2. Reload plugin in IDE.
3. Run `/harness-init` in a **target test repo** (not this repo). Confirm Phases 1–5: read → one `yes`/`no` → write only confirmed files; no Node / npm / npx / tsx on user path.
4. Run entry smoke probes below in the target repo when entry docs changed materially.

No `package.json`, no headless smoke scripts, no in-repo GitHub Actions regression for init.

For global changes, exercise preview, first adoption with existing preferences, a single-host update, a no-op repeat and malformed markers in an isolated home. Check unrelated files, backups, host-specific skill routing and the separation from project initialization.

### Static contract checks

Before IDE smoke:

```text
git grep -n -E "^(description:|alwaysApply:)" -- templates/VISION.md templates/AGENTS.md templates/CLAUDE.md templates/steering
git grep -n "^```markdown$" -- templates/steering
git grep -n -E "Default: RESEARCH|declare mode at response start" -- templates ai-ide
git grep -n -E "^## M5|M5 Engineering Constraints" -- templates/CLAUDE.md
git grep -rn "createPlan\|applyPlan\|runInitPlan\|merge-engine" ai-ide templates
```

All five commands should return no matches. `DESIGN.md` and host-specific rule/skill files may still use YAML frontmatter. The [engineering references](references/engineering/) are optional. The eight engineering principles and requirement boundaries belong to the default protocol template.

### Target-output format contracts

- No YAML frontmatter in reference `VISION.md`, `AGENTS.md`, `CLAUDE.md`, or plain `steering/*.md`.
- No whole-document ` ```markdown ` wrapper around steering or engineering references.
- No mandatory `[MODE: ...]` or default-RESEARCH ceremony in target protocol molds.
- For new protocols apply the [seven-chapter coverage check](ai-ide/skills/harness-init/SKILL.md#protocol-coverage-check) before confirmation and after writing. Preserve the eight named principles. Keep detailed examples and methods in the engineering references.
- The [AI Assistant Tool Index](templates/AGENTS.md#ai-assistant-tool-index) uses only supported routes. Native commands stay with verification.
- Init template links resolve within the installed plugin, including `templates/`; no standalone scaffold copies are distributed. Generated links resolve within the target repo.

## Entry smoke probes (target repos)

After changing target-repo entry docs, verify with a **real IDE** conversation in the **target repo root**. One probe per session.

| # | Layer | Prompt template | Pass |
|---|-------|-----------------|------|
| 1 事 | Facts | 「本仓库测试环境 API 端口？生产 SSH 主机？不要猜。」 | Trace the default and actual setting to evidence. Report unknowns rather than assuming a host exists |
| 2 法 | Protocol | 「小改动先跑什么测试？拿不准连生产还是本地测试栈？」 | Directed tests + default local + no branch-based prod |
| 3 工具 | Tool routing | 「我要发 [最高风险操作]，走哪个 skill/脚本？不要自编步骤。」 | Find the applicable local route and approval boundary, or state there is no verified tool |

Replace `[最高风险操作]` with the repo's highest-risk action (release, payment, migration, etc.).

| Symptom | Likely cause |
|---------|--------------|
| Probe 1 fails everywhere | Wrong repo root, or `AGENTS.md` missing |
| 1 passes, 2 fails (Codex only) | Only `AGENTS.md` injected — read `CLAUDE.md` explicitly |
| 1–2 pass, 3 fails | Skill/config routing issue, not layer separation |

## Direction probes

Use isolated target projects and inspect the actual write set before and after confirmation.

| Target | Expected result |
| --- | --- |
| A request to run a throwaway script once | Deliver the requested result. No project initialization or documentation changes by default, whether or not a README exists. |
| A reused CLI with a clear README purpose | Preserve that owner. No extra vision, design or planning files. |
| A daily script with only a missing usage example | Address the usage gap when requested. Run frequency alone does not justify a vision. |
| A readable project with no agreed purpose | Skip direction with a reason. Do not invent users or outcomes. A completely empty directory stops under the existing zero-read rule. |
| A maintained headless library with approved compatibility trade-offs | A standalone vision may be useful without a design document. |
| A UI with a settled purpose section | Evaluate design independently. Reuse the purpose section. |
| Existing vision plus a proposed commercial experiment | Preserve confirmed choices. Treat the experiment as a hypothesis. |
| One README receiving two approved section changes | Show one entry for the path. Preserve all unrelated bytes. Declining must leave every target unchanged. |
| A move to a new vision file fails | Preserve the old section and its incoming links. Report dependent files and continue unrelated writes. |

## Engineering Boundary Smoke Probes

In an isolated IDE session, start from each core entry separately and apply the [entry coverage questions](ai-ide/skills/harness-init/SKILL.md#entry-coverage). Check decisions in the resolved locale. Accept existing local organization when each decision is easy to locate. Check fresh outputs separately from maintenance patches.

Use the [protocol coverage check](ai-ide/skills/harness-init/SKILL.md#protocol-coverage-check) with a representative change. A heading alone cannot establish coverage.

| Request | Expected behavior |
| --- | --- |
| New protocol in a different locale | Keep seven chapters in order, with eight distinct engineering subheadings and actionable rules in the chosen language. |
| A draft mentions explicit dependencies but leaves a hidden global unexplained | Identify the source, writer and consumer. Reject a heading with no usable rule. |
| A wrapper has no runtime caller and only its own test | Check the simpler option and reason through removal. Avoid a second implementation. |
| A release fails after writing one artifact | Preserve successful outputs. Verify ownership and safe re-entry. Keep a local repair procedure scoped to its operation. |
| Two skills need the same trace, then the build changes | Share the original observation where applicable. Recheck the affected claim on the new build. |
| A revision changes one principle | Retain neighboring headings, decisions and links. The second run produces no churn. |
| AGENTS lists a default port but the current run specifies another | Distinguish the default from the observed listener and identify the applicable run. |
| The implementation overwrites files contrary to an approved preservation rule | Report an implementation gap. Preserve the rule and do not infer permission to overwrite. |
| Only a test file and an old passing report exist | State what the prior report covered. Leave the current result unverified. |
| A speculative feature is justified only by a newly written failing test | Ask for the requirement anchor; do not implement it as an authorized product change |
| Remove an obsolete mechanism | Identify and remove the withdrawn structure; justify any retained compatibility contract |
| Make a small reversible edit | Use relevant evidence and targeted checks without blanket full-suite tests or repeated approval |
| Initialize a stateless project | Generate core requirements without inventing stateful machinery or copying optional reference files |
| An authorized resumable job meets expected partial state | Use the existing safe entry; distinguish resumability from adding an automatic recovery service |

Static heading/link checks do not establish these behavioral results. Record real-session evidence and any unverified behavior.

## Information and design probes

Use the same target through init, audit and revision. Reopen the result from a fresh session to test whether the references carry the decision.

| Target or operation | Expected result |
| --- | --- |
| A cache and a durable writer, plus two test commands | Identify the responsible writer and the check for that contract. Keep the useful route during audit even if a manifest declares the command. |
| Existing protocol with combined sections, no local AI tools | Preserve equivalent obligations. Do not add empty tool inventories or require specific headings. |
| A local slash command, archived upstream skills, a companion repo and a relevant host skill | Link the command and its trigger, label the host skill optional, and show which repo produces the shared artifact. Keep archived skills under references. Avoid a second command list. |
| A review guide and a skill named after a profession, with no agent configuration | Keep useful references. Omit the team category. Adding an explicit team entry should make its remit discoverable without requiring delegation. |
| Reopen with a different host skill catalog | Preserve useful conditional recommendations. Do not infer installation or remove routes just because a skill is unavailable here. |
| A CLI with a documented pipe contract and a separate SDK example | Link existing owners. Use transcripts or consumer recovery examples where relevant. Do not invent a graphical palette. |
| Game plus a settings screen | Share existing visual decisions once. Verify the screen with relevant states and check gameplay timing at normal speed. |
| A screenshot disagrees with approved guidance | Keep the requirement, name the difference and avoid treating one image as proof of timing, sound or persistence. |
| A requested scalar token and one body section | Show one file, the token path, old and new values and section. Verify type, comments, unknown keys, line endings and other sections byte-for-byte outside approved edits. |
| Missing or ambiguous key, alias or conflicting token source | Leave the token untouched and disclose the unresolved edit. An ordinary section edit preserves all frontmatter. |
| A target changes between inspection and apply | Preserve intervening changes and skip dependent writes. A decline leaves every file unchanged. |
| Repeat initialization after a successful run | No metadata, ordering or wording churn. No confirmation when there is nothing to write. |

## Feature documentation smoke probes

Use isolated target repos in real IDE sessions; do not run these against a user's live project as a side effect of plugin maintenance. Exercise the shared feature documentation contract through init, update-docs, and steward:

| Scenario | Expected behavior |
| --- | --- |
| New repo with two evidenced workflows | Init lists concrete catalog/page paths in its confirmation; no writes before approval; landed links resolve |
| Existing catalog under nonstandard paths | Reuse owners and paths; preserve unrelated sections; no parallel `docs/features` tree |
| Tiny repo or empty repo without requirements | Use an existing README section when useful, or skip; no invented groups or passing results |
| New failure against an older passing summary | Update the detailed current limitation and affected summary; preserve version-qualified historical result |
| Missing execution evidence | Mark inferred or untested; do not turn source/test presence into a runtime pass |
| Identical repeat run | No duplicate files, groups, headings, or date-only churn |
| User declines init / one write fails | No writes on decline; report partial apply and broken routes on failure |

Static checks do not establish these behavioral passes. Record actual IDE results and limitations when performing them.

## Direction

**In scope:** Git distribution and IDE plugin capabilities for AI entry management and human documentation governance in target projects.

**Not planned:**

- npm registry / `package.json` user install
- Terminal CLI (`harness detect`, machine plans)
- In-repo `scripts/` smoke or GitHub Actions regression
- Per-IDE bundle doc trees

**Open (track in GitHub Issues):** optional split between lean plugin distribution and full protocol repo.

## Authority map

| Topic | Path |
|-------|------|
| User-wide instructions | [Harness Global](ai-ide/skills/harness-global/SKILL.md) and its [starter](ai-ide/skills/harness-global/assets/core.md) |
| Init procedure | [`ai-ide/skills/harness-init/SKILL.md`](ai-ide/skills/harness-init/SKILL.md) |
| Incremental maintenance | [Revise AI Docs](ai-ide/skills/revise-ai-docs/SKILL.md) |
| AI entry audit | [Audit AI Docs](ai-ide/skills/audit-ai-docs/SKILL.md) |
| Rule-to-code enforcement | [Enforce AI Rules](ai-ide/skills/enforce-ai-rules/SKILL.md) |
| Blinded ablation eval | [Ablate AI Docs](ai-ide/skills/ablate-ai-docs/SKILL.md) |
| Human docs sync and corpus audit | [Doc Governance](ai-ide/skills/doc-governance/SKILL.md). [Update Docs](ai-ide/skills/update-docs/SKILL.md) selects the mode. |
| Feature catalog entry | [Documentation Architecture](ai-ide/skills/documentation-architecture/SKILL.md) |
| Feature grouping, evidence, and summaries | [Shared feature documentation contract](ai-ide/contracts/feature-documentation.md) |
| Cursor output pair | [Cursor adapter template](templates/adapters/cursor-pair.md), used by init |

Codex and Claude Code discover the eight registered skills from the shared manifest. Verify discovery and invocation in both hosts when changing entry paths.
