# ACSL_junior_prepair

### ▶ [Try it online: victor-wind.github.io/ACSL_junior_prepair](https://victor-wind.github.io/ACSL_junior_prepair/docs/)

A LeetCode-style practice site for past **ACSL Junior Division** programming problems.
Write a Python `solve(line)` function in the browser, **Run** it on the sample cases and
**Submit** it against the official test data. Python runs client-side with
[Pyodide](https://pyodide.org), so there is no server and nothing to install.

## Problems

| # | Problem | Contest | Difficulty | Source |
|---|---------|---------|------------|--------|
| 1 | Number Transformation | 2019-20 #1 | Easy | `19-20.pdf` |
| 2 | String Stats | 2018-19 #2 | Easy | `18-19.pdf` |
| 3 | Duplicates | 2017-18 #4 | Medium | `17-18.pdf` |
| 4 | ACSL ABC | 2015-16 #3 | Medium | `15-16.pdf` |
| 5 | ACSL Scrabble | 2013-14 #1 | Easy | `Junior Division - ACSL 2013-14 Contest 1 …pdf` |
| 6 | Print Formatting | 2013-14 #2 | Medium | `Junior Division - ACSL 2013-14 Contest 2 …pdf` |
| 7 | ACSL Fanorona | 2013-14 #3 | Hard | `Junior Division - ACSL 2013-14 Contest 3 …pdf` |
| 8 | ACSL Numble | 2013-14 #4 | Medium | `Junior Division - ACSL 2013-14 Contest 4 …pdf` |

## Features

- Problem list with solved / attempted status (saved in your browser)
- CodeMirror Python editor; code is auto-saved per problem
- Run = samples, Submit = samples + official test data + extra tests
- Per-case input / output / expected / stdout, Python tracebacks, 10 s time limit
- Hints and a hidden reference solution for each problem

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
docs/harness.py    judge: calls solve(line) per case and compares output
docs/problems.js   problem data
docs/extra-tests.js  extra test cases beyond the official data
tools/verify.py    checks every reference solution with the same harness
```

Problems © American Computer Science League, reproduced for practice.
