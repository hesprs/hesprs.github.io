---
layout: project
title: Consensia
titleTemplate: 具有异步执行的 L1 区块链蓝图
description: Consensia 是一份早期阶段的 L1 区块链蓝图，合约在链下异步执行，公民为结果作证。
links:
  - name: GitHub 仓库
    url: https://github.com/hesprs/consensia
    color: '#010409'
  - name: 蓝图
    url: https://github.com/hesprs/consensia/blob/main/BLUEPRINT.md
    color: '#f37726'
head:
  - - meta
    - name: keywords
      content: Consensia, blockchain, L1, 异步执行, 智能合约, 共识, Proof of Evaluation, 作证, 链下执行, 蓝图, 集群, 公民
---

<script lang="ts" setup>
import { IconBrandGithub, IconFileSpark } from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    'GitHub 仓库': IconBrandGithub,
    '蓝图': IconFileSpark,
});
</script>

## 简介

Consensia 是一份早期阶段的概念性 L1 区块链蓝图，以 [BLUEPRINT.md](https://github.com/hesprs/consensia/blob/main/BLUEPRINT.md) 发布。它不是成熟的规范，没有实现，若干机制也未作描述；它是一个把共识与执行分离的设计。

它针对一个具体问题。同步的 EVM 执行限制了吞吐量，而 gas 随计算量增长，链上的长时计算因此昂贵得令人却步。

这个设计是一次客户端与服务端的分离。**集群**是链的一侧，一条持久的只追加日志。**公民**才是真正的执行者。他们运行合约，并为结果作证。

## 为什么设计它

故事始于 2025 年。作为一名高中生，我不被允许拥有独立的银行卡、PayPal、Wise 或任何中心化的支付服务，于是我寻找银行的替代品，找到了区块链。随后 Ethereum 和其他 PoS 链又因财阀统治与低效把我推开，我开始设计自己的替代品。最初的设计很天真，却定下了一条至今未变的原则。**区块链应该度量真实的贡献。**

数月的灵感笔记之后，我读到 Bitcoin 白皮书，为它的简洁而震惊。接着是一段漫长的设计奥德赛，起点是一个简单的分布式网络：共享数据库、带签名的变更、gossip 式传播。

每个答案都打开了下一个问题。双花重新引回了账本。按发送者排序重新长出了 nonce。抗女巫攻击要求质押加权的投票，而一次带 2/3 阈值与一条回归消息的 gossip 投票，重新发明了概率性共识，结构上正是 Avalanche 家族。区块是最后一个回来的。任何由多方共享的对象，都会把共识拖回它的共享者之间；按账户划分的账本可以保持并发，共享的智能合约不能。复杂的多方交易把全局排序强行拉了回来，而全局排序带来了区块。

从一个裸网络出发，抵达这个领域自己的机制，是我所知最能证明这些机制不可或缺的论证。Consensia 也正始于这里。

数月之后，在一个推演客户端与服务端架构的寒夜里，分离的念头到来了。集群保留共识与只追加日志，公民在链下执行合约并为结果作证。又过数周，蓝图起草完成，仓库于 2026 年 11 月公开。

## 蓝图

- **集群**是一条只追加日志，节点之间互联，执行共识与区块提议，并收取 gas。它不执行任何异步智能合约，也不需要 VM。
- **公民**可以是任何用户；他们通过向集群发消息与链交互。
- 两侧由同一份共享的 **PoE** 数据集评分。PoE，即 Proof of Evaluation，是一个可扩展的评分协议注册表，协议分数合成为共识权重，它刻意不是又一套单一机制。一个协议既可以复刻 PoS 式的质押，也可以度量任何链都从未度量过的东西。
- **异步智能合约**在链下运行任意时长（几秒到数天），以三态结果（已验证、失败或待定）收尾，由公民持续作证直至通过，像 Solana 那样预先声明其可变账户，并在起始区块的高度应用其 diff。重复的收尾与重复的调用在提议时解决。

蓝图本身，[BLUEPRINT.md](https://github.com/hesprs/consensia/blob/main/BLUEPRINT.md)，才是事实来源。

## 异步执行带来什么

由于异步智能合约在链下执行、时长随工作而定，TLSNotary 式证明、统计变换、DAG 工作流与 AI 推理不再昂贵得令人却步。这条原则走得更远，延伸到那些度量现实世界志愿贡献的协议——开源开发者与公有领域艺术家也在其中——这些人加入共识聚合，赢得应得的回报与认可。

## 许可证

本页面与 Consensia 蓝图依据 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 发布<br>版权所有 © 2026-2027 Hēsperus
