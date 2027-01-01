---
layout: project
title: SynthKernel
titleTemplate: Type-Safe Module Composition for TypeScript
description: SynthKernel is a minimalist TypeScript architecture where plain classes compose into a shared context and the type system merges their APIs into a facade.
logo: https://github.com/hesprs/synthkernel/raw/main/assets/logo.svg
links:
  - name: GitHub Repository
    url: https://github.com/hesprs/synthkernel
    color: '#010409'
  - name: Whitepaper
    url: 'https://github.com/hesprs/synthkernel/blob/main/whitepaper.ipynb'
    color: '#f37726'
  - name: npm
    url: https://www.npmjs.com/package/synthkernel
    color: '#EA2039'
head:
  - - meta
    - name: keywords
      content: SynthKernel, TypeScript architecture, modular monolith, module composition, createContext, type-safe composition, Inversion of Control, structural typing, facade pattern, microkernel, AI-native, agent skill
---

<script setup>
import canvas from '@/assets/synthkernel.canvas';
import Viewer from '@/components/CanvasViewer.vue';
import { IconBrandGithub, IconBrandNpm, IconFileSpark }  from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    'GitHub Repository': IconBrandGithub,
    'Whitepaper': IconFileSpark,
    'npm': IconBrandNpm,
});
</script>

## Introduction

SynthKernel is a minimalist TypeScript architecture for building structured modular monoliths, combining OOP, advanced generics, and the Facade pattern to push Inversion of Control through structural typing. The library ships `createContext`, type utilities, and reactive primitives, and nothing else. Event systems, registries, logging, persistence, and extensibility are all modules composed through the same primitive.

`createContext` takes an ordered array of module classes, instantiates each with a shared context object, merges the keys they contribute through their constructor and `root`, and injects the result back. Modules are plain classes, with no base class, no DI container, and no decorators. The class that creates a context becomes a facade exposing the composed APIs, and the type system merges every module's contributed keys into that facade, so adding a feature augments runtime behavior and static types together, with zero configuration drift.

It is not a hypothetical design, either. The architecture was born inside [JSON Canvas Viewer](/projects/json-canvas-viewer), and three projects run it today: [Sync Engine](/projects/sync-engine), [Pointeract](/projects/pointeract), and JSON Canvas Viewer itself, where it started. The repo holds an executable whitepaper, an agent skill, and an npm package (`synthkernel`, research stage).

## How It Composes

The context is an API pool of stable APIs and shared configuration, not a store of volatile runtime data. Transient state lives in factories that modules expose via `root`.

The flow is unidirectional. `preMerge` values merge before module construction and flow down, and what modules expose through `root` flows up. Modules read their siblings through the injected context, never through imports, and a later module can wrap or override an earlier module's APIs in its constructor, which is where middleware belongs.

The module array is static by design. `__addModule__` is reserved for plugins your users install, and those join the same context and the same types.

An application built this way is clearly representable as a tree diagram, and the philosophy is universally applicable across software, OS design, and robotics.

<Viewer :canvas />

This fits plugin-extensible applications and monolith refactors well. Under 200 lines of code a plain monolith is clearer, and projects that want decorator-based DI or topological dependency resolution should look elsewhere.

## The Type Inspector

The npm package ships a command line tool as well. `synthkernel <file-path> <type-alias>` resolves one type alias from one TypeScript project and prints a standalone type-alias declaration. A composed facade type is deep generic territory, and the inspector runs the real TypeScript compiler to show what it actually resolved to.

## History

SynthKernel started as JSON Canvas Viewer's internal problem. The viewer's v3.1 line ran a manual registry at its core, and everything hung off it.

Through the fluctuation months of October 2025 to January 2026, the internals went from that registry to OmniKernel, a kernel project now buried in time. It was never published, survives only as vendored tarballs in the viewer's git history, and was built around a literal registry of callable functions. By its alpha it even shipped a CLI to hunt down manual registration calls across source code. Then one commit dropped the kernel and brought in a standard DI container; the module system that followed is the blueprint SynthKernel was named from. SynthKernel became its own repo in February 2026, the viewer aligned with the named architecture, and the whitepaper work began.

The "phenomenal redesign" landed in June 2026 and shipped the next month as 0.1.0. The wiring moved into the type system, the scaffolding classes that used to hold the architecture together were gone, and the runtime shrank to the single `createContext` primitive.

The orchestration leans on `NoInfer` (TypeScript 5.4+). It is the same operator the abandoned old `tslab` kernel could not support, which is a story of its own on the [Jupyter Bun](/projects/jupyter-bun) page.

## The Whitepaper

The whitepaper ships as an executable [Jupyter Notebook](https://github.com/hesprs/synthkernel/blob/main/whitepaper.ipynb) and as a plain [Markdown file](https://github.com/hesprs/synthkernel/blob/main/whitepaper.md). The notebook is the canonical form. Code without execution is trash. It runs on [Jupyter Bun](/projects/jupyter-bun), the TypeScript kernel built for exactly this. After cloning the repo:

```sh
bun install
bun jupyter-bun install # register the TS kernel
```

Then open `whitepaper.ipynb` in your viewer and choose the TypeScript kernel.

## The Agent Skill

SynthKernel is AI-native, and the repo ships an agent skill to make coding agents comfortable inside a SynthKernel project. It teaches the composition rules and carries a worked example, so agents scaffold modules instead of guessing. Install it with:

```sh
npx skills add hesprs/synthkernel
```

## Research & Licensing

SynthKernel is an **experimental, open-source research project** maintained by Hēsperus.

- **Architecture Whitepaper & README:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Agent Skill & `synthkernel` npm package:** [MIT License](https://mit-license.org/)
- **Copyright:** © 2026-2027 Hesprs (Hēsperus)
