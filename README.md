# Harness Coding Protocol

IDE 插件，分别管理跨项目的个人协作偏好、项目 AI 入口和面向读者的文档。

**[中文](#中文)** · **[English](#english)**

## 中文

### 选择入口

| 能力 | 入口 | 何时用 |
| --- | --- | --- |
| 全局协作 | [`/harness-global`](ai-ide/skills/harness-global/SKILL.md) | 预览、初始化或更新 Codex、Claude Code、Gemini 的用户级规范。 |
| AI 入口管理 | [`/harness-init`](ai-ide/skills/harness-init/SKILL.md) | 首次建立或重置入口。读取项目证据，起草并展示文件清单，经一次确认后应用。 |
| AI 入口管理 | [`/revise-ai-docs`](ai-ide/skills/revise-ai-docs/SKILL.md) | 更新项目事实、已确认的取舍、体验规范或可复用的协作经验。 |
| AI 入口管理 | [`/audit-ai-docs`](ai-ide/skills/audit-ai-docs/SKILL.md) | 审计整套 AI 入口和相关功能目录（含字节盘点、三分类与逐项确认表）。先报告，再按授权修改文档。 |
| 规则代码化 | [`/enforce-ai-rules`](ai-ide/skills/enforce-ai-rules/SKILL.md) | 把可机械检查的规则转为编译器检查、强类型 API、Linter、CI 或测试，验证后再删冗余散文。 |
| 实证消融评测 | [`/ablate-ai-docs`](ai-ide/skills/ablate-ai-docs/SKILL.md) | 在隔离 worktree 上跑 A/B/C 盲测与转录打开率审计，用预注册规则淘汰未赢回上下文成本的文档。 |
| 人类文档治理 | [`/update-docs`](ai-ide/skills/update-docs/SKILL.md) | 根据实现增量同步 README 和文档，或用 `--audit-corpus` 逐篇审计指定文档集。 |
| 人类文档治理 | [`documentation-architecture`](ai-ide/skills/documentation-architecture/SKILL.md) | 建立或调整功能目录，核对分组、证据和摘要。 |

### 安装与首次使用

在 Claude Code 对话中执行：

```text
/plugin marketplace add manhua-man/harness-coding-protocol
/plugin install harness-coding-protocol@harness-coding-protocol
```

打开目标项目。首次铺底时运行 `/harness-coding-protocol:harness-init`，查看拟写入的文件并回复 `yes` 或 `no`。已有合适入口的项目可直接选择对应维护命令。Claude Code 中插件入口使用 `/harness-coding-protocol:` 前缀，安装后可以在斜杠菜单里查看。

其他宿主按各自的插件或技能发现规则接入。初始化可按需生成目标项目的 Cursor 规则和命令。目标项目可以直接使用插件，铺底过程只需 IDE 的读取与写入能力。

升级 Claude Code 安装时，依次运行 `/plugin marketplace update harness-coding-protocol` 和 `/plugin update harness-coding-protocol@harness-coding-protocol`。

### 跨项目的个人协作规范

用 `/harness-global preview all` 查看差异，用 `/harness-global apply codex gemini` 只更新指定宿主。Claude Code 插件命令加 `/harness-coding-protocol:` 前缀。安装插件和运行项目命令都不会自动改写全局文件。

首次使用可指定已有的个人底稿，或从[八章模板](ai-ide/skills/harness-global/assets/core.md)建立一份。以后维护这份底稿，再按需同步。工具、技能和权限按宿主核对。更新前备份，保留管理区外的个人规则。个人底稿可以单独用 Git 或 OneDrive 管理。

### 全局与项目如何分工

下面展示信息可以放在哪里。沿用项目已有结构，只保留有用的入口。

```text
用户级规范（按宿主使用 AGENTS.md、CLAUDE.md 或 GEMINI.md）
├── 跨项目协作原则与个人偏好
└── 能力选择方法与常用工具偏好

项目
├── AGENTS.md    当前工程事实、模块入口、构建与验证方式
│   ├── 产品方向、设计与详细文档的入口
│   └── AI 能力与资料（按需）
│       ├── 项目自带的技能和命令
│       ├── 推荐的外部技能或技能族
│       ├── 已配置的专家角色或团队
│       └── 相关工程、专业知识库（如 Tech Lab）或参考资料
├── CLAUDE.md    项目协作约定
├── VISION.md    产品愿景与取舍（也可复用已有说明）
└── DESIGN.md    体验与设计约束（按需）
```

[项目能力索引](templates/AGENTS.md#ai-assistant-tool-index)中的每一类都可省略。项目可自带技能，也可按任务推荐外部能力，无需全局安装。仓库中有文件、文档推荐使用、当前宿主能直接调用，三者要分开说明。例如，某项目只有一份送审指南，就把它列为参考资料。

### 目标项目的文档

**愿、事、法、设是四个问题，文件按需要选。** `AGENTS.md` 和 `CLAUDE.md` 承担事实与协作。`VISION.md` 与 `DESIGN.md` 分别按方向取舍和体验约束决定是否使用。协议不要求或生成 `ROADMAP.md`，已有的计划由项目自己管理。

| 位置 | 内容 |
| --- | --- |
| 愿 · [VISION.md](templates/VISION.md) 或现有用途说明 | 为谁做、希望达成什么、冲突时优先保住什么。 |
| 事 · [AGENTS.md](templates/AGENTS.md) | 从任务找到入口、负责模块、状态来源和对应的验证命令。 |
| 法 · [CLAUDE.md](templates/CLAUDE.md) | 协作规则、决策优先级、授权和验证。 |
| 设 · [DESIGN.md](templates/DESIGN.md) 或已有体验规范 | 记录界面、游戏、命令行或 API 使用中的关键体验取舍与核验方式。 |
| 项目局部规则目录 | 特定路径或任务适用的规则。 |
| `README.md` 和现有文档目录 | 使用说明、架构、功能详情和运维手册。功能验证结果以对应详情页为准。 |

**文档指路，事实靠查证。** 同一内容可以集中在一处维护，AI 仍要按任务核实关键判断。例如，配置写的是默认端口，当前进程实际监听哪个端口要看启动参数和运行结果。实现偏离已确认的要求时，保留要求并说明差距。能执行某项操作也不代表已获授权。

**从一次具体改动检查入口是否有用。** 例如修改导出功能，先从 `AGENTS.md` 找到负责写文件的模块和测试，再从 `CLAUDE.md` 核对是否允许覆盖已有文件。若 README 已约定管道输出格式，就直接引用该节。无需为相同约定再建一份设计文档。

新建的 [CLAUDE.md](templates/CLAUDE.md) 按协作、决策、工程原则、需求边界、风险、验证和维护分为七章。八项工程原则分别设标题。只有项目确实需要处理状态或交付产物时，才写恢复规则。具体操作步骤放在对应的局部规则中。

初始化、更新和审计共用[同一组判断问题](ai-ide/skills/harness-init/SKILL.md#entry-coverage)。保留能帮助下一次判断的信息，已有等效内容可沿用原结构。所有目标都无需改动时，初始化直接报告结果。

**这次任务结束后，谁还需要依据这段话做什么决定？**

只写或运行一次性脚本，交付脚本或结果就够了。默认不启动项目初始化，也不额外写 README 或愿景。即使只运行一次，涉及原件的操作也要保护数据。

需要复用或交接时，先看已有说明。只缺运行方法就补用法。只有后续会反复遇到取舍，比如备份遇到同名文件时应该跳过还是覆盖，才值得记录已确认的选择和理由。已有说明足够就沿用，写不清或用户明确要求时再独立建 `VISION.md`。

项目大小和是否收费都不能决定文档深度。完整产品也只写影响决策的内容，定价实验和版本安排另行维护。详见[选择愿景归属](ai-ide/skills/harness-init/SKILL.md#choose-the-direction-owner)。

初始化从 [产出模板](templates/) 和目标项目证据起草文件。有足够证据时，功能索引和功能页可纳入同一次确认。已有归属优先复用，小项目可用 README 的功能章节。分组方式、证据记录和摘要同步统一按 [功能文档契约](ai-ide/contracts/feature-documentation.md) 处理。

协议仓的架构、文件归属和验证方式见 [维护指南](CONTRIBUTING.md)。

## English

An IDE plugin for user-wide preferences, project AI entries and implementation-backed documentation.

### Choose an entry

| Capability | Entry | When to use it |
| --- | --- | --- |
| Global preferences | [`/harness-global`](ai-ide/skills/harness-global/SKILL.md) | Preview, initialize or update user-wide instructions for Codex, Claude Code and Gemini. |
| AI entry management | [`/harness-init`](ai-ide/skills/harness-init/SKILL.md) | Set up or reset entry docs. Read project evidence, present the proposed files, and apply after one confirmation. |
| AI entry management | [`/revise-ai-docs`](ai-ide/skills/revise-ai-docs/SKILL.md) | Update facts, approved direction, design decisions or durable working rules at their existing owners. |
| AI entry management | [`/audit-ai-docs`](ai-ide/skills/audit-ai-docs/SKILL.md) | Audit AI entry docs and feature catalogs (byte inventory, three-bucket classification, per-item user table). |
| Rule-to-code enforcement | [`/enforce-ai-rules`](ai-ide/skills/enforce-ai-rules/SKILL.md) | Convert enforceable rules into compiler checks, typed APIs, linters, CI scripts, or tests, then prune prose. |
| Empirical ablation eval | [`/ablate-ai-docs`](ai-ide/skills/ablate-ai-docs/SKILL.md) | Run blinded A/B/C worktree ablations and transcript open-rate audits against a pre-registered prune rule. |
| Human documentation governance | [`/update-docs`](ai-ide/skills/update-docs/SKILL.md) | Sync README and human docs with implementation, or use `--audit-corpus` to read and audit a defined set of documents. |
| Human documentation governance | [`documentation-architecture`](ai-ide/skills/documentation-architecture/SKILL.md) | Build or refine a feature catalog and reconcile groups, evidence, and summaries. |

### Install and get started

Run these in Claude Code:

```text
/plugin marketplace add manhua-man/harness-coding-protocol
/plugin install harness-coding-protocol@harness-coding-protocol
```

Open the target project and run `/harness-coding-protocol:harness-init` for first setup. Review the proposed files and reply `yes` or `no`. When suitable entry files already exist, use the relevant maintenance entry. In Claude Code, use the `/harness-coding-protocol:` namespace and check the slash menu for installed entries.

Other hosts use their own plugin or skill discovery. Init can generate Cursor rules and a command in the target project when needed. Bootstrap uses the IDE's ordinary file access.

To upgrade in Claude Code, run `/plugin marketplace update harness-coding-protocol` and then `/plugin update harness-coding-protocol@harness-coding-protocol`.

### Personal preferences across projects

Use `/harness-global preview all` to compare hosts or `/harness-global apply codex gemini` to update just those two. Prefix plugin commands with `/harness-coding-protocol:` in Claude Code. Installation and project commands leave user-wide instructions alone.

Choose a personal source or seed one from the [eight-section starter](ai-ide/skills/harness-global/assets/core.md). Maintain that source once and apply it on demand. Check tools, skills and permissions per host. Back up changes and preserve local rules outside the managed block. The personal source can live separately in Git or OneDrive.

### User and project guidance

This map shows where information can live. Reuse existing project structures and keep only useful routes.

```text
User guidance (AGENTS.md, CLAUDE.md or GEMINI.md for the host)
├── Collaboration principles and personal preferences across projects
└── How to choose capabilities and preferred tools

Project
├── AGENTS.md    Current facts, module entry points, build and verification
│   ├── Links to purpose, design and detailed documentation
│   └── AI capabilities and references (as needed)
│       ├── Skills and commands shipped with the project
│       ├── Recommended external skills or skill families
│       ├── Configured specialist roles or teams
│       └── Related projects, knowledge bases (such as a Tech Lab) or references
├── CLAUDE.md    Project collaboration rules
├── VISION.md    Purpose and trade-offs (or an existing purpose section)
└── DESIGN.md    Experience and design constraints (when needed)
```

Every category in the [project tool index](templates/AGENTS.md#ai-assistant-tool-index) is optional. Projects can ship skills or recommend external capabilities without requiring a global installation. Distinguish what the repository contains, what the docs recommend and what the current host can invoke. For example, a review guide alone belongs under references.

### Target project docs

**Four questions guide the work.** Facts and collaboration have core entries. Direction and design are independent, conditional concerns. Harness leaves delivery planning to the project and never requires or creates `ROADMAP.md`.

| Location | Content |
| --- | --- |
| Vision (愿) · [VISION.md](templates/VISION.md) or an existing purpose section | Who benefits, intended outcome and trade-offs. |
| Facts (事) · [AGENTS.md](templates/AGENTS.md) | Find the responsible module, state owner and checks. |
| Protocol (法) · [CLAUDE.md](templates/CLAUDE.md) | Collaboration, decision priorities, authorization, and verification. |
| Design (设) · [DESIGN.md](templates/DESIGN.md) or existing guidance | Experience decisions and checks for the relevant UI, game, CLI or API. |
| The project's scoped rules directory | Rules for particular paths or tasks. |
| `README.md` and existing docs | Usage, architecture, feature details, and runbooks. The detailed feature page owns its verification results. |

**Use docs to find evidence.** Maintain each topic in one place and verify claims that affect the task. A declared default port, for example, may differ from the listener observed after startup overrides. Preserve approved requirements when the implementation diverges and report the gap. The ability to perform an operation conveys no authorization.

**Try one real change.** For an export change, use `AGENTS.md` to locate the writer and its tests, then consult `CLAUDE.md` for overwrite permissions. If the README already defines piped output, link that section instead of duplicating it in a design document.

New [protocols](templates/CLAUDE.md) have seven chapters and eight separately named engineering principles. Include recovery decisions for actual state or artifact lifecycles. Keep operation-specific procedures in scoped guidance.

Initialization, revision and audit share the same [decision questions](ai-ide/skills/harness-init/SKILL.md#entry-coverage). Preserve useful guidance and equivalent structures. When all targets are unchanged, initialization reports the result without requesting approval.

**After this task, who will use this guidance to make what decision?**

For a one-off script, deliver the requested script or result. Skip project initialization, README edits and vision writing by default. Protect original data even for a single run.

For reuse or handoff, check existing guidance first. If the only gap is how to run the tool, document usage. Record approved trade-offs when a decision will recur, such as whether to skip or overwrite a backup with a conflicting name. Reuse an adequate section. Propose `VISION.md` if that section cannot carry the decision or the user explicitly requests a separate file.

Size and commercial status do not determine depth. Even a large product needs only material that guides decisions. Keep pricing experiments and release plans separate. See [how init selects an owner](ai-ide/skills/harness-init/SKILL.md#choose-the-direction-owner).

Init drafts from the [output templates](templates/) and target-project evidence. It can include an evidence-backed feature index and pages in the same confirmation. It reuses existing owners and can use a README section in a small project. The [feature documentation contract](ai-ide/contracts/feature-documentation.md) defines grouping, verification evidence, and summary updates.

See [Contributing](CONTRIBUTING.md) for this repository's architecture, ownership, and verification.
