---
title: Atmospheric Pumpkin drops the Horizon layout
description: The repository drops its mixin tree, moves to the Pumpkin v0.2 plugin API and is now named atmospheric-pumpkin, with the Horizon path marked legacy.
date: '2026-12-01'
tags:
  - atmospheric-pumpkin
  - minecraft
  - pumpkin
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3rpgfk22
---

The repository, now named atmospheric-pumpkin, is a Pumpkin project. The mixin tree that the original Horizon mod was built on is gone.

- The Pumpkin plugin moves to the v0.2 plugin API, and the plugin lockfile is refreshed.
- The Horizon mixin tree and root library are removed, and the README install, build and keybind notes now describe Pumpkin.
- CI releases only from the Pumpkin and worker artifacts.
- The repository references are renamed to atmospheric-pumpkin, and the Horizon path is marked legacy.
- The plugin API git pin is recorded as an exception, with the pin rules corrected to match.

Alongside the layout change, a pure-data event core, a coarse deed record and an opt-in firehose counts consumer landed in the relay code.
