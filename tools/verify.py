"""Check that every reference solution passes all cases, using the site's harness.

Usage:  python tools/verify.py      (needs Node.js to read docs/problems.js)
"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"

dump = subprocess.run(
    ["node", "-e",
     "global.window={}; require(process.argv[1]); require(process.argv[2]);"
     " console.log(JSON.stringify({problems: window.PROBLEMS, extra: window.EXTRA_TESTS}))",
     str(DOCS / "problems.js"), str(DOCS / "extra-tests.js")],
    capture_output=True, text=True, encoding="utf-8", check=True,
)
data = json.loads(dump.stdout)
problems, extra = data["problems"], data["extra"]

harness = {}
exec((DOCS / "harness.py").read_text(encoding="utf-8"), harness)

ok = True
for p in problems:
    cases = p["samples"] + p["tests"] + extra.get(p["id"], [])
    if not p.get("solution"):
        print(f"SKIP {p['id']}: no reference solution ({len(cases)} cases)")
        starter = json.loads(harness["run"](p["starter"], p["func"], json.dumps(cases)))
        if "fatal" in starter:
            print(f"FAIL {p['id']}: starter code does not load: {starter['fatal']}")
            ok = False
        continue
    res = json.loads(harness["run"](p["solution"], p["func"], json.dumps(cases)))
    if "fatal" in res:
        print(f"FAIL {p['id']}: {res['fatal']}")
        ok = False
        continue
    passed = sum(r["passed"] for r in res["results"])
    for r in res["results"]:
        if not r["passed"]:
            print(f"   {p['id']} input={r['input']!r} got={r.get('output', r.get('error'))!r} expected={r['expected']!r}")
    print(f"{'PASS' if passed == len(cases) else 'FAIL'} {p['id']}: solution {passed}/{len(cases)}")
    ok &= passed == len(cases)

    starter = json.loads(harness["run"](p["starter"], p["func"], json.dumps(cases)))
    if "fatal" in starter:
        print(f"FAIL {p['id']}: starter code does not load: {starter['fatal']}")
        ok = False

sys.exit(0 if ok else 1)
