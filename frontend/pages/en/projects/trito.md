---
layout: project
title: Trito
titleTemplate: VitePress Theme with Unique Aesthetics
description: Trito is a visually refurbished, drop-in replacement for the VitePress default theme. Enhance your static site's UI/UX with unique aesthetics, minimal API intrusion, and robust TypeScript support. Stand out from generic VitePress sites.
logo: https://github.com/hesprs/vitepress-theme-trito/raw/main/assets/logo.svg
links:
  - name: GitHub Repository
    url: https://github.com/hesprs/vitepress-theme-trito
    color: '#010409'
  - name: npm
    url: https://www.npmjs.com/package/vitepress-theme-trito
    color: '#EA2039'
head:
  - - meta
    - name: keywords
      content: Trito, Vitepress Theme, vitepress-theme-trito, custom vitepress theme, UI UX, VitePress default theme alternative, TypeScript VitePress theme, Vue3 static site
---

<script lang="ts" setup>
import { IconBrandGithub, IconBrandNpm }  from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    'GitHub Repository': IconBrandGithub,
    'npm': IconBrandNpm,
});
</script>

## Preview

![preview image of the hero page with before-after animation](https://github.com/hesprs/vitepress-theme-trito/raw/main/assets/home.gif)

## What Is Trito?

Trito (pronounced as try-toe) is a [VitePress](https://vitepress.dev/) theme, which determines the look and feel of a VitePress generated site.

Trito titles itself as **"visually refurbished VitePress default theme"**, thus it does exactly **no more than** the functionalities achieved by the default theme. What makes it differ from the default one is pure UI/UX improvements.

Trito is designed to be a **drop-in replacement** to the default theme, it keeps minimal intrusion to the default theme APIs. If you want to make your site different from all other VitePress websites, please choose Trito 🌊. Don't forget to add a star ⭐!

The theme runs two live sites you can poke at: this very portfolio, and the [Pointeract documentation](https://pointeract.consensia.cc). The README keeps the full [list of sites using Trito](https://github.com/hesprs/vitepress-theme-trito#-sites-using-trito), and yours can join it.

## Why Build Trito?

The VitePress default theme has been an excellent choice, why build Trito?

To be unique.

This website is the reason the theme exists. HESPERI started in December 2024 as a hand-rolled JavaScript SPA: `index.html`, `Style.css`, custom fonts, edited straight from the GitHub upload page, and it grew that way for about a year. When I learned what front-end frameworks and VitePress were, the SPA rotted instantly in my eyes. I rebuilt the site on VitePress in January 2026, accepted its simplicity, and refused its face. Trito hit npm in February 2026, and this site adopted it the next day.

Inarguably, the aesthetics of the VitePress default theme have already defeated 95% of the websites. Most people that firstly visit a website using the default theme are astonished by the neon-styled hero page. However, when an experienced developer that has dived into the ocean of project documentations for years visits the website, he or she will almost certainly feel tedious. The reason is simple - **VitePress websites look the same**.

It's definitely not worthwhile to reinvent the wheel barely for some visual sugar. The value of a custom theme de facto lies in the hidden impacts: for better personal branding, and to manifest that user experience is valued more than efficiency. That's also the reason for organizations like [VoidZero](https://voidzero.dev/) building [their own theme](https://www.npmjs.com/package/@voidzero-dev/vitepress-theme).

## How to Use Trito?

Firstly install it using your favorite package manager, choose `devDependency` or not based on your use case, here we take `npm` as an example:

```sh
npm add vitepress-theme-trito
```

Then modify your `.vitepress/theme/index.ts` or `.vitepress/theme/index.js` to be like this:

```JavaScript
import Trito from 'vitepress-theme-trito';
export default Trito;
```

Go to `.vitepress/config.ts` or `.vitepress/config.js` and do the modifications below:

```TypeScript
// ... some other imports
import { ThemeConfig } from 'vitepress-theme-trito'; // specially for TypeScript
import { defineConfig } from 'vitepress';

export default defineConfig<ThemeConfig>({ // [specially for TypeScript] the type parameter makes VitePress aware of the theme
    // ... your config
    vite: {
        ssr: {
            noExternal: ['vitepress-theme-trito'], // this ensures the website can build
        },
    },
})
```

The extension of the theme is exactly the same as the default theme, refer to [how to extend the default theme](https://vitepress.dev/guide/extending-default-theme) and [how to use a custom theme](https://vitepress.dev/guide/custom-theme#consuming-a-custom-theme) in the official documentation.

## Configuration Deltas

The theme configuration is almost identical to the default theme's, documented at the [reference page](https://vitepress.dev/reference/site-config). The deltas:

| Change | Option |
| :-- | :-- |
| Replaced | `hero.image` frontmatter, by the `logoLarge` theme config (hero and loading-view image) |
| New | `unstyled` frontmatter option: skip the pre-made text styles of a page |
| New slots | `content-before` and `content-after`, outside the main content card |
| New | `i18n` option: add or override translation strings |
| New | `NotFoundLink`: the return link on the 404 page |
| Removed | `outline.label`, `editLink.text`, `lastUpdated.text`, and the UI label options, all handled by the internal i18n utility |
| Removed | `carbonads`: it downgrades UX and the UI has no room for it |

All configurable CSS variables live in [`src/styles/vars.scss`](https://github.com/hesprs/vitepress-theme-trito/blob/main/src/styles/vars.scss); for how to extend the styles, consult [the official page](https://vitepress.dev/guide/extending-default-theme#customizing-css).

## License

Trito is adapted from the VitePress default theme and released under the [MIT License](https://mit-license.org/).

Copyright ©️ 2025-2026 Hesprs (Hēsperus) (modifications), 2019-2025 Yuxi (Evan) You (unchanged parts)
