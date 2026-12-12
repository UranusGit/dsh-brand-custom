# dsh-brand-custom

A [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) plugin that customizes the sidebar brand row: wordmark only, with optional clean-up of plugin promo cards.

English below · [中文说明见下](#中文说明)

## What it does

1. **Custom sidebar brand** — occupies the shell's `sidebar.brand.name` slot and renders a text-only wordmark (`deepseek`) instead of the official artwork (which includes the `HARNESS` badge). The whale logo remains via the host fallback.
2. **Hides the official brand plugin's registration** by taking over its slot. For a clean result, **disable the shipped `ui-brand-official` plugin** (Plugins page → toggle off `include:ui-brand-official`). Without disabling it, this plugin's registration still wins the slot (later activation = higher slot priority), but the official home whale decoration is also disabled either way.
3. **Optionally hides dsh-context UI clutter** via a global stylesheet:
   - the dsh-context recommendation (ad) card (`.lc-recom`)
   - the upgrade hint in the plugin-info panel (`.lc-pi-update`) and overview (`.lc-ov-update`)
   - the whole plugin-info column, letting the stats columns stretch full width

## Install

Requires DeepSeek Harness ≥ 0.2.2-rc.5 (tested on `0.2.2-rc.5`, desktop profile).

**Plugins → Add plugin**, enter one of:

```text
dsh-brand-custom
```

or

```text
github:UranusGit/dsh-brand-custom
```

Then **disable the shipped brand plugin**: Plugins page → find the official brand row (`ui-brand-official`) → toggle off. Refresh the page.

## Uninstall / Restore

1. Remove `dsh-brand-custom` in the Plugins page
2. Re-enable `ui-brand-official` in the Plugins page
3. Refresh — the original `deepseek HARNESS` artwork is fully restored

## Disclosures

- This plugin **takes over the `sidebar.brand.name` slot** that the official brand plugin normally occupies, and works best with that plugin disabled. Nothing is modified on disk; everything reverts on uninstall.
- The dsh-context hiding is implemented with CSS selectors (`lc-recom` / `lc-pi-update` / `lc-ov-update` classes). A dsh-context update that renames its classes may require a selector update here. The stats functionality of dsh-context is not affected.
- No network requests, no data collection, no host files modified.

## How it works

Dual-face dsh bundle. Host half is an empty `apply` (composition row only); the client module registers into the host-declared `sidebar.brand.name` slot and injects a small stylesheet. All resources are disposed via `ctx.effect` on unload.

## License

MIT

---

## 中文说明

自定义 DeepSeek Harness 侧栏品牌行：把 "deepseek HARNESS" 官方字标换成纯文字 "deepseek"（鲸鱼 logo 保留），并可选隐藏 dsh-context 插件的推荐广告卡、升级提示与插件信息面板（统计卡片自动拉长占满宽度）。

### 安装要求

DSH ≥ 0.2.2-rc.5。安装本插件后，请在插件页**停用官方品牌插件**（`ui-brand-official`），刷新页面生效。

### 卸载还原

插件页卸载本插件 → 重新启用 `ui-brand-official` → 刷新，完全恢复原状。

### 声明

本插件接管 `sidebar.brand.name` 插槽并注入少量 CSS，不修改任何宿主文件、无网络请求、无数据收集；卸载即完全还原。dsh-context 的统计功能不受影响。
