/**
 * Personal Page Scrapbook Handler (`personal.html`)
 * Loads creative entries, stream notes, and scrapbooks from data/personal-content.json
 */

document.addEventListener("DOMContentLoaded", () => {
  initPersonalScrapbook();
});

async function initPersonalScrapbook() {
  const container = document.getElementById("scrapbook-grid");
  if (!container) return;

  try {
    const res = await fetch("data/personal-content.json");
    if (!res.ok) return;
    const entries = await res.json();
    if (!Array.isArray(entries) || entries.length === 0) return;

    renderScrapbook(container, entries);
  } catch (err) {
    console.info("Using pre-rendered static scrapbook cards (offline/local fallback).");
  }
}

function renderScrapbook(container, entries) {
  container.innerHTML = "";

  entries.forEach(entry => {
    const card = document.createElement("article");
    card.className = "scrapbook-card";

    const tagsHtml = (entry.tags || [])
      .map(tag => `<li class="scrapbook-tag">#${escapeHTML(tag)}</li>`)
      .join(" ");

    const linksHtml = (entry.links || [])
      .map(l => `<a href="${escapeHTML(l.url)}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer">${escapeHTML(l.label)} ↗</a>`)
      .join(" ");

    let extraVisual = "";
    if (entry.id === "entry-twitch-stream") {
      extraVisual = `<div style="font-family: var(--font-mono); font-size: 0.72rem; color: #6ee7b7; margin-bottom: 0.6rem; display: flex; align-items: center; gap: 0.4rem;">
        <span style="display:inline-block; width:6px; height:6px; border-radius:50%; background:#6ee7b7; box-shadow:0 0 6px #6ee7b7;"></span> LIVE PROTOTYPING // TWITCH.TV/DRACXVIL
      </div>`;
    } else if (entry.id === "entry-creative-interests") {
      extraVisual = `<div style="display:flex; gap:0.5rem; margin-bottom:0.75rem; align-items:center;">
        <span style="display:inline-block; width:14px; height:14px; border-radius:50%; background:#b9a9d1; box-shadow:0 0 8px rgba(185,169,209,0.5);"></span>
        <span style="display:inline-block; width:14px; height:14px; border-radius:50%; background:#d8a4b8; box-shadow:0 0 8px rgba(216,164,184,0.5);"></span>
        <span style="display:inline-block; width:14px; height:14px; border-radius:50%; background:#7e94b5; box-shadow:0 0 8px rgba(126,148,181,0.5);"></span>
        <span style="display:inline-block; width:14px; height:14px; border-radius:50%; background:#21253c; border:1px solid rgba(185,169,209,0.3);"></span>
        <span class="font-accent" style="margin-left:auto; font-size:1.15rem; color:var(--text-muted);">twilight palette</span>
      </div>`;
    }

    card.innerHTML = `
      <div class="scrapbook-tape" aria-hidden="true"></div>
      <div class="scrapbook-badge">✦ ${escapeHTML(entry.badge || entry.category || "Note")}</div>
      ${extraVisual}
      <h3 class="scrapbook-title">${escapeHTML(entry.title)}</h3>
      <p class="scrapbook-summary">${escapeHTML(entry.summary)}</p>
      ${linksHtml ? `<div style="display:flex; gap:0.6rem; margin-bottom:1.1rem; flex-wrap:wrap;">${linksHtml}</div>` : ""}
      <ul class="scrapbook-tags" aria-label="Tags">
        ${tagsHtml}
      </ul>
    `;

    container.appendChild(card);
  });
}

function escapeHTML(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
