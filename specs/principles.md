# 页面与组件原则

| 场景 | 页面组合 | 约束 |
|---|---|---|
| marketing | Header → Hero → FeatureGrid → Pricing → FAQ → CTA → Footer | 一个 H1，优先展示最重要的动作；价格、周期、币种由 CMS 提供 |
| product | Dashboard、Table、DeploymentStatus、ResourceUsage、Tabs | 优先读数、状态、操作；高风险动作先确认，失败时保留上下文 |
| documentation | 目录、标题、示例、代码、下一步 | 章节可直达，保留可复制文本，窄屏仅在代码和表格容器内横向滚动 |

先选 `data-w9` 场景，再按 4、8、16、24、32px 节奏布局。组件边界使用 `line`，交互控件使用 `control`。用 `radius-sm/md/lg/pill` 区分紧凑元素、按钮、分组与标签。过渡默认 150ms，尊重系统减少动态效果设置。

云产品的运行状态用 `Running`、`Stopped`、`Deploying`、`Failed`、`Warning`、`Pending`、`Updating`。业务适配层将供应商原始状态转换为明确值。无读数时展示未知状态，避免以 0 替代。部署流程显示步骤、时间和结果；日志仅接收已脱敏文本。费用与下载地址由业务方提供。聊天示例由调用者控制消息与等待状态。

新需求优先在业务项目内实现。第二个真实场景出现后，再评估是否抽取为通用组件。公共接口变化需给出迁移示例，避免消费者跟踪主分支。
