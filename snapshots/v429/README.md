# Refactor · December 24, 2026

This snapshot preserves [Refactor](https://refactor.press), Henry Shin’s mathematical writing, as published in version **429**. The capture ran from 2026-12-24 09:59:22 to 2026-12-24 09:59:32 UTC.

The edition includes [What Is an Unplayed Move Worth?](site/essays/what-is-an-unplayed-move-worth.html), [How Long Can You Look Away?](site/essays/how-long-can-you-look-away.html) and [The Idle Shuttle](site/essays/the-idle-shuttle.html), their PDF and Markdown downloads, the interactive figures, the reproducibility files and the revised [research pages](site/papers.html).

## Reading the archive

Download `refactor-press-v429-2026-12-24.zip` from the [GitHub release](https://github.com/Refacte/refactor-archive/releases/tag/snapshot-2026-12-24T095922Z-v429) and extract it. From the extracted directory, use Node.js 22 or newer to run the following commands.

```sh
node verify.mjs
node live/replay.mjs verify
node live/replay.mjs
```

The first two commands check the files and response bodies. The last one serves the captured site at [127.0.0.1:8765](http://127.0.0.1:8765/). Use Ctrl+C to stop it. The original pages retain their absolute and external links, including links to YouTube and the separately hosted game replays. Those services and their content are outside the snapshot.

## What the files establish

- `site/` holds all 844 files built for public access, including the published papers, essays, diagrams, datasets and downloads.
- `live/` records 851 successful requests, including all 93 URLs from the two published sitemaps. The 805 distinct response bodies retain their original HTTP-decoded bytes. The manifest maps each URL to a body, selected headers, the capture time and a checksum. The redirect inventory records 34 additional addresses.
- Of the 844 published files, 744 matched the captured responses byte for byte. For the remaining 100 HTML pages, the comparison converted CRLF to LF and removed only the Cloudflare challenge scripts identified in the manifest. Both sets of archived files retain their original bytes.
- `SITE-PROVENANCE.json` identifies the site revision and records separate hashes for the compressed deployment upload and the provider archive. The editable source and deployment package are held privately.
- `SHA256SUMS` lists the SHA-256 digest of every other file in this directory. The release carries a separate checksum for the downloadable ZIP.

Existing credits, copyright and [reuse terms](https://refactor.press/license) apply.
