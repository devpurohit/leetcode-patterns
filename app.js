const $ = (sel, root = document) => root.querySelector(sel);

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function pill(roi) {
  return `<span class="pill ${escapeHtml(roi)}">${escapeHtml(roi)}</span>`;
}

function renderTable(table) {
  const head = table.headers
    .map((h) => `<th>${escapeHtml(h)}</th>`)
    .join("");
  const body = table.rows
    .map(
      (row) =>
        `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`
    )
    .join("");
  return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function renderBlock(block) {
  switch (block.type) {
    case "h2":
      return `<h2>${escapeHtml(block.text)}</h2>`;
    case "h3":
      return `<h3>${escapeHtml(block.text)}</h3>`;
    case "p":
      return `<p class="${block.tone === "muted" ? "note" : ""}">${escapeHtml(block.text)}</p>`;
    case "callout":
      return `<aside class="callout"><strong>${escapeHtml(block.title)}</strong><p>${escapeHtml(block.text)}</p></aside>`;
    case "table":
      return renderTable(block);
    case "snippet":
      return `<pre>${escapeHtml(block.code)}</pre>`;
    case "grid":
      return `<div class="grid-2">${block.cols
        .map(
          (col) =>
            `<div class="panel"><h3>${escapeHtml(col.title)}</h3>${col.paras
              .map((p) => `<p class="note">${escapeHtml(p)}</p>`)
              .join("")}</div>`
        )
        .join("")}</div>`;
    default:
      return "";
  }
}

function renderNav(active) {
  const nav = $("#nav");
  nav.innerHTML = CONTENT.nav
    .map((item) => {
      const on = item.id === active ? " active" : "";
      return `<button type="button" class="nav-btn${on}" data-id="${item.id}">
        <span class="nav-top"><span class="nav-label">${escapeHtml(item.label)}</span>${pill(item.roi)}</span>
        <span class="nav-blurb">${escapeHtml(item.blurb)}</span>
      </button>`;
    })
    .join("");
  nav.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => select(btn.dataset.id, true));
  });
}

function select(id, pushHash) {
  const page = CONTENT.pages[id] || CONTENT.pages.dispatch;
  const item = CONTENT.nav.find((n) => n.id === id) || CONTENT.nav[0];
  if (pushHash) {
    history.replaceState(null, "", `#${item.id}`);
  }
  renderNav(item.id);
  const kicker =
    item.id === "dispatch"
      ? ""
      : `<div class="kicker"><strong>${escapeHtml(item.label)}</strong>${pill(item.roi)}</div>`;
  $("#page").innerHTML = kicker + page.blocks.map(renderBlock).join("");
  if (pushHash) window.scrollTo(0, 0);
  $("#sidebar").classList.remove("open");
  document.title = `${item.label} · DSA pattern cheatsheet`;
}

function boot() {
  const hash = (location.hash || "#dispatch").slice(1);
  select(CONTENT.pages[hash] ? hash : "dispatch", false);
  $("#menu").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
  });
  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    select(CONTENT.pages[id] ? id : "dispatch", false);
  });
}

boot();
