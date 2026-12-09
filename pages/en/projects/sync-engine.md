---
layout: project
title: Sync Engine
titleTemplate: The Extensible Sync Engine for Obsidian
description: Sync Engine is an Obsidian plugin that syncs your vault with your own WebDAV, S3, Google Drive, or Dropbox storage, with every backend and feature shipped as a module.
logo: https://sync.consensia.cc/logo.svg
links:
  - name: GitHub Repository
    url: https://github.com/hesprs/sync-engine
    color: '#010409'
  - name: Plugin Store
    url: https://community.obsidian.md/plugins/sync-engine
    color: '#8b5cf6'
  - name: npm
    url: https://www.npmjs.com/package/@hesprs/sync-engine-sdk
    color: '#EA2039'
  - name: Documentation
    url: https://sync.consensia.cc
    color: '#425aef'
head:
  - - meta
    - name: keywords
      content: Obsidian, Obsidian plugin, Sync Engine, synchronization, cross-device sync, WebDAV, S3, Google Drive, Dropbox
---

<script lang="ts" setup>
import { IconBrandGithub, IconBrandNpm, IconPackage, IconVocabulary } from '@tabler/icons-vue';
import useLinkIcons from '$/composables/link-icons';
useLinkIcons({
    'GitHub Repository': IconBrandGithub,
    'Plugin Store': IconPackage,
    'npm': IconBrandNpm,
    'Documentation': IconVocabulary,
});
</script>

## Introduction

Sync Engine is a vault synchronization plugin for Obsidian that talks to your own storage: WebDAV, S3, Google Drive, or Dropbox. The core ships the infrastructure only; backends and features are modules, so nothing you don't use is bundled in, and anything missing can be installed, written, or contributed.

