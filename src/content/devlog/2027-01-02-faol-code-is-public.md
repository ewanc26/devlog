---
title: Faol's code is public
description: Faol's code is now at ewanc26/faol, all Rust, published so others can read it, borrow from it or run their own.
date: '2027-01-02'
tags:
  - faol
  - atproto
  - rust
draft: false
---

Faol's code is now public at [ewanc26/faol](https://github.com/ewanc26/faol). He is a labelled bot run by one person on one Mac, and it says so: this is one setup, not a product. It's there to read, borrow from or run your own.

- Every live job is now Rust; the Python is gone.
- Identity and paths are out of the source and into a local file, which is built into the binary.
- Sleep comes from a two-process model, with pressure building while he's awake and a daily body clock, moved by mood, weather, moonlight, daylight and how the day went.
- [How he behaves](https://github.com/ewanc26/faol/blob/main/docs/behaviour.md) is written up, with each section naming the code that decides it.

Most of it was written with AI coding agents, and the commit trailers say which. The setup steps have only been used on one machine, so expect gaps.
