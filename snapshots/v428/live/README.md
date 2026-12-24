# Replaying the capture

From the snapshot root run `node live/replay.mjs`. The viewer listens on the loopback interface only. Supply a port as the last argument to override 8765.

The viewer maps captured paths and query strings to the stored responses. It handles GET and HEAD, replays 26 redirects on refactor.press and returns a 404 for an unknown path. Eight additional historical domain redirects are recorded for reference. Identical bodies share a file named for the SHA-256 digest of the HTTP-decoded bytes.

The capture preserves the served page code. Absolute URLs, analytics and provider scripts may still contact their original services when opened in a browser. For fully disconnected reading, disable network access or read the PDFs and Markdown files in the public file tree.
