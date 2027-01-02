---
title: 'Wolfram, 0.52 to 0.62'
description: A month of Wolfram releases, with a Rust binding, OAuth on the consoles, streamed blob downloads and many fixes.
date: '2027-01-02'
tags:
  - wolfram
  - c
  - rust
  - atproto
draft: false
---

Wolfram went from 0.52 to 0.62 since the last entry.

- There's a Rust binding, with queries, procedures, sessions and the OAuth steps.
- OAuth now builds on the Wii U and 3DS, with handle-first sign-in and correction for a wrong console clock. The relay that console sign-in can use isn't deployed yet.
- Blobs can be streamed to a callback or a file, checked against their CID, and resumed after a broken connection.
- `cmake --install` installs the library, headers and a pkg-config file.
- `wf_agent_session_http_status` gives the HTTP status of the last login or resume.
