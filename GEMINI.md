# 墨将手柄靶场 · Gemini 协作规范

本仓库（`Finkocheng/finko-range`）已接入 GitHub Actions 自动质检与 GitHub Pages 自动构建发布。所有 AI 助手在本仓库改动代码前，默认严格遵守以下规则：

## 1. 写权限前置自检（严禁打 zip）
- 开工前先确认当前对话已挂载**可读写**的 `@GitHub MCP Server`，并具备向本仓库推送分支和创建 PR 的权限。
- 如果只有只读权限、未挂载或无法调用写工具，**立刻停下来提醒我切对话或重连，严禁在云端沙盒里改完再打 zip 压缩包让我手动中转**。

## 2. 分支与 PR 隔离（绝不直接改 `main`）
- 每次改动必须从最新 `main` 切出新功能分支（例如 `feat/xxx` 或 `fix/xxx`），直接通过 `@GitHub MCP Server` 把修改提交到该分支并创建/更新 Pull Request（目标分支 `main`）。
- **PR 不会影响线上**：提 PR 时 `.github/workflows/ci-deploy.yml` 只会跑 `Build & Redline Check`（自动试编译 `node build.mjs` + 运行 `node scripts/verify-redlines.mjs`），**绝不会发布到线上**。
- 只有经 Antigravity 拉取分支实机验收并合并进 `main` 后，Actions 才会自动打包并发布到 `https://finkocheng.github.io/finko-range/`。

## 3. 只改源码，不碰打包产物
- 只修改 `src/`、`index.html`、`styles.css`（及必要的说明文档）。
- **不要手改压缩产物 `game.bundle.js`**，也不用手动改 `index.html` 里的 `?v=` 防缓存版本号——合并进 `main` 时 Actions 会自动重新编译，并按 commit 前 10 位自动刷新版本号。

## 4. 项目红线（提交前必查）
- 靶人统一叫 **「奶娃」（女字旁）**，禁止错写成虫字旁同音字。
- 严禁出现任何第三方竞品 IP、英雄/武器名及调试后门 `__RANGE_GAME__`（具体禁用词表以 `scripts/verify-redlines.mjs` 为准）。
- 必须完整保留以下 4 个关键符号/机制：`calcVerifyCode`、`getInputAudit`、`arenaGroup`、`setCampaignArena`。
- 严禁提交本机专用的截图验真工具或 `node_modules/`。
- 全程使用**纯中文大白话**汇报：PR 编号、改了哪些文件、改完后玩家实际手感和画面有什么变化。

## 5. `src/` 9 模块速查
| 文件 | 职责 |
|---|---|
| `src/gamepad.js` | XInput 轮询、径向死区、外圈阈值、响应曲线、双马达震动 |
| `src/settings.js` | 标准 1~8 档灵敏度查表、手感预设、ALC 参数、对枪强度档位 |
| `src/player.js` | 移动/滑铲/蹲跳、辅助瞄准、开镜、后坐力施加与平滑、设备审计 `getInputAudit` |
| `src/weapons.js` | 5 把原创武器数值与后坐力表、配件加成、瞄具、第一人称枪模与奶娃护腕手臂 |
| `src/hud.js` | 动态准星、命中/破甲/击杀反馈、伤害飘字、手柄遥测、菜单导航 |
| `src/audio.js` | 物理建模拟真枪声、靶场立体声混响、破甲与击杀合成音效 |
| `src/enemies.js` | 5 姿势 3D 奶娃、10 关主线与无尽 Boss、AI 行为与淘汰特效 |
| `src/world.js` | 水泥钢架靶场、跳板、配件台、动态掩体、高台激光围栏（`arenaGroup` / `setCampaignArena`） |
| `src/main.js` | 状态机、6 大训练模式、计分与防伪校验码 `calcVerifyCode`、大厅与结算 UI |
