---
layout: project
title: Jupyter Bun
titleTemplate: Jupyter Kernel for TypeScript and JavaScript, Powered by Bun
description: Jupyter Bun is a Jupyter kernel whose cells run TypeScript or JavaScript on the Bun runtime, built to keep the SynthKernel whitepaper executable.
links:
  - name: GitHub Repository
    url: https://github.com/hesprs/jupyter-bun
    color: '#010409'
  - name: npm
    url: https://www.npmjs.com/package/jupyter-bun
    color: '#EA2039'
head:
  - - meta
    - name: keywords
      content: Jupyter Bun, jupyter kernel, TypeScript kernel, JavaScript kernel, Bun, Jupyter Notebook, kernelspec, executable whitepaper, tslab alternative
---

<script lang="ts" setup>
import { IconBrandGithub, IconBrandNpm } from '@tabler/icons-vue';
import useLinkIcons from '$/composables/link-icons';
useLinkIcons({
    'GitHub Repository': IconBrandGithub,
    'npm': IconBrandNpm,
});
</script>

## Introduction

Jupyter Bun is a Jupyter kernel whose cells run TypeScript or JavaScript on the [Bun](https://bun.sh) runtime. Install it, register the kernel, and your notebook speaks TypeScript.

## Origin

It was written for a concrete need. The [SynthKernel](/researches/synthkernel) whitepaper is an executable notebook, and the kernel it ran on had to keep up.

The whitepaper's kernel went through a full round trip. It started on `tslab`, the Node.js TypeScript kernel, which is now an abandoned project, pins a TypeScript too old to support `NoInfer` (the operator SynthKernel's type orchestration leans on), and cannot run on Bun at all. A Deno interlude was discarded in May with the commit message "discard Deno and use Node.js + TSlab", and the whitepaper stayed on `tslab` until the toolchain finished moving to Bun. Jupyter Bun arrived in October 2026, first vendored into the SynthKernel repo as a tarball, then published as its own package later that month.

The ZMTP transport and the Jupyter protocol layer are ported from Deno's [`cli/js/jupyter_kernel.js`](https://github.com/denoland/deno/blob/main/cli/js/jupyter_kernel.js) (introduced in [Deno PR #34083](https://github.com/denoland/deno/pull/34083), Jun 2026), from commit [`c39f1798`](https://github.com/denoland/deno/commit/c39f1798db2a2ba097ff38d5942d208fe602bc28).

`jupyter-bun` sits at 0.1.0, and the README lists the protocol coverage. Beyond the whitepaper, it is there for anyone who wants TypeScript cells on Bun.

## Usage

```sh
bun install -g jupyter-bun
jupyter-bun install   # registers the kernelspec
```

## A Cell

```ts
console.log('hello'); // → stream: stdout
display({ 'text/html': '<b>Hello</b>' }); // → rich HTML output
1 + 1; // → execute_result: { 'text/plain': '2' }
```

## Cell Output Methods

- **Console and streams**: all `console.*` calls and `process.stdout.write()` / `process.stderr.write()` are captured and streamed.
- **Interactive input**: `await prompt()` and `await confirm()`, both asynchronous, ask the frontend for input.
- **Rich display**: `display()` sends MIME bundles; with a `display_id` and `update: true`, the same output is rewritten in place. Objects implementing `[Symbol.for('Jupyter.display')]` render as rich MIME bundles when they end a cell.
- **Bare expressions**: the last expression of a cell is displayed as plaintext.

The full usage sample lives in [`sample.ipynb`](https://github.com/hesprs/jupyter-bun/blob/main/sample.ipynb).

## License

Jupyter Bun is licensed under the [MIT License](https://mit-license.org/).
