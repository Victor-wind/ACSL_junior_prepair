# ACSL_junior_prepair

### ▶ [Try it online: victor-wind.github.io/ACSL_junior_prepair](https://victor-wind.github.io/ACSL_junior_prepair/docs/)

A LeetCode-style practice site for past **ACSL Intermediate Division** programming problems,
2015-16 through 2019-20 (43 problems). Write a Python `solve(data)` function in the browser,
**Run** it on the sample cases and **Submit** it against the official test data. Python runs
client-side with [Pyodide](https://pyodide.org), so there is no server and nothing to install.

Some official answer keys contain typos; where a case was corrected or left out, the problem's
description says so. Two problems (Passort, Strings) have no reference solution yet because their
official answers could not be reproduced from the written rules.

## Problems

| # | Problem | Contest | Difficulty | Cases | Solution |
|---|---------|---------|------------|-------|----------|
| 1 | Number Transformation | 2019-2020 Contest #1 | Easy | 10 | yes |
| 2 | Sameness | 2019-2020 Contest #2 | Hard | 10 | yes |
| 3 | Veitch | 2019-2020 Contest #3 | Medium | 15 | yes |
| 4 | Patolli | 2019-2020 Contest #4 | Hard | 10 | yes |
| 5 | Spot the Y | 2019-2020 Finals #1 | Medium | 11 | yes |
| 6 | Passort | 2019-2020 Finals #2 | Medium | 11 | not yet |
| 7 | Syllables | 2019-2020 Finals #3 | Medium | 13 | yes |
| 8 | Family Tree | 2019-2020 Finals #4 | Hard | 1 | yes |
| 9 | Digit Reassembly | 2018-2019 Contest #1 | Easy | 2 | yes |
| 10 | Diff | 2018-2019 Contest #2 | Medium | 10 | yes |
| 11 | Stretch | 2018-2019 Contest #3 | Hard | 8 | yes |
| 12 | Prefix Evaluation | 2018-2019 Contest #4 | Easy | 10 | yes |
| 13 | Patience | 2018-2019 Finals #1 | Medium | 13 | yes |
| 14 | Stretch (Finals) | 2018-2019 Finals #2 | Hard | 11 | yes |
| 15 | Time | 2018-2019 Finals #3 | Medium | 13 | yes |
| 16 | Digit Expression | 2018-2019 Finals #4 | Hard | 13 | yes |
| 17 | Pretty Print | 2018-2019 Finals #5 | Medium | 12 | yes |
| 18 | Ninety-Nine | 2017-2018 Contest #1 | Medium | 10 | yes |
| 19 | Enclosure | 2017-2018 Contest #2 | Hard | 10 | yes |
| 20 | Walk | 2017-2018 Contest #3 | Hard | 10 | yes |
| 21 | Duplicates | 2017-2018 Contest #4 | Medium | 2 | yes |
| 22 | Pattern | 2017-2018 Finals #1 | Medium | 9 | yes |
| 23 | Compressed Arrays | 2017-2018 Finals #2 | Medium | 10 | yes |
| 24 | Hexgrid Walks | 2017-2018 Finals #3 | Medium | 10 | yes |
| 25 | Fifteen Puzzle | 2017-2018 Finals #4 | Easy | 10 | yes |
| 26 | Look and Say | 2017-2018 Finals #5 | Easy | 10 | yes |
| 27 | Agram | 2016-2017 Contest #1 | Easy | 10 | yes |
| 28 | Ascending | 2016-2017 Contest #2 | Medium | 10 | yes |
| 29 | Lights Out | 2016-2017 Contest #3 | Easy | 10 | yes |
| 30 | Skyscraper | 2016-2017 Contest #4 | Easy | 10 | yes |
| 31 | Numbers | 2016-2017 Finals #1 | Medium | 2 | yes |
| 32 | Panels | 2016-2017 Finals #2 | Medium | 10 | yes |
| 33 | Puzzle | 2016-2017 Finals #3 | Hard | 9 | yes |
| 34 | Components | 2016-2017 Finals #4 | Medium | 10 | yes |
| 35 | Ascending Again | 2016-2017 Finals #5 | Hard | 10 | yes |
| 36 | Chmod | 2015-2016 Contest #1 | Easy | 10 | yes |
| 37 | Strings | 2015-2016 Contest #2 | Hard | 5 | not yet |
| 38 | ABC | 2015-2016 Contest #3 | Medium | 10 | yes |
| 39 | Reg Exp | 2015-2016 Contest #4 | Medium | 4 | yes |
| 40 | Booleo | 2015-2016 Finals #1 | Medium | 14 | yes |
| 41 | Binary Fractions | 2015-2016 Finals #2 | Medium | 10 | yes |
| 42 | Egyptian Multiplication | 2015-2016 Finals #3 | Easy | 20 | yes |
| 43 | Uuencode | 2015-2016 Finals #4 | Medium | 10 | yes |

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

Problems © American Computer Science League, reproduced for practice.
