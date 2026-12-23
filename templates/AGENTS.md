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

Group useful routes by recurring task in the project's language. Reuse existing navigation. Omit unsupported categories and the whole section when empty. Keep native commands beside their checks.

- **Project skills and commands** — Link the entry, its use and any scoped approval boundary. Distinguish files shipped with the project from tools the host can actually invoke.
- **Recommended external skills or families** — Name a useful optional capability from the host catalog or explicit user or project guidance. State the task it helps with. Omit personal paths and installation lists.
- **Specialists and teams** — Link a configured role or team only where it exists and explain its remit. A skill label or a mention of a profession alone does not establish a callable agent or authorize delegation.
- **Related projects and references** — Link the relevant source, shared contract or knowledge base (such as a Tech Lab) and the decision it informs. For handoffs, name the producer and consumer. Distinguish current implementation, specification and archived examples. Identify another checkout by project name and path within it.

A recommendation grants no permission and creates no dependency. Keep the project usable without personal skills.

### Project guidance

Point to applicable nested entry files and local overrides such as `steering/` or `.kiro/steering/`, with their scope. If a feature catalog exists, link its index for implementation locations, verification results and open issues.

Label other useful links by the decision they support and whether they describe current behavior, approved intent or history. Keep changing status, roadmaps, logs and full manuals out of this entry.

For a disputed or consequential claim, check the applicable source, configuration or observation. Preserve approved requirements when behavior differs and identify what remains unverified.
