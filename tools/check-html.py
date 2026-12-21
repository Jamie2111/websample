#!/usr/bin/env python3
"""Rendered-HTML duplicate check: reports any run of N+ words that appears in the
main content of more than one page. Skips <head>, header/nav/footer, the top bar,
button rows, SVG and scripts. Text never joins across block elements.

Usage: python3 -I tools/check-html.py dist [N]   (exit 1 when shared runs exist)
"""
import re, sys, pathlib, collections
from html.parser import HTMLParser

SKIP_TAGS = {"head", "header", "nav", "footer", "script", "style", "noscript", "svg", "form", "button"}
SKIP_CLASSES = {"topbar", "actions", "skip", "crumbs"}
BLOCKS = {"p", "li", "h1", "h2", "h3", "h4", "h5", "h6", "dt", "dd", "div", "figcaption", "blockquote",
          "section", "article", "aside", "td", "th", "summary", "details", "figure", "ul", "ol", "dl", "main", "a", "small", "strong", "span", "time"}
VOID = {"img", "br", "meta", "link", "input", "hr", "source", "wbr"}


class Main(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack, self.skip, self.chunks, self.cur = [], 0, [], []

    def flush(self):
        if self.cur:
            self.chunks.append(" ".join(self.cur)); self.cur = []

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            return
        cls = set((dict(attrs).get("class") or "").split())
        skipping = tag in SKIP_TAGS or bool(cls & SKIP_CLASSES)
        self.stack.append((tag, skipping))
        if skipping:
            self.skip += 1
        if tag in BLOCKS:
            self.flush()

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        while self.stack:
            t, s = self.stack.pop()
            if s:
                self.skip -= 1
            if t == tag:
                break
        if tag in BLOCKS:
            self.flush()

    def handle_data(self, data):
        if not self.skip and data.strip():
            self.cur.append(data)


def chunks(path):
    m = Main(); m.feed(path.read_text(encoding="utf-8")); m.flush()
    return [re.findall(r"[a-z0-9$%'&]+", c.lower().replace("’", "'")) for c in m.chunks]


def main():
    root = pathlib.Path(sys.argv[1]); n = int(sys.argv[2]) if len(sys.argv) > 2 else 6
    pages = {str(p.relative_to(root)): chunks(p) for p in sorted(root.rglob("*.html"))}
    where = collections.defaultdict(set)
    for f, cs in pages.items():
        for w in cs:
            for i in range(len(w) - n + 1):
                where[" ".join(w[i:i + n])].add(f)
    total_runs = 0
    for f, cs in pages.items():
        runs = []
        for w in cs:
            i = 0
            while i <= len(w) - n:
                if len(where[" ".join(w[i:i + n])]) > 1:
                    j = i
                    while j + 1 <= len(w) - n and len(where[" ".join(w[j + 1:j + 1 + n])]) > 1:
                        j += 1
                    others = set().union(*(where[" ".join(w[k:k + n])] for k in range(i, j + 1))) - {f}
                    runs.append((" ".join(w[i:j + n]), sorted(others))); i = j + n
                else:
                    i += 1
        if runs:
            total_runs += len(runs)
            words = sum(len(w) for w in cs)
            print(f"\n{f} ({words} words)")
            for t, o in runs:
                print(f"  \"{t}\"  <- {len(o)} other page(s): {', '.join(o[:4])}{' ...' if len(o) > 4 else ''}")
    print(f"\nPages: {len(pages)}. Shared runs (n={n}): {total_runs}")
    sys.exit(1 if total_runs else 0)


if __name__ == "__main__":
    main()
