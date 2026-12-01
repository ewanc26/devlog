---
title: Cobalt decides content labels through Wolfram
description: Cobalt loads labelers' own definitions, asks the AppView for labels and gets a settings screen for them, with versions 0.18 to 0.22 across two days.
date: '2026-11-28'
tags:
  - cobalt
  - atproto
  - moderation
  - labels
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3s6mt62m
---

Cobalt now decides content labels through Wolfram's moderation engine instead of ignoring them.

- Labelers' own label definitions are loaded, and the account's labelers are asked for their labels.
- The label engine is told who is signed in, so self-labels are matched against the subject, not the viewer.
- A content-label settings screen, and profile avatars covered when they carry a label.
- Preference writes never use a preferences value built from a failed read.
- The accept-labelers header is sent on the wire, and the behaviour is documented, including the gaps.

Versions went from 0.18.0 to 0.22.1 over the two days, with the changelog linking each fix to its PR.
