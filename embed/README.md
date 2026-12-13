# Workspace HTML embeds

## Current approach: fixed-height iframes

Markdown embeds are plain `<iframe src="…?embed=1" height="N">` tags, so they work in viewers that block scripts (e.g. the Markdown Viewer browser extension): the embedded page runs its own JS inside the frame. `N` is measured once (headless Edge, 820px wide) and written into the Markdown, so no resize script is needed.

If an animation page changes size, edit the iframe `height` by hand.

### Fallback link (`qm-embed-fallback.js`)

Markdown contains **no** fallback paragraphs. `qm-embed-fallback.js` (loaded from `.crossnote/head.html`) is the single place that creates the one `Open <title> in full tab if the embed does not load.` link, built from each iframe's `src` and `title`:

- loading / loaded: no element exists (no empty space);
- error, empty document, or no `load` within `window.QM_EMBED_TIMEOUT_MS` (default 15000, per-frame `data-qm-timeout`; only counted once the frame is near the viewport): exactly one link;
- a later successful load/`src` change removes it; dynamically added iframes are wired automatically.

Viewers that block scripts (Markdown Viewer extension) show the iframes only, without a fallback link.

## Legacy iframe sizing (optional, MPE only)

The pieces below auto-resize iframes when `.crossnote/head.html` loads the host script (Markdown Preview Enhanced). They are not required for the fixed heights above.

## Architecture

| Piece | File | Role |
|-------|------|------|
| Child | `qm-embed-child.js` | In each embedded `.html`: `is-embed`, load `qm-embed.css`, measure `[data-qm-embed-root]`, `postMessage` height |
| Host | `qm-embed-host.js` | Once in `.crossnote/head.html`: resize matching iframes |
| Styles | `qm-embed.css` | Hide `data-qm-embed-chrome`, embed padding |

Markdown: `<iframe data-qm-embed src="path/to/page.html?embed=1" height="120">` — `120` is bootstrap until the child measures.

Markup:

- Wrap visible embed UI in `data-qm-embed-root`.
- Mark duplicate titles with `data-qm-embed-chrome`.

Dynamic layout (quiz, tabs): `if (window.qmEmbedNotify) window.qmEmbedNotify();`

## Maintenance

```bash
python embed/patch-workspace-embeds.py
```

Re-applies bootstrap heights, strips per-file host scripts, normalizes child script tags on all iframe targets.

## MPE

Requires `markdown-preview-enhanced.enableScriptExecution` and `.crossnote/head.html` loading `embed/qm-embed-host.js`.

## Test fixture

`embed/mpe-fixture.html` + `node embed/test-embed-sizing.cjs` (simulates parent/child; not a substitute for MPE).