#!/usr/bin/env python3
"""Check content/**/*.json for cross-page repeated phrases and banned characters.

Usage: python3 -I tools/check-content.py [N] [--only PATH_SUBSTRING]
  N defaults to 6 (shared runs of N+ consecutive words are reported).
  --only limits the report to pages whose path contains the substring,
  but still compares them against every page.
Exit code 1 when any problem is found.
"""
import json, pathlib, re, sys, collections

ROOT = pathlib.Path(__file__).resolve().parent.parent / "content"
SKIP_KEYS = {"slug", "service", "cities", "url", "datePublished", "dateModified", "related", "testimonial"}
BANNED_CHARS = {chr(0x2014): "em dash", chr(0x2013): "en dash"}
BANNED_WORDS = ["peace of mind", "focus on what you do best", "take the stress out", "got you covered",
                "trusted partner", "tailored solution", "navigate", "seamless", "in today's", "look no further",
                "one-stop shop", "dive into", "game changer", "game-changer", "hassle-free", "rest assured",
                "unlock", "elevate", "empower", "delve", "robust", "leverage", "&" + "mdash;", "&" + "ndash;"]


def strings(node, key=None):
    if isinstance(node, str):
        if key not in SKIP_KEYS:
            yield node
    elif isinstance(node, list):
        for item in node:
            yield from strings(item, key)
    elif isinstance(node, dict):
        for k, v in node.items():
            yield from strings(v, k)


def words(text):
    text = re.sub(r"\]\([^)]*\)", "]", text)  # drop link targets
    return re.findall(r"[a-z0-9$%'&]+", text.lower().replace("’", "'"))


def main():
    args = [a for a in sys.argv[1:] if a != "--counts"]
    n = 6
    only = None
    if "--only" in args:
        i = args.index("--only"); only = args[i + 1]; del args[i:i + 2]
    if args:
        n = int(args[0])
    pages, problems = {}, 0
    for p in sorted(ROOT.rglob("*.json")):
        rel = str(p.relative_to(ROOT))
        try:
            data = json.loads(p.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            print(f"INVALID JSON {rel}: {e}"); problems += 1; continue
        texts = list(strings(data))
        blob = "\n".join(texts)
        for ch, name in BANNED_CHARS.items():
            if ch in blob:
                print(f"BANNED {name} in {rel}"); problems += 1
        low = blob.lower()
        for w in BANNED_WORDS:
            if w in low:
                print(f"BANNED phrase '{w}' in {rel}"); problems += 1
        # each string is its own run so n-grams never span two fields
        pages[rel] = [words(t) for t in texts]
    where = collections.defaultdict(set)
    for rel, chunks in pages.items():
        for w in chunks:
            for i in range(len(w) - n + 1):
                where[" ".join(w[i:i + n])].add(rel)
    for rel, chunks in pages.items():
        if only and only not in rel:
            continue
        runs = []
        for w in chunks:
            i = 0
            while i <= len(w) - n:
                key = " ".join(w[i:i + n])
                if len(where[key]) > 1:
                    j = i
                    while j + 1 <= len(w) - n and len(where[" ".join(w[j + 1:j + 1 + n])]) > 1:
                        j += 1
                    others = set()
                    for k in range(i, j + 1):
                        others |= where[" ".join(w[k:k + n])] - {rel}
                    runs.append((" ".join(w[i:j + n]), sorted(others)))
                    i = j + n
                else:
                    i += 1
        total = sum(len(w) for w in chunks)
        if runs:
            problems += len(runs)
            print(f"\n{rel} ({total} words): {len(runs)} shared run(s)")
            for text, others in runs:
                print(f"  \"{text}\"  <- also in {', '.join(others)}")
    counts = {rel: sum(len(w) for w in chunks) for rel, chunks in pages.items()}
    print(f"\nChecked {len(pages)} page(s), n={n}. Problems: {problems}")
    if "--counts" in sys.argv:
        for rel, c in sorted(counts.items()):
            print(f"  {c:5d}  {rel}")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
