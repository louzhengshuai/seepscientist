# ResearchPilot

ResearchPilot 是一个面向学生科研项目展示和本地实验开发的应用性科研智能体平台。项目第一阶段聚焦产品层改造：将原有研究运行时包装成更清晰的科研任务工作台、智能体工作区和研究产物管理界面，同时保留底层本地运行、文件状态、Git-backed 项目工作区和 runner 调度能力。

## 项目定位

本项目基于开源项目 [DeepScientist](https://github.com/ResearAI/DeepScientist) 二次开发，遵守 Apache-2.0 License。ResearchPilot 当前不是从零实现的底层科研智能体运行时，也不伪装原始架构归属；本仓库的改造重点是产品命名、前端界面、可见功能入口、中文化任务流程和学生个人项目展示形态。

第一版暂不重命名底层 Python 包、npm 包和 CLI 命令：

- Python runtime 仍位于 `src/deepscientist/`
- npm launcher 仍使用现有 `package.json` 和 `bin/ds.js`
- 本地启动命令仍使用 `npm run ds` 或 `ds`
- quest/runtime 架构暂时保留，前端统一显示为“科研任务”或“项目”

## 核心功能

- ResearchPilot 工作台：展示运行状态、模型 runner、最近科研任务、运行中任务和研究产物概览。
- 科研任务创建：支持填写任务名称、研究目标、参考资料/论文链接、实验约束和预期产出。
- 智能体工作区：保留对话、执行轨迹、文件空间、研究记忆、工作流、研究图谱和产物区域。
- 本地优先运行：daemon、项目状态、文件和产物主要保存在本机。
- Git-backed 项目状态：每个科研任务仍对应一个可追踪的项目工作区。
- Runner 配置：保留 Codex、Claude Code、Kimi Code、OpenCode 等底层 runner 配置能力。

## 已完成的产品层改造

- 将首页重构为 ResearchPilot 应用工作台，不再使用营销页结构。
- 新增左侧应用导航：科研任务、智能体工作区、研究图谱、文件与产物、系统设置。
- 将用户可见品牌统一为 ResearchPilot。
- 将 Quest、Copilot、Autonomous 等可见词替换为科研任务、辅助模式、自动研究模式等表达。
- 隐藏或移除 Tutorial、Docs、BenchStore、官网链接、更新按钮等平台化入口。
- `/docs/*` 和 `/tutorial/*` 路由重定向到 `/`，不再展示旧页面。
- 将旧 demo/tutorial 数据层改为关闭状态的兼容层，避免旧演示内容进入前端主包。

## 技术栈

- 前端：React、TypeScript、Vite、Tailwind CSS
- 后端运行时：Python daemon
- 启动层：npm launcher
- 状态与产物：本地文件系统、项目目录、Git-backed 工作区
- 智能体 runner：Codex / Claude Code / Kimi Code / OpenCode 等可配置后端

## 本地运行

安装依赖：

```bash
npm install
npm --prefix src/ui install
```

构建前端：

```bash
npm --prefix src/ui run build
```

启动本地 daemon：

```bash
npm run ds -- --here --runner codex --daemon-only --no-browser
```

查看运行状态：

```bash
npm run ds -- --here --status
```

默认 Web 地址：

```text
http://127.0.0.1:20999
```

## 开发说明

ResearchPilot 当前优先保持原有目录结构和运行协议，避免破坏上游 runtime。后续开发建议按以下顺序推进：

1. 继续收敛前端设置页，只保留 Runtime、Models/Runner、Logs/Diagnostics 等学生项目必要入口。
2. 对工作区内的英文历史术语继续做中文化和科研任务语义包装。
3. 在不改底层 runner 协议的前提下，增加面向“应用性科研智能体”的任务模板。
4. 针对项目展示补充架构图、功能截图和一次完整科研任务演示流程。

## 合规说明

本项目保留对上游 DeepScientist 的来源说明和许可证约束。任何对外展示、课程作业或项目汇报中，都应明确说明：

- 底层科研智能体运行时基于 DeepScientist 开源项目二次开发。
- 当前个人开发贡献主要集中在 ResearchPilot 产品层、前端工作台、中文任务流程和功能入口重组。
- 不在仓库中提交 API key、个人代理配置、本机绝对路径或其他敏感信息。
