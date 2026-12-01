---
title: Lumen gets a native viewer and a long hardening pass
description: Lumen adds a native viewer foundation, paged Videos and HLS fixes, and a long run of input, validation and logging hardening.
date: '2026-11-29'
tags:
  - lumen
  - wii-u
  - video
  - hardening
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3rxbsp2t
---

Lumen's viewer grew a native foundation this week, and then most of the work went into making it survive bad input.

- A native viewer foundation, a Videos list with paging, and a Video on TV setting.
- Playback renews signed media URLs after a 403, retries transient live 408 and 429 responses, and selects HLS audio and variants from the chosen group.
- Settings are validated before they are saved, and files are validated before they are applied.
- Writes are atomic and symlink-safe, and the log is serialised across threads, capped and redacted.
- API base URLs are validated, and CA bundle checks are hardened.
- Input on the GamePad and TV screens is reworked, with touch controls on the Watch screen.

The CI now pins dependencies and checks their origins, and the verification ledger records which branches were checked and what remains.