Documentation lives at [sync.consensia.cc](https://sync.consensia.cc): usage guides, the module list, permission claims, benchmarking, and module development.

## Another Syncing Plugin?

I had a WebDAV account and went looking for a plugin that could sync to it. I found Nutstore Sync in the plugin browser, a sync client for Nutstore, a cloud storage service; it synced to Nutstore and nothing else. Nutstore's own client was slow and its server is notorious for rate limiting. My account was with a different service anyway, so I took the plugin over and rebuilt it three times into a platform.

Before the rebuild I looked at nearly every syncing plugin in the community, and each one had a dealbreaker:

- [Remotely Save](https://github.com/remotely-save/remotely-save) supports many backends (S3, Dropbox, OneDrive, WebDAV), but is optionally paid, and development has been paused for years with stability issues.
- [Self-hosted LiveSync](https://github.com/vrtmrz/obsidian-livesync) and [Fast Note Sync](https://github.com/haierkeys/obsidian-fast-note-sync) do real-time, server-based sync. They work well if you set up your own server, but a WebDAV account is not a server.
- [Relay](https://github.com/No-Instructions/Relay) is a managed relay service. Convenient, but your notes pass through infrastructure you don't control.

Sync Engine is what I wanted. It syncs to my own storage, it stays small because unused features aren't bundled in, and its syncing is highly optimized, no slower than a self-hosted server.

## History

The plugin started from Nutstore Sync 1.1.3, taken over in March 2026. v1 renamed the plugin to Obsidian WebDAV Sync, re-engineered it for general WebDAV, removed the Nutstore APIs, and halved the size. v2 was a large internal refactor. The v3 line ran 21 betas between July and August, and v3.0.0 was a complete rewrite that renamed the project to Sync Engine and turned it from plugin into platform.

Since then, the core has kept evolving and the module ecosystem grows around it. The [wishlist issue #214](https://github.com/hesprs/sync-engine/issues/214) shows the pipeline working. Google Drive and Dropbox both started as wishlist comments there and shipped as modules within months. I am not the only one working on it anymore.

## Features

### Sync Core

- Bidirectional syncing.
- Startup / periodic / sync-on-focus / save-on-change syncing.
- Per-path sync strategies via Glob rules: bidirectional, mirror remote, mirror local, or don't sync.
- Conflict resolution: [smart merge](https://sync.consensia.cc/deep-dive/modules/smart-merge), keep both, latest survive, keep remote, keep local, skip.
- Syncs file creation and modification time.
- Request rate / memory control options.
- Custom headers.

### Shipped as Modules

- **Backends**: [WebDAV](https://sync.consensia.cc/deep-dive/modules/webdav), [S3](https://sync.consensia.cc/deep-dive/modules/s3), [Google Drive](https://sync.consensia.cc/deep-dive/modules/gdrive), [Dropbox](https://sync.consensia.cc/deep-dive/modules/dropbox)
- **Features**: [client-side encryption](https://sync.consensia.cc/deep-dive/modules/encryption), [smart merge](https://sync.consensia.cc/deep-dive/modules/smart-merge), [CLI commands](https://sync.consensia.cc/deep-dive/modules/cli-commands), i18n, and the rest of the [module list](https://sync.consensia.cc)

## Technical Breakdown

To sync an Obsidian vault to a remote server is a distributed coordination problem. Each client holds its own copy and changes it, with no centralized resolver in between. The goal is to synchronize the copies with maximum data integrity.

The plugin keeps a record of the last known sync state of local and remote files. During syncing it evaluates **three states** for each file path, the current local file, the current remote file, and the recorded state of both in the last sync, and decides the action accordingly:

> ✅ = Exists, ❌ = Doesn't Exist, ✏️ = Changed Compared to Record

| Cases | Local File | Remote File | Sync Record | Action |
| --- | :-: | :-: | :-: | --- |
| 1 | ✅ | ✅ | ✅ | ⏭️ **Skip** (already synced) |
| 2 | ✏️ | ✏️ | ✅ | ⚠️ **Resolve Conflict** (apply strategy) |
| 3 | ✅ | ✏️ | ✅ | ⬇️ **Pull** (download remote) |
| 4 | ✏️ | ✅ | ✅ | ⬆️ **Push** (upload local) |
| 5 | ✅ | ❌ | ✅ | 🗑️ **Delete Local** (cleanup) |
| 6 | ❌ | ✅ | ✅ | 🗑️ **Delete Remote** (cleanup) |
| 7 | ❌ | ✏️ | ✅ | ⬇️ **Pull** (restore from remote) |
| 8 | ✏️ | ❌ | ✅ | ⬆️ **Push** (restore to remote) |
| 9 | ✅ | ✅ (compared with local) | ❌ | 📝 **Record** (capture unrecorded file) |
| 10 | ✅ | ✏️ (compared with local) | ❌ | ⚠️ **Resolve Conflict** (first sync) |
| 11 | ❌ | ✅ | ❌ | ⬇️ **Pull** (new remote file) |
| 12 | ✅ | ❌ | ❌ | ⬆️ **Push** (new local file) |
| 13 | ❌ | ❌ | ✅ | 🧹 **Clean Record** (database cleanup) |

## The Module Platform

A module can add backends, optimizers, sync triggers, i18n resources, decision strategies, conflict strategies, setting entries, and custom file processing, or invoke any operation the plugin supports. Build one with the [SDK](https://www.npmjs.com/package/@hesprs/sync-engine-sdk), follow the [module development guide](https://sync.consensia.cc/development/develop-a-module), and contribute it under the [contribution guide](https://github.com/hesprs/sync-engine/blob/main/CONTRIBUTING.md). The plugin ships a module discovery and management UI, so modules install without touching the source code.

Modules are also the attack surface, so the module loader trusts as little as possible: the OS, Obsidian, the plugin and its signing key, and modules you explicitly added. Everything else gets verified. Every module is checked against its SHA-256 hash before import, module catalogs are signed with ECDSA P-256, module metadata lives in a per-vault IndexedDB store so a compromised sync backend cannot rewrite it, and unknown files stay disabled until you enable them. The details are in the [extensibility deep dive](https://sync.consensia.cc/deep-dive/extensibility).

## Performance

Incremental syncing never uploads the full vault each time, and [Anchored Asymmetric Storage](https://sync.consensia.cc/deep-dive/asymmetric-storage) accelerates the process further. Real-time sync works from cached remote states and completes within milliseconds.

[Benchmarking shows around **100x** faster than Remotely Save in some metrics.](https://sync.consensia.cc/usage/benchmark) Medians, methodology, and competitor runs live on that page, maintained with each release.

## Usage

1. Download and enable `Sync Engine` from Obsidian plugin store.
2. Open the "Module management" panel, install needed translations, backends and optional features.
3. Fill the necessary information about your cloud service in the settings interface.
4. Start your first sync from command palette or ribbon button.
5. Review the sync tasks that will be performed.
6. Click "Confirm", and your files will arrive at the configured backend at the speed of light.

## License

Sync Engine is licensed under the [MIT License](https://mit-license.org/).
