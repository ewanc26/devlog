---
title: The web tools get one look and share more code
description: The web apps in pkgs are restyled around a floating pill header, a shared UI gallery and fixtures, and a pile of logic moves into shared packages.
date: '2026-11-30'
tags:
  - pkgs
  - ui
  - refactor
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3rsk462m
---

The web tools in pkgs now share one look, and the logic underneath them is starting to live in one place.

- A floating pill header, used on the landing pages and the directory.
- The import flows of bismuth, jasper, malachite, opal, rock-tumbl and tourmaline restyled in one pass.
- A gallery of the shared UI components, with sample fixtures for previews, tests and mock states.
- Visual fixes from a mock-state review, and phone-width fixes for the header, the hero glow and the support buttons.
- Earlier in the week, rate-limit waits and terminal interfaces landed for the importers.

On 1 December the refactoring carried on: one browser OAuth client, one identity resolver and one import-state persistence helper now sit in shared packages instead of in each app.
