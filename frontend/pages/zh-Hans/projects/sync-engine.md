---
layout: project
title: Sync Engine
titleTemplate: Obsidian 的可扩展同步引擎
description: Sync Engine 是一款 Obsidian 插件，可将你的仓库与自有的 WebDAV、S3、Google Drive 或 Dropbox 存储同步，所有后端与功能均以模块形式交付。
logo: https://sync.consensia.cc/logo.svg
links:
  - name: GitHub 仓库
    url: https://github.com/hesprs/sync-engine
    color: '#010409'
  - name: 插件商店
    url: https://community.obsidian.md/plugins/sync-engine
    color: '#8b5cf6'
  - name: npm
    url: https://www.npmjs.com/package/@hesprs/sync-engine-sdk
    color: '#EA2039'
  - name: 文档
    url: https://sync.consensia.cc
    color: '#425aef'
head:
  - - meta
    - name: keywords
      content: Obsidian, Obsidian 插件, Sync Engine, 同步, 跨设备同步, WebDAV, S3, Google Drive, Dropbox
---

<script lang="ts" setup>
import { IconBrandGithub, IconBrandNpm, IconPackage, IconVocabulary } from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    'GitHub 仓库': IconBrandGithub,
    '插件商店': IconPackage,
    'npm': IconBrandNpm,
    '文档': IconVocabulary,
});
</script>

## 简介

Sync Engine 是一款 Obsidian 仓库同步插件，与你的自有存储通信：WebDAV、S3、Google Drive、Dropbox 或 Yandex Disk。核心只交付基础设施，后端与功能都来自模块，因此你用不到的功能不会被捆绑进来，缺少的则可以安装、自行编写或参与贡献。

