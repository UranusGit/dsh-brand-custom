# 自定义品牌行 · dsh-brand-custom

将 DSH 侧栏品牌行替换为纯文字字标（鲸鱼 logo 保留），并可隐藏 dsh-context 插件的推荐广告卡、升级提示与插件信息面板。

## 原理

- 占用宿主 `dsh-client-ui-sidebar` 声明的 `sidebar.brand.name` 插槽（single 插槽，后注册者优先），渲染纯文字字标
- 向文档注入少量全局 CSS 隐藏 `lc-recom`（广告卡）、`lc-pi-update` / `lc-ov-update`（升级提示）及包含插件信息面板的整列，其余统计列 `flex: 1 1 auto` 弹伸展满
- 所有资源经 `ctx.effect` 注册，卸载即清理，不修改任何宿主文件

## 安装要求

- DeepSeek Harness ≥ 0.2.2-rc.5
- 建议在插件页停用官方品牌插件 `ui-brand-official` 以获得最干净的效果

## 卸载

插件页卸载本插件，并重新启用 `ui-brand-official`，刷新后完全还原。
