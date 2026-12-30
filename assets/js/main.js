/**
 * Dracxvil Portfolio - Main JavaScript
 * Lightweight, Vanilla ES6, Zero external dependencies
 */

// Central configuration - single source of truth for links and contact info
const SITE_CONFIG = {
  name: "Gopal Krishna",
  handle: "Dracxvil",
  role: "Game Developer & Technical Game Designer",
  email: "dracxvil@gmail.com",
  socials: {
    github: "https://github.com/Dracxvil",
    linkedin: "https://www.linkedin.com/in/gkgopalkrishna5",
    itch: "https://dracxvil.itch.io/",
    twitch: "https://twitch.tv/dracxvil",
    instagram: "https://instagram.com/ttvdracxvil", // Editable placeholder
    youtube: "" // Optional placeholder
  },
  resumePath: "assets/documents/resume.pdf"
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initContactLinks();
  initProjectsList();
});

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    navLinks.classList.toggle("nav-open");
    toggleBtn.textContent = isExpanded ? "☰ Menu" : "✕ Close";
  });

  // Close when clicking a nav link
  navLinks.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("nav-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "☰ Menu";
    });
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("nav-open")) {
      navLinks.classList.remove("nav-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "☰ Menu";
      toggleBtn.focus();
    }
  });
}

/**
 * Configure email buttons and contact targets
 */
function initContactLinks() {
  const emailButtons = document.querySelectorAll("[data-contact-email]");
  emailButtons.forEach(btn => {
    btn.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
    if (btn.hasAttribute("data-show-address")) {
      btn.textContent = SITE_CONFIG.email;
    }
  });
}

/**
 * Dynamically enhances project grid from data/projects.json if needed
 */
async function initProjectsList() {
  const container = document.getElementById("projects-dynamic-grid");
  if (!container) return;

  // Determine relative path to data folder based on page location
  const isSubPage = window.location.pathname.includes("/projects/");
  const dataPath = isSubPage ? "../data/projects.json" : "data/projects.json";

  try {
    const res = await fetch(dataPath);
    if (!res.ok) return; // Keep existing pre-rendered static HTML
    const projects = await res.json();
    if (!Array.isArray(projects) || projects.length === 0) return;

    // Render projects safely
    renderProjects(container, projects, isSubPage);
  } catch (err) {
    // If running offline via file:// protocol without a local server,
    // fetch might be blocked by CORS. The pre-rendered static HTML serves as the fallback!
    console.info("Using pre-rendered static project cards (offline/local fallback).");
  }
}

/**
 * Generate real media preview when available, or conceptual vector banner fallback
 */
function getProjectBannerHTML(project, pathPrefix) {
  if (project.media && isSafeUrl(project.media)) {
    const isVideo = /\.(mp4|webm)$/i.test(project.media);
    const mediaSrc = /^(https?:)?\/\//i.test(project.media)
      ? project.media
      : `${pathPrefix}${project.media}`;

    if (isVideo) {
      return `
        <div class="project-banner">
          <video class="project-banner-media" src="${escapeHTML(mediaSrc)}" autoplay loop muted playsinline preload="metadata" aria-label="${escapeHTML(project.mediaAlt || project.title + " gameplay preview")}"></video>
        </div>
      `;
    }
    return `
      <div class="project-banner">
        <img class="project-banner-media" src="${escapeHTML(mediaSrc)}" alt="${escapeHTML(project.mediaAlt || project.title + " gameplay preview")}" loading="lazy">
      </div>
    `;
  }

  const projectId = project.id;
  if (projectId === "typefighteronstream") {
    return `
      <div class="project-banner banner-typefighter" aria-hidden="true">
        <div class="terminal-screen">
          <div class="terminal-header">
            <span class="terminal-pulse">● LIVE CHAT INGEST</span>
            <span>SYS.IRC // 60 FPS</span>
          </div>
          <div class="terminal-body">
            &gt; STREAM_MSG: &quot;BOSS_INCOMING&quot;<br>
            &gt; TARGET: [ D E F E N D ] <span class="terminal-cursor"></span>
          </div>
          <div class="terminal-frequency">
            <span class="freq-bar" style="height: 40%"></span>
            <span class="freq-bar" style="height: 70%"></span>
            <span class="freq-bar" style="height: 90%"></span>
            <span class="freq-bar" style="height: 60%"></span>
            <span class="freq-bar" style="height: 85%"></span>
            <span class="freq-bar" style="height: 50%"></span>
            <span class="freq-bar" style="height: 75%"></span>
          </div>
        </div>
      </div>
    `;
  } else if (projectId === "slimepossession") {
    return `
      <div class="project-banner banner-slime" aria-hidden="true">
        <div class="slime-matrix">
          <div class="possession-ring"></div>
          <div class="slime-core"></div>
        </div>
        <div class="slime-telemetry">[ENTITY: ACTIVE // STATE_SYNC]</div>
      </div>
    `;
  } else if (projectId === "afterimage-protocol") {
    return `
      <div class="project-banner banner-afterimage" aria-hidden="true">
        <div class="timeline-display">
          <div class="timeline-track">
            <span>T_0 LIVE MOTOR</span>
            <span class="playback-node"></span>
          </div>
          <div class="timeline-track track-ghost">
            <span>T_-1 REPLAY GHOST</span>
            <span class="ghost-node"></span>
          </div>
        </div>
      </div>
    `;
  }
  return `
    <div class="project-banner" aria-hidden="true">
      <span style="font-size: 2.2rem; color: var(--lavender-300);">✦</span>
    </div>
  `;
}

