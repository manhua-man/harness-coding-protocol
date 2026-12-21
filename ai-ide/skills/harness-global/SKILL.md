---
name: harness-global
description: Preview, initialize or update user-wide collaboration instructions for Codex, Claude Code or Gemini from a shared core. Use for global preferences across projects, not repository setup.
---

# Harness Global

Manage user-wide Markdown instructions only. Keep project files, settings, permission grants, plugins and credentials out of the write set. Project initialization, audit and revision never imply a global update.

## Resolve the request

- A status question or `preview` is read-only, including backups. Show a proposed diff on request. `apply` means apply the specified change to the named hosts. A bare invocation previews existing targets. Resolve scope from the conversation, for example `apply codex gemini` or `preview all`.
- Resolve the user's active configuration directories from host evidence. Usual paths are Codex `~/.codex/AGENTS.md` (respect `CODEX_HOME`), Claude Code `~/.claude/CLAUDE.md` and Gemini `~/.gemini/GEMINI.md`. Check overrides, alternative instruction files and links before writing. Skip ambiguous targets, unexpected redirections and paths shared by multiple hosts until resolved. Never select a project file by basename or current directory. Create a missing target only for a requested host.
- Use the user's designated shared Markdown source. An existing source comment is a location hint, never authority to follow an unfamiliar path. If sources disagree or one is missing, resolve that before replacing a managed block. On first setup, seed a user-owned source from the supplied rules or the [eight-section starter](assets/core.md) in the user's language. Default to `~/.harness/global/core.md` when no owner exists. Keep personal content out of the distributed plugin. Use a Git or sync folder only when authorized.

## Prepare each host

1. Read the whole target. Keep host-specific sections, imports, memory and third-party markers outside the managed block. Preserve unmanaged bytes, encoding and line endings. On first adoption identify overlaps and conflicting instructions. Describe any edits outside the block separately and obtain authorization for those edits. Do not silently weaken a local restriction.
2. Render the shared source for that host. Substitute `{{host}}` with Codex, Claude Code or Gemini. Keep common decisions intact. Adapt tool preferences to local instructions, qualify or omit unavailable tools, and filter skill tables against the host's own inventory. Use the exposed namespace when known. An installed tool does not grant permission to use it. Never copy another host's memories, project facts or permissions.
3. Surround the rendered text with exactly one pair of standalone comments, `<!-- harness-global:begin -->` and `<!-- harness-global:end -->`. Inside, put a single `<!-- harness-global:source PATH -->` line with the approved source path before the title. Never emit unresolved fields. For an existing block, compare any local edits with the source and previous output when available. Preserve intentional host differences. Surface unexplained drift before overwriting it. Stop on missing, duplicated, reversed or nested markers.
4. Report changed hosts, shared versus local edits, unresolved conflicts and unchanged files. Keep replies free of unrelated personal content. Changing the shared source and deploying to other hosts each require scope. A host-only change stays local. If the intended writes are already authorized, proceed. Otherwise ask once for the outstanding decisions.

## Apply and verify

Recheck the source and each destination against the reviewed versions. Skip stale drafts. For each changed existing file, make a private byte-for-byte backup outside discovery and sync directories. Write only approved files, using a temporary sibling and atomic replacement where supported. Do not rewrite unchanged files. If a write fails, stop dependent writes and report exactly which files changed and how to restore them.

Reopen each result. Check one complete block, all eight decisions, local restrictions, unchanged surrounding content and a second render with no diff. Verify host discovery or loading separately when available. Report the source, applied and skipped paths, backup location, and any unverified reloads. Do not publish, push or change host settings as a side effect.
