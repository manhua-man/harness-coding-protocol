---
name: ablate-ai-docs
description: Compare one AI rule or skill with isolated A/B probes, or run blinded A/B/C ablations to evaluate repository-wide AI docs.
allowed-tools: Read, Glob, Grep, Edit, Write, Bash
---

# Ablate AI Docs

Empirically measure whether AI-facing instructions, steering files, and skills improve task outcomes. For repository-wide pruning, run the full workflow after [Audit AI Docs](../audit-ai-docs/SKILL.md) and [Enforce AI Rules](../enforce-ai-rules/SKILL.md) have handled enforceable rules and obvious dead prose.

## Quick Probe

Use this optional smoke test for one rule or skill. Pick one case where it should change the agent's action and a neighboring case where ordinary handling should continue. Define the expected observable decision for each case before running it.

- Prepare two variants from the same code snapshot, differing only in the instruction under test. Use fresh sessions and isolated copies. The baseline runner must have access only to baseline instruction sources, including the checkout and installed skills. Keep candidate files, refs, and prior transcripts outside its readable scope.
- Run both cases once per variant with the same model, tools, prompts, and grading criteria. Compare the action or diff against the expected decision, such as selecting the right check, avoiding an out-of-scope edit, or leaving an unrelated rule untouched.
- Report baseline and candidate outcomes for each case with the relevant evidence. If isolation could not be verified, report the limitation and treat the runs as diagnostic. Use the full workflow below for repository-wide pruning decisions.

## Workflow

### Step 1: Pick Tasks, Rubric & Calibrate Hidden Probes

1. Select **1 to 2 representative real tasks** from the target repository (e.g. non-trivial bug fixes, cross-module parity tasks, or real past feature commits replayed from their parent commit) that build and test deterministically offline.
2. Define an **objective rubric** (e.g. 100 points: deterministic build/lint/test/probe score + blinded diff quality/YAGNI score).
3. Author **hidden behavioral probe tests** stored outside the target worktrees (injected only at grading time). Calibrate them before running any replicate:
   - Against unfixed base commit -> must **fail**
   - Against a known-good reference fix (if available) -> must **pass**

### Step 2: Pre-Register the Prune Rule

Lock the pruning threshold **before replicate 1**:
- Default rule: **Drop the larger text set unless its median score beats the smaller set by at least `+2` points AND its median hidden probe pass rate is at least equal to the smaller set.**
- Per-file rule: Any doc, steering file, or skill opened `0` times across all replicates of its condition (unless reserved strictly for an unrelated user-invoked ops command) is flagged for removal from auto-loaded / root-indexed context.

### Step 3: Run 3 Fresh Isolated Replicates per Condition

Prepare clean isolated commits or `git worktree` checkouts starting from identical code that differ **only** in the agent-facing text (plus enforced checks in B):

| Condition | Context Provided |
|---|---|
| **A (Full)** | Unpruned original instructions, steering, skills, and extra docs |
| **B (Domain-Only + Enforced)** | Concise irreducible judgment/domain docs + executable checks from `/enforce-ai-rules` |
| **C (Minimal Root Only)** | Minimal root `AGENTS.md` + `CLAUDE.md` (commands & layout only; 0 skills, 0 steering, 0 extra docs) |

Run **3 fresh isolated replicates per condition** (`A1..A3`, `B1..B3`, `C1..C3`) using identical task prompt, model, and non-interactive CLI runner (`claude -p` or `codex exec`) with zero shared session state.

### Step 4: Transcript Leak Audit & Blinded Grading

1. **Transcript leak audit:** Parse every replicate's execution transcript JSONL/log to verify which doc/rule/skill files were actually opened (`Read`/`Grep`) versus sitting unread in system context (`0 opens`), plus token/credit usage.
2. **Blinded grading:** Export each replicate's `git diff` + build/lint/test/hidden-probe results; **strip all branch names, commit SHAs, file timestamps, and condition labels**; grade anonymized outputs using a separate judge model alongside the automated probe scores.

### Step 5: Scorecard, User-Approved Pruning & Ratchet

Present a **4-Panel Visual Scorecard** at the top of the final report (where real empirical Before/After and run data exists, above the Per-Item Prune & Ratchet Table):

1. **Bytes Before vs After** — per-file sizes alongside total repository AI-doc bytes and **per-agent injected bytes** kept strictly separate.
2. **Score Distribution (A / B / C)** — median and per-replicate scores, the `+2` prune threshold, hidden-probe pass rates, and token/credit overhead.
3. **Claim Composition (by claim count, not archive bytes)** — breakdown per core doc across `Restates code / types / configs`, `Mechanically enforceable`, and `Irreducible judgment call`.
4. **Docs Opened Matrix** — per-doc open counts across replicates, explicitly highlighting `0`-open files.

Render these four panels adaptively to the host: use compact Markdown tables paired with Unicode horizontal bars or Mermaid `xychart-beta` in CLI/Markdown hosts, or a 4-panel interactive HTML dashboard when the IDE host supports rich visual artifacts.

Below the scorecard, include:
1. Concrete examples where extra text helped or hurt (e.g. speculative bloat, ignored rules, stale advice).
2. **Per-Item Prune & Ratchet Table** for user approval:
   - Delete every doc/skill/section failing the pre-registered prune rule.
   - **Ratchet:** Turn any recurring failure mode observed across replicates into an automated test, linter rule, or compiler check (via `/enforce-ai-rules`), **never new prose**.
