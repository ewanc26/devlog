---
title: Platinum gets native chat and avatars
description: More of Platinum now talks to the network from the Mac itself, with chat, timeline avatars and a round of layout fixes, none of it yet run on Mac OS 9.
date: '2027-01-02'
tags:
  - platinum
  - atproto
  - macos9
draft: false
---

Platinum's move to a native C89 client carries on. The bridge is still there, and some screens still use it or fall back to it. None of the work below has run on Mac OS 9: it has been tested against stand-ins and on the host only.

- Conversations can be listed, read and sent through the Mac's own signed-in session, with no paired bridge, using an app password that allows direct messages.
- The native timeline shows avatars, fetched as JPEG and decoded with the QuickTime that Mac OS 9 ships. Post images aren't drawn yet.
- The C bridge can mute and unmute threads.
- Text no longer overlaps or runs off windows, long posts wrap at word breaks, and the Conversations window redraws.
- Close Window now closes the front window, where for several windows it used to quit the application.
