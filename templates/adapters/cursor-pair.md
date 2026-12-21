<!-- Conditional adapter template: draft the two paths below only when Cursor is in scope. Replace context placeholders with inspected target-repo facts; omit links to skipped targets. -->

<!-- file: .cursor/rules/harness.mdc -->
---
description: Cursor rule pack generated from Harness grounding
alwaysApply: true
---

# Cursor Harness Rules

> Cursor rules route tasks to the project’s own guidance and checks.

## Grounding Summary

<!-- Identify the project and point to its existing commands and checks. Avoid copying command lists into this adapter. -->

## Recommended Files

| Path | Purpose |
| --- | --- |
| VISION.md or the existing purpose section | Approved direction for scope decisions, where present |
| AGENTS.md | Project facts |
| CLAUDE.md | Collaboration protocol |
| DESIGN.md or existing experience guidance | Decisions and checks for the affected surface, when applicable |
| steering/*.md | Local overrides |
| .cursor/commands/harness-init.md | The single Cursor entry point: `/harness-init` |

## Harness Cursor Guidance

> HARNESS Cursor adapter block
Use AGENTS.md to find evidence, CLAUDE.md for collaboration, the selected vision owner for direction and the actual experience owner for design when applicable.

Verify disputed facts against the relevant source, configuration or observed results. Keep approved requirements and permissions intact. Include only real paths.
Harness is initialized only via `/harness-init` inside the IDE; never instruct the user to run terminal `harness` commands.
The agent inspects the project, drafts changes and requests one yes/no before any writes. It does not require Node/npm/npx/tsx or `.harness/runs/` artifacts for user onboarding.
On user `yes`, freeze the Confirmed_Write_Set and write only those files.
Default to incremental merge so existing user content is preserved.

<!-- file: .cursor/commands/harness-init.md -->
# Harness Init

Target project: `<grounded-project-name>`.

## Detected Context

<!-- Point to the relevant AGENTS.md section for stack and commands. -->

## Cursor Command Contract

> HARNESS Cursor init command
This is the only Harness onboarding command. Do not ask the user to run terminal `harness`, `npm install`, or `npm run smart`.
Step 1 — Grounding: establish stacks, frameworks, and AI tool traces from repo inspection.
Step 2 — Read & Judge: inspect relevant owners, reuse concise purpose sections, evaluate vision and design independently, and check evidence, section boundaries and nonempty drafts.
Step 3 — Draft & Confirm: group by physical file and name the exact sections. Preserve metadata.
For a new CLAUDE.md, follow the seven chapters of the Harness protocol template. Keep all eight engineering principles under separate subheadings. Check the actual decisions before confirmation and after writing. Preserve equivalent existing sections.
In the AGENTS.md tool index, separate project AI skills and slash commands, optional external skills matched to tasks, and related projects or technical references. Check activation before counting archived examples. Keep native commands with their checks.

For explicitly requested DESIGN.md token edits, verify the unique existing scalar, type and source. Show the exact path and old → new value. Preserve comments, formatting and unrelated bytes. Skip ambiguous or unverifiable edits.

If nothing changes, finish without confirmation. Otherwise ask one yes/no.
Step 4 — Confirm Write Set: on `yes`, freeze the exact Draft bytes.
Step 5 — Apply: write the confirmed bytes only if the inspected target is unchanged. Verify links, changed values and preserved content. Leave conflicts untouched.
Do not require `.harness/runs/` artifacts or TypeScript maintainer scripts for this command.

## Confirmation Rule

Apply only after the user explicitly confirms in chat. Do not show file-level Plan internals unless the user asks. If the user declines, leave target configuration files unchanged.
