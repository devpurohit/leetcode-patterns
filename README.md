# DSA pattern cheatsheet

High-signal LeetCode / DSA interview notes: mental models, loop invariants, and micro-templates. Static site, no build step.

Live: [https://devpurohit.github.io/leetcode-patterns/](https://devpurohit.github.io/leetcode-patterns/)

## Local

```bash
python3 -m http.server 4173
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Patterns are hash-routed (`#backtrack`, `#bsearch`, …).

## Edit content

Page copy lives in `generate_content.py`. Regenerate `content.js` with:

```bash
python3 generate_content.py
```
