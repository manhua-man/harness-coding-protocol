---
name: update-docs
description: Sync human docs with implementation or audit a defined documentation corpus.
allowed-tools: Read, Write, Edit, Bash
argument-hint: "[path, module, PR scope, or --audit-corpus]"
---

# Documentation Update

Use the scope from the user's request and follow [Doc Governance](../doc-governance/SKILL.md). Use `$ARGUMENTS` when the host provides invocation arguments.

- Use [incremental sync](../doc-governance/SKILL.md#incremental-sync) for implementation changes and scoped doc updates.
- Use the [corpus audit](../doc-governance/SKILL.md#corpus-audit) for `--audit-corpus` or an explicit request to audit or converge a documentation corpus.

For AI entry changes, use [revise-ai-docs](../revise-ai-docs/SKILL.md) or [Project AI Docs Steward](../project-ai-docs-steward/SKILL.md).
