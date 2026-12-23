"""Judge harness: runs a user's `solve(line)` against test inputs.

Used by the browser (Pyodide web worker) and by tools/verify.py, so both
judge exactly the same way.
"""
import io
import json
import linecache
import sys
import traceback

FILENAME = "solution.py"


def normalize(value):
    """Turn a return value into comparable text. Lists/tuples -> one item per line."""
    if isinstance(value, (list, tuple)):
        return "\n".join(normalize(v) for v in value)
    if value is None:
        return "None"
    return "\n".join(part.strip() for part in str(value).strip().splitlines())


def _user_traceback():
    etype, evalue, tb = sys.exc_info()
    frames = [f for f in traceback.extract_tb(tb) if f.filename == FILENAME]
    text = ""
    if frames:
        text = "Traceback (most recent call last):\n" + "".join(traceback.format_list(frames))
    return text + "".join(traceback.format_exception_only(etype, evalue))


def run(code, func_name, cases_json):
    """cases_json: JSON list of {"input": str, "output": str}. Returns JSON."""
    cases = json.loads(cases_json)
    linecache.cache[FILENAME] = (len(code), None, code.splitlines(True), FILENAME)
    old_out, old_err, old_in = sys.stdout, sys.stderr, sys.stdin
    results = []
    try:
        ns = {"__name__": "__solution__"}
        buf = io.StringIO()
        sys.stdout = sys.stderr = buf
        sys.stdin = io.StringIO("")
        try:
            exec(compile(code, FILENAME, "exec"), ns)
        except BaseException:
            return json.dumps({"fatal": "Compile / load error\n" + _user_traceback(),
                               "stdout": buf.getvalue()})
        func = ns.get(func_name)
        if not callable(func):
            return json.dumps({"fatal": f"Function `{func_name}` is not defined.",
                               "stdout": buf.getvalue()})
        for case in cases:
            buf = io.StringIO()
            sys.stdout = sys.stderr = buf
            entry = {"input": case["input"], "expected": case["output"]}
            try:
                got = normalize(func(case["input"]))
                entry["output"] = got
                entry["passed"] = got == normalize(case["output"])
            except BaseException:
                entry["error"] = _user_traceback()
                entry["passed"] = False
            entry["stdout"] = buf.getvalue()[:5000]
            results.append(entry)
    finally:
        sys.stdout, sys.stderr, sys.stdin = old_out, old_err, old_in
    return json.dumps({"results": results})
