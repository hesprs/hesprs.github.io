---
layout: project
title: Pointeract
titleTemplate: 轻量且可扩展的人机交互库
description: Pointeract 是一个极小的、可摇树优化的 TypeScript 手势识别器，1KB 核心，模块以字节计。现代化的 Hammer.js 替代方案。
logo: https://pointeract.consensia.cc/logo.svg
links:
  - name: 文档
    url: https://pointeract.consensia.cc
    color: '#425aef'
  - name: GitHub 仓库
    url: https://github.com/hesprs/pointeract
    color: '#010409'
  - name: npm
    url: https://www.npmjs.com/package/pointeract
    color: '#EA2039'
head:
  - - meta
    - name: keywords
      content: Pointeract, JavaScript, TypeScript, 手势库, Hammer.js 替代方案, 平移缩放, 触摸板, 可摇树优化, 鼠标滚轮, 多点触控手势, 拖放, 滑动检测
---

<script lang="ts" setup>
import { IconBrandGithub, IconBrandNpm, IconVocabulary } from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    '文档': IconVocabulary,
    'GitHub 仓库': IconBrandGithub,
    'npm': IconBrandNpm,
});
</script>

## 简介

Pointeract 是一个 JavaScript/TypeScript 工具库，专注于一件事——处理用户与 DOM 元素的交互，例如多点触控与触摸板。

核心压缩加 gzip 后仅 **1KB**，功能以字节级的小模块交付，且完全支持摇树优化，用得越少，产物越小。架构由 [SynthKernel](/zh-Hans/researches/synthkernel) 驱动。

这个库诞生于 [JSON Canvas Viewer](/zh-Hans/projects/json-canvas-viewer) 内部，是它的 `InteractionHandler`。当时我为查看器评估过的交互库，要么体积过大，要么过不了我的[猴子测试](https://pointeract.consensia.cc/development/testing#monkey-test)，要么两者兼有，于是我干脆自己写了一个。当它优秀到足以独立成库时，我把它拆了出来；如今查看器又以依赖的形式，在它自己的 `InteractionHandler` 背后消费着这个库。

## 快速上手

用你喜欢的包管理器安装：

```sh
npm add pointeract
```

然后只需拿到核心类和一个模块：

```ts
import { Drag, Pointeract } from 'pointeract';

new Pointeract({ element: yourElement }, [Drag]).start().on('drag', (e) => console.log(e));
```

将鼠标或手指按在元素上移动，控制台会像瀑布一样输出事件。在线试用场位于 [pointeract.consensia.cc/playground](https://pointeract.consensia.cc/playground)，完整文档位于 [pointeract.consensia.cc](https://pointeract.consensia.cc)。

## 支持的功能

- **点击**（双击、三击、四击、任意次数点击）
- **拖拽**
- **滑动（全方向，单指/多指）**
- **通过鼠标滚轮的平移与缩放**（支持 `Ctrl`/`Shift` 键绑定，兼容触摸板）
- **通过多点触控的平移与缩放**（平移、捏合）
- **一行式默认行为阻止**
- **全交互平滑处理**（包括拖拽、平移、缩放及任何涉及数值变化的交互）

这些交互功能均以模块形式提供，可灵活组合，从简单的拖放操作到复杂的画布应用皆能胜任。

缺少你想要的交互？[编写你自己的模块](https://pointeract.consensia.cc/development/custom-modules)！

## 优势

- **🐣 超小体积**：核心仅 **1KB**（压缩后），常规使用约 **1-2KB**。
- **💪 强大稳健**：在复杂手势处理上表现出色，而大多数交互库在此类场景下会失败，[原因何在？](https://pointeract.consensia.cc/development/testing#monkey-test)
- **🧩 高度可扩展**：可通过模块 API 轻松扩展 Pointeract 功能。
- **🔌 运行时灵活**：配置项可响应式更新，可在运行时随时停止或启动任意模块。
- **🛡️ 安全可靠**：不直接修改 DOM（`PreventDefault` 模块除外），细致的清理机制可防止内存泄漏。

## Pointeract 如何脱颖而出？

市面上已有众多交互库，其中最著名的包括 `d3-drag` + `d3-zoom`、`Interact.js` 和 `Hammer.js`。以下是 Pointeract 与它们的对比，注册表数据截至 2026 年 12 月：

| 标准 | Pointeract | [D3 Drag](https://github.com/d3/d3-drag) + [D3 Zoom](https://github.com/d3/d3-zoom) | [Hammer.js](https://hammerjs.github.io) | [Interact.js](https://interactjs.io) |
| :-- | :-: | :-: | :-: | :-: |
| **使用 TypeScript 编写？** | ✅ | ❌ | ❌ | ✅ |
| **支持摇树优化？** | ✅ | ❌ | ❌ | ❌ |
| **总包大小（压缩 + Gzip）** | 👑 [3KB](https://bundlejs.com/?q=pointeract%40latest) | [17KB](https://bundlejs.com/?q=d3-drag%403.0.1%2Cd3-zoom%403.0.1) | [7KB](https://bundlejs.com/?q=hammerjs%402.0.10) | [28KB](https://bundlejs.com/?q=interactjs%401.10.29) |
| **多功能性** | 指针与滚轮相关 + 部分工具 | 👑 指针与滚轮相关 + 生态系统 | 仅指针相关 | 指针相关 + 全面工具集 |
| **支持的设备** | 👑 鼠标、鼠标滚轮、触控、触摸板 | ⚠️ 不支持触摸板 | ⚠️ 不支持触摸板或鼠标滚轮 | ⚠️ 不支持触摸板或鼠标滚轮 |
| **稳健性（通过[猴子测试](https://pointeract.consensia.cc/development/testing#monkey-test)）** | ✅ | ✅ | ❌ 元素抖动 | ❌ 忽略第二次触摸 |
| **可扩展？** | ✅ | ❌ | ❌ | ❌ |

Pointeract 只覆盖指针与滚轮领域，别无其他。没有 Interact.js 那样的吸附或惯性层，也没有 D3 那样的图表生态。其余的，用任何合适的库来补齐。

## 许可证

Pointeract 采用 [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0.html) 授权。
