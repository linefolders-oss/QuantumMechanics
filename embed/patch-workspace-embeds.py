#!/usr/bin/env python3
"""Unify workspace Markdown/HTML embeds on embed/qm-embed-*."""

from __future__ import annotations

import re
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlparse, urlunparse

ROOT = Path(__file__).resolve().parent.parent
EMBED_DIR = ROOT / "embed"
CHILD_JS = EMBED_DIR / "qm-embed-child.js"
CHILD_MARK = "qm-embed-child.js"
CHILD_SNIPPET = '<script src="{src}" defer></script>'
IFRAME_RE = re.compile(r"<iframe\b[\s\S]*?>", re.IGNORECASE)
HOST_SCRIPT_RE = re.compile(
    r"\n?<script\b[^>]*\b(?:qm-embed-host|products-embed-host)\.js[^>]*>\s*</script>\s*",
    re.IGNORECASE,
)
PRODUCTS_SCRIPT_RE = re.compile(
    r"\n?<script\b[^>]*\bproducts-embed-[^>]+\.js[^>]*>\s*</script>\s*",
    re.IGNORECASE,
)
CHILD_SCRIPT_RE = re.compile(
    r"\n?<script\b[^>]*\bqm-embed-child\.js[^>]*>\s*</script>\s*",
    re.IGNORECASE,
)
PRODUCTS_CSS_RE = re.compile(
    r'\n?<link\b[^>]*href=(["\'])(?:\./)?qm-embed\.css\1[^>]*>\s*',
    re.IGNORECASE,
)
BOOTSTRAP_HEIGHT = "120"


def rel(from_dir: Path, to_file: Path) -> str:
    import os

    return Path(os.path.relpath(to_file, from_dir)).as_posix()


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
        return f"src={quote}{add_embed_query(val)}{quote}"

    tag = re.sub(r'\bsrc=(["\'])([^"\']*)\1', repl_src, tag, count=1)

    if re.search(r'\bheight\s*=\s*["\'][0-9]+["\']', tag, re.I):
        tag = re.sub(
            r'\bheight\s*=\s*["\'][0-9]+["\']',
            f'height="{BOOTSTRAP_HEIGHT}"',
            tag,
            count=1,
            flags=re.I,
        )
    else:
        tag = tag[:-1] + f' height="{BOOTSTRAP_HEIGHT}">'

    tag = re.sub(r'\s*scrolling\s*=\s*["\'][^"\']*["\']', "", tag, flags=re.I)
    tag = re.sub(r';\s*overflow\s*:\s*hidden', "", tag, flags=re.I)

    return tag


def strip_host_scripts(text: str) -> str:
    return HOST_SCRIPT_RE.sub("\n", text)


def patch_markdown(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    if "<iframe" not in text.lower():
        return False

    original = text
    text = strip_host_scripts(text)
    text = IFRAME_RE.sub(lambda m: patch_iframe(m.group(0)), text)

    if text != original:
        path.write_text(text, encoding="utf-8")
        return True
    return False


def normalize_html(html_path: Path) -> bool:
    text = html_path.read_text(encoding="utf-8")
    original = text

    text = PRODUCTS_SCRIPT_RE.sub("\n", text)
    text = PRODUCTS_CSS_RE.sub("\n", text)
    text = re.sub(
        r"if\s*\(\s*window\.productsEmbedFit\s*\)\s*window\.productsEmbedFit\s*\(\s*\)\s*;?\s*",
        "if (window.qmEmbedNotify) window.qmEmbedNotify();",
        text,
    )

    text = CHILD_SCRIPT_RE.sub("\n", text)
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

    if text != original:
        html_path.write_text(text, encoding="utf-8")
        return True
    return False


def collect_iframe_targets() -> set[Path]:
    targets: set[Path] = set()
    for md in ROOT.rglob("*.md"):
        if "node_modules" in md.parts:
            continue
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


def main() -> int:
    html_only = "--html-only" in sys.argv
    md_changed = 0
    host_strip_only = "--strip-hosts" in sys.argv

    if not html_only:
        for md in ROOT.rglob("*.md"):
            if "node_modules" in md.parts:
                continue
            if host_strip_only:
                text = md.read_text(encoding="utf-8")
                stripped = strip_host_scripts(text)
                if stripped != text:
                    md.write_text(stripped, encoding="utf-8")
                    md_changed += 1
                    print(f"stripped host: {md.relative_to(ROOT)}")
            elif patch_markdown(md):
                md_changed += 1
                print(f"patched md: {md.relative_to(ROOT)}")

    html_changed = 0
    for html in collect_iframe_targets():
        if normalize_html(html):
            html_changed += 1
            print(f"patched html: {html.relative_to(ROOT)}")

    print(f"Done: {md_changed} markdown file(s), {html_changed} html file(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())