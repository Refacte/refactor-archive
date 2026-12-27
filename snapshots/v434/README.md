# Refactor · 27 December 2026 · Version 434

[Henry Shin](https://refactor.press/about) · [Download this edition](https://github.com/Refacte/refactor-archive/releases/download/snapshot-2026-12-27T185057Z-v434/refactor-press-v434-2026-12-27.zip) · [Release](https://github.com/Refacte/refactor-archive/releases/tag/snapshot-2026-12-27T185057Z-v434)

## Reading the essays

| Work | Edition files |
|---|---|
| [The Second Signature](site/essays/the-second-signature.html) | [PDF](site/assets/essays/the-second-signature.b6eeb1ed03eaaa11.pdf) · [Text](site/assets/essays/the-second-signature.80369ec4cedaf6a5.md) |
| [Who Gets the Half Hour?](site/essays/who-gets-the-half-hour.html) | [PDF](site/assets/essays/who-gets-the-half-hour.b221a3f9fa981129.pdf) · [Text](site/assets/essays/who-gets-the-half-hour.47c3af947782f4ec.md) |
| [The Name Was Already There](site/essays/the-name-was-already-there.html) | [PDF](site/assets/essays/the-name-was-already-there.cc911cd8db5f206e.pdf) · [Text](site/assets/essays/the-name-was-already-there.45c6e9e51fa91a28.md) |
| [Only a Proxy](site/essays/only-a-proxy.html) | [PDF](site/assets/essays/only-a-proxy.311e4b3b6df8471a.pdf) · [Text](site/assets/essays/only-a-proxy.5c910380b3ecb39b.md) |
| [Purity, Prestige, and Pettiness](site/essays/purity-prestige-and-pettiness.html) | [PDF](site/assets/essays/purity-prestige-and-pettiness.3672f00666bc.pdf) · [Text](site/assets/essays/purity-prestige-and-pettiness.3672f00666bc.txt) |
| [What Sustains Mathematical Expertise](site/essays/what-sustains-mathematical-expertise.html) | [PDF](site/assets/essays/what-sustains-mathematical-expertise.baa19ce33d8a6179.pdf) · [Text](site/assets/essays/what-sustains-mathematical-expertise.2c1f515675673bcc.md) |
| [Mathematical Life in the Age of AI](site/essays/mathematical-life-in-the-age-of-ai.html) | [PDF](site/assets/essays/mathematical-life-in-the-age-of-ai.af068828c23e5796.pdf) · [Text](site/assets/essays/mathematical-life-in-the-age-of-ai.dc25dbe57d5e10bb.md) |
| [Will the tree use this edge?](site/refactors/will-the-tree-use-this-edge.html) | [Reading text](site/assets/refactor/will-the-tree-use-this-edge.md) · [Interactive script](site/assets/tree-words.js) |

For *Only a Proxy*, see the [fifth edition](https://github.com/Refacte/refactor-archive/releases/tag/essay-only-a-proxy-e89637e3e850), [five registers](site/assets/essays/only-a-proxy/), [evidence page](site/essays/only-a-proxy/sources.html) and [calculation](site/essays/only-a-proxy/calculation.html). The [Kourovka audit](site/assets/essays/notebook/) includes the tables, scripts and instructions. The [annotated collection](site/collections/purity-prestige-and-pettiness.html) has 135 entries.

The first web summary of *The Name Was Already There* said four people. The table records **four confirmations by three people**. V. S. Monakhov appears twice. This snapshot preserves the exact first publication, including that discrepancy.

## Replay and verification

Download **refactor-press-v434-2026-12-27.zip** from the release, extract it and use Node.js 22 or later. Run the following commands in the extracted directory.

~~~sh
node verify.mjs
node live/replay.mjs verify
node live/replay.mjs
~~~

Open [the local viewer](http://127.0.0.1:8765/) to use the interactive examples. See the [viewer guide](live/README.md) for external links and offline reading. The files here preserve the rendered publications. External sources, separately hosted media, private data and the deployment system are outside this collection.

## Record of publication

Capture ran 2026-12-27 18:50:57 to 18:51:17 UTC. Version 434 preserves **898 public files and 905 live responses**, including all 100 addresses in the two XML sitemaps. The 791 byte matches and 107 HTML matches account for every public build file. For the HTML comparison only, CRLF became LF and the identified Cloudflare challenge scripts were removed. Both the public build and the live HTTP-decoded bytes remain unchanged in the archive.

The [provenance record](SITE-PROVENANCE.json) identifies the deployed version and source commit. [The capture manifest](live/capture-manifest.json) maps the 905 addresses to 851 distinct response bodies and records request times and selected headers. The [checksum file](SHA256SUMS) covers every other file in this directory. Check the ZIP against the separate release checksum manifest. Existing [reuse terms](https://refactor.press/license) apply.
