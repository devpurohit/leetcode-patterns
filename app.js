const $ = (sel, root = document) => root.querySelector(sel);

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function pill(roi) {
  const label = roi === "must" ? "core" : "extra";
  return `<span class="pill ${escapeHtml(roi)}">${label}</span>`;
}

function highlightJava(code) {
  const escaped = escapeHtml(code);
  const parts = escaped.split(/(\/\/.*$|\/\*[\s\S]*?\*\/|"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*')/gm);
  const keywords = new Set([
    "abstract", "assert", "boolean", "break", "byte", "case", "catch", "char",
    "class", "const", "continue", "default", "do", "double", "else", "enum",
    "extends", "final", "finally", "float", "for", "goto", "if", "implements",
    "import", "instanceof", "int", "interface", "long", "native", "new",
    "package", "private", "protected", "public", "return", "short", "static",
    "strictfp", "super", "switch", "synchronized", "this", "throw", "throws",
    "transient", "try", "void", "volatile", "while", "true", "false", "null",
    "var",
  ]);
  const types = new Set([
    "String", "Integer", "List", "ArrayList", "Map", "HashMap", "Set", "HashSet",
    "Queue", "Deque", "ArrayDeque", "PriorityQueue", "LinkedList", "Stack",
    "TreeNode", "ListNode", "Node", "Comparator", "Collections", "Arrays",
    "Objects", "Pair",
  ]);

  return parts
    .map((part) => {
      if (!part) return "";
      if (part.startsWith("//") || part.startsWith("/*")) {
        return `<span class="tok-cmt">${part}</span>`;
      }
      if (part.startsWith("\"") || part.startsWith("'")) {
        return `<span class="tok-str">${part}</span>`;
      }
      return part.replace(/\b([A-Za-z_][A-Za-z0-9_]*)\b|\b(\d+)\b/g, (m, ident, num) => {
        if (num) return `<span class="tok-num">${num}</span>`;
        if (keywords.has(ident)) return `<span class="tok-kw">${ident}</span>`;
        if (types.has(ident)) return `<span class="tok-type">${ident}</span>`;
        return ident;
      });
    })
    .join("");
}

function renderTable(table) {
  const head = table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
  const body = table.rows
    .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
    .join("");
  return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function renderList(items, ordered) {
  const tag = ordered ? "ol" : "ul";
  return `<${tag} class="prose-list">${items
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("")}</${tag}>`;
}

function renderSnippet(block) {
  const title = escapeHtml(block.title || "Java");
  const code = highlightJava(block.code);
  return `<div class="code-block">
    <div class="code-head"><span>${title}</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
    <pre>${code}</pre>
  </div>`;
}

function renderExample(block) {
  const steps = (block.steps || [])
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("");
  const result = block.result
    ? `<p class="result">Answer: ${escapeHtml(block.result)}</p>`
    : "";
  return `<section class="example">
    <p class="ex-label">Worked example</p>
    <h3>${escapeHtml(block.title)}</h3>
    <p>${escapeHtml(block.story)}</p>
    <p class="setup">${escapeHtml(block.setup)}</p>
    <ol class="prose-list">${steps}</ol>
    ${result}
  </section>`;
}

function renderProblems(block) {
  return `<div class="problems">${block.items
    .map((item) => {
      const link = item.url
        ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.title)}</a>`
        : `<strong>${escapeHtml(item.title)}</strong>`;
      return `<article class="problem">${link}<p>${escapeHtml(item.why)}</p></article>`;
    })
    .join("")}</div>`;
}

function renderCards(block) {
  return `<div class="cards">${block.items
    .map((item) => {
      const nav = CONTENT.nav.find((n) => n.id === item.id);
      const roi = nav ? nav.roi : "must";
      return `<button type="button" class="card" data-go="${escapeHtml(item.id)}">
        <div class="card-top"><h3>${escapeHtml(item.title)}</h3>${pill(roi)}</div>
        <p>${escapeHtml(item.text)}</p>
      </button>`;
    })
    .join("")}</div>`;
}

function renderWeeks(block) {
  return `<div class="weeks">${block.items
    .map((item) => `<section class="week"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></section>`)
    .join("")}</div>`;
}

function renderBlock(block) {
  switch (block.type) {
    case "hero":
      return `<header class="hero"><p class="kicker">${escapeHtml(block.kicker)}</p><h2>${escapeHtml(block.title)}</h2><p>${escapeHtml(block.text)}</p></header>`;
    case "h2":
      return `<h2>${escapeHtml(block.text)}</h2>`;
    case "h3":
      return `<h3>${escapeHtml(block.text)}</h3>`;
    case "p":
      return `<p class="${block.tone === "muted" ? "note" : ""}">${escapeHtml(block.text)}</p>`;
    case "ul":
      return renderList(block.items, false);
    case "ol":
      return renderList(block.items, true);
    case "callout":
      return `<aside class="callout ${escapeHtml(block.kind || "idea")}"><strong>${escapeHtml(block.title)}</strong><p>${escapeHtml(block.text)}</p></aside>`;
    case "table":
      return renderTable(block);
    case "snippet":
      return renderSnippet(block);
    case "example":
      return renderExample(block);
    case "problems":
      return renderProblems(block);
    case "cards":
      return renderCards(block);
    case "weeks":
      return renderWeeks(block);
    case "grid":
      return `<div class="grid-2">${block.cols
        .map((col) => `<div class="panel"><h3>${escapeHtml(col.title)}</h3>${col.paras.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</div>`)
        .join("")}</div>`;
    default:
      return "";
  }
}

function navGroups() {
  const start = CONTENT.nav.filter((item) => item.id === "dispatch");
  const rest = CONTENT.nav.filter((item) => item.id !== "dispatch");
  return {
    start,
    must: rest.filter((item) => item.roi === "must"),
    high: rest.filter((item) => item.roi !== "must"),
  };
}

function renderNavGroup(el, items, active, query) {
  const filtered = items.filter((item) => {
    const hay = `${item.label} ${item.blurb}`.toLowerCase();
    return hay.includes(query);
  });
  const caption = el.previousElementSibling;
  if (!filtered.length) {
    el.innerHTML = "";
    if (caption) caption.hidden = true;
    return;
  }
  if (caption) caption.hidden = false;
  el.innerHTML = filtered
    .map((item) => {
      const on = item.id === active ? " active" : "";
      return `<button type="button" class="nav-btn${on}" data-id="${item.id}">
        <span class="nav-top"><span class="nav-label">${escapeHtml(item.label)}</span>${pill(item.roi)}</span>
        <span class="nav-blurb">${escapeHtml(item.blurb)}</span>
      </button>`;
    })
    .join("");
  el.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => select(btn.dataset.id, true));
  });
}

function renderNav(active) {
  const query = ($("#search").value || "").trim().toLowerCase();
  const groups = navGroups();
  renderNavGroup($("#nav-start"), groups.start, active, query);
  renderNavGroup($("#nav-must"), groups.must, active, query);
  renderNavGroup($("#nav-high"), groups.high, active, query);
  const anyVisible = Boolean(
    $("#nav-start").innerHTML || $("#nav-must").innerHTML || $("#nav-high").innerHTML
  );
  if (!anyVisible) {
    $("#nav-start").innerHTML = `<p class="empty-search">No pattern matches “${escapeHtml(query)}.”</p>`;
  }
}

function closeSidebar() {
  $("#sidebar").classList.remove("open");
  $("#backdrop").hidden = true;
}

function select(id, pushHash) {
  const page = CONTENT.pages[id] || CONTENT.pages.dispatch;
  const item = CONTENT.nav.find((n) => n.id === id) || CONTENT.nav[0];
  if (pushHash) {
    history.replaceState(null, "", `#${item.id}`);
  }
  renderNav(item.id);

  let head = "";
  if (item.id !== "dispatch") {
    head = `<header class="page-head">
      <div class="kicker">${pill(item.roi)}</div>
      <h2>${escapeHtml(page.title || item.label)}</h2>
      <p class="lede">${escapeHtml(page.lede || item.blurb)}</p>
    </header>`;
  }

  $("#page").innerHTML = head + page.blocks.map(renderBlock).join("");
  $("#page").querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => select(btn.dataset.go, true));
  });
  $("#page").querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pre = btn.closest(".code-block").querySelector("pre");
      await navigator.clipboard.writeText(pre.textContent);
      btn.textContent = "Copied";
      setTimeout(() => {
        btn.textContent = "Copy";
      }, 1200);
    });
  });

  if (pushHash) window.scrollTo(0, 0);
  closeSidebar();
  document.title = item.id === "dispatch"
    ? "DSA Patterns"
    : `${item.label} · DSA Patterns`;
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("dsa-theme", theme);
}

function boot() {
  const saved = localStorage.getItem("dsa-theme");
  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    applyTheme("light");
  }

  const hash = (location.hash || "#dispatch").slice(1);
  select(CONTENT.pages[hash] ? hash : "dispatch", false);

  $("#menu").addEventListener("click", () => {
    const open = $("#sidebar").classList.toggle("open");
    $("#backdrop").hidden = !open;
  });
  $("#backdrop").addEventListener("click", closeSidebar);
  $("#theme").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
  $("#search").addEventListener("input", () => {
    const active = (location.hash || "#dispatch").slice(1);
    renderNav(CONTENT.pages[active] ? active : "dispatch");
  });
  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    select(CONTENT.pages[id] ? id : "dispatch", false);
  });
}

boot();
