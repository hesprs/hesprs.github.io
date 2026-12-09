---
layout: project
title: JSON Canvas Viewer
titleTemplate: Library Suite to Render JSON Canvas in Browsers
description: JSON Canvas Viewer is a front-end library that ships an extensible viewer for JSON Canvas, with easy integration with any existing frameworks and paradigms.
logo: https://github.com/hesprs/json-canvas-viewer/raw/main/assets/logo.svg
links:
  - name: GitHub Repository
    url: https://github.com/hesprs/json-canvas-viewer
    color: '#010409'
  - name: npm
    url: https://www.npmjs.com/package/json-canvas-viewer
    color: '#EA2039'
  - name: Documentation
    url: https://github.com/hesprs/json-canvas-viewer/wiki
    color: '#425aef'
  - name: JSON Canvas
    url: https://jsoncanvas.org
    color: '#8B0A5F'
head:
  - - meta
    - name: keywords
      content: JSON Canvas, JSON Canvas Viewer, Obsidian, Obsidian Canvas, visuallization, React component, Vue component, Preact component, npm library, JavaScript, TypeScript
---

<script lang="ts" setup>
import Viewer from '$/components/DemoViewer.vue';
import { IconBrandGithub, IconBrandNpm, IconVocabulary, IconJson } from '@tabler/icons-vue';
import useLinkIcons from '$/composables/link-icons';
useLinkIcons({
   'GitHub Repository': IconBrandGithub,
   'npm': IconBrandNpm,
   'Documentation': IconVocabulary,
   'JSON Canvas': IconJson,
});
</script>

## Demo

<Viewer />

The architecture illustration above is rendered by the viewer itself, with the [`Minimap`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#minimap), [`Controls`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#controls), and [`MistouchPreventer`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#mistouch-preventer) modules loaded.

## Introduction

[Obsidian](https://obsidian.md) ships a powerful tool called [JSON Canvas](https://jsoncanvas.org). It enables me to think in a non-linear style, perfect for usages like complex state machines or dependency graphs. While it's sufficient for personal use, it's hard to share with others since there's no mature way to view it outside Obsidian.

`JSON Canvas Viewer` comes to solve this problem. It is a TypeScript-based viewer for JSON Canvas files that renders and interacts with canvases directly in a browser, or embeds into websites with ease. It is a viewer, not an editor, and it does not create or modify canvases; it targets the JSON Canvas spec, current version 1.0. It is built without a framework, so it drops into any framework.

## Quick Start

Copy this into an HTML file and open it. The `chimp` version is a single-file build designed for exactly this kind of fast trial; you only need a canvas file, and [the repo ships a demo one](https://github.com/hesprs/json-canvas-viewer/blob/main/packages/shared/demo.canvas).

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

For full elaboration about the instantiation and APIs, refer to [the documentation](https://github.com/hesprs/json-canvas-viewer/wiki).

## Features

- View JSON Canvas files (`.canvas`) in a web browser
- Displays 100% of canvas features described in the [official spec](https://jsoncanvas.org/spec/1.0/)
- Responsive design with mobile and touchpad adaptation
- Supports lazy loading
- TypeScript native
- Modern aesthetics with light and dark mode support
- 🔥 More performant than rendering canvases in Obsidian!

## Integration

This is a monorepo containing the core viewer and a set of adaptors for popular paradigms:

- Vanilla JS/TS: [natural support](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#vanilla-jsts) - `json-canvas-viewer`
- Prerendering: [`renderToString`](https://github.com/hesprs/json-canvas-viewer/wiki/4-%F0%9F%96%87%EF%B8%8F-Prerendering) - `json-canvas-viewer`
- Vite: [Vite Plugin](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#vite) - `vite-plugin-json-canvas`
- Vue: [Vue Component](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#vue) - `@json-canvas-viewer/vue`
- React: [React Component](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#react) - `@json-canvas-viewer/react`
- Preact: [Preact Component](https://github.com/hesprs/json-canvas-viewer/wiki/1-%F0%9F%9A%80-Quick-Start#preact) - `@json-canvas-viewer/preact`

Prerendering deserves its own word. A viewer instance can be rendered to a static HTML string via `renderToString`, so a canvas-heavy page ships prerendered markup instead of waiting for client JavaScript. Few viewers can do this at all.

## Modules

Out-of-the-box extensibility and tree-shaking, powered by the [SynthKernel](/researches/synthkernel) architecture. Current optional modules:

- [`Minimap`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#minimap) for easy navigation
- [`Controls`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#controls) displays zoom in/out and fullscreen buttons
- [`MistouchPreventer`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#mistouch-preventer) prevents the canvas from intercepting page scroll
- [`DebugPanel`](https://github.com/hesprs/json-canvas-viewer/wiki/3-%F0%9F%A7%A9-Modules#debug-panel) displays scale and position data

## History

The project changed architecture three times in its first six weeks. It was born in June 2025 as a clone of [obsidian-canvas-web-renderer](https://github.com/sofanati-nour/obsidian-canvas-web-renderer), named Obsidian-Canvas-Renderer, an iframe you drop into a page. v2, the "Unprecedented Refactor", moved it into the Node.js ecosystem as a class-based web component. Sixteen days later, v3 was a complete strict-TypeScript rewrite that split the monolithic class into 8 sub-classes, renamed the project to JSON Canvas Viewer, and created the npm package the same day.

Large-scale rewrite never stops, and soon original clone's code became unrecognizable. This viewer is the birthplace of two of my other projects. Between October 2025 and January 2026 its architecture fluctuated from a manual registry to OmniKernel, a registry-based kernel project now buried in time, and then, in one commit, to a dependency-injected module system. The interaction layer became [Pointeract](/projects/pointeract), and the module system became the blueprint [SynthKernel](/researches/synthkernel) was named from (the viewer has since aligned with it). The v4 line restructured the whole thing into the monorepo with the framework adaptors as standalone packages.

If you knew this project as Obsidian-Canvas-Renderer, you are in the right place.

## License

JSON Canvas Viewer is licensed under the [MIT License](https://mit-license.org/).
