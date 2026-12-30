# Coding Practice

### ▶ [Try it online](https://victor-wind.github.io/ACSL_junior_prepair/docs/)

A LeetCode-style practice site for past **Intermediate Division** contest programming problems,
2015-16 through 2019-20 (43 problems). Write a Python `solve(data)` function in the browser,
**Run** it on the sample cases and **Submit** it against the official test data. Python runs
client-side with [Pyodide](https://pyodide.org), so there is no server and nothing to install.

Some official answer keys contain typos; where a case was corrected or left out, the problem's
description says so. Two problems (Passort, Strings) have no reference solution yet because their
official answers could not be reproduced from the written rules.

## Problems

| # | Problem | Difficulty | Cases | Solution |
|---|---------|------------|-------|----------|
| 1 | Number Transformation | Easy | 10 | yes |
| 2 | Sameness | Hard | 10 | yes |
| 3 | Veitch | Medium | 15 | yes |
| 4 | Patolli | Hard | 10 | yes |
| 5 | Spot the Y | Medium | 11 | yes |
| 6 | Passort | Medium | 11 | not yet |
| 7 | Syllables | Medium | 13 | yes |
| 8 | Family Tree | Hard | 1 | yes |
| 9 | Digit Reassembly | Easy | 2 | yes |
| 10 | Diff | Medium | 10 | yes |
| 11 | Stretch | Hard | 8 | yes |
| 12 | Prefix Evaluation | Easy | 10 | yes |
| 13 | Patience | Medium | 13 | yes |
| 14 | Stretch (Finals) | Hard | 11 | yes |
| 15 | Time | Medium | 13 | yes |
| 16 | Digit Expression | Hard | 13 | yes |
| 17 | Pretty Print | Medium | 12 | yes |
| 18 | Ninety-Nine | Medium | 10 | yes |
| 19 | Enclosure | Hard | 10 | yes |
| 20 | Walk | Hard | 10 | yes |
| 21 | Duplicates | Medium | 2 | yes |
| 22 | Pattern | Medium | 9 | yes |
| 23 | Compressed Arrays | Medium | 10 | yes |
| 24 | Hexgrid Walks | Medium | 10 | yes |
| 25 | Fifteen Puzzle | Easy | 10 | yes |
| 26 | Look and Say | Easy | 10 | yes |
| 27 | Agram | Easy | 10 | yes |
| 28 | Ascending | Medium | 10 | yes |
| 29 | Lights Out | Easy | 10 | yes |
| 30 | Skyscraper | Easy | 10 | yes |
| 31 | Numbers | Medium | 2 | yes |
| 32 | Panels | Medium | 10 | yes |
| 33 | Puzzle | Hard | 9 | yes |
| 34 | Components | Medium | 10 | yes |
| 35 | Ascending Again | Hard | 10 | yes |
| 36 | Chmod | Easy | 10 | yes |
| 37 | Strings | Hard | 5 | not yet |
| 38 | ABC | Medium | 10 | yes |
| 39 | Reg Exp | Medium | 4 | yes |
| 40 | Booleo | Medium | 14 | yes |
| 41 | Binary Fractions | Medium | 10 | yes |
| 42 | Egyptian Multiplication | Easy | 20 | yes |
| 43 | Uuencode | Medium | 10 | yes |

## Features

- Problem list with solved / attempted status (saved in your browser)
- CodeMirror Python editor; code is auto-saved per problem
- Run = samples, Submit = samples + official test data
- Per-case input / output / expected / stdout, Python tracebacks, 10 s time limit
- Hints for every problem and a hidden reference solution for 41 of the 43

## Run locally

The page uses a Web Worker, so it must be served over HTTP (not opened as a file):

```sh
python -m http.server -d docs 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / `/docs`.

## Adding a problem

Add an entry to `docs/problems.js` (statement, starter code, `samples`, `tests`, hints,
`solution`), optionally add extra cases to `docs/extra-tests.js`, then check that the reference solution passes:

```sh
python tools/verify.py   # needs Node.js
```

## Layout

```
docs/index.html    page shell
docs/app.js        UI, routing, judging
docs/worker.js     loads Pyodide in a Web Worker
docs/harness.py    judge: calls solve(data) per case and compares output
docs/problems.js   problem data (statements, cases, hints, solutions)
docs/img/          pictures used in the statements
docs/extra-tests.js  extra test cases beyond the official data
tools/verify.py    checks every reference solution with the same harness
```

Problems reproduced for practice.