/**
 * Render Project Cards into Container with Full-Card Interactivity
 */
function renderProjects(container, projects, isSubPage) {
  const pathPrefix = isSubPage ? "../" : "";

  container.innerHTML = "";

  projects.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";

    // Tech tags (exclude engine if already shown prominently? Keep up to 4 concise tags)
    const techItems = (project.tech || [])
      .filter(t => t !== project.engine && t !== project.language)
      .slice(0, 4)
      .map(t => `<li class="pill-badge">${escapeHTML(t)}</li>`)
      .join("");

    // Engine + language line
    const stackLabel = [project.engine, project.language].filter(Boolean).join(" · ");

    // Detail URL adjusting for sub-directories
    const detailUrl = `${pathPrefix}${project.detailUrl}`;
    const bannerHTML = getProjectBannerHTML(project, pathPrefix);

    const extLinks = [];
    if (project.playUrl && isSafeUrl(project.playUrl)) {
      extLinks.push(`<a href="${escapeHTML(project.playUrl)}" target="_blank" rel="noopener noreferrer">itch.io ↗</a>`);
    }
    if (project.repoUrl && isSafeUrl(project.repoUrl)) {
      extLinks.push(`<a href="${escapeHTML(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.repoLabel || "GitHub")} ↗</a>`);
    }

    card.innerHTML = `
      ${bannerHTML}
      <div class="project-card-body">
        <div class="project-meta-row">
          <span class="pill-badge pill-badge-rose">${escapeHTML(project.category || "Project")}</span>
          <span class="project-status-label">${escapeHTML(project.status || "")}</span>
        </div>
        <h3 class="project-title">
          <a href="${escapeHTML(detailUrl)}" class="project-card-cover-link">${escapeHTML(project.title)}</a>
        </h3>
        <p class="project-subtitle">${escapeHTML(project.subtitle || "")}</p>
        <div class="project-role-row">
          ${project.role ? `<span><strong>Role:</strong> ${escapeHTML(project.role)}</span>` : ""}
          ${stackLabel ? `<span><strong>Stack:</strong> ${escapeHTML(stackLabel)}</span>` : ""}
        </div>
        <p class="project-desc">${escapeHTML(project.summary || "")}</p>
        <ul class="project-tech-list" aria-label="Relevant technologies and systems">
          ${techItems}
        </ul>
        <div class="project-card-footer">
          <span class="project-link-main" aria-hidden="true">
            View Project <span aria-hidden="true">→</span>
          </span>
          <div class="project-links-ext">
            ${extLinks.join("")}
          </div>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

/**
 * Validate URL before injecting into href/src attributes
 */
function isSafeUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  const trimmed = url.trim();
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return false;
  return true;
}

/**
 * Simple HTML escaping helper for safe DOM insertion
 */
function escapeHTML(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
