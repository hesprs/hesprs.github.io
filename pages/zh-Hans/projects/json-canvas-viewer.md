---
layout: project
title: JSON Canvas Viewer
titleTemplate: 在浏览器中渲染 JSON Canvas 的库套件
description: JSON Canvas Viewer 是一个前端库，提供可扩展的 JSON Canvas 查看器，能够轻松集成到任何现有框架和范式中。
logo: https://github.com/hesprs/json-canvas-viewer/raw/main/assets/logo.svg
links:
  - name: GitHub 仓库
    url: https://github.com/hesprs/json-canvas-viewer
    color: '#010409'
  - name: npm
    url: https://www.npmjs.com/package/json-canvas-viewer
    color: '#EA2039'
  - name: 文档
    url: https://github.com/hesprs/json-canvas-viewer/wiki
    color: '#425aef'
  - name: JSON Canvas
    url: https://jsoncanvas.org
    color: '#8B0A5F'
head:
  - - meta
    - name: keywords
      content: JSON Canvas, JSON Canvas Viewer, Obsidian, Obsidian Canvas, 可视化, React 组件, Vue 组件, Preact 组件, npm 库, JavaScript, TypeScript
---

<script lang="ts" setup>
import Viewer from '$/components/DemoViewer.vue';
import { IconBrandGithub, IconBrandNpm, IconVocabulary, IconJson } from '@tabler/icons-vue';
import useLinkIcons from '$/composables/link-icons';
useLinkIcons({
    'GitHub 仓库': IconBrandGithub,
    'npm': IconBrandNpm,
    '文档': IconVocabulary,
    'JSON Canvas': IconJson,
});
</script>

## 演示

<Viewer />

上方的架构插图由查看器本身渲染，加载了 [`Minimap`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#minimap)、[`Controls`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#controls) 与 [`MistouchPreventer`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#mistouch-preventer) 模块。

## 简介

[Obsidian](https://obsidian.md) 提供了一款名为 [JSON Canvas](https://jsoncanvas.org) 的强大工具，它让我能够以非线性方式思考，非常适合复杂状态机或依赖图等场景。虽然个人使用已经足够，但由于目前缺少成熟的外部查看方式，它很难与他人分享。

`JSON Canvas Viewer` 正是为了解决这个问题而生。它是一个基于 TypeScript 的 JSON Canvas 文件查看器，可让用户直接在浏览器中渲染并与画布交互，也能轻松嵌入到网站中。它是查看器而非编辑器，不会创建或修改画布；它实现的是 JSON Canvas 规范，当前版本 1.0。它不基于任何框架构建，因此能轻松落入任何框架。

## 快速上手

把下面这段复制进一个 HTML 文件并打开即可。chimp 版正是为这种快速试用设计的单文件构建；你只需要一个画布文件，[仓库里自带一个演示用的](https://github.com/hesprs/json-canvas-viewer/blob/main/packages/shared/demo.canvas)。

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>🐒 Canvas Viewer</title>
    <style>
      body,
      html {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
      }
    </style>
  </head>
  <body></body>
  <script type="module">
    import { JSONCanvasViewer, parser, fetchCanvas } from 'https://unpkg.com/json-canvas-viewer';
    new JSONCanvasViewer({
      container: document.body, // The element to attach the viewer to
      canvas: await fetchCanvas('path/to/your.canvas'), // remember to prepare your canvas
      parser,
    });
  </script>
</html>
```

关于实例化与 API 的完整说明，请参阅[文档](https://github.com/hesprs/json-canvas-viewer/wiki)。

## 特性

- 在浏览器中查看 JSON Canvas 文件（`.canvas`）
- 完整呈现[官方规范](https://jsoncanvas.org/spec/1.0/)中定义的所有画布特性
- 响应式设计，适配移动端与触摸板
- 支持懒加载
- 原生支持 TypeScript
- 具备现代美学设计，支持亮色与暗色模式
- 🔥 比在 Obsidian 中渲染画布更高效！

## 集成

这是一个 monorepo，包含核心查看器与一组面向主流范式的适配器：

- 原生 JS/TS：[原生支持](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#vanilla-jsts) - `json-canvas-viewer`
- 预渲染：[`renderToString`](https://github.com/hesprs/json-canvas-viewer/wiki/4-%F0%9F%96%87%EF%B8%8F-Prerendering) - `json-canvas-viewer`
- Vite：[Vite 插件](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#vite) - `vite-plugin-json-canvas`
- Vue：[Vue 组件](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#vue) - `@json-canvas-viewer/vue`
- React：[React 组件](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#react) - `@json-canvas-viewer/react`
- Preact：[Preact 组件](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#preact) - `@json-canvas-viewer/preact`

预渲染值得单独一提。查看器实例可以通过 `renderToString` 渲染为静态 HTML 字符串，画布密集的页面因此可以直接交付预渲染的标记，而无需等待客户端 JavaScript。很少有查看器能做到这一点。

## 模块

开箱即用的扩展性与摇树优化，由 [SynthKernel](/zh-Hans/researches/synthkernel) 架构驱动。当前可选模块：

- [`Minimap`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#minimap)：便于导航
- [`Controls`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#controls)：显示缩放与全屏按钮
- [`MistouchPreventer`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#mistouch-preventer)：防止画布拦截页面滚动
- [`DebugPanel`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#debug-panel)：显示缩放比例与位置信息

## 历史

这个项目在最初的六周里换了三次架构。它于 2025 年 6 月诞生，是 [obsidian-canvas-web-renderer](https://github.com/sofanati-nour/obsidian-canvas-web-renderer) 的克隆，名为 Obsidian-Canvas-Renderer，一个塞进页面的 iframe。v2 的“史无前例的重构”把它带入 Node.js 生态，成为基于类的 Web 组件。十六天后，v3 是一次彻底的严格 TypeScript 重写，将单体类拆分为 8 个子类，项目更名为 JSON Canvas Viewer，并在同一天创建了 npm 包。

大规模重写从未停止，原始克隆的代码很快变得面目全非。这个查看器是我另外两个项目的诞生地。2025 年 10 月到 2026 年 1 月间，它的架构从手动注册表波动到 OmniKernel——一个如今已被时间掩埋的、基于注册表的内核项目——又在一个 commit 里换成了依赖注入的模块系统。交互层成为了 [Pointeract](/zh-Hans/projects/pointeract)，模块系统则成为了 SynthKernel 得以命名的蓝图（查看器此后也与其对齐）。v4 系列把整个项目重组为 monorepo，框架适配器成为独立包。

如果你认识的这个项目还叫 Obsidian-Canvas-Renderer，那你来对地方了。

## 许可证

JSON Canvas Viewer 采用 [MIT 许可证](https://mit-license.org/) 授权。
