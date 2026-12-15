# Harness Coding Protocol

IDE 插件，用于在目标项目里建立和维护 AI 协作入口，以及按实现维护人类文档。

**[中文](#中文)** · **[English](#english)**

## 中文

### 选择入口

| 能力 | 入口 | 何时用 |
| --- | --- | --- |
| AI 入口管理 | [`/harness-init`](ai-ide/skills/harness-init/SKILL.md) | 首次建立或重置入口。读取项目证据，起草并展示文件清单，经一次确认后应用。 |
| AI 入口管理 | [`/revise-ai-docs`](ai-ide/skills/revise-ai-docs/SKILL.md) | 记录已经确认的方向，或把可复用经验写回现有入口。 |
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

### 目标项目的文档

**愿、事、法、设是四个问题，文件按需要选。** `AGENTS.md` 和 `CLAUDE.md` 承担事实与协作。`VISION.md` 与 `DESIGN.md` 分别按方向取舍和体验约束决定是否使用。协议不要求或生成 `ROADMAP.md`，已有的计划由项目自己管理。

| 位置 | 内容 |
| --- | --- |
| 愿 · [VISION.md](templates/VISION.md) 或现有用途说明 | 为谁做、希望达成什么、冲突时优先保住什么。 |
| 事 · `AGENTS.md` | 可核实的项目事实、命令、模块和资料入口。 |
| 法 · `CLAUDE.md` | 协作规则、决策优先级、授权和验证。 |
| 设 · `DESIGN.md` | 按项目需要记录体验、视觉或交互约束。 |
| 项目局部规则目录 | 特定路径或任务适用的规则。 |
| `README.md` 和现有文档目录 | 使用说明、架构、功能详情和运维手册。功能验证结果以对应详情页为准。 |

**怎么判断要写多深？** 看下一次有分歧时，哪句话能帮助做决定。

- 一次性脚本在 README 写一两句话就够。例如“给摄影师批量导出小图。保留原片，同名文件不覆盖。”
- 长期维护的工具或库可以写清兼容承诺、遇到冲突时保留什么，以及怎样验证。小工具一旦涉及原件或用户数据，也要讲清保护边界。
- 持续演进的产品可以再写目标用户、痛点、定位、长期投入、明确放弃的方向和重审条件。定价试验与版本安排单独维护。

已有合适说明就引用，缺乏依据就跳过。只有需要反复权衡且现有说明承载不了，或用户明确要求时，才建议独立建文件。详见[选择愿景归属](ai-ide/skills/harness-init/SKILL.md#choose-the-direction-owner)。

初始化从 [产出模板](templates/) 和目标项目证据起草文件。有足够证据时，功能索引和功能页可纳入同一次确认。已有归属优先复用，小项目可用 README 的功能章节。分组方式、证据记录和摘要同步统一按 [功能文档契约](ai-ide/contracts/feature-documentation.md) 处理。

协议仓的架构、文件归属和验证方式见 [维护指南](CONTRIBUTING.md)。

## English

An IDE plugin for establishing and maintaining AI entry docs and keeping human documentation aligned with the implementation in a target project.

### Choose an entry

| Capability | Entry | When to use it |
| --- | --- | --- |
| AI entry management | [`/harness-init`](ai-ide/skills/harness-init/SKILL.md) | Set up or reset entry docs. Read project evidence, present the proposed files, and apply after one confirmation. |
| AI entry management | [`/revise-ai-docs`](ai-ide/skills/revise-ai-docs/SKILL.md) | Record a confirmed direction or a reusable lesson in the relevant entry. |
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

### Target project docs

**Four questions guide the work.** Facts and collaboration have core entries. Direction and design are independent, conditional concerns. Harness leaves delivery planning to the project and never requires or creates `ROADMAP.md`.

| Location | Content |
| --- | --- |
| Vision (愿) · [VISION.md](templates/VISION.md) or an existing purpose section | Who benefits, intended outcome and trade-offs. |
| Facts (事) · `AGENTS.md` | Verifiable project facts, commands, modules, and pointers to detailed sources. |
| Protocol (法) · `CLAUDE.md` | Collaboration, decision priorities, authorization, and verification. |
| Design (设) · `DESIGN.md` | Experience, visual, or interaction constraints where applicable. |
| The project's scoped rules directory | Rules for particular paths or tasks. |
| `README.md` and existing docs | Usage, architecture, feature details, and runbooks. The detailed feature page owns its verification results. |

**How much detail helps?** Ask which sentence would settle a real disagreement.

- A one-off script can use a README sentence such as “Export thumbnails for photographers. Preserve originals and never overwrite a file of the same name.”
- A maintained tool or library can state compatibility promises, trade-offs and how to check them. Protect original inputs and user data at every scale.
- An evolving product may also need an audience, pain points, positioning, areas of investment, non-goals and reasons to reconsider. Keep pricing experiments and schedules separate.

Reuse adequate guidance and skip unsupported claims. Propose a separate file when recurring decisions outgrow the description or when the user requests one. See [how init selects an owner](ai-ide/skills/harness-init/SKILL.md#choose-the-direction-owner).

Init drafts from the [output templates](templates/) and target-project evidence. It can include an evidence-backed feature index and pages in the same confirmation. It reuses existing owners and can use a README section in a small project. The [feature documentation contract](ai-ide/contracts/feature-documentation.md) defines grouping, verification evidence, and summary updates.

See [Contributing](CONTRIBUTING.md) for this repository's architecture, ownership, and verification.
