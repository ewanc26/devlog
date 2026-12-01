---
title: Formant speaks more languages and models the vocal tract
description: Formant gets seeded text front ends for Irish, Scottish Gaelic and Welsh, Spanish number reading, and a first area-to-resonance solver.
date: '2026-11-30'
tags:
  - formant
  - speech
  - languages
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3ru6kl2u
---

Formant spent the back half of the week on two things at once: more languages, and the physical model underneath the voice.

- Seeded text front ends for Irish, Scottish Gaelic and Welsh, with numerals and phonology corrected against sources.
- Spanish reads cardinals to 999, four-digit thousands, ordinals, dates, 12-hour times, currency and common abbreviations as words.
- The Italian front end was moved to its own PR.
- Opt-in foreign accent profiles, with the layer order documented.
- Midsagittal contours, qualitative vowel gestures and consonant constrictions.
- A deterministic area-to-resonance solver, first slice.

The vocal-tract work is marked as a first slice, not a finished model.
