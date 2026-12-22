# 工程架构与交付

## 依赖方向

`brand` 与 `tokens` 无运行时依赖。`styles` 消费 tokens；Tailwind v4 映射为独立入口，使用者无需引入全局 reset。`ui` 采用 shadcn/ui 的源码分发与组合方式，在 Radix Dialog、Tabs、Switch 和 Slot 上实现控件。Input、Select 与 Table 使用原生元素。`components` 依赖 ui，`blocks` 仅需 React。Next.js 静态文档站是完整工作区的消费者；Storybook 在 Vite 中独立验证展示。

源文件 `base.json` 和 `palette.json` 经 `scripts/build.mjs` 输出 DTCG 结构和 CSS。品牌原图、生成变量及组件源文件是版本化交付物。`apps/docs/public/`、`apps/docs/out/`、`dist/` 由构建生成。不要直接修改。JS 包输出 ESM 及类型，React 与 React DOM 由消费者提供。

## Registry

`scripts/registry.mjs` 用 TypeScript 语法树为每个组件导出生成独立源文件，包含其本地依赖。`registry.json` 是索引，`r/<name>.json` 对应单项。`pnpm test` 对每一项独立检查类型和未使用导入。Registry 依赖 npm 的样式与基础包，正式安装前需完成 npm 发布。配置示例（正式域名可用后合并到消费者的 `components.json`）：

```json
{
  "registries": { "@websoft9": "https://design.websoft9.com/r/{name}.json" }
}
```

```sh
npx shadcn@latest add @websoft9/app-card
```

样式入口 `@websoft9/styles/theme.css` 由应用引入一次。npm 管理的组件通过依赖版本升级；从 Registry 取得的源码由消费者维护，记录来源版本，升级时人工合并差异。项目内避免同一组件同时使用两种分发方式。

## 发布

1. 运行 `pnpm changeset` 并记录兼容性和迁移说明。六个包使用固定版本组。CI 在推送和 PR 上执行构建、类型、打包、可访问性及视觉测试。
2. `Package release` 为 main 分支的手动工作流。需先在 GitHub 配置 `npm` 环境、具有 `@websoft9` 发布权限的 `NPM_TOKEN` 以及创建版本 PR 的权限。Changesets 在存在变更记录时生成版本 PR；版本合入后再次运行发布。首次运行前核对 scope 所有权和包名可用性，无变更记录时可直接发布尚未发布的包。
3. `Verify design system` 手动从 main 运行会把 `apps/docs/out` 交给 GitHub Pages。配置 Pages 来源为 GitHub Actions、独立域名 `design.websoft9.com`、DNS 和 HTTPS。静态资源使用根路径，亦可把该目录发布到其他独立站点根路径。子路径部署需另外适配。
4. 升级时固定消费者锁文件。回滚网站可重新部署上一版构建；npm 回滚先恢复消费者锁文件，再发布修复版本。不要覆写已发布版本。

## 其他项目

官网按 `scripts/cms.mjs` 生成适配文件，保留旧的选择器和布局。控制台、市场、客户中心和 AI 产品在各自仓库绑定真实数据、路由、权限、重试和本地化。Agent Skills 由 `.agents/skills/websoft9-*/SKILL.md` 原样分发；外部 manifest 的 Git URL 和 ref 应以实际发布仓库与标签为准。
