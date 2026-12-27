# Replaying the public edition

From the snapshot root run `node live/replay.mjs verify` and then `node live/replay.mjs`. This serves the captured responses on 127.0.0.1 port 8765. Supply another port as the last argument if needed. It handles GET and HEAD, replays 26 same-site redirects and returns a 404 for unknown pages. The alias file also inventories 8 other observed redirects. Files in the bodies directory are indexed by SHA-256.

The site is a historical record. External links, absolute URLs, analytics and delivery-provider scripts can contact their original services. To read entirely offline, disconnect from the internet while using the local server. Stop the server with Ctrl+C.
