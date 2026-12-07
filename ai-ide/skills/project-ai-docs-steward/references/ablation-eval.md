# Blinded Ablation Evaluation Protocol (`--ablate`)

Use this optional empirical evaluation when the user asks to prove which remaining AI instructions, steering files, or skills actually earn their context window (typically after running `project-ai-docs-steward` Phases 1–5 to move enforceable rules into checks and remove obvious dead prose).

This workflow is **separate from `/harness-init`** and is not a prerequisite for onboarding a project.

## 1. Select Representative Tasks & Rubric

1. Pick **1 to 2 representative real tasks** from the repository (such as a recent non-trivial fix, cross-module parity change, or feature with clear contracts) that can be built and tested locally in isolation.
2. Write an **objective rubric** (for example, 100 points split between deterministic build/lint/test/probe checks and blinded quality/YAGNI grading).
3. Author **hidden behavioral probe tests** outside the repo (kept out of every agent's worktree during execution) that verify the real invariants claimed by the prose under test. Calibrate the probes first against the unfixed base commit (expected fail) and a known-good implementation (expected pass).

## 2. Pre-Register the Prune Rule

Lock the decision threshold **before running replicate 1**:

- Example rule: **Drop the larger text set unless its median rubric score beats the smaller text set by at least `+2` points AND its median automated probe pass rate is at least equal to the smaller set.**
- Any individual doc, steering file, or skill opened `0` times across all replicates of its condition (when not exclusively triggered by an unexercised manual ops command) is marked for removal from auto-loaded / root-indexed context.

## 3. Run Isolated Replicates (A / B / C)

Create clean isolated commits/worktrees that start from identical code and differ **only** in the agent-facing text (plus enforced checks in B):

| Condition | Text Present |
|---|---|
| **A (Full)** | Unpruned full instructions, steering, skills, and extra docs |
| **B (Domain-Only + Enforced)** | Only concise irreducible domain/judgment calls + executable checks from Phase 5 |
| **C (Minimal Root Only)** | Minimal root `AGENTS.md` + `CLAUDE.md` (commands & layout only; 0 skills, 0 steering, 0 extra docs) |

Run **3 fresh isolated replicates per condition** (`A1..A3`, `B1..B3`, `C1..C3`) using identical task prompt, model, and CLI runner with zero shared session state.

## 4. Transcript Leak Audit & Blinded Grading

1. **Transcript leak audit:** Parse each replicate's execution transcript to record which doc/rule/skill files were actually opened (`Read`/`Grep`) versus merely injected into system context vs never opened (`0 opens`).
2. **Blinded grading:** Export each replicate's `git diff` + build/lint/test/hidden-probe outputs, **strip branch names, SHAs, file timestamps, and condition labels**, and grade them with a separate judge model alongside the automated probe results.

## 5. Scorecard & Ratchet

Report:
- Per-condition and per-replicate scorecard (score, hidden probe pass rate, token/credit delta).
- Zero-open doc/skill list and cases where extra text helped or hurt (e.g., over-engineering, ignored rules, or contradictory stale advice).

Apply the pre-registered prune rule:
- Delete every doc/skill/section that fails the threshold (via the same per-item user confirmation table).
- **Ratchet rule:** Convert any recurring failure mode observed in replicates into an automated test, linter rule, or compiler check — never new prose.
