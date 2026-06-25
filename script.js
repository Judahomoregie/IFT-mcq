/* ============================================================
   COMP ARCH MCQ — app logic
   Progress is stored in this browser's localStorage so it
   survives reloads. Nothing is sent anywhere.
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "cao_mcq_progress_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const SET_SIZE = 50; // how many questions each visitor sees per random set

  /* ---------- random subset picker ----------
     Every page load (and every "NEW RANDOM SET" click) draws a fresh,
     shuffled set of SET_SIZE question ids out of the full QUESTIONS bank,
     so different people opening the same page see a different mix. */
  function pickRandomSet() {
    const ids = QUESTIONS.map(q => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return ids.slice(0, Math.min(SET_SIZE, ids.length));
  }

  let order = pickRandomSet(); // current display order (array of ids) — a random subset

  /* ---------- progress persistence ---------- */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      /* ignore storage errors (e.g. private browsing) */
    }
  }

  let progress = loadProgress(); // { [questionId]: selectedOptionIndex }

  /* ---------- DOM refs ---------- */
  const listEl = document.getElementById("quiz-list");
  const searchEl = document.getElementById("search");
  const categoryEl = document.getElementById("category");
  const statusEl = document.getElementById("filter-status");
  const resultCountEl = document.getElementById("result-count");
  const noResultsEl = document.getElementById("no-results");
  const resetBtn = document.getElementById("reset-btn");
  const shuffleBtn = document.getElementById("shuffle-btn");

  const statTotal = document.getElementById("stat-total");
  const statAnswered = document.getElementById("stat-answered");
  const statCorrect = document.getElementById("stat-correct");
  const statScore = document.getElementById("stat-score");

  const byId = new Map(QUESTIONS.map(q => [q.id, q]));

  /* ---------- populate category filter ---------- */
  function initCategoryOptions() {
    const cats = [...new Set(QUESTIONS.map(q => q.category))];
    cats.forEach(cat => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categoryEl.appendChild(opt);
    });
  }

  /* ---------- hex address label, ties question numbering to memory addressing ---------- */
  function hexAddr(id) {
    return "0x" + id.toString(16).toUpperCase().padStart(2, "0");
  }

  /* ---------- build a single question card ---------- */
  function buildCard(q) {
    const card = document.createElement("article");
    card.className = "q-card";
    card.dataset.id = q.id;

    const head = document.createElement("div");
    head.className = "q-card__head";

    const addr = document.createElement("span");
    addr.className = "q-addr";
    addr.textContent = hexAddr(q.id);

    const h3 = document.createElement("h3");
    h3.textContent = q.q;

    const tag = document.createElement("span");
    tag.className = "q-tag";
    tag.textContent = q.category;

    head.appendChild(addr);
    head.appendChild(h3);
    head.appendChild(tag);
    card.appendChild(head);

    const list = document.createElement("ul");
    list.className = "q-options";

    const selected = progress[q.id];
    const answered = selected !== undefined;

    q.options.forEach((optText, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-option";

      const letter = document.createElement("span");
      letter.className = "q-option__letter";
      letter.textContent = LETTERS[idx] + ".";

      const span = document.createElement("span");
      span.textContent = optText;

      btn.appendChild(letter);
      btn.appendChild(span);

      if (answered) {
        btn.disabled = true;
        if (idx === q.answer) btn.classList.add("is-correct");
        else if (idx === selected) btn.classList.add("is-wrong");
        else btn.classList.add("is-dim");
      }

      btn.addEventListener("click", () => handleAnswer(q, idx, card));

      li.appendChild(btn);
      list.appendChild(li);
    });

    card.appendChild(list);

    const feedback = document.createElement("p");
    feedback.className = "q-feedback";
    if (answered) {
      if (selected === q.answer) {
        feedback.textContent = "✓ Correct.";
        feedback.classList.add("good");
      } else {
        feedback.textContent = "✗ Correct answer: " + LETTERS[q.answer] + ". " + q.options[q.answer];
        feedback.classList.add("bad");
      }
    }
    card.appendChild(feedback);

    return card;
  }

  function handleAnswer(q, chosenIdx, cardEl) {
    if (progress[q.id] !== undefined) return; // already answered
    progress[q.id] = chosenIdx;
    saveProgress(progress);
    render(); // re-render to reflect new state + updated stats
  }

  /* ---------- filtering ---------- */
  function getFilteredQuestions() {
    const term = searchEl.value.trim().toLowerCase();
    const cat = categoryEl.value;
    const status = statusEl.value;

    return order
      .map(id => byId.get(id))
      .filter(q => {
        if (cat !== "all" && q.category !== cat) return false;

        if (term) {
          const haystack = (q.q + " " + q.options.join(" ") + " " + q.category).toLowerCase();
          if (!haystack.includes(term)) return false;
        }

        const sel = progress[q.id];
        if (status === "unanswered" && sel !== undefined) return false;
        if (status === "correct" && sel !== q.answer) return false;
        if (status === "wrong" && (sel === undefined || sel === q.answer)) return false;

        return true;
      });
  }

  /* ---------- stats ---------- */
  function updateStats() {
    const answeredIds = Object.keys(progress);
    const answeredCount = answeredIds.length;
    const correctCount = answeredIds.filter(id => progress[id] === byId.get(Number(id)).answer).length;
    const score = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;

    statTotal.textContent = order.length;
    statAnswered.textContent = answeredCount;
    statCorrect.textContent = correctCount;
    statScore.textContent = score + "%";
  }

  /* ---------- main render ---------- */
  function render() {
    const filtered = getFilteredQuestions();

    listEl.innerHTML = "";
    if (filtered.length === 0) {
      noResultsEl.hidden = false;
    } else {
      noResultsEl.hidden = true;
      filtered.forEach(q => listEl.appendChild(buildCard(q)));
    }

    resultCountEl.textContent = `Showing ${filtered.length} of ${order.length} questions in this set`;
    updateStats();
  }

  /* ---------- new random set ---------- */
  function shuffleOrder() {
    order = pickRandomSet();
    render();
  }

  /* ---------- reset ---------- */
  function resetProgress() {
    if (!confirm("Clear all saved answers and scores? This cannot be undone.")) return;
    progress = {};
    saveProgress(progress);
    render();
  }

  /* ---------- wire up events ---------- */
  searchEl.addEventListener("input", render);
  categoryEl.addEventListener("change", render);
  statusEl.addEventListener("change", render);
  shuffleBtn.addEventListener("click", shuffleOrder);
  resetBtn.addEventListener("click", resetProgress);

  /* ---------- init ---------- */
  initCategoryOptions();
  render();
})();
