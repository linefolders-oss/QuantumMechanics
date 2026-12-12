# Workspace HTML embed sizing (unified)

All Markdown iframe embeds of local HTML use this folder only.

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