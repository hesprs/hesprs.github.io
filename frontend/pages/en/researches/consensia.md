---
layout: project
title: Consensia
titleTemplate: A Blueprint for an L1 Blockchain with Asynchronous Execution
description: Consensia is an early-stage blueprint for an L1 blockchain where contracts execute asynchronously off-chain and citizens attest the results.
links:
  - name: GitHub Repository
    url: https://github.com/hesprs/consensia
    color: '#010409'
  - name: Blueprint
    url: https://github.com/hesprs/consensia/blob/main/BLUEPRINT.md
    color: '#f37726'
head:
  - - meta
    - name: keywords
      content: Consensia, blockchain, L1, asynchronous execution, smart contracts, consensus, Proof of Evaluation, attestation, off-chain execution, blueprint, cluster, citizens
---

<script lang="ts" setup>
import { IconBrandGithub, IconFileSpark } from '@tabler/icons-vue';
import useLinkIcons from '@/composables/link-icons';
useLinkIcons({
    'GitHub Repository': IconBrandGithub,
    'Blueprint': IconFileSpark,
});
</script>

## Introduction

Consensia is an early-stage conceptual blueprint for an L1 blockchain, published as [BLUEPRINT.md](https://github.com/hesprs/consensia/blob/main/BLUEPRINT.md). It is not a mature specification, has no implementation, and leaves several mechanisms undescribed; it is a design that separates consensus from execution.

It attacks a concrete problem. Synchronous EVM execution caps throughput, and gas scales with compute, so long-running computation on-chain is prohibitively expensive.

The design is a client-server split. The **cluster** is the chain side, a persistent append-only log. The **citizens** are the true executors. They run contracts and attest the results.

## Why I Designed It

The story began in 2025. As a high school student, I was not allowed an independent bank card, PayPal, Wise, or any centralized payment service, so I went looking for an alternative to banks and found blockchain. Ethereum and the other PoS chains then lost me, to plutocracy and inefficiency, and I began engineering my own alternative. The first designs were naive, but they fixed the principle that has not changed since. **A blockchain should measure real contribution.**

Months of idea notes later, I read the Bitcoin whitepaper and was shocked by its simplicity. Then came a long design odyssey that started from a simple distributed network: a shared database, signed changes, gossip propagation.

Every answer opened the next question. Double spending reintroduced the ledger. Ordering by sender regrew the nonce. Sybil resistance mandates stake-weighted voting, and a gossip vote with a 2/3 threshold and a regression message reinvented probabilistic consensus, structurally the Avalanche family. The block was the last to come back. Any object shared by several parties drags consensus back among its sharers; a per-account ledger can stay concurrent, a shared smart contract cannot. Complex multi-party transactions forced global ordering back in, and global ordering brought the block with it.

Starting from a bare network and arriving at the field's own mechanisms is the strongest argument I know that those mechanisms are necessary. It is also where Consensia began.

Months later, on a cold night of reasoning about client-server architecture, the thought of split arrived. The cluster keeps consensus and the append-only log, and the citizens execute contracts off-chain and attest the results. Weeks after that, the blueprint was drafted and the repo went public in November 2026.

## The Blueprint

- The **cluster** is an append-only log whose nodes interconnect, do consensus and block proposal, and collect gas. It executes no asynchronous smart contract and needs no VM.
- The **citizens** can be any user; they interact with the chain by posting messages to the cluster.
- Both sides are scored by one shared **PoE** dataset. PoE, Proof of Evaluation, is an extensible registry of scoring protocols composed into consensus weight, deliberately not another single mechanism. A protocol can replicate PoS-style staking as easily as it can measure something no chain has measured before.
- **Asynchronous Smart Contracts (ASCs)** run off-chain for arbitrary duration (seconds to days), end in a trinary result (verified, failed, or pending), get attested by citizens until approval, pre-declare their mutable accounts the way Solana does, and apply their diff at the start block's height. Duplicate endings and duplicate calls are resolved at proposal time.

The blueprint itself, [BLUEPRINT.md](https://github.com/hesprs/consensia/blob/main/BLUEPRINT.md), is the source of truth.

## What Asynchrony Enables

Because ASCs run off-chain for as long as the work takes, TLSNotary-style proofs, statistical transforms, DAG workflows, and AI inference stop being prohibitively expensive. The founding principle reaches further, to protocols that measure real-world volunteer contributions, open-source developers and public-domain artists among them, joining the consensus aggregation and gaining the reward and recognition they deserve.

## License

This page and the Consensia blueprint are released under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)<br>Copyright © 2026-2027 Hēsperus
