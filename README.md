# Harness Coding Protocol

IDE 插件，用于在目标项目里建立和维护 AI 协作入口，以及按实现维护人类文档。

**[中文](#中文)** · **[English](#english)**

## 中文

### 选择入口

| 能力 | 入口 | 何时用 |
| --- | --- | --- |
| AI 入口管理 | [`/harness-init`](ai-ide/skills/harness-init/SKILL.md) | 首次建立或重置入口。读取项目证据，起草并展示文件清单，经一次确认后应用。 |
| AI 入口管理 | [`/revise-ai-docs`](ai-ide/skills/revise-ai-docs/SKILL.md) | 把一条可复用经验写回现有 AI 入口。 |
| AI 入口管理 | [`/project-ai-docs-steward`](ai-ide/skills/project-ai-docs-steward/SKILL.md) | 审计整套 AI 入口和相关功能目录（含字节盘点、三分类与逐项确认表）。先报告，再按授权修改文档。 |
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

| 位置 | 内容 |
| --- | --- |
| `AGENTS.md` | 可核实的项目事实、命令、模块和资料入口。 |
| `CLAUDE.md` | 协作规则、决策优先级、授权和验证。 |
| `DESIGN.md` | 按项目需要记录体验、视觉或交互约束。 |
| 项目局部规则目录 | 特定路径或任务适用的规则。 |
| `README.md` 和现有文档目录 | 使用说明、架构、功能详情和运维手册。功能验证结果以对应详情页为准。 |

初始化从 [产出模板](templates/) 和目标项目证据起草文件。有足够证据时，功能索引和功能页可纳入同一次确认。已有归属优先复用，小项目可用 README 的功能章节。分组方式、证据记录和摘要同步统一按 [功能文档契约](ai-ide/contracts/feature-documentation.md) 处理。

协议仓的架构、文件归属和验证方式见 [维护指南](CONTRIBUTING.md)。

## English

An IDE plugin for establishing and maintaining AI entry docs and keeping human documentation aligned with the implementation in a target project.

### Choose an entry

| Capability | Entry | When to use it |
| --- | --- | --- |
| AI entry management | [`/harness-init`](ai-ide/skills/harness-init/SKILL.md) | Set up or reset entry docs. Read project evidence, present the proposed files, and apply after one confirmation. |
| AI entry management | [`/revise-ai-docs`](ai-ide/skills/revise-ai-docs/SKILL.md) | Record a reusable learning in existing AI entry docs. |
| AI entry management | [`/project-ai-docs-steward`](ai-ide/skills/project-ai-docs-steward/SKILL.md) | Audit AI entry docs and feature catalogs (byte inventory, three-bucket classification, per-item user table). |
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

| Location | Content |
| --- | --- |
| `AGENTS.md` | Verifiable project facts, commands, modules, and pointers to detailed sources. |
| `CLAUDE.md` | Collaboration, decision priorities, authorization, and verification. |
| `DESIGN.md` | Experience, visual, or interaction constraints where applicable. |
| The project's scoped rules directory | Rules for particular paths or tasks. |
| `README.md` and existing docs | Usage, architecture, feature details, and runbooks. The detailed feature page owns its verification results. |

Init drafts from the [output templates](templates/) and target-project evidence. It can include an evidence-backed feature index and pages in the same confirmation. It reuses existing owners and can use a README section in a small project. The [feature documentation contract](ai-ide/contracts/feature-documentation.md) defines grouping, verification evidence, and summary updates.

See [Contributing](CONTRIBUTING.md) for this repository's architecture, ownership, and verification.
