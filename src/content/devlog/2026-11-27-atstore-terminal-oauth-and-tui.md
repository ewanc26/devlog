---
title: ATStore terminal gets sign-in, reviews and a full-screen browser
description: A TypeScript CLI for ATStore goes from scaffold to OAuth sign-in, review publishing and an interactive terminal browser in one day.
date: '2026-11-27'
tags:
  - atstore
  - atproto
  - cli
  - tui
draft: false
atUri: at://did:plc:ofrbh253gwicbkc5nktqepol/site.standard.document/3n3nd3sbhed2u
---

The ATStore terminal client went from an empty TypeScript project to something you can sign in to and use in a single day.

- A modular command router, with login, logout and whoami.
- Loopback OAuth login with secure session storage, and tests for that storage and for publishing.
- A public XRPC client and types for the ATStore API responses.
- Reviews can be built and published using the OAuth session.
- A full-screen TUI browser, guided Clack flows, and tag counts across listings.
- Standard issue templates and labels, a README with a screenshot, and a documented development workflow.
