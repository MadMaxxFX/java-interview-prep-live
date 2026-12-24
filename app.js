// Java Interview Prep — rendering & interaction logic
(function () {
  const content = document.getElementById("content");
  const toc = document.getElementById("toc");
  const search = document.getElementById("search");
  const pills = document.getElementById("filter-pills");
  const progressFill = document.getElementById("progress-fill");
  const progressText = document.getElementById("progress-text");

  const sections = (window.SECTIONS || []).slice().sort((a, b) => parseInt(a.title) - parseInt(b.title));
  const STORE_KEY = "javaInterviewPrep.mastered.v1";
  let mastered = new Set();
  try { mastered = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || "[]")); } catch (e) {}
  let filter = "all";
  let query = "";

  function save() { localStorage.setItem(STORE_KEY, JSON.stringify([...mastered])); }

  function uid(t, i) { return t.id + "-" + i; }

  function render() {
    content.innerHTML = "";
    toc.innerHTML = "";
    let total = 0, shown = 0;

    sections.forEach((t) => {
      const secEl = document.createElement("section");
      secEl.className = "topic";
      secEl.id = t.id;

      const header = document.createElement("div");
      header.className = "topic-header";
      header.innerHTML = "<h2>" + t.title + "</h2>" +
        (t.tag ? '<span class="topic-tag">' + t.tag + "</span>" : "");
      secEl.appendChild(header);

      const list = document.createElement("div");
      list.className = "qlist";
      let secShown = 0;

      t.questions.forEach((q, i) => {
        total++;
        const id = uid(t, i);
        const haystack = (q.q + " " + q.a.replace(/<[^>]+>/g, " ")).toLowerCase();
        const matches = !query || haystack.includes(query);
        const isDone = mastered.has(id);
        const matchesFilter = filter === "all" || (filter === "done" && isDone) || (filter === "todo" && !isDone);
        if (!matches || !matchesFilter) return;
        secShown++; shown++;

        const card = document.createElement("div");
        card.className = "qcard" + (isDone ? " done" : "");
        card.dataset.id = id;

        const head = document.createElement("div");
        head.className = "qhead";
        head.innerHTML =
          '<span class="qnum">' + q.n + "</span>" +
          '<span class="qtitle">' + q.q + (q.hot ? '<span class="hot">MUST-PREP</span>' : "") + "</span>" +
          '<span class="qarrow">▶</span>';
        head.addEventListener("click", () => card.classList.toggle("open"));

        const body = document.createElement("div");
        body.className = "qbody";
        body.innerHTML = q.a +
          '<button class="mark-btn' + (isDone ? " marked" : "") + '">' +
          (isDone ? "✓ Mastered" : "Mark as mastered") + "</button>";

        body.querySelector(".mark-btn").addEventListener("click", (e) => {
          e.stopPropagation();
          if (mastered.has(id)) { mastered.delete(id); card.classList.remove("done"); }
          else { mastered.add(id); card.classList.add("done"); }
          save();
          updateProgress();
          const btn = e.currentTarget;
          const isNowDone = mastered.has(id);
          btn.classList.toggle("marked", isNowDone);
          btn.textContent = isNowDone ? "✓ Mastered" : "Mark as mastered";
          if (filter !== "all") render();
        });

        card.appendChild(head);
        card.appendChild(body);
        list.appendChild(card);
      });

      if (secShown > 0) {
        const count = document.createElement("span");
        count.className = "topic-count";
        count.textContent = secShown + " question" + (secShown > 1 ? "s" : "");
        header.appendChild(count);
        secEl.appendChild(list);
        content.appendChild(secEl);

        const a = document.createElement("a");
        a.href = "#" + t.id;
        a.textContent = t.short;
        toc.appendChild(a);
      }
    });

    document.getElementById("q-count") && (document.getElementById("q-count").textContent = total);
    if (shown === 0) {
      content.innerHTML = '<div class="no-results">😕 No questions match your search. Try a different keyword.</div>';
    }
    updateProgress();
  }

  function updateProgress() {
    let total = 0;
    sections.forEach((t) => (total += t.questions.length));
    const done = mastered.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    progressFill.style.width = pct + "%";
    progressText.textContent = pct + "% mastered (" + done + "/" + total + ")";
  }

  search.addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); render(); });
  pills.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    pills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  });

  render();
})();