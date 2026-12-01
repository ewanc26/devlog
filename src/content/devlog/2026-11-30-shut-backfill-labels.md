---
title: shut publishes its backfill queue as labels
description: The shut labeller ships 0.10.0, publishes its backfill queue as labels through a manual workflow, and says more clearly what a Jetstream error was.
date: '2026-11-30'
tags:
  - shut
  - moderation
  - labeller
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3rqxd62m
---

shut is a labeller, and this release publishes its backfill queue as labels.

- The backfill queue is published as labels, with a manual workflow to publish the label definitions.
- Jetstream errors say what actually went wrong, rather than a generic failure.
- The moderation and terms page was published in 0.9.0, the day before.
- The Docker image is labelled with its git revision, so a running container can be matched to a commit.