文档位于 [sync.consensia.cc](https://sync.consensia.cc)，涵盖使用指南、模块列表、权限声明、基准测试与模块开发。

## 又是另一个同步插件？

我有一个 WebDAV 账号，想找一款能同步到它的插件。我在插件商店里找到了 Nutstore Sync，它是坚果云的同步客户端。坚果云是一项云存储服务，这款插件只同步到坚果云，别无其他。坚果云官方客户端很慢，其服务器又以限流著称。反正我的账号在别家服务，于是我接管了这款插件，三次重构之后，把它做成了一个平台。

重构之前，我考察过社区里几乎所有的同步插件，每一款都有一个致命缺陷：

- [Remotely Save](https://github.com/remotely-save/remotely-save) 支持多种后端（S3、Dropbox、OneDrive、WebDAV），但部分功能收费，且开发已停滞数年，存在稳定性问题。
- [Self-hosted LiveSync](https://github.com/vrtmrz/obsidian-livesync) 与 [Fast Note Sync](https://github.com/haierkeys/obsidian-fast-note-sync) 做基于服务器的实时同步。自建服务器的话它们工作得很好，但 WebDAV 账号不是服务器。
- [Relay](https://github.com/No-Instructions/Relay) 是一项托管中继服务。方便，但你的笔记会经过你无法控制的基础设施。

Sync Engine 就是我想要的东西。它同步到我自己的存储，因为不捆绑未使用的功能而保持小巧，同步又经过高度优化，速度不逊于自托管服务器。

## 历史

这款插件源自 Nutstore Sync 1.1.3，于 2026 年 3 月接管。v1 将其更名为 Obsidian WebDAV Sync，为通用 WebDAV 重新设计，移除了坚果云 API，体积减半。v2 是一次大规模的内部重构。v3 系列在七月到八月间跑了 21 个 beta，v3.0.0 是一次彻底重写，项目更名为 Sync Engine，也从插件蜕变为平台。

此后，核心持续演进，模块生态在它周围生长。[许愿单 issue #214](https://github.com/hesprs/sync-engine/issues/214) 展示了这条流水线的运转。Google Drive 与 Dropbox 都始于那里的许愿单评论，并在数月内以模块形式发布。如今在上面工作的已经不止我一个人了。

## 功能

### 同步核心

- 双向同步。
- 启动 / 定时 / 聚焦 / 保存时触发的同步。
- 通过 Glob 规则实现的逐路径同步策略：双向、镜像远程、镜像本地或不同步。
- 冲突解决：[智能合并](https://sync.consensia.cc/deep-dive/modules/smart-merge)、全部保留、最新者胜出、保留远程、保留本地、跳过。
- 同步文件的创建与修改时间。
- 请求速率与内存的控制选项。
- 自定义请求头。

### 以模块形式交付

- **后端**：[WebDAV](https://sync.consensia.cc/deep-dive/modules/webdav)、[S3](https://sync.consensia.cc/deep-dive/modules/s3)、[Google Drive](https://sync.consensia.cc/deep-dive/modules/gdrive)、[Dropbox](https://sync.consensia.cc/deep-dive/modules/dropbox)
- **功能**：[客户端加密](https://sync.consensia.cc/deep-dive/modules/encryption)、[智能合并](https://sync.consensia.cc/deep-dive/modules/smart-merge)、[CLI 命令](https://sync.consensia.cc/deep-dive/modules/cli-commands)、国际化，以及[模块列表](https://sync.consensia.cc)中的其余部分

## 技术拆解

将 Obsidian 仓库同步到远程服务器是一个分布式协调问题。每个客户端都持有自己的副本并独立修改，中间没有集中的解析者。目标是以最大的数据完整性同步这些副本。

插件会记录本地与远程文件上次已知的同步状态。同步期间，它会针对每个文件路径评估**三种状态**——当前本地文件、当前远程文件，以及上次同步时记录的二者状态——并据此决定动作：

> ✅ = 存在，❌ = 不存在，✏️ = 相较于记录已更改

| 情况 | 本地文件 |     远程文件     | 同步记录 | 操作                            |
| ---- | :------: | :--------------: | :------: | ------------------------------- |
| 1    |    ✅    |        ✅        |    ✅    | ⏭️ **跳过**（已同步）           |
| 2    |    ✏️    |        ✏️        |    ✅    | ⚠️ **解决冲突**（应用策略）     |
| 3    |    ✅    |        ✏️        |    ✅    | ⬇️ **拉取**（下载远程版本）     |
| 4    |    ✏️    |        ✅        |    ✅    | ⬆️ **推送**（上传本地版本）     |
| 5    |    ✅    |        ❌        |    ✅    | 🗑️ **删除本地**（清理）         |
| 6    |    ❌    |        ✅        |    ✅    | 🗑️ **删除远程**（清理）         |
| 7    |    ❌    |        ✏️        |    ✅    | ⬇️ **拉取**（从远程恢复）       |
| 8    |    ✏️    |        ❌        |    ✅    | ⬆️ **推送**（恢复到远程）       |
| 9    |    ✅    | ✅（与本地比较） |    ❌    | 📝 **记录**（捕获未记录的文件） |
| 10   |    ✅    | ✏️（与本地比较） |    ❌    | ⚠️ **解决冲突**（首次同步）     |
| 11   |    ❌    |        ✅        |    ❌    | ⬇️ **拉取**（新远程文件）       |
| 12   |    ✅    |        ❌        |    ❌    | ⬆️ **推送**（新本地文件）       |
| 13   |    ❌    |        ❌        |    ✅    | 🧹 **清理记录**（数据库清理）   |

## 模块平台

模块可以添加后端、优化器、同步触发器、国际化资源、决策策略、冲突策略、设置项与自定义文件处理，也可以调用插件支持的任何操作。用 [SDK](https://www.npmjs.com/package/@hesprs/sync-engine-sdk) 构建模块，遵循[模块开发指南](https://sync.consensia.cc/development/develop-a-module)，再按[贡献指南](https://github.com/hesprs/sync-engine/blob/main/CONTRIBUTING.md)提交。插件内置模块发现与管理界面，模块无需触碰源代码即可安装。

模块也是攻击面，因此模块加载器的信任名单尽可能短，只有操作系统、Obsidian、插件本身及其签名密钥，以及你明确添加的模块。其余一切都要经过验证。每个模块在导入前都核对 SHA-256 哈希，模块目录使用 ECDSA P-256 签名，模块元数据存放在按仓库隔离的 IndexedDB 存储中，被攻破的同步后端也无法改写它，未知文件在你启用之前保持禁用。细节见[扩展性深度解析](https://sync.consensia.cc/deep-dive/extensibility)。

## 性能

增量同步不会每次上传整个仓库，[锚定非对称存储](https://sync.consensia.cc/deep-dive/asymmetric-storage)进一步加速了这一过程。实时同步基于缓存的远程状态工作，毫秒级完成。

[基准测试显示，在某些指标上比 Remotely Save 快约 **100 倍**](https://sync.consensia.cc/usage/benchmark)。中位数、测试方法与竞品数据都在那个页面上，并随每次发布持续维护。

## 使用

1. 从 Obsidian 插件商店下载并启用 `Sync Engine`。
2. 打开“模块管理”面板，安装所需的翻译、后端和可选功能。
3. 在设置界面填写云服务的必要信息。
4. 从命令面板或功能区按钮开始首次同步。
5. 查看将要执行的同步任务。
6. 点击“确认”，文件将以光速抵达已配置的后端。

## 许可证

Sync Engine 采用 [MIT 许可证](https://mit-license.org/)。
