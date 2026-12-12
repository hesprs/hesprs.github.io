---
layout: project
title: Trito
titleTemplate: 具有独特美学的 VitePress 主题
description: Trito 是一款经过视觉焕新的 VitePress 默认主题替代品。它以独特美学、极小 API 干预以及完善的 TypeScript 支持，提升静态站点的 UI/UX 体验，让你的站点从千篇一律的 VitePress 网站中脱颖而出。
logo: https://github.com/hesprs/vitepress-theme-trito/raw/main/assets/logo.svg
links:
  - name: GitHub 仓库
    url: https://github.com/hesprs/vitepress-theme-trito
    color: '#010409'
  - name: npm
    url: https://www.npmjs.com/package/vitepress-theme-trito
    color: '#EA2039'
head:
  - - meta
    - name: keywords
      content: Trito, VitePress 主题, vitepress-theme-trito, 自定义 VitePress 主题, UI UX, VitePress 默认主题替代品, TypeScript VitePress 主题, Vue3 静态站点
---

<script lang="ts" setup>
import { IconBrandGithub, IconBrandNpm } from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    'GitHub 仓库': IconBrandGithub,
    'npm': IconBrandNpm,
});
</script>

## 预览

![hero 页前后对比动效的预览图](https://github.com/hesprs/vitepress-theme-trito/raw/main/assets/home.gif)

## 什么是 Trito？

Trito（发音为 “try-toe”）是一个 [VitePress](https://vitepress.dev/) 主题，用于决定由 VitePress 生成的网站的外观和风格。

Trito 自称为 **“视觉焕然一新的 VitePress 默认主题”**，因此它的功能与默认主题完全一致，不多不少。让它区别于默认主题的，纯粹是 UI/UX 上的改进。

Trito 被设计为默认主题的 **开箱即用式替代品**，对默认主题 API 的干预极小。如果你想让网站从其它 VitePress 站点中脱颖而出，请选择 Trito 🌊。别忘了加个星标 ⭐！

这个主题跑着两个你可以随便点点的在线站点：这个作品集本身，以及 [Pointeract 文档](https://pointeract.consensia.cc)。README 维护着完整的[使用 Trito 的站点列表](https://github.com/hesprs/vitepress-theme-trito#-sites-using-trito)，你的站点也可以加入。

## 为何要构建 Trito？

VitePress 的默认主题已经很出色了，为何还要构建 Trito？

为了独特性。

这个网站就是主题存在的原因。HESPERI 于 2024 年 12 月起步，是一个手写的 JavaScript SPA：`index.html`、`Style.css`、自定义字体，全部直接在 GitHub 网页上传界面里编辑，就这样生长了大约一年。当我了解到前端框架与 VitePress 是什么之后，那个 SPA 在我眼里瞬间腐烂了。2026 年 1 月，我把网站重建到 VitePress 上，接受了它的简洁，拒绝了它的面孔。同年 2 月，Trito 登上 npm，这个网站第二天就换上了它。

不可否认，VitePress 默认主题的美学设计已经击败了 95% 的网站。初次访问使用默认主题的网站时，大多数人都会对霓虹风格的首页感到惊叹。然而，当一位多年来浸泡在各类项目文档海洋中的资深开发者访问它时，他或她几乎肯定会觉得乏味。原因很简单——**所有 VitePress 网站看起来都一样**。

仅仅为了些许视觉糖衣就重新造轮子，显然不值得。自定义主题的真正价值在于其潜在影响——更好的个人品牌塑造，以及表明用户体验比效率更受重视。这也是像 [VoidZero](https://voidzero.dev/) 这样的组织会打造[他们自己的主题](https://www.npmjs.com/package/@voidzero-dev/vitepress-theme)的原因。

## 如何使用 Trito？

首先，使用你喜欢的包管理器安装它。是否作为 `devDependency` 取决于你的用途，这里以 `npm` 为例：

```sh
npm add vitepress-theme-trito
```

然后将你的 `.vitepress/theme/index.ts` 或 `.vitepress/theme/index.js` 文件改成如下：

```javascript
import Trito from 'vitepress-theme-trito';
export default Trito;
```

接着进入 `.vitepress/config.ts` 或 `.vitepress/config.js`，进行以下修改：

```typescript
import { defineConfig } from 'vitepress';
// ... 其他导入
import { ThemeConfig } from 'vitepress-theme-trito'; // 特别适用于 TypeScript

export default defineConfig<ThemeConfig>({
  // [特别适用于 TypeScript] 类型参数使 VitePress 能识别该主题
  // ... 你的配置
  vite: {
    ssr: {
      noExternal: ['vitepress-theme-trito'], // 确保网站能够成功构建
    },
  },
});
```

Trito 的扩展方式与默认主题完全一致，请参阅官方文档中的[如何扩展默认主题](https://vitepress.dev/guide/extending-default-theme)和[如何使用自定义主题](https://vitepress.dev/guide/custom-theme#consuming-a-custom-theme)。

## 配置差异

主题配置与默认主题几乎完全一致，详见[参考页面](https://vitepress.dev/reference/site-config)。差异如下：

| 变更 | 选项 |
| :-- | :-- |
| 替换 | `hero.image` frontmatter，改由 `logoLarge` 主题配置承担（hero 与加载页图像） |
| 新增 | `unstyled` frontmatter 选项：跳过页面预制的文本样式 |
| 新增插槽 | `content-before` 与 `content-after`，位于主内容卡片之外 |
| 新增 | `i18n` 选项：添加或覆盖翻译字符串 |
| 新增 | `NotFoundLink`：404 页面上的返回链接 |
| 移除 | `outline.label`、`editLink.text`、`lastUpdated.text` 及各 UI 标签选项，均交由内部 i18n 工具处理 |
| 移除 | `carbonads`：它有损 UX，且界面没有它的容身之处 |

所有可配置的 CSS 变量都在 [`src/styles/vars.scss`](https://github.com/hesprs/vitepress-theme-trito/blob/main/src/styles/vars.scss) 中；扩展样式的方法请参阅[官方页面](https://vitepress.dev/guide/extending-default-theme#customizing-css)。

## 许可证

Trito 改编自 VitePress 默认主题，基于 [MIT 许可证](https://mit-license.org/) 开源。

版权所有 ©️ 2025-2026 Hesprs (Hēsperus)（修改部分）、2019-2025 Yuxi (Evan) You（未改动部分）
