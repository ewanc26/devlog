---
title: backup-on-leave becomes a configurable Kotlin Fabric mod
description: The leave-backup mod is rewritten in Kotlin, gated on disk, load and tick time, and the Minecraft server moves from PaperMC to Fabric to run it.
date: '2026-11-29'
tags:
  - minecraft
  - fabric
  - backups
  - mc-server
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3s2aef24
---

A backup that runs whenever a player leaves only helps if it does not make the server stutter, so the mod now checks before it runs.

- Rewritten in Kotlin to match the project conventions.
- A leave backup is skipped when free disk, system load or tick time say it would hurt.
- Every setting is written to the generated config file, and the whole mod is configurable.
- The leave check runs at the end of the tick rather than through a command.
- The server moves from PaperMC to Fabric, with fabric-language-kotlin installed for the mod.
- The old sidecar backup container is dropped in favour of in-game backups, and the mod is installed from its GitHub release.
