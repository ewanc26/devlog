---
title: Cobalt keeps your sign-in through a server error
description: A server error at start-up no longer deletes Cobalt's saved sign-in, using a new status accessor in Wolfram 0.62.0.
date: '2027-01-02'
tags:
  - cobalt
  - wolfram
  - wiiu
draft: false
---

If the server returned an error or timed out while Cobalt was starting up, Cobalt treated it as a refusal and deleted the saved sign-in, leaving you to type your app password again. It now keeps it. This is on main, and not in a release yet.

- Wolfram 0.62.0 reports the HTTP status of a failed resume, which is what lets Cobalt tell the two apart.
- A muted word set to skip accounts you follow now leaves their posts in your feeds.

Also on main since the start of December: each Wii U user gets their own sign-in, settings and drafts, and Diagnostics shows memory use.
