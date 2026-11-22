/* Shared pieces of the quizzes in simulations/quizzes/: the folding
   settings card, the progress bar, folding a checked step, and
   reporting the page's height to the site viewer. Each quiz still owns
   its questions, marking and rounds; this file only knows about the
   markup described in assets/css/quiz.css. */
(function(){
  const $ = id => document.getElementById(id);

  function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ---------- Settings ----------
     Expects #setupSummary, #setupToggle, #setupBody, #setupNote and
     #newRoundBtn. A change made before any answer has been given starts
     a new round straight away, since there's nothing to lose; a change
     made partway through waits for the next round, so a stray tap never
     throws away the answers given so far.

       summary     returns the summary line's HTML
       inProgress  true once the current round has an answer in it
       newRound    starts a round with the current settings */
  function setup(opts) {
    const summary = $("setupSummary"), toggle = $("setupToggle"),
          body = $("setupBody"), note = $("setupNote");
    function open(v) {
      body.hidden = !v;
      toggle.setAttribute("aria-expanded", String(v));
    }
    toggle.addEventListener("click", () => open(body.hidden));
    $("newRoundBtn").addEventListener("click", () => opts.newRound());
    const ctl = {
      open,
      // Call at the start of every round.
      reset() {
        note.hidden = true;
        summary.innerHTML = opts.summary();
      },
      // Call after any setting changes.
      changed() {
        summary.innerHTML = opts.summary();
        if (opts.inProgress()) note.hidden = false;
        else opts.newRound();
      }
    };
    return ctl;
  }

  /* ---------- Progress ----------
     One segment per question, coloured by how it went: right, part
     (some of the marks) or wrong. */
  function progress(box) {
    let segs = [];
    return {
      reset(n) {
        box.innerHTML = "<span></span>".repeat(n);
        segs = Array.from(box.children);
      },
      current(i) { if (segs[i]) segs[i].className = "current"; },
      set(i, state) { segs[i].className = state; }
    };
  }

  /* ---------- Steps ----------
     Folds a checked step down to a one-line summary that opens again
     to show its feedback. `valueHtml` is what the line shows on the
     right: the answer, or for a wrong one, the student's answer struck
     through and then the answer. */
  function foldStep(box, labelHtml, valueHtml) {
    let sum = box.querySelector(".step-sum");
    if (!sum) {
      sum = document.createElement("button");
      sum.type = "button";
      sum.className = "step-sum";
      sum.setAttribute("aria-expanded", "false");
      sum.addEventListener("click", () => {
        const v = !box.classList.contains("open");
        box.classList.toggle("open", v);
        sum.setAttribute("aria-expanded", String(v));
      });
      box.insertBefore(sum, box.firstChild);
    }
    const n = box.querySelector(".step-label .n");
    sum.innerHTML = (n ? n.outerHTML : "") + "<span>" + labelHtml + "</span>" +
      '<span class="val">' + valueHtml + "</span>";
    box.classList.add("folded");
  }

  /* ---------- Calculator ----------
     A four-function calculator with brackets, opened by `btn` into
     `box`. The sum can be typed or tapped in; its value shows as it is
     typed, and "Use in answer" copies it into the answer box last
     used in `form` (or the first one still open). The sum is read by a
     small parser rather than eval(), so only numbers, + - × ÷ and
     brackets mean anything. */
  function evaluate(src) {
    const s = src.replace(/\s+/g, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-");
    let i = 0;
    function expr() {
      let v = term();
      while (s[i] === "+" || s[i] === "-") v = s[i++] === "+" ? v + term() : v - term();
      return v;
    }
    function term() {
      let v = factor();
      while (s[i] === "*" || s[i] === "/") v = s[i++] === "*" ? v * factor() : v / factor();
      return v;
    }
    function factor() {
      if (s[i] === "+" || s[i] === "-") return s[i++] === "-" ? -factor() : factor();
      if (s[i] === "(") {
        i++;
        const v = expr();
        if (s[i] === ")") i++;   // a bracket left open is closed at the end
        return v;
      }
      const m = /^(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i.exec(s.slice(i));
      if (!m) throw 0;
      i += m[0].length;
      return Number(m[0]);
    }
    try {
      if (!s) return null;
      const v = expr();
      return i === s.length && isFinite(v) ? v : null;
    } catch (e) { return null; }
  }

  // Ten significant figures, which hides binary noise such as
  // 0.1 + 0.2 = 0.30000000000000004.
  const calcText = v => String(Number(v.toPrecision(10)));

  function calculator(btn, box, form) {
    const KEYS = [
      ["C", "clear"], ["(", "("], [")", ")"], ["÷", "÷"],
      ["7", "7"], ["8", "8"], ["9", "9"], ["×", "×"],
      ["4", "4"], ["5", "5"], ["6", "6"], ["−", "−"],
      ["1", "1"], ["2", "2"], ["3", "3"], ["+", "+"],
      ["0", "0"], [".", "."], ["⌫", "back"], ["=", "equals"]
    ];
    box.innerHTML =
      '<div class="calc-screen">' +
        '<input type="text" class="calc-in" aria-label="Calculation" inputmode="none" autocomplete="off" spellcheck="false">' +
        '<div class="calc-out" aria-live="polite"></div>' +
      "</div>" +
      '<div class="calc-keys">' + KEYS.map(([label, key]) =>
        '<button type="button" data-key="' + key + '"' +
          (key === "back" ? ' aria-label="Delete"' : key === "clear" ? ' aria-label="Clear"' : "") +
          (/^[+−×÷]$/.test(key) ? ' class="op"' : key === "equals" ? ' class="eq"' : "") + ">" + label + "</button>").join("") +
      "</div>" +
      '<button type="button" class="calc-use">Use in answer</button>';
    const input = box.querySelector(".calc-in"), out = box.querySelector(".calc-out"),
          use = box.querySelector(".calc-use");

    let target = null;
    form.addEventListener("focusin", e => { if (e.target.tagName === "INPUT") target = e.target; });
    const answerBox = () => target && !target.disabled && document.contains(target) ? target
      : form.querySelector("input:not([disabled])");

    function show() {
      const v = evaluate(input.value);
      out.textContent = v === null ? "" : "= " + calcText(v);
      use.disabled = v === null || !answerBox();
    }
    function equals() {
      const v = evaluate(input.value);
      if (v !== null) input.value = calcText(v);
      show();
    }
    // Typed or tapped, a key goes in where the cursor is.
    function type(t) {
      const a = input.selectionStart, b = input.selectionEnd;
      input.value = input.value.slice(0, a) + t + input.value.slice(b);
      input.setSelectionRange(a + t.length, a + t.length);
    }

    box.querySelector(".calc-keys").addEventListener("click", e => {
      const k = e.target.closest("button");
      if (!k) return;
      const key = k.dataset.key;
      if (key === "clear") input.value = "";
      else if (key === "back") {
        const a = input.selectionStart, b = input.selectionEnd;
        if (a !== b) type("");
        else if (a > 0) { input.value = input.value.slice(0, a - 1) + input.value.slice(a); input.setSelectionRange(a - 1, a - 1); }
      }
      else if (key === "equals") { equals(); return; }
      else type(key);
      show();
    });
    input.addEventListener("input", show);
    input.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === "=") { e.preventDefault(); equals(); }
      else if (e.key === "*") { e.preventDefault(); type("×"); show(); }
      else if (e.key === "/") { e.preventDefault(); type("÷"); show(); }
      else if (e.key === "-") { e.preventDefault(); type("−"); show(); }
      else if (e.key === "Escape") { e.preventDefault(); open(false); btn.focus(); }
    });
    use.addEventListener("click", () => {
      const v = evaluate(input.value), to = answerBox();
      if (v === null || !to) return;
      to.value = calcText(v);
      to.dispatchEvent(new Event("input", { bubbles: true }));
      to.focus();
    });

    function open(v) {
      box.hidden = !v;
      btn.setAttribute("aria-expanded", String(v));
      btn.classList.toggle("active", v);
      if (v) { show(); input.focus({ preventScroll: true }); }
    }
    btn.addEventListener("click", () => open(box.hidden));
    return {
      // A step being checked can close the answer box "Use in answer" fills.
      refresh: show,
      // A new step or question starts from an empty calculator.
      clear() { input.value = ""; show(); }
    };
  }

  /* ---------- Embedding ----------
     Opened on its own, the page has theme.js's toggle button fixed in
     the bottom corner, which needs room below the last card. */
  if (window.self === window.top) document.documentElement.classList.add("standalone");
  function reportHeight() {
    window.parent.postMessage({ type:"simHeight", height: document.body.scrollHeight }, "*");
  }
  new ResizeObserver(reportHeight).observe(document.body);
  setInterval(reportHeight, 800);

  window.Quiz = { esc, shuffle, setup, progress, foldStep, calculator };
})();
