---
layout: project
title: Jupyter Bun
titleTemplate: 由 Bun 驱动的 TypeScript 与 JavaScript Jupyter 内核
description: Jupyter Bun 是一个 Jupyter 内核，单元格在 Bun 运行时上执行 TypeScript 或 JavaScript，为的是让 SynthKernel 白皮书保持可执行。
links:
  - name: GitHub 仓库
    url: https://github.com/hesprs/jupyter-bun
    color: '#010409'
  - name: npm
    url: https://www.npmjs.com/package/jupyter-bun
    color: '#EA2039'
head:
  - - meta
    - name: keywords
      content: Jupyter Bun, jupyter kernel, TypeScript 内核, JavaScript 内核, Bun, Jupyter Notebook, kernelspec, 可执行白皮书, tslab 替代方案
---

<script lang="ts" setup>
import { IconBrandGithub, IconBrandNpm } from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    'GitHub 仓库': IconBrandGithub,
    'npm': IconBrandNpm,
});
</script>

## 简介

Jupyter Bun 是一个 Jupyter 内核，单元格在 [Bun](https://bun.sh) 运行时上执行 TypeScript 或 JavaScript。安装它、注册内核，你的 notebook 就开始说 TypeScript 了。

## 起源

它是为一个具体的需求而写的。[SynthKernel](/zh-Hans/researches/synthkernel) 的白皮书是一份可执行 notebook，跑着它的内核必须跟得上。

白皮书的内核走了一个完整的往返。它始于 `tslab`，一个 Node.js 的 TypeScript 内核；该项目如今已被弃维护，锁定的 TypeScript 版本太老，不支持 `NoInfer`（SynthKernel 类型编排所依赖的操作符），也完全无法运行在 Bun 上。一段 Deno 插曲在五月被丢弃，commit 消息写道 “discard Deno and use Node.js + TSlab”，白皮书则留在 `tslab` 上，直到工具链完成向 Bun 的迁移。Jupyter Bun 于 2026 年 10 月到来，先以 tarball 的形式被 vendored 进 SynthKernel 仓库，随后在同月晚些时候发布为独立包。

ZMTP 传输层与 Jupyter 协议层移植自 Deno 的 [`cli/js/jupyter_kernel.js`](https://github.com/denoland/deno/blob/main/cli/js/jupyter_kernel.js)（由 [Deno PR #34083](https://github.com/denoland/deno/pull/34083) 于 2026 年 6 月引入），对应 commit [`c39f1798`](https://github.com/denoland/deno/commit/c39f1798db2a2ba097ff38d5942d208fe602bc28)。

`jupyter-bun` 目前是 0.1.0，README 列出了协议覆盖情况。除白皮书之外，它也服务于任何想在 Bun 上使用 TypeScript 单元格的人。

## 使用

```sh
bun install -g jupyter-bun
jupyter-bun install   # 注册 kernelspec
```

## 一个单元格

```ts
console.log('hello'); // → stream: stdout
display({ 'text/html': '<b>Hello</b>' }); // → rich HTML output
1 + 1; // → execute_result: { 'text/plain': '2' }
```

## 单元格输出方式

- **控制台与流**：所有 `console.*` 调用以及 `process.stdout.write()` / `process.stderr.write()` 都会被捕获并流式输出。
- **交互式输入**：`await prompt()` 与 `await confirm()`，二者均为异步，向前端请求输入。
- **富显示**：`display()` 发送 MIME bundle；配合 `display_id` 与 `update: true`，同一输出会被原位重写。实现了 `[Symbol.for('Jupyter.display')]` 的对象，在单元格末尾呈现为富 MIME bundle。
- **裸表达式**：单元格的最后一个表达式会以纯文本形式显示。

完整用法示例见 [`sample.ipynb`](https://github.com/hesprs/jupyter-bun/blob/main/sample.ipynb)。

## 许可证

Jupyter Bun 采用 [MIT 许可证](https://mit-license.org/) 授权。
