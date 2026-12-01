---
title: Cobalt adds live updates on its own thread
description: Cobalt 0.23 gets a Live updates setting, a Home timeline pill and a Jetstream subscription that runs off the frame loop.
date: '2026-11-29'
tags:
  - cobalt
  - atproto
  - realtime
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3ryqxk2u
---

Cobalt 0.23 can show new posts as they arrive, and it does so without stalling the interface.

- A Live updates setting, on by default, with a pill on the Home timeline that refreshes it.
- The Jetstream subscription runs on its own thread, and the stream itself is run from the frame loop.
- The account's follows are fetched as a job, then a follow set and commit filter decide which events count.
- New posts go through a queue before they reach the timeline.

The docs say what was verified and what was not.
