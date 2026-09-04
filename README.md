# DSA Patterns

Interview patterns in plain English, with a worked example and a Java template on every page.

Live: [https://devpurohit.github.io/leetcode-patterns/](https://devpurohit.github.io/leetcode-patterns/)

This is a lesson site, not a codebook. Each page answers four questions:

1. What does this pattern mean in ordinary language?
2. When does a problem hint at it?
3. Can I watch one example move step by step?
4. What Java do I write from memory?

## Local

```bash
python3 generate_content.py
python3 -m http.server 4173
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Pages are hash-routed (`#bsearch`, `#backtrack`, …).

## Edit content

Page copy lives in `generate_content.py`. After you change it:

```bash
python3 generate_content.py
```
