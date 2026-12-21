# AGENTS.md (Facts · 事)

<!-- Draft from the target repository. Replace these prompts with verified answers. Lead with the project, combine related answers, and omit unsupported sections and links. -->

Describe the current product or service, its technical boundary and the first useful entry point. Name the stack only where it helps someone choose the right code or command.

For working rules and approval boundaries, consult [CLAUDE.md](CLAUDE.md) before the relevant decision, including changes to AI guidance.

Link the actual purpose owner for scope decisions and the experience owner for design changes, when present. Follow local rules only within their stated scope.

## Run and verify

Start with the shortest useful route from a fresh checkout. Record the working directory, necessary prerequisites, command and what its result establishes.

Use repository-relative paths. Check commands against manifests, build files, CI or the maintained operations entry. Distinguish a declared command from a successful run.

| Task or changed contract | Where and what to run | What it checks | Evidence or trigger |
| --- | --- | --- | --- |
| [Change or task] | [Working directory and command] | [Observable result or invariant] | [Source or CI condition] |

<!-- Use real entries only. For a single command a sentence is enough. Include install, development, build, test and targeted checks where applicable. -->

Identify the normal local or disposable environment when established. Distinguish defaults, overrides and observed runtime values. Name any consequential external effects and point to the applicable approval rule. Never include credentials.

## Where changes belong

Group by the changes a contributor will make. Connect a capability to its owning module, caller or public entry and the relevant check above. A directory tree is useful only where it helps locate that path.

| Capability | Entry → responsible module | Authoritative state or contract | Check |
| --- | --- | --- | --- |
| [User action] | [Caller → owner] | [Source of record or interface] | [Relevant task above] |

<!-- Replace the table with concise prose for a single path. Avoid repeating commands and exhaustive module inventories. -->

Highlight boundaries a reader could plausibly misread. Name the consequence of changing the wrong side and the evidence that resolves the choice.

- For cached data, identify the durable writer and when the cache refreshes.
- For a legacy reader, identify which version still depends on it and where new writes go.
- For displayed results, identify who computes the value and who only renders it.

Keep only distinctions supported by this project.

Include API routes, service dependencies, deployment boundaries, data scale, commit or PR conventions, and compatibility constraints only when evidenced and useful. Keep detailed procedures and historical results at their existing owners.

## Tools and documentation

### AI Assistant Tool Index

Keep one easy-to-find index for recurring tasks. Use the project's language. Keep build, run and test commands with their checks in **Run and verify** or beside the affected task. Do not add a native command list here.

- **Project AI skills and slash commands** — Link the project entry and say when to use it. Identify any scoped requirement or approval boundary. After checking the relevant locations, report a missing project entry in one short line when it clarifies which tools are available. Never infer active use from a filename alone.
- **Recommended external skills** — Match a concrete project task to a named skill and explain what it can establish or where its coverage ends. Select relevant skills from the host catalog or explicit user or project guidance. Mark them optional and subject to availability. Omit generic suggestions, personal paths and installation lists.
- **Related projects and technical references** — Name the producer, consumer or upstream source, the shared contract and where to check it. Distinguish current implementation, specification and archived examples. Link local evidence. Identify another checkout by project name and path within that project.

Use only supported categories. A recommendation grants no permission and creates no dependency. Keep the project instructions usable without personal skills.

### Project guidance

Point to applicable nested entry files and local overrides such as `steering/` or `.kiro/steering/`, with their scope. If a feature catalog exists, link its index for implementation locations, verification results and open issues.

Label other useful links by the decision they support and whether they describe current behavior, approved intent or history. Keep changing status, roadmaps, logs and full manuals out of this entry.

For a disputed or consequential claim, check the applicable source, configuration or observation. Preserve approved requirements when behavior differs and identify what remains unverified.
