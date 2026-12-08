---
name: enforce-ai-rules
description: Convert mechanically enforceable AI-doc rules into compiler checks, typed APIs, linters, CI scripts, or tests, then delete redundant prose after user approval.
allowed-tools: Read, Glob, Grep, Edit, Write, Bash
---

# Enforce AI Rules

Replace soft prose rules with deterministic repository checks first, then remove the superseded documentation. Works hand-in-hand with [Audit AI Docs](../audit-ai-docs/SKILL.md) (which classifies AI-facing text) and [Revise AI Docs](../revise-ai-docs/SKILL.md) (which catches new rules before they become prose).

## Workflow

### Step 1: Collect Enforceable Candidates

Accept either:
- The `Mechanically enforceable` items flagged by `audit-ai-docs` or `revise-ai-docs`, or
- Direct inspection of `AGENTS.md`, `CLAUDE.md`, `steering/*.md`, `.kiro/steering/*.md`, `.cursor/`, `.claude/`, and existing enforcement configs (`tsconfig*.json`, `.eslintrc*`, `biome.json`, CI scripts, git hooks, repo tests).

For each candidate rule, pick the **narrowest deterministic mechanism**:
1. **Typed API / Compiler check** — make invalid states unrepresentable or caught by `tsc` / strict compiler flags.
2. **Linter rule** — ESLint / Biome / Ruff syntax or import restrictions (with appropriate path overrides).
3. **CI / Invariant script + unit test** — AST/file-layout/link/dependency checks wired into CI or `package.json` verify scripts, paired with positive/negative test fixtures.
4. **Behavioral / integration test** — contract assertions preventing regressions.

### Step 2: Read-Only Codebase Probe

Before modifying any file, run a **read-only** search or dry-run check against the codebase for each proposed rule so you know:
- Whether existing code already violates the rule (hidden bugs or legacy debt), and
- Whether the rule would cause false positives without path exclusions.

### Step 3: Per-Item User Decision Table (Mandatory Before Writing)

Present a numbered table so the user decides item-by-item:

| # | Source Prose (File & Bytes) | Proposed Check (Mechanism & Target File) | Exposed Existing Violations | Proposed Action (`Enforce + Delete Prose` / `Enforce + Fix Violations + Delete Prose` / `Enforce Only` / `Skip`) |
|---|---|---|---|---|

Wait for explicit user selection (e.g. `all`, `#1,#3`, or per-item instructions). Never modify source code, lint configs, or docs silently.

### Step 4: Enforce First, Verify, Then Delete Prose

For approved items strictly in order:
1. **Implement the executable check** (and any user-approved fixes for exposed violations) + negative/positive tests for the check itself.
2. **Run verification** through the project's intended validation entry point and confirm the regression cases pass. Prefer existing checks and test suites. Verify that the entry point selects the regression when the rule implementation or configuration changes, including when it selects tests by changed path.
3. **Prune the superseded prose** (hand off to `audit-ai-docs` or delete the approved redundant sections directly when authorized), leaving only check command routing in `AGENTS.md`.
4. **Re-verify** links, lint, and tests after prose removal.
