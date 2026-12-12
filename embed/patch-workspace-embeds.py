#!/usr/bin/env python3
"""Patch Markdown iframes and embedded HTML for qm-embed sizing."""

from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlparse, urlunparse

ROOT = Path(__file__).resolve().parent.parent
EMBED_DIR = ROOT / "embed"
CHILD_JS = EMBED_DIR / "qm-embed-child.js"
CHILD_SNIPPET = '<script src="{src}" defer></script>'
HOST_SNIPPET = '<script src="{src}" defer></script>'
MARKER_HOST = "qm-embed-host.js"
MARKER_CHILD = "qm-embed-child.js"
IFRAME_RE = re.compile(r"<iframe\b[\s\S]*?>", re.IGNORECASE)


def rel(from_dir: Path, to_file: Path) -> str:
    return Path(os_relpath(from_dir, to_file)).as_posix()


def os_relpath(from_dir: Path, to_path: Path) -> str:
    import os

    return os.path.relpath(to_path, from_dir)


def add_embed_query(src: str) -> str:
    if not src or src.startswith(("http://", "https://", "//", "#")):
        return src
    parsed = urlparse(src)
    qs = parse_qs(parsed.query, keep_blank_values=True)
    qs["embed"] = ["1"]
    new_query = urlencode(qs, doseq=True)
    return urlunparse(parsed._replace(query=new_query))


def patch_iframe(tag: str) -> str:
    if "data-qm-embed" not in tag.lower():
        tag = tag.replace("<iframe", "<iframe data-qm-embed", 1)

    def repl_src(m: re.Match[str]) -> str:
        quote = m.group(1)
        val = m.group(2)
        return f'src={quote}{add_embed_query(val)}{quote}'

    tag = re.sub(r'\bsrc=(["\'])([^"\']*)\1', repl_src, tag, count=1)

    if re.search(r'\bheight\s*=\s*["\'][0-9]+["\']', tag, re.I):
        tag = re.sub(
            r'\bheight\s*=\s*["\'][0-9]+["\']',
            'height="640"',
            tag,
            count=1,
            flags=re.I,
        )
    else:
        tag = tag[:-1] + ' height="120">'

    return tag


def patch_markdown(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    if "<iframe" not in text.lower():
        return False

    original = text

    text = IFRAME_RE.sub(lambda m: patch_iframe(m.group(0)), text)

    # Host script: load once via .crossnote/head.html for MPE in this workspace.
    # Do not append qm-embed-host.js to every Markdown file (duplicate listeners).

    if text != original:
        path.write_text(text, encoding="utf-8")
        return True
    return False


def ensure_child_script(html_path: Path) -> bool:
    text = html_path.read_text(encoding="utf-8")
    if MARKER_CHILD in text:
        return False

    child_src = rel(html_path.parent, CHILD_JS)
    snippet = CHILD_SNIPPET.format(src=child_src)

    lower = text.lower()
    if "</body>" in lower:
        idx = lower.rfind("</body>")
        text = text[:idx] + snippet + "\n" + text[idx:]
    elif "</html>" in lower:
        idx = lower.rfind("</html>")
        text = text[:idx] + snippet + "\n" + text[idx:]
    else:
        text = text + "\n" + snippet + "\n"

    html_path.write_text(text, encoding="utf-8")
    return True


def collect_iframe_targets() -> set[Path]:
    targets: set[Path] = set()
    for md in ROOT.rglob("*.md"):
        try:
            content = md.read_text(encoding="utf-8")
        except OSError:
            continue
        for m in IFRAME_RE.finditer(content):
            tag = m.group(0)
            sm = re.search(r'\bsrc=(["\'])([^"\']+)\1', tag, re.I)
            if not sm:
                continue
            src = sm.group(2).split("?")[0].split("#")[0]
            if src.startswith(("http://", "https://", "//")):
                continue
            resolved = (md.parent / src).resolve()
            if resolved.is_file():
                targets.add(resolved)
    return targets


def patch_all_html_targets() -> int:
    html_changed = 0
    for html in collect_iframe_targets():
        if ensure_child_script(html):
            html_changed += 1
            print(f"patched html: {html.relative_to(ROOT)}")
    return html_changed


def main() -> int:
    html_only = "--html-only" in sys.argv
    md_changed = 0

    if not html_only:
        for md in ROOT.rglob("*.md"):
            if patch_markdown(md):
                md_changed += 1
                print(f"patched md: {md.relative_to(ROOT)}")

    html_changed = patch_all_html_targets()

    print(f"Done: {md_changed} markdown file(s), {html_changed} html file(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())