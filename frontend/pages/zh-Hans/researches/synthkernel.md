---
layout: project
title: SynthKernel
titleTemplate: 面向 TypeScript 的类型安全模块组合
description: SynthKernel 是一种极简的 TypeScript 架构，普通类组合进共享上下文，类型系统将它们的 API 合并为一个 Facade。
logo: https://github.com/hesprs/synthkernel/raw/main/assets/logo.svg
links:
  - name: GitHub 仓库
    url: https://github.com/hesprs/synthkernel
    color: '#010409'
  - name: 白皮书
    url: 'https://github.com/hesprs/synthkernel/blob/main/whitepaper.ipynb'
    color: '#f37726'
  - name: npm
    url: https://www.npmjs.com/package/synthkernel
    color: '#EA2039'
head:
  - - meta
    - name: keywords
      content: SynthKernel, TypeScript 架构, 模块化单体, 模块组合, createContext, 类型安全组合, 控制反转, 结构化类型, Facade 模式, 微内核, AI 原生, Agent Skill
---

<script setup>
import canvas from '@/assets/synthkernel.canvas';
import Viewer from '@/components/CanvasViewer.vue';
import { IconBrandGithub, IconBrandNpm, IconFileSpark } from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    'GitHub 仓库': IconBrandGithub,
    '白皮书': IconFileSpark,
    'npm': IconBrandNpm,
});
</script>

## 简介

SynthKernel 是一种用于构建结构化模块化单体的极简 TypeScript 架构，将 OOP、高级泛型与 Facade 模式结合，通过结构化类型推行控制反转。库本身只交付 `createContext`、类型工具与响应式原语，再无其他。事件系统、注册表、日志、持久化与扩展性，全都是通过同一原语组合出来的模块。

`createContext` 接收一个有序的模块类数组，用一个共享的上下文对象实例化每一个模块，合并它们经由构造函数与 `root` 贡献的键，再把结果注入回去。模块就是普通的类，没有基类，没有 DI 容器，也没有装饰器。创建上下文的那个类成为一个 Facade，暴露组合出的 API，类型系统把每个模块贡献的键合并进这个 Facade，于是添加一个功能会同时增强运行时行为与静态类型，配置漂移为零。

它也不是纸上谈兵。这个架构诞生于 [JSON Canvas Viewer](/zh-Hans/projects/json-canvas-viewer) 内部，如今有三个项目在运行它：[Sync Engine](/zh-Hans/projects/sync-engine)、[Pointeract](/zh-Hans/projects/pointeract)，以及它起步的地方——JSON Canvas Viewer 本身。仓库里有一份可执行白皮书、一个 Agent Skill，以及一个 npm 包（`synthkernel`，研究阶段）。

## 组合方式

上下文是一个由稳定 API 与共享配置构成的 API 池，而不是存放易变运行时数据的仓库。瞬态状态活在模块经由 `root` 暴露的工厂里。

流向是单向的。`preMerge` 的值在模块构造之前合并、向下流动，模块通过 `root` 暴露的内容则向上流动。模块通过注入的上下文读取兄弟模块，从不通过 import；后加入的模块可以在构造函数里包裹或覆盖先加入模块的 API，中间件正属于这里。

模块数组在设计上就是静态的。`__addModule__` 留给你用户安装的插件，它们加入的是同一个上下文、同一套类型。

以这种方式构建的应用可以清晰地画成一棵树，这套理念在软件、操作系统设计与机器人学中皆普遍适用。

<Viewer :canvas />

它适合需要插件扩展的应用与单体重构。两百行代码以下，朴素单体更清晰；想要基于装饰器的 DI 或拓扑依赖解析的项目，请另寻他处。

## 类型探查器

npm 包还附带一个命令行工具。`synthkernel <file-path> <type-alias>` 会从一个 TypeScript 项目中解析一个类型别名，并打印出一份独立的类型别名声明。组合出的 Facade 类型是深层泛型的领地，探查器运行真正的 TypeScript 编译器，展示它实际解析成了什么。

## 历史

SynthKernel 起源于 JSON Canvas Viewer 的内部问题。查看器的 v3.1 系列核心跑着一个手动注册表，一切都挂在它上面。

从 2025 年 10 月到 2026 年 1 月，是一段动荡的月份，内部实现从那个注册表走到了 OmniKernel——一个如今已被时间掩埋的内核项目。它从未发布，只作为 vendored tarball 存活在查看器的 git 历史里，围绕一张字面意义上的可调用函数注册表构建。到 alpha 版时，它甚至附带了一个 CLI，用来在全代码库里搜出手动注册调用。然后一个 commit 丢掉了内核，换成了一个标准 DI 容器；随后形成的模块系统，就是 SynthKernel 得以命名的蓝图。2026 年 2 月，SynthKernel 成为自己的仓库，查看器与这个命名的架构对齐，白皮书的撰写工作也随之开始。

“现象级重设计”于 2026 年 6 月落地，次月以 0.1.0 发布。接线移进了类型系统，曾经撑起架构的脚手架类消失了，运行时收缩到 `createContext` 这一个原语。

编排依赖 `NoInfer`（TypeScript 5.4+）。被弃用的老 `tslab` 内核不支持的正是同一个操作符，这段故事在 [Jupyter Bun](/zh-Hans/projects/jupyter-bun) 页面另有专门讲述。

## 白皮书

白皮书以可执行的 [Jupyter Notebook](https://github.com/hesprs/synthkernel/blob/main/whitepaper.ipynb) 与纯 [Markdown 文件](https://github.com/hesprs/synthkernel/blob/main/whitepaper.md)两种形式发布。Notebook 是权威形式。不经执行的代码是垃圾。它运行在 [Jupyter Bun](/zh-Hans/projects/jupyter-bun) 上——那个正是为此而生的 TypeScript 内核。克隆仓库之后：

```sh
bun install
bun jupyter-bun install # 注册 TS 内核
```

然后在你的查看器里打开 `whitepaper.ipynb`，选择 TypeScript 内核。

## Agent Skill

SynthKernel 是 AI 原生的，仓库附带一个 Agent Skill，让编码代理在 SynthKernel 项目里工作自如。它讲授组合规则，并附带一个完整示例，让代理去搭建模块而不是瞎猜。用以下命令安装：

```sh
npx skills add hesprs/synthkernel
```

## 研究与许可

SynthKernel 是由 Hēsperus 维护的**实验性开源研究项目**。

- **架构白皮书与 README：**[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Agent Skill 与 `synthkernel` npm 包：**[MIT 许可证](https://mit-license.org/)
- **版权：**© 2026-2027 Hesprs (Hēsperus)
