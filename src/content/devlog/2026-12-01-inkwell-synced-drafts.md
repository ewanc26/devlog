---
title: Inkwell syncs drafts into a space
description: Inkwell gets an optional draft sync, with a draft record, a drafts space and one synced draft kept under a fixed record key.
date: '2026-12-01'
tags:
  - inkwell
  - atproto
  - drafts
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3rnrr62m
---

Inkwell drafts can now sync to the account, as long as the writer opts in.

- A draft record and a drafts space are defined in the lexicon.
- The OAuth client metadata declares the draft space scope, and the scope list is left to the OAuth code.
- Writer drafts convert to and from draft records, and the sync decides how a draft meets its space.
- There is one synced draft, kept under a fixed record key so it stays in one record.
- The privacy policy describes the optional draft sync.
