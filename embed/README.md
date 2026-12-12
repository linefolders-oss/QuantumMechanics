# Markdown HTML embed sizing

Workspace-owned lesson pages use `?embed=1` in iframe `src` values plus shared scripts in this folder.

## Files

- `qm-embed-child.js` — included by embedded HTML; measures `[data-qm-embed-root]`, `main`, or visible `body` children (not `documentElement.scrollHeight` alone, so height can shrink when the iframe was previously taller).
- `qm-embed-host.js` — included once per Markdown file that contains embeds; applies `postMessage` height updates to `iframe[data-qm-embed]`.
- `qm-embed.css` — compact layout when embedded (hides `body > header` title blocks and `[data-qm-embed-chrome]`).
- `patch-workspace-embeds.py` — updates Markdown iframes and injects the child script into referenced HTML.

## Preview limitations

Automatic sizing needs at least one of:

1. Parent page runs `qm-embed-host.js` (many `file://` Markdown previews block scripts).
2. Same-origin `window.frameElement` from inside the iframe (works in some viewers, not all).

If neither runs, the iframe stays at `height="120"` until you open the HTML directly or use a preview that allows the host script. A fixed `height` does **not** track zoom, layout changes, or dynamic content.

## Maintenance

After adding new iframe embeds, run:

```bash
python embed/patch-workspace-embeds.py
```

Optional: mark duplicate titles with `data-qm-embed-chrome` and wrap measurable content in `data-qm-embed-root`.