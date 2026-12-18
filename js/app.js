/* CSE306 Computer Networks — Shared Offline Application Logic (No fetch, file:// safe) */

(function () {
  "use strict";

  const THEME_KEY = "cse306_theme";
  const PROGRESS_KEY = "cse306_progress";
  const SIDEBAR_KEY = "cse306_sidebar_collapsed";

  const unitsMap = window.CSE306_UNITS || {};
  const unitNumbers = [1, 2, 3, 4, 5, 6];

  function safeReadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore private mode / storage quota */
    }
  }

  function safeReadStr(key, fallback) {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteStr(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {
      /* ignore */
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripHTML(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
  }

  function getProgress() {
    return safeReadJSON(PROGRESS_KEY, {});
  }

  function setTopicDone(topicId, isDone) {
    const prog = getProgress();
    if (isDone) {
      prog[topicId] = true;
    } else {
      delete prog[topicId];
    }
    safeWriteJSON(PROGRESS_KEY, prog);
  }

  function getPreferredTheme() {
    const saved = safeReadStr(THEME_KEY, null);
    if (saved === "dark" || saved === "light") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.innerHTML = isDark ? "☀ Light" : "🌙 Dark";
      btn.title = isDark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  function renderHeader(currentPage) {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    const isUnitPage = typeof currentPage === "number";
    const homeActive = currentPage === "home" ? ' aria-current="page"' : "";
    const navLinks = [
      `<a class="nav-link" href="index.html"${homeActive}>Overview</a>`
    ];

    for (const n of unitNumbers) {
      const u = unitsMap[n];
      const readyClass = u && u.ready ? " is-ready" : "";
      const activeAttr = currentPage === n ? ' aria-current="page"' : "";
      navLinks.push(
        `<a class="nav-link${readyClass}" href="unit${n}.html"${activeAttr}><span class="nav-dot" aria-hidden="true"></span>Unit ${n}</a>`
      );
    }

    const sidebarBtns = isUnitPage
      ? `
        <button type="button" class="icon-btn desktop-sidebar-btn" id="desktopSidebarToggle" aria-expanded="true" aria-controls="rightSidebar">
          Hide Topics
        </button>
        <button type="button" class="icon-btn mobile-drawer-btn" id="mobileDrawerToggle" aria-expanded="false" aria-controls="rightSidebar">
          ☰ Topics
        </button>
      `
      : "";

    header.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="index.html">
          <span class="brand-badge">CSE306</span>
          <span>Computer Networks</span>
        </a>
        <nav class="unit-nav" aria-label="Course Units">
          ${navLinks.join("")}
        </nav>
        <div class="header-actions">
          <div class="search-wrap" role="search">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="M20 20l-3.5-3.5"></path>
            </svg>
            <input type="search" id="globalSearchInput" class="search-input" placeholder="Search all units..." aria-label="Search topics across all units" autocomplete="off" />
            <span class="search-kbd" aria-hidden="true">/</span>
            <div id="globalSearchResults" class="search-results" role="region" aria-label="Search results" hidden></div>
          </div>
          <button type="button" class="icon-btn" id="themeToggleBtn" aria-pressed="false">🌙 Dark</button>
          ${sidebarBtns}
        </div>
      </div>
    `;

    applyTheme(getPreferredTheme());
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      safeWriteStr(THEME_KEY, next);
      applyTheme(next);
    });

    setupSearch(currentPage);
  }

  function topicToSearchText(topic) {
    const parts = [
      topic.title,
      topic.sectionLabel,
      topic.sources,
      topic.definition,
      ...(topic.steps || []),
      topic.example || "",
      topic.aiExpansion ? topic.aiExpansion.html : "",
      ...(topic.keyPoints || [])
    ];
    for (const num of topic.numericals || []) {
      parts.push(num.question, num.solution);
    }
    for (const tbl of topic.tables || []) {
      parts.push(tbl.title, ...(tbl.headers || []), ...(tbl.rows || []).flat());
    }
    for (const qa of topic.examQuestions || []) {
      parts.push(qa.q, qa.a);
    }
    return stripHTML(parts.join(" "));
  }

  function highlightMatch(text, query) {
    const safeText = escapeHTML(text);
    const safeQ = escapeHTML(query).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!safeQ) return safeText;
    return safeText.replace(new RegExp(`(${safeQ})`, "gi"), "<mark>$1</mark>");
  }

  function buildSnippet(haystack, query) {
    const idx = haystack.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return escapeHTML(haystack.slice(0, 120)) + (haystack.length > 120 ? "..." : "");
    const start = Math.max(0, idx - 42);
    const end = Math.min(haystack.length, idx + query.length + 78);
    const prefix = start > 0 ? "..." : "";
    const suffix = end < haystack.length ? "..." : "";
    return prefix + highlightMatch(haystack.slice(start, end), query) + suffix;
  }

  function setupSearch(currentPage) {
    const input = document.getElementById("globalSearchInput");
    const box = document.getElementById("globalSearchResults");
    if (!input || !box) return;

    const index = [];
    for (const n of unitNumbers) {
      const u = unitsMap[n];
      if (!u) continue;
      for (const t of u.topics || []) {
        index.push({
          unitNumber: n,
          unitReady: Boolean(u.ready),
          topic: t,
          searchText: topicToSearchText(t)
        });
      }
    }

    function runSearch() {
      const q = input.value.trim();
      if (!q) {
        box.hidden = true;
        box.innerHTML = "";
        return;
      }

      const ql = q.toLowerCase();
      const hits = index
        .map((entry) => {
          const inTitle = entry.topic.title.toLowerCase().includes(ql);
          const inBody = entry.searchText.toLowerCase().includes(ql);
          if (!inTitle && !inBody) return null;
          return { entry, score: inTitle ? 2 : 1 };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score || a.entry.unitNumber - b.entry.unitNumber);

      if (hits.length === 0) {
        box.innerHTML = `<div class="search-meta">No topics matched "${escapeHTML(q)}". Try keywords like <code>OSI</code>, <code>Mesh</code>, <code>Switch</code>, <code>TCP</code>, or <code>Subnet</code>.</div>`;
        box.hidden = false;
        return;
      }

      const itemsHTML = hits
        .slice(0, 14)
        .map(({ entry }) => {
          const { unitNumber, unitReady, topic, searchText } = entry;
          const impBadge =
            topic.importance === "High" ? `<span class="badge badge-important">Important</span>` : "";
          const statusNote = unitReady ? "" : `<span class="badge badge-source">Planned</span>`;
          const href = `unit${unitNumber}.html#${encodeURIComponent(topic.id)}`;
          return `
            <a class="search-item" href="${href}" data-unit="${unitNumber}" data-topic="${escapeHTML(topic.id)}">
              <div class="search-item-top">
                <span class="search-item-unit">Unit ${unitNumber}</span>
                <span class="search-item-title">${highlightMatch(topic.title, q)}</span>
                ${impBadge}
                ${statusNote}
              </div>
              <div class="search-item-snippet">${buildSnippet(searchText, q)}</div>
            </a>
          `;
        })
        .join("");

      box.innerHTML = `<div class="search-meta">${hits.length} matching topic${hits.length === 1 ? "" : "s"} across Units 1–6</div>${itemsHTML}`;
      box.hidden = false;
    }

    input.addEventListener("input", runSearch);
    input.addEventListener("focus", () => {
      if (input.value.trim()) runSearch();
    });

    box.addEventListener("click", (e) => {
      const link = e.target.closest(".search-item");
      if (!link) return;
      const targetUnit = Number(link.getAttribute("data-unit"));
      const topicId = link.getAttribute("data-topic");
      box.hidden = true;
      if (targetUnit === currentPage && topicId) {
        e.preventDefault();
        openAndScrollToTopic(topicId);
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) {
        box.hidden = true;
      }
    });

    document.addEventListener("keydown", (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";
      if ((e.key === "/" && !isTyping) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        input.focus();
        input.select();
      } else if (e.key === "Escape") {
        if (!box.hidden) {
          box.hidden = true;
          input.blur();
        }
      }
    });
  }

  /* ==================== HOME OVERVIEW PAGE ==================== */
  function renderHome() {
    const main = document.getElementById("mainContent");
    if (!main) return;

    const prog = getProgress();
    let totalTopics = 0;
    let doneTopics = 0;
    let highImpCount = 0;
    let readyUnits = 0;

    for (const n of unitNumbers) {
      const u = unitsMap[n];
      if (!u) continue;
      if (u.ready) readyUnits += 1;
      for (const t of u.topics || []) {
        totalTopics += 1;
        if (prog[t.id]) doneTopics += 1;
        if (t.importance === "High") highImpCount += 1;
      }
    }

    const overallPct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;

    const cardsHTML = unitNumbers
      .map((n) => {
        const u = unitsMap[n];
        if (!u) return "";
        const uTotal = u.topics.length;
        const uDone = u.topics.filter((t) => prog[t.id]).length;
        const statusBadge = u.ready
          ? `<span class="badge badge-full">Complete · Ready to Study</span>`
          : `<span class="badge badge-partial">Syllabus Mapped · Planned</span>`;
        const topicPreview = u.topics
          .slice(0, 4)
          .map((t) => `<li>${escapeHTML(t.title)}</li>`)
          .join("");
        const moreCount = uTotal > 4 ? `<li>+${uTotal - 4} more topics...</li>` : "";

        return `
          <a class="unit-card" href="unit${n}.html">
            <div>
              <div class="badge-row">
                <span class="badge badge-source">Unit ${n}</span>
                ${statusBadge}
              </div>
              <h2>${escapeHTML(u.title.replace(/^Unit [IVX]+:\s*/i, ""))}</h2>
              <p>${escapeHTML(u.subtitle)}</p>
              <ul class="keypoints-list" style="font-size:0.84rem; margin-bottom:14px;">
                ${topicPreview}${moreCount}
              </ul>
            </div>
            <div class="unit-card-foot">
              <span>${uDone} / ${uTotal} topics checked</span>
              <span style="color:var(--accent);">Open Unit ${n} →</span>
            </div>
          </a>
        `;
      })
      .join("");

    main.innerHTML = `
      <section class="home-hero">
        <div class="unit-kicker">CSE306 · Computer Networks Study Hub</div>
        <h1>Understand Every Layer, Protocol &amp; Numerical — Offline</h1>
        <p style="color:var(--ink-secondary); max-width:74ch;">
          Built strictly from your CSE306 syllabus and 14 lecture decks, with interactive diagrams, solved numericals,
          comparison tables, and clearly labeled <strong>Added by AI</strong> explanations where slides were brief or missing.
        </p>
        <div class="home-stats">
          <div class="stat-box">
            <div class="stat-num">${totalTopics}</div>
            <div class="stat-label">Syllabus Topics Mapped</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">${highImpCount}</div>
            <div class="stat-label">High-Importance Topics</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">${doneTopics} / ${totalTopics} (${overallPct}%)</div>
            <div class="stat-label">Your Saved Progress</div>
          </div>
          <div class="stat-box">
            <div class="stat-num">${readyUnits === unitNumbers.length ? "All 6 Units" : `${readyUnits} / 6 Units`}</div>
            <div class="stat-label">${readyUnits === unitNumbers.length ? "Complete &amp; Offline Ready" : "Modules Ready to Study"}</div>
          </div>
        </div>
        <div style="margin-top:20px; display:flex; gap:10px; flex-wrap:wrap;">
          <a class="btn btn-primary" href="unit1.html" style="text-decoration:none;">Start Studying Unit 1 →</a>
        </div>
      </section>

      <section aria-label="Units 1 to 6">
        <div class="unit-grid">
          ${cardsHTML}
        </div>
      </section>
    `;
  }

  /* ==================== UNIT PAGE ==================== */
  let activeObserver = null;

  function setTopicExpanded(topicId, expanded) {
    const card = document.getElementById(topicId);
    if (!card) return;
    const trigger = card.querySelector(".topic-trigger");
    const body = card.querySelector(".topic-body");
    if (!trigger || !body) return;
    card.setAttribute("data-expanded", String(expanded));
    trigger.setAttribute("aria-expanded", String(expanded));
    body.hidden = !expanded;
  }

  function openAndScrollToTopic(topicId) {
    const card = document.getElementById(topicId);
    if (!card) return;
    setTopicExpanded(topicId, true);
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSidebarLink(topicId);
  }

  function setActiveSidebarLink(topicId) {
    const links = document.querySelectorAll(".sidebar-link");
    links.forEach((a) => {
      const match = a.getAttribute("data-topic-id") === topicId;
      a.classList.toggle("is-active", match);
      if (match) {
        a.setAttribute("aria-current", "location");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  function updateUnitProgressUI(unitObj) {
    const prog = getProgress();
    const total = unitObj.topics.length;
    let done = 0;
    for (const t of unitObj.topics) {
      const isDone = Boolean(prog[t.id]);
      if (isDone) done += 1;
      const card = document.getElementById(t.id);
      if (card) card.classList.toggle("is-completed", isDone);
      const sbLink = document.querySelector(`.sidebar-link[data-topic-id="${CSS.escape(t.id)}"]`);
      if (sbLink) {
        sbLink.classList.toggle("is-done", isDone);
        const chk = sbLink.querySelector(".sidebar-check");
        if (chk) chk.textContent = isDone ? "✓" : "";
      }
    }
    const pct = total ? Math.round((done / total) * 100) : 0;
    const textEl = document.getElementById("sidebarProgressText");
    const fillEl = document.getElementById("sidebarProgressFill");
    if (textEl) textEl.textContent = `${done} / ${total} (${pct}%)`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  function renderTopicCard(topic, isChecked) {
    const impBadge =
      topic.importance === "High"
        ? `<span class="badge badge-important">★ Important</span>`
        : `<span class="badge badge-source">Medium Priority</span>`;

    const covClass =
      topic.coverage === "Full"
        ? "badge-full"
        : topic.coverage === "Partial"
          ? "badge-partial"
          : "badge-ai";
    const covLabel =
      topic.coverage === "Missing" ? "Added by AI (Missing in PPTs)" : `${topic.coverage} PPT Coverage`;

    if (topic.placeholder) {
      return `
        <article class="topic-card${isChecked ? " is-completed" : ""}" id="${escapeHTML(topic.id)}" data-expanded="true">
          <div class="topic-header">
            <label class="progress-check-label" title="Mark topic as revised">
              <input type="checkbox" class="topic-checkbox" data-topic-id="${escapeHTML(topic.id)}" ${isChecked ? "checked" : ""} aria-label="Mark ${escapeHTML(topic.title)} as completed" />
            </label>
            <button type="button" class="topic-trigger" aria-expanded="true" aria-controls="${escapeHTML(topic.id)}-body">
              <div class="topic-heading-wrap">
                <div class="topic-section-label">${escapeHTML(topic.sectionLabel)}</div>
                <h2 class="topic-title">${escapeHTML(topic.title)}</h2>
                <div class="badge-row">
                  ${impBadge}
                  <span class="badge ${covClass}">${escapeHTML(covLabel)}</span>
                  <span class="badge badge-source">Sources: ${escapeHTML(topic.sources)}</span>
                </div>
              </div>
              <span class="chevron" aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="topic-body" id="${escapeHTML(topic.id)}-body">
            <div class="callout callout-ai">
              <div class="callout-title">Planned Unit Content — Pending Unit 1 Approval</div>
              <p style="margin:0;">${escapeHTML(topic.definition)} Once you review and approve Unit 1, this topic will be written to the exact same depth with step-by-step explanations, SVG diagrams, solved numericals, comparison tables, and exam Q&amp;As.</p>
            </div>
          </div>
        </article>
      `;
    }

    const stepsHTML = (topic.steps || []).map((s) => `<li>${s}</li>`).join("");

    const aiHTML = topic.aiExpansion
      ? `
        <div class="callout callout-ai">
          <div class="callout-title"><span class="badge badge-ai">Added by AI</span> ${escapeHTML(topic.aiExpansion.label)}</div>
          <div class="prose">${topic.aiExpansion.html}</div>
        </div>
      `
      : "";

    const pptFixHTML = topic.pptCorrection
      ? `
        <div class="callout callout-fix">
          <div class="callout-title"><span class="badge badge-fix">PPT Note / Correction</span> ${escapeHTML(topic.pptCorrection.title)}</div>
          <div class="prose">${topic.pptCorrection.html}</div>
        </div>
      `
      : "";

    const diagramsHTML = (topic.diagrams || []).length
      ? `
        <section class="content-block">
          <h3 class="block-title"><span class="block-icon" aria-hidden="true">❖</span> Visual Diagram${topic.diagrams.length > 1 ? "s" : ""}</h3>
          ${topic.diagrams
            .map(
              (d) => `
              <div class="diagram-card">
                <div style="font-weight:700; font-size:0.93rem; margin-bottom:10px;">${escapeHTML(d.title)}</div>
                <div class="diagram-svg-wrap">${d.svg}</div>
                <div class="diagram-caption">${escapeHTML(d.caption)}</div>
              </div>
            `
            )
            .join("")}
        </section>
      `
      : "";

    const exampleHTML = topic.example
      ? `
        <section class="content-block">
          <h3 class="block-title"><span class="block-icon" aria-hidden="true">💡</span> Real-Life Example</h3>
          <div class="example-box">${topic.example}</div>
        </section>
      `
      : "";

    const numericalsHTML = (topic.numericals || []).length
      ? `
        <section class="content-block">
          <h3 class="block-title"><span class="block-icon" aria-hidden="true">∑</span> Solved Numericals &amp; Worked Examples</h3>
          ${topic.numericals
            .map(
              (num) => `
              <div class="numerical-card">
                <div class="numerical-q">${escapeHTML(num.question)}</div>
                <div class="numerical-sol">${num.solution}</div>
              </div>
            `
            )
            .join("")}
        </section>
      `
      : "";

    const tablesHTML = (topic.tables || []).length
      ? `
        <section class="content-block">
          <h3 class="block-title"><span class="block-icon" aria-hidden="true">⊞</span> Comparison &amp; Reference Tables</h3>
          ${topic.tables
            .map(
              (tbl) => `
              <div style="margin-bottom:14px;">
                <div style="font-weight:650; font-size:0.92rem; margin-bottom:6px;">${escapeHTML(tbl.title)}</div>
                <div class="table-wrap">
                  <table>
                    <thead>
                      <tr>${tbl.headers.map((h) => `<th>${escapeHTML(h)}</th>`).join("")}</tr>
                    </thead>
                    <tbody>
                      ${tbl.rows
                        .map(
                          (row) =>
                            `<tr>${row.map((cell) => `<td>${escapeHTML(cell)}</td>`).join("")}</tr>`
                        )
                        .join("")}
                    </tbody>
                  </table>
                </div>
              </div>
            `
            )
            .join("")}
        </section>
      `
      : "";

    const keyPointsHTML = (topic.keyPoints || []).length
      ? `
        <section class="content-block">
          <h3 class="block-title"><span class="block-icon" aria-hidden="true">✓</span> Key Revision Points</h3>
          <ul class="keypoints-list">
            ${topic.keyPoints.map((kp) => `<li>${escapeHTML(kp)}</li>`).join("")}
          </ul>
        </section>
      `
      : "";

    const qaHTML = (topic.examQuestions || []).length
      ? `
        <section class="content-block">
          <h3 class="block-title"><span class="block-icon" aria-hidden="true">?</span> Likely Exam Questions &amp; Short Answers</h3>
          <div class="qa-list">
            ${topic.examQuestions
              .map(
                (qa) => `
                <div class="qa-item">
                  <div class="qa-q">${escapeHTML(qa.q)}</div>
                  <div class="qa-a">${escapeHTML(qa.a)}</div>
                  <button type="button" class="qa-toggle" aria-expanded="true">Hide Answer</button>
                </div>
              `
              )
              .join("")}
          </div>
        </section>
      `
      : "";

    return `
      <article class="topic-card${isChecked ? " is-completed" : ""}" id="${escapeHTML(topic.id)}" data-expanded="true">
        <div class="topic-header">
          <label class="progress-check-label" title="Mark topic as revised">
            <input type="checkbox" class="topic-checkbox" data-topic-id="${escapeHTML(topic.id)}" ${isChecked ? "checked" : ""} aria-label="Mark ${escapeHTML(topic.title)} as completed" />
          </label>
          <button type="button" class="topic-trigger" aria-expanded="true" aria-controls="${escapeHTML(topic.id)}-body">
            <div class="topic-heading-wrap">
              <div class="topic-section-label">${escapeHTML(topic.sectionLabel)}</div>
              <h2 class="topic-title">${escapeHTML(topic.title)}</h2>
              <div class="badge-row">
                ${impBadge}
                <span class="badge ${covClass}">${escapeHTML(covLabel)}</span>
                <span class="badge badge-source">Sources: ${escapeHTML(topic.sources)}</span>
              </div>
            </div>
            <span class="chevron" aria-hidden="true">▾</span>
          </button>
        </div>
        <div class="topic-body" id="${escapeHTML(topic.id)}-body">
          <section class="content-block">
            <h3 class="block-title"><span class="block-icon" aria-hidden="true">D</span> Simple Definition</h3>
            <div class="definition-box">${escapeHTML(topic.definition)}</div>
          </section>

          <section class="content-block">
            <h3 class="block-title"><span class="block-icon" aria-hidden="true">≡</span> Step-by-Step Explanation</h3>
            <ol class="steps-list">${stepsHTML}</ol>
            ${aiHTML}
            ${pptFixHTML}
          </section>

          ${diagramsHTML}
          ${exampleHTML}
          ${numericalsHTML}
          ${tablesHTML}
          ${keyPointsHTML}
          ${qaHTML}
        </div>
      </article>
    `;
  }

  function renderUnitPage(unitNum) {
    const unitObj = unitsMap[unitNum];
    const shell = document.getElementById("pageShell");
    const main = document.getElementById("mainContent");
    const sidebar = document.getElementById("rightSidebar");
    if (!unitObj || !shell || !main || !sidebar) return;

    const prog = getProgress();

    const prevLink =
      unitNum > 1
        ? { href: `unit${unitNum - 1}.html`, label: `Unit ${unitNum - 1}: ${unitsMap[unitNum - 1]?.title.replace(/^Unit [IVX]+:\s*/i, "") || ""}` }
        : { href: "index.html", label: "Course Overview & Dashboard" };

    const nextLink =
      unitNum < 6
        ? { href: `unit${unitNum + 1}.html`, label: `Unit ${unitNum + 1}: ${unitsMap[unitNum + 1]?.title.replace(/^Unit [IVX]+:\s*/i, "") || ""}` }
        : { href: "index.html", label: "Back to Course Overview" };

    const pendingBanner = !unitObj.ready
      ? `
        <div class="callout callout-ai" style="margin-bottom:20px;">
          <div class="callout-title">Unit ${unitNum} Preview — Awaiting Unit 1 Approval</div>
          <p style="margin:0;">Per your build plan, <strong>Unit 1</strong> has been built in full first. Once you review and approve Unit 1, all topics below in Unit ${unitNum} will be written to the exact same depth.</p>
        </div>
      `
      : "";

    main.innerHTML = `
      <section class="unit-hero">
        <div class="unit-kicker">
          <span>${escapeHTML(unitObj.courseOutcome)}</span>
        </div>
        <h1>${escapeHTML(unitObj.title)}</h1>
        <p>${escapeHTML(unitObj.subtitle)}</p>
      </section>

      ${pendingBanner}

      <div class="unit-toolbar" role="region" aria-label="Topic Controls">
        <div class="toolbar-group">
          <button type="button" class="btn" id="expandAllBtn">Expand all</button>
          <button type="button" class="btn" id="collapseAllBtn">Collapse all</button>
          <button type="button" class="btn" id="quizModeBtn" aria-pressed="false">Hide Exam Answers</button>
        </div>
        <div class="toolbar-group">
          <button type="button" class="btn desktop-sidebar-btn" id="toolbarSidebarToggle">Toggle Sidebar</button>
        </div>
      </div>

      <div id="topicsContainer">
        ${unitObj.topics.map((t) => renderTopicCard(t, Boolean(prog[t.id]))).join("")}
      </div>

      <nav class="unit-pager" aria-label="Unit pagination">
        <a class="pager-card prev" href="${prevLink.href}">
          <span class="pager-dir">← Previous</span>
          <span class="pager-label">${escapeHTML(prevLink.label)}</span>
        </a>
        <a class="pager-card next" href="${nextLink.href}">
          <span class="pager-dir">Next →</span>
          <span class="pager-label">${escapeHTML(nextLink.label)}</span>
        </a>
      </nav>
    `;

    sidebar.innerHTML = `
      <div class="sidebar-head">
        <h2 class="sidebar-title">Unit ${unitNum} Topics</h2>
        <button type="button" class="sidebar-close" id="drawerCloseBtn" aria-label="Close topic drawer">✕</button>
      </div>
      <div class="sidebar-progress">
        <div class="progress-row">
          <span>Revision Progress</span>
          <span id="sidebarProgressText">0 / ${unitObj.topics.length} (0%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" id="sidebarProgressFill"></div>
        </div>
      </div>
      <ul class="sidebar-list" id="sidebarTopicList">
        ${unitObj.topics
          .map((t, idx) => {
            const done = Boolean(prog[t.id]);
            const imp = t.importance === "High" ? `<span class="sidebar-imp">Important</span>` : "";
            return `
              <li>
                <a class="sidebar-link${done ? " is-done" : ""}${idx === 0 ? " is-active" : ""}" href="#${escapeHTML(t.id)}" data-topic-id="${escapeHTML(t.id)}">
                  <span class="sidebar-check" aria-hidden="true">${done ? "✓" : ""}</span>
                  <span class="sidebar-text">
                    <span>${escapeHTML(t.title)}</span>
                    ${imp ? `<br>${imp}` : ""}
                  </span>
                </a>
              </li>
            `;
          })
          .join("")}
      </ul>
    `;

    updateUnitProgressUI(unitObj);
    bindUnitInteractions(unitObj, shell);
  }

  function bindUnitInteractions(unitObj, shell) {
    // Collapsible topic headers
    document.getElementById("topicsContainer").addEventListener("click", (e) => {
      const trigger = e.target.closest(".topic-trigger");
      if (trigger) {
        const card = trigger.closest(".topic-card");
        const isOpen = card.getAttribute("data-expanded") === "true";
        setTopicExpanded(card.id, !isOpen);
        return;
      }

      const qaBtn = e.target.closest(".qa-toggle");
      if (qaBtn) {
        const ans = qaBtn.previousElementSibling;
        const hidden = ans.hidden;
        ans.hidden = !hidden;
        qaBtn.setAttribute("aria-expanded", String(hidden));
        qaBtn.textContent = hidden ? "Hide Answer" : "Show Answer";
      }
    });

    // Progress checkboxes
    document.getElementById("topicsContainer").addEventListener("change", (e) => {
      const cb = e.target.closest(".topic-checkbox");
      if (!cb) return;
      const tid = cb.getAttribute("data-topic-id");
      setTopicDone(tid, cb.checked);
      updateUnitProgressUI(unitObj);
    });

    // Expand all / Collapse all
    document.getElementById("expandAllBtn").addEventListener("click", () => {
      unitObj.topics.forEach((t) => setTopicExpanded(t.id, true));
    });
    document.getElementById("collapseAllBtn").addEventListener("click", () => {
      unitObj.topics.forEach((t) => setTopicExpanded(t.id, false));
    });

    // Quiz Mode (hide/show all exam answers)
    const quizBtn = document.getElementById("quizModeBtn");
    let quizHidden = false;
    quizBtn.addEventListener("click", () => {
      quizHidden = !quizHidden;
      quizBtn.setAttribute("aria-pressed", String(quizHidden));
      quizBtn.textContent = quizHidden ? "Show Exam Answers" : "Hide Exam Answers";
      document.querySelectorAll(".qa-item").forEach((item) => {
        const ans = item.querySelector(".qa-a");
        const btn = item.querySelector(".qa-toggle");
        if (ans && btn) {
          ans.hidden = quizHidden;
          btn.setAttribute("aria-expanded", String(!quizHidden));
          btn.textContent = quizHidden ? "Show Answer" : "Hide Answer";
        }
      });
    });

    // Desktop Sidebar Collapse / Expand
    const desktopBtn = document.getElementById("desktopSidebarToggle");
    const toolbarSidebarBtn = document.getElementById("toolbarSidebarToggle");

    function setSidebarCollapsed(collapsed) {
      shell.classList.toggle("sidebar-collapsed", collapsed);
      safeWriteStr(SIDEBAR_KEY, String(collapsed));
      if (desktopBtn) {
        desktopBtn.setAttribute("aria-expanded", String(!collapsed));
        desktopBtn.textContent = collapsed ? "Show Topics" : "Hide Topics";
      }
      if (toolbarSidebarBtn) {
        toolbarSidebarBtn.textContent = collapsed ? "Show Topics Sidebar" : "Hide Topics Sidebar";
      }
    }

    setSidebarCollapsed(safeReadStr(SIDEBAR_KEY, "false") === "true");

    if (desktopBtn) {
      desktopBtn.addEventListener("click", () => {
        setSidebarCollapsed(!shell.classList.contains("sidebar-collapsed"));
      });
    }
    if (toolbarSidebarBtn) {
      toolbarSidebarBtn.addEventListener("click", () => {
        setSidebarCollapsed(!shell.classList.contains("sidebar-collapsed"));
      });
    }

    // Mobile Drawer
    const mobileBtn = document.getElementById("mobileDrawerToggle");
    const closeBtn = document.getElementById("drawerCloseBtn");
    const backdrop = document.getElementById("drawerBackdrop");

    function setDrawerOpen(open) {
      shell.classList.toggle("drawer-open", open);
      if (mobileBtn) mobileBtn.setAttribute("aria-expanded", String(open));
      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open && mobileBtn && window.innerWidth <= 980) {
        mobileBtn.focus();
      }
    }

    if (mobileBtn) mobileBtn.addEventListener("click", () => setDrawerOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawerOpen(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawerOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && shell.classList.contains("drawer-open")) {
        setDrawerOpen(false);
      }
    });

    // Sidebar click -> expand topic, scroll to it, close drawer on phone
    document.getElementById("sidebarTopicList").addEventListener("click", (e) => {
      const link = e.target.closest(".sidebar-link");
      if (!link) return;
      e.preventDefault();
      const tid = link.getAttribute("data-topic-id");
      if (shell.classList.contains("drawer-open")) {
        setDrawerOpen(false);
      }
      openAndScrollToTopic(tid);
      history.replaceState(null, "", `#${tid}`);
    });

    // Highlight active topic being read
    if (activeObserver) activeObserver.disconnect();
    const cards = Array.from(document.querySelectorAll(".topic-card"));
    if ("IntersectionObserver" in window && cards.length) {
      const visibleSet = new Set();
      activeObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visibleSet.add(entry.target);
            else visibleSet.delete(entry.target);
          });
          if (visibleSet.size > 0) {
            const topMost = Array.from(visibleSet).sort(
              (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top
            )[0];
            if (topMost) setActiveSidebarLink(topMost.id);
          }
        },
        { rootMargin: "-80px 0px -55% 0px", threshold: [0, 0.1] }
      );
      cards.forEach((c) => activeObserver.observe(c));
    }

    // Open hash target on initial load / cross-unit search jump
    if (location.hash && location.hash.length > 1) {
      const targetId = decodeURIComponent(location.hash.slice(1));
      setTimeout(() => openAndScrollToTopic(targetId), 60);
    }
  }

  /* ==================== INIT ==================== */
  document.addEventListener("DOMContentLoaded", () => {
    const pageAttr = document.body.getAttribute("data-page") || "home";
    const currentPage = pageAttr === "home" ? "home" : Number(pageAttr);

    renderHeader(currentPage);

    if (currentPage === "home") {
      renderHome();
    } else {
      renderUnitPage(currentPage);
    }
  });
})();
