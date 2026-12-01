---
title: Atmospheric Pumpkin gets a Pumpkin server integration
description: A loopback bridge, fail-closed writes and per-player ATProto sessions connect the Fabric client to a Pumpkin server.
date: '2026-11-29'
tags:
  - atmospheric-pumpkin
  - minecraft
  - pumpkin
  - atproto
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3s3r4w2c
---

Atmospheric Pumpkin now talks to a Pumpkin server, and the wiring is written to fail closed.

- A loopback HTTP bridge serves the worker protocol, with request correlation ids and per-player companion commands.
- Server-side writes are gated, off by default until an operator identity and a sweep period are configured.
- Death, achievement and labeller events post to ATProto, but only as operator posts.
- Each player can have an additive ATProto session in the worker.
- The Fabric client gets a client companion, client-assisted parity, and validated skin images applied to the local texture.

The frontend and Pumpkin backend boundary is written down in the agents doc, so the next change knows where it belongs.
