(() => {
  "use strict";

  const PROBLEMS = window.PROBLEMS;
  const extraTests = (p) => (window.EXTRA_TESTS && window.EXTRA_TESTS[p.id]) || [];
  const TIME_LIMIT_MS = 10000;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- persistence ----------
  const store = {
    code: (id) => localStorage.getItem("acsl:code:" + id),
    setCode: (id, v) => localStorage.setItem("acsl:code:" + id, v),
    clearCode: (id) => localStorage.removeItem("acsl:code:" + id),
    status: (id) => localStorage.getItem("acsl:status:" + id),
    setStatus: (id, v) => {
      if (store.status(id) === "solved" && v !== "solved") return; // never downgrade
      localStorage.setItem("acsl:status:" + id, v);
    },
  };

  // ---------- Python runtime (Pyodide in a worker) ----------
  let worker = null;
  let ready = null; // promise resolved when the worker has loaded Python
  let pyReady = false;
  let nextId = 1;
  const waiting = new Map();

  function setRuntime(state, text) {
    $("runtime").querySelector(".dot").className = "dot " + state;
    $("runtime-text").textContent = text;
  }

  function startWorker() {
    setRuntime("loading", "Loading Python…");
    pyReady = false;
    updateButtons();
    worker = new Worker("worker.js");
    let markReady;
    ready = new Promise((r) => (markReady = r));
    worker.onmessage = (e) => {
      const msg = e.data;
      if (msg.type === "ready") {
        setRuntime("ok", "Python ready");
        pyReady = true;
        markReady();
        updateButtons();
      } else if (msg.type === "load-error") {
        setRuntime("err", "Python failed to load");
        console.error(msg.error);
      } else if (msg.type === "result" && waiting.has(msg.id)) {
        waiting.get(msg.id)(msg.data);
        waiting.delete(msg.id);
      }
    };
    worker.onerror = (e) => {
      setRuntime("err", "Python failed to load");
      console.error(e);
    };
  }

  async function judge(problem, code, cases) {
    await ready;
    const id = nextId++;
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        waiting.delete(id);
        worker.terminate();
        startWorker(); // a fresh interpreter for the next run
        resolve({ timeout: true });
      }, TIME_LIMIT_MS);
      waiting.set(id, (data) => {
        clearTimeout(timer);
        resolve(data);
      });
      worker.postMessage({ id, code, func: problem.func, cases });
    });
  }

  // ---------- routing ----------
  let current = null; // current problem
  let editor = null;
  let busy = false;

  function route() {
    const m = location.hash.match(/^#\/problems\/([\w-]+)/);
    const problem = m && PROBLEMS.find((p) => p.id === m[1]);
    if (problem) showProblem(problem);
    else showList();
  }

  // ---------- list view ----------
  function showList() {
    current = null;
    document.title = "ACSL Intermediate Practice";
    $("problem-view").hidden = true;
    $("list-view").hidden = false;
    let solved = 0;
    $("problem-rows").innerHTML = PROBLEMS.map((p, i) => {
      const st = store.status(p.id);
      if (st === "solved") solved++;
      const icon = st === "solved" ? '<span class="status-ok" title="Solved">✔</span>'
        : st === "attempted" ? '<span class="status-tried" title="Attempted">◔</span>' : "";
      return `<tr data-id="${p.id}">
        <td>${icon}</td>
        <td class="title">${i + 1}. ${esc(p.title)}</td>
        <td class="muted">${esc(p.contest)}</td>
        <td class="diff-${p.difficulty}">${p.difficulty}</td>
        <td>${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</td>
      </tr>`;
    }).join("");
    $("progress").innerHTML = `Solved <b>${solved}</b> / ${PROBLEMS.length}`;
  }

  $("problem-rows").addEventListener("click", (e) => {
    const row = e.target.closest("tr[data-id]");
    if (row) location.hash = "#/problems/" + row.dataset.id;
  });

  // ---------- problem view ----------
  let leftTab = "description";
  let solutionRevealed = false;

  function showProblem(problem) {
    current = problem;
    solutionRevealed = false;
    document.title = problem.title + " – ACSL Intermediate Practice";
    $("list-view").hidden = true;
    $("problem-view").hidden = false;
    setLeftTab("description");
    if (!editor) createEditor();
    editor.setValue(store.code(problem.id) ?? problem.starter);
    editor.clearHistory();
    editor.refresh();
    editor.focus();
    $("console-body").innerHTML = '<p class="muted">Run your code to see results here.</p>';
    updateButtons();
  }

  function setLeftTab(tab) {
    leftTab = tab;
    document.querySelectorAll("#left-tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    const p = current;
    const body = $("left-body");
    if (tab === "description") {
      const status = store.status(p.id);
      body.innerHTML = `
        <h2>${PROBLEMS.indexOf(p) + 1}. ${esc(p.title)}</h2>
        <div class="meta">
          <span class="pill diff-${p.difficulty}">${p.difficulty}</span>
          <span class="pill">${esc(p.contest)}</span>
          ${status === "solved" ? '<span class="pill status-ok">✔ Solved</span>' : ""}
          ${p.unverified ? '<span class="pill unverified" title="The official answers could not be reproduced from the statement">Unverified data</span>' : ""}
        </div>
        ${p.description}
        <h4>Examples</h4>
        ${p.samples.map((s, i) => `<div class="example"><b>Example ${i + 1}</b>
<b>Input:</b>  ${esc(JSON.stringify(s.input))}
<b>Output:</b> ${esc(s.output.includes("\n") ? "\n" + s.output : s.output)}</div>`).join("")}
        <p class="muted">Write <code>def ${p.func}(data: str)</code>. It is called once per test case; "On this site" above says what <code>data</code> holds.
        Return lists are compared one item per line. Use <code>print()</code> freely for debugging — it shows up as stdout.</p>
        <p class="muted"><b>Run</b> = ${p.samples.length} sample case(s). <b>Submit</b> = samples + ${p.tests.length} official test case(s)${extraTests(p).length ? ` + ${extraTests(p).length} extra case(s)` : ""}.</p>`;
    } else if (tab === "hints") {
      body.innerHTML = `<h2>Hints</h2>` + p.hints.map((h, i) =>
        `<details class="hint"><summary>Hint ${i + 1}</summary><div>${esc(h)}</div></details>`).join("");
    } else {
      if (!p.solution) {
        body.innerHTML = `<h2>Reference solution</h2><p class="muted">There is no reference solution for this problem yet:
          the official answers could not be reproduced from the written rules. See the notes at the end of the description.</p>`;
        body.scrollTop = 0;
        return;
      }
      body.innerHTML = solutionRevealed
        ? `<h2>Reference solution</h2><pre class="code-block cm-s-material-darker" id="sol-code"></pre>
           <button class="ghost" id="copy-sol">Load into editor</button>`
        : `<div class="spoiler"><p>Try solving it yourself first!</p>
           <button class="submit" id="reveal-sol">Show solution</button></div>`;
      if (solutionRevealed) {
        CodeMirror.runMode
          ? CodeMirror.runMode(p.solution, "python", $("sol-code"))
          : ($("sol-code").textContent = p.solution);
        $("copy-sol").onclick = () => {
          if (confirm("Replace your editor code with the reference solution?")) editor.setValue(p.solution);
        };
      } else {
        $("reveal-sol").onclick = () => { solutionRevealed = true; setLeftTab("solution"); };
      }
    }
    body.scrollTop = 0;
  }

  $("left-tabs").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tab]");
    if (b && current) setLeftTab(b.dataset.tab);
  });

  function createEditor() {
    editor = CodeMirror.fromTextArea($("editor"), {
      mode: "python",
      theme: "material-darker",
      lineNumbers: true,
      indentUnit: 4,
      tabSize: 4,
      matchBrackets: true,
      extraKeys: {
        Tab: (cm) => (cm.somethingSelected() ? cm.indentSelection("add") : cm.replaceSelection("    ", "end")),
        "Shift-Tab": (cm) => cm.indentSelection("subtract"),
        "Ctrl-Enter": () => runCases(false),
        "Cmd-Enter": () => runCases(false),
        "Shift-Ctrl-Enter": () => runCases(true),
        "Shift-Cmd-Enter": () => runCases(true),
      },
    });
    editor.on("change", () => current && store.setCode(current.id, editor.getValue()));
  }

  $("reset-btn").onclick = () => {
    if (current && confirm("Reset to the starter code? Your current code will be lost.")) {
      store.clearCode(current.id);
      editor.setValue(current.starter);
    }
  };

  function updateButtons() {
    const disabled = busy || !pyReady;
    $("run-btn").disabled = disabled;
    $("submit-btn").disabled = disabled;
  }

  $("run-btn").onclick = () => runCases(false);
  $("submit-btn").onclick = () => runCases(true);

  // ---------- judging ----------
  async function runCases(submit) {
    if (!current || busy || !pyReady) return;
    const problem = current;
    const cases = submit ? [...problem.samples, ...problem.tests, ...extraTests(problem)] : problem.samples;
    busy = true;
    updateButtons();
    $("console-body").innerHTML = `<p><span class="spinner"></span>${submit ? "Judging" : "Running"}…</p>`;
    const started = performance.now();
    const data = await judge(problem, editor.getValue(), cases);
    const ms = Math.round(performance.now() - started);
    busy = false;
    updateButtons();
    if (current !== problem) return;
    renderResult(problem, data, submit, ms);
  }

  function renderResult(problem, data, submit, ms) {
    const out = $("console-body");
    if (data.timeout) {
      store.setStatus(problem.id, "attempted");
      out.innerHTML = `<p class="verdict bad">Time Limit Exceeded</p>
        <p class="verdict-sub">Your code ran longer than ${TIME_LIMIT_MS / 1000}s — is there an infinite loop?</p>`;
      return;
    }
    if (data.fatal) {
      store.setStatus(problem.id, "attempted");
      out.innerHTML = `<p class="verdict bad">${data.fatal.startsWith("Compile") ? "Compile Error" : "Runtime Error"}</p>
        <div class="field"><pre class="err">${esc(data.fatal)}</pre></div>
        ${data.stdout ? `<div class="field"><label>Stdout</label><pre>${esc(data.stdout)}</pre></div>` : ""}`;
      return;
    }
    const results = data.results;
    const passed = results.filter((r) => r.passed).length;
    const all = passed === results.length;
    const anyError = results.some((r) => r.error);
    if (submit) store.setStatus(problem.id, all ? "solved" : "attempted");
    if (submit && all && leftTab === "description") setLeftTab("description");

    const title = all ? "Accepted" : anyError ? "Runtime Error" : "Wrong Answer";
    const nSamples = problem.samples.length;
    const nOfficial = nSamples + problem.tests.length;
    const label = (i) => (i < nSamples ? `Case ${i + 1}` : i < nOfficial ? `Test ${i - nSamples + 1}` : `Extra ${i - nOfficial + 1}`);
    const firstFail = results.findIndex((r) => !r.passed);

    out.innerHTML = `
      <p class="verdict ${all ? "ok" : "bad"}">${title}</p>
      <p class="verdict-sub">${passed} / ${results.length} test cases passed · ${ms} ms${submit ? " · submission" : ""}</p>
      <div class="case-tabs">${results.map((r, i) =>
        `<button data-i="${i}" class="${r.passed ? "pass" : "fail"}">${label(i)}</button>`).join("")}</div>
      <div id="case-detail"></div>`;

    const show = (i) => {
      out.querySelectorAll(".case-tabs button").forEach((b) => b.classList.toggle("active", +b.dataset.i === i));
      const r = results[i];
      $("case-detail").innerHTML = `
        <div class="field"><label>Input</label><pre>${esc(r.input)}</pre></div>
        ${r.error
          ? `<div class="field"><label>Error</label><pre class="err">${esc(r.error)}</pre></div>`
          : `<div class="field"><label>Output</label><pre class="${r.passed ? "" : "diff-bad"}">${esc(r.output)}</pre></div>`}
        <div class="field"><label>Expected</label><pre>${esc(r.expected)}</pre></div>
        ${r.stdout ? `<div class="field"><label>Stdout</label><pre>${esc(r.stdout)}</pre></div>` : ""}`;
    };
    out.querySelector(".case-tabs").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]");
      if (b) show(+b.dataset.i);
    });
    show(firstFail === -1 ? 0 : firstFail);
  }

  // ---------- resizable split ----------
  (() => {
    const split = $("splitter");
    const left = document.querySelector(".pane.left");
    split.addEventListener("mousedown", (e) => {
      e.preventDefault();
      split.classList.add("drag");
      const total = $("problem-view").clientWidth;
      const move = (ev) => {
        const pct = Math.min(75, Math.max(20, ((ev.clientX - 8) / total) * 100));
        left.style.flexBasis = pct + "%";
        editor && editor.refresh();
      };
      const up = () => {
        split.classList.remove("drag");
        document.removeEventListener("mousemove", move);
        document.removeEventListener("mouseup", up);
      };
      document.addEventListener("mousemove", move);
      document.addEventListener("mouseup", up);
    });
  })();

  window.addEventListener("hashchange", route);
  startWorker();
  route();
})();
