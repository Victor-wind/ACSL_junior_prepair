// Runs Python in a Web Worker via Pyodide so the page stays responsive
// and runaway code can be stopped by terminating the worker.
importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");

const ready = (async () => {
  const pyodide = await loadPyodide();
  const src = await (await fetch("harness.py")).text();
  pyodide.runPython(src);
  return pyodide;
})();

ready.then(
  () => postMessage({ type: "ready" }),
  (err) => postMessage({ type: "load-error", error: String(err) })
);

onmessage = async (e) => {
  const { id, code, func, cases } = e.data;
  try {
    const pyodide = await ready;
    const run = pyodide.globals.get("run");
    const out = run(code, func, JSON.stringify(cases));
    run.destroy();
    postMessage({ type: "result", id, data: JSON.parse(out) });
  } catch (err) {
    postMessage({ type: "result", id, data: { fatal: String(err) } });
  }
};
