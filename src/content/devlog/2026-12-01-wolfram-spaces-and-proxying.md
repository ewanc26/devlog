---
title: Wolfram grows Spaces, proxying and a fuzzing pass
description: Wolfram takes releases 0.47 to 0.51 with Spaces primitives, labels on posts and profiles, per-request proxying and libFuzzer harnesses for its untrusted-input decoders.
date: '2026-12-01'
tags:
  - wolfram
  - c
  - atproto
  - spaces
  - fuzzing
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3rja6j2b
---

Wolfram, the C library behind Cobalt, Indigo and MetalBear, went from 0.47 to 0.51 in five days.

- Spaces: at:space URIs, space tokens, the LtHash set hash, MAC shared secrets through HPKE export, and signed credential requests, with Spaces beta lexicons vendored in 0.51.0.
- Labels kept on post, thread, author, profile and agent views, and the moderation engine that decides them.
- Proxying: atproto-proxy identifiers, one request proxied with a per-request helper, and a service call with its token.
- A response finalizer on every server response, and atproto-accept-labelers sent when a client names its labelers.
- Pre-registered rotation keys for account recovery, and PLC updates verified against the previous operation's keys.
- libFuzzer harnesses for the untrusted-input decoders, replayed on every run and fuzzed for 45 seconds each.
- A Wii U fix so Jetstream reconnects read the platform clock, and a 0.51.0 fix to query encoding that no longer needs libcurl.
