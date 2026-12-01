---
title: Indigo follows Cobalt onto content labels
description: Indigo takes the same content-label work as Cobalt, with a Content labels menu and preference writes moved into a job.
date: '2026-11-28'
tags:
  - indigo
  - atproto
  - moderation
  - labels
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3s564f24
---

Indigo picks up the content-label work that Cobalt got the day before.

- Content labels are decided through Wolfram's moderation engine.
- A Content labels menu, with the label submenu and its writes covered by tests.
- Preference writes go through a job, and are never built from a failed read.
- Profile avatars are covered when their labels call for it.
- Label headers and the label cover are built without formatted tail writes.

Versions went from 0.18.1 to 0.21.0 across the day, and the changelog records the avatar cover and the settings screen.
