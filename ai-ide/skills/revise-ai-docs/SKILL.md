---
name: revise-ai-docs
description: Update project facts, approved direction, design decisions or working rules in their existing owners. Preserve unrelated sections and make only explicitly requested token changes.
allowed-tools: Read, Edit, Write, Glob
---

Review this session for durable learnings about working with AI in **the current target repository**. Update the **minimal set** of files so future sessions load correct context.

Use the [entry coverage questions](../harness-init/SKILL.md#entry-coverage) for the affected decision. Follow only relevant references. A targeted correction needs neither reinitialization nor a full audit.

**愿** covers approved direction, **事** covers facts, **法** covers working rules and **设** covers design. For direction updates, resolve the [existing owner](../harness-init/SKILL.md#choose-the-direction-owner) before editing. A short purpose in a README can be the owner. Keep unrelated human documentation out of scope.

Check factual corrections against the relevant source, configuration or observed result. If an approved contract and implementation differ, keep the contract and describe the gap. Do not promote a historical run or an unverified claim to current fact.

## Step 1: Reflect

What would have changed a future decision? (commands, ports, test patterns, module boundaries, recurring tool behavior)

Apply the following tests to proposed recurring lessons. A verified fact correction or an explicitly approved direction or design change can stand on its own.

- **Recurrence** — evidence that the situation can recur, not merely that it happened once.
- **Future decision value** — a future agent would choose differently because this rule exists.
- **Net simplicity** — the rule removes more repeated discovery or error than the permanent documentation, state, and maintenance it adds.

Prefer deleting or simplifying a stale rule over adding another exception. One-off incidents, temporary workarounds, speculative governance, and rules with no current caller are not durable learnings.

**Before adding**, check the relevant fact, protocol, purpose, design, steering and repository skill owners for the same topic (reading, testing, approval, completion, tool routing). If a rule already exists:

- **Merge** into the existing owner instead of adding a duplicate
- **Narrow** scope if the old rule is too broad (accidental friction)
- **Delete** the stale rule if the new learning supersedes it

Subtraction counts as a durable learning when it removes recurrence cost or conflicting instructions.

## Step 2: Find target files

| Kind | Path |
|------|------|
| Approved direction | Existing purpose section or `./VISION.md` when warranted |
| Facts | `./AGENTS.md` |
| Protocol | `./CLAUDE.md` |
| Design choices | Existing experience or design owner |
| Personal (gitignored) | `./.claude.local.md` if appropriate |
| Scoped rules | `steering/*.md` or `.kiro/steering/*.md` |

Keep reusable lessons brief. For a direction change, record the confirmed choice and why it matters. Preserve unrelated sections. When moving a decision, verify its new home before replacing the original with a link. Update affected links in the same approved change. Leave tentative audiences, pricing, schedules and one-off exceptions out of lasting goals. An implementation change by itself does not change intent.

## Step 3: Route

For a recurring technical constraint, first look for a type, module interface, lint rule, or test that can enforce it. For an existing check, verify what it covers and how the project runs it. For a missing check, propose the smallest useful change and route authorized implementation through [Enforce AI Rules](../enforce-ai-rules/SKILL.md). Remove redundant prose only after verification through the intended validation entry point. Keep scope limits, exceptions, and decisions that require judgment in the relevant document. Point to the validation command in `AGENTS.md` when it helps readers find the check.

- Commands / layout / ports → `AGENTS.md`
- AI navigation → update only the affected route in the [AGENTS.md tool index](../../../templates/AGENTS.md#ai-assistant-tool-index). Check the affected entry against its source. Distinguish project adoption, host availability, optional recommendations and references. Keep archives labelled and native commands with their checks. Preserve useful recommendations across host changes.
- Shared engineering principles, approval, recovery and verification decisions → the relevant subsection in `CLAUDE.md`. Preserve separate principles and the existing chapter order. For a new protocol use the [protocol coverage check](../harness-init/SKILL.md#protocol-coverage-check).
- Safe autonomous zones and targeted validation commands → `AGENTS.md` (facts and routes only)
- A procedure limited to a path or operation → matching steering file with trigger, owner and preconditions; keep reference-only material clearly labelled and do not silently promote it into mandatory protocol
- Create a new `steering/*.md` reference only when the user explicitly asks for it or explicitly approves a proposed project-specific casebook. Adapt examples to real project paths and invariants; never copy a generic template verbatim.
- Unsure → do not persist it. Keep uncertainty in the current response and gather evidence in a later session if it recurs.

**Locale:** If the user explicitly requests a language change, apply it. Otherwise match the existing body language of each file you edit; do not switch locale silently.

### Design and mixed changes

Use [design selection](../harness-init/SKILL.md#choose-the-design-owner) to find the experience owner. Update the approved interaction and its rationale there. Check the applicable [surface guidance](../../../templates/DESIGN.md) without adding unrelated sections. Keep a source mismatch visible until resolved. Do not infer approval from a screenshot or implementation.

Keep YAML and unrelated body sections byte-identical by default. For an explicit request to update an existing design token, follow [scoped design token edits](../harness-init/SKILL.md#scoped-design-token-edits), including the exact old and new values and post-edit checks. This authorizes no changes to code, themes or other sources.

If one decision affects several entries, change the owner once and repair only affected references. Group all approved edits to a physical file in one diff. Preserve unrelated text, anchors and metadata. Equivalent content needs no rewrite.

## Step 4: Show proposed diffs

For each file: **Why** (one line) + minimal diff.

## Step 5: Apply with approval

Edit or create only what the user approves. Recheck the affected file before applying the diff, leave concurrent edits intact, then verify the changed values, destination links and preservation of unrelated content. After protocol edits, recheck the affected decisions against the [coverage questions](../harness-init/SKILL.md#protocol-coverage-check). Confirm that narrowing or moving text kept the applicable rule discoverable. Report any unresolved difference. For a new steering reference, show its full proposed path, purpose, and content before writing. If the steering folder is missing, report the gap and suggest `/harness-init` or one minimal approved file — do not invent a full steering tree.
