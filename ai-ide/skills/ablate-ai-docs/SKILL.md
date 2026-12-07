---
name: ablate-ai-docs
description: Run blinded A/B/C worktree ablations with hidden probes, transcript open-rate audits, and a pre-registered prune rule to prove which AI docs earn their tokens.
allowed-tools: Read, Glob, Grep, Edit, Write, Bash
---

# Ablate AI Docs

Empirically measure whether remaining `Irreducible judgment call` instructions, steering files, and skills improve real task outcomes enough to justify their context-window cost. Run **after** [Audit AI Docs](../audit-ai-docs/SKILL.md) and [Enforce AI Rules](../enforce-ai-rules/SKILL.md) have converted enforceable rules into checks and pruned obvious dead prose.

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
