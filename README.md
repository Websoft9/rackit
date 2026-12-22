# Websoft9 Design System

Websoft9 官网、云控制台、应用市场、客户中心和文档共用的设计基础。CSS 变量可单独使用；React 19 项目可按需接入交互组件、云产品视图与营销区块。当前版本为本地工作区版本，npm、Registry 域名及 GitHub Pages 的上线状态由发布方管理。

![Design system overview](tests/docs.spec.ts-snapshots/overview-linux.png)

## 本地运行

Node.js 24、pnpm 10.30.3、Google Chrome（浏览器测试）。在仓库根目录执行：

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm dev                         # http://localhost:3000
```

开发时另开终端运行 `pnpm storybook`（端口 6006）。修改 packages 源文件后重新执行 `pnpm prepare:site` 刷新编译产物和 Registry。生产静态站含 Storybook，无需另起服务：

```sh
pnpm test                        # 生成、类型检查、Registry 逐项编译、单元测试
pnpm consumer                    # 打包到 dist/consumer，独立安装并执行 SSR
pnpm bundle                      # 生成 dist 下站点和本地 npm 安装包两份 tar.gz
pnpm build                       # Next 静态导出 + Storybook
pnpm e2e                         # 页面、交互、axe、Linux Chrome 视觉回归
pnpm exec serve apps/docs/out -l 4173
```

访问 `/`、`/#installation`、`/#dashboard`、`/#registry`、`/storybook/`。`Ctrl/⌘ K` 搜索页面，右上角切换中英文界面及明暗主题。业务示例为静态样本或本地交互，未连接真实云服务、账单或 AI 模型。

## 使用方式

| 包 | 用途 | 入口 |
|---|---|---|
| `@websoft9/brand` | 标志 | `mark.svg`、`websoft9.svg` |
| `@websoft9/tokens` | 跨框架变量 | `tokens.css`、`design.json` |
| `@websoft9/styles` | 作用域组件 CSS、Tailwind v4 映射 | `theme.css`、`tailwind.css` |
| `@websoft9/ui` | Button、Input、Select、Switch、Badge、Dialog、Tabs、Table | React ESM + 类型 |
| `@websoft9/components` | 应用、部署、资源、日志、网络、客户中心、对话 | React ESM + 类型 |
| `@websoft9/blocks` | Header、Hero、FeatureGrid、Pricing、FAQ、CTA、Footer | React ESM + 类型 |

本地接入可参考 `dist/consumer/package.json` 的 tarball 和 overrides，或同工作区 `apps/docs/package.json` 的 `workspace:^`。发布后安装 `pnpm add @websoft9/styles @websoft9/ui`：

```tsx
import '@websoft9/styles/theme.css'
import { Button } from '@websoft9/ui'

export default function Home() {
  return <main data-w9="product"><Button>部署应用</Button></main>
}
```

在 `<html>` 设置 `data-theme="dark"` 或 `light`。使用 Tailwind v4 时，在主 CSS 的 `@import 'tailwindcss';` 后依次引入 `@websoft9/styles/theme.css` 和 `@websoft9/styles/tailwind.css`，可使用 `text-w9-primary`、`bg-w9-surface`。非 React 页面直接使用 `@websoft9/tokens/tokens.css`，或从静态站同目录下载 `theme.css` 与 `tokens.css`。

`examples/` 提供 Next.js、React 和原生 HTML 片段。`pnpm cms ../www.websoft9.com/cms` 读取官网源码，向本仓库 `dist/cms/` 输出与官网目录结构一致的接入文件。`pnpm check:cms` 检查 TSX 语法与桌面、移动端页面样本。合入官网前审阅差异，在官网自己的环境运行 Payload 构建并核对中英文页面。脚本不会修改官网、管理端或数据库。

## 分发与维护

- [架构、Registry 和发布](specs/architecture.md) · [品牌](specs/brand.md) · [设计原则](specs/principles.md) · [无障碍](specs/accessibility.md)
- 开发智能体入口：[AGENTS.md](AGENTS.md)。四个 Skill 在 `.agents/skills/`，消费者按目录复制，或在各自 manifest 中引用经验证的 Git tag。
- 代码沿用 [Apache-2.0](LICENSE)。品牌标志的商标权益见 [品牌说明](packages/brand/README.md)。
