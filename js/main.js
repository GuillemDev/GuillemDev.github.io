(function () {
  const S = window.SITE;
  const ALL_PROJECTS = Array.isArray(window.PROJECTS) ? [...window.PROJECTS] : [];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const here = location.pathname.split("/").pop() || "index.html";

  function extractYouTubeId(input) {
    const str = String(input ?? "").trim();
    if (!str) return "";
    if (/^[A-Za-z0-9_-]{11}$/.test(str)) return str;
    const match = str.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|v\/|shorts\/))([A-Za-z0-9_-]{11})/);
    return match ? match[1] : "";
  }

  const pages = [
    ["index.html", "Home"],
    ["top-projects.html", "Top 3 Projects"],
    ["projects.html", "Projects"]
  ];

  const nav = document.getElementById("nav");
  if (nav) {
    nav.innerHTML = `<nav class="nav wrap" aria-label="Main"><a class="brand" href="index.html">${esc(S.name)}</a><ul>` +
      pages.map(([h, l]) => `<li><a href="${h}"${h === here ? ' aria-current="page"' : ""}>${l}</a></li>`).join("") + `</ul></nav>`;
  }

  const foot = document.getElementById("footer");
  if (foot) {
    foot.innerHTML = `<div class="wrap"><span>&copy; ${new Date().getFullYear()} ${esc(S.name)}</span><span><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></span><span>` +
      S.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(" &nbsp; ") + `</span></div>`;
  }

  document.querySelectorAll("[data-site]").forEach(el => {
    const val = S[el.dataset.site];
    if (!val || !String(val).trim()) {
      el.hidden = true;
      return;
    }
    el.textContent = val;
  });

  // Hero optional looping background video (supports YouTube links/IDs or local video files)
  const heroMedia = document.getElementById("hero-media");
  if (heroMedia && S.heroVideo) {
    const hv = typeof S.heroVideo === "string" ? { src: S.heroVideo } : S.heroVideo;
    const rawSrc = String(hv.src ?? "").trim();
    if (rawSrc) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const ytId = (hv.type === "youtube" || !hv.type) ? extractYouTubeId(rawSrc) : "";

      if (ytId) {
        if (!reducedMotion) {
          const params = new URLSearchParams({
            autoplay: "1",
            mute: "1",
            loop: "1",
            playlist: ytId,
            controls: "0",
            rel: "0",
            iv_load_policy: "3",
            modestbranding: "1",
            playsinline: "1",
            disablekb: "1",
            fs: "0"
          });
          heroMedia.innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(ytId)}?${params.toString()}" title="Background showcase reel" allow="autoplay; encrypted-media" tabindex="-1"></iframe><div class="hero-scrim"></div>`;
        }
      } else {
        const posterAttr = hv.poster ? ` poster="${esc(hv.poster)}"` : "";
        const playAttrs = reducedMotion ? "" : " autoplay loop";
        heroMedia.innerHTML = `<video muted playsinline${playAttrs}${posterAttr}><source src="${esc(rawSrc)}"></video><div class="hero-scrim"></div>`;
      }
    }
  }

  // Hero quick-action buttons
  const heroLinksEl = document.getElementById("hero-links");
  if (heroLinksEl && Array.isArray(S.heroLinks)) {
    const validLinks = S.heroLinks.filter(l => l && typeof l.url === "string" && l.url.trim() !== "");
    heroLinksEl.innerHTML = validLinks.map(l => {
      const url = l.url.trim();
      const isExternal = /^https?:\/\//i.test(url) || /\.pdf$/i.test(url);
      const targetAttr = isExternal ? ` target="_blank" rel="noopener"` : "";
      const cls = l.primary ? "btn-link btn-primary" : "btn-link";
      return `<a class="${cls}" href="${esc(url)}"${targetAttr}><span>${esc(l.label)}</span></a>`;
    }).join("");
  }

  const ICONS = {
    github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    itch: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.13 2.5 1.5 6.84c0 1.58 1.46 2.97 2.76 2.97 1.58 0 2.9-1.31 2.9-2.86 0 1.55 1.27 2.86 2.85 2.86 1.58 0 2.81-1.31 2.81-2.86 0 1.55 1.28 2.86 2.86 2.86 1.58 0 2.85-1.31 2.85-2.86 0 1.55 1.32 2.86 2.9 2.86 1.3 0 2.76-1.39 2.76-2.97L20.87 2.5H3.13Zm1.19 8.53v9.47h15.36v-9.47c-.56.28-1.2.44-1.87.44-1.15 0-2.18-.48-2.9-1.25a3.96 3.96 0 0 1-5.82 0 3.96 3.96 0 0 1-2.9 1.25c-.67 0-1.31-.16-1.87-.44Zm5.26 2.17h4.84l1.45 2.38h-1.87v2.45H9.99v-2.45H8.13l1.45-2.38Z"/></svg>`,
    steam: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-9.95 8.95l5.35 2.21a2.84 2.84 0 0 1 1.61-.5l2.4-3.48V9.1a3.8 3.8 0 1 1 3.8 3.8h-.09l-3.42 2.45a2.86 2.86 0 0 1-5.65.58L2.3 14.37A10 10 0 1 0 12 2Zm-3.1 15.17-1.73-.72a2.14 2.14 0 0 0 3.96.26 2.14 2.14 0 0 0-1.15-2.8l1.79.74a1.57 1.57 0 1 1-1.2 2.9l-1.67-.38Zm6.31-5.54a2.53 2.53 0 1 0 0-5.06 2.53 2.53 0 0 0 0 5.06Zm0-4.11a1.58 1.58 0 1 1 0 3.16 1.58 1.58 0 0 1 0-3.16Z"/></svg>`
  };

  function renderButtons(links) {
    if (!links || typeof links !== "object") return "";
    const defs = [
      ["github", "GitHub"],
      ["itch", "itch.io"],
      ["steam", "Steam"]
    ];
    const items = defs
      .filter(([key]) => typeof links[key] === "string" && links[key].trim() !== "")
      .map(([key, label]) => `<a class="btn-link" href="${esc(links[key].trim())}" target="_blank" rel="noopener">${ICONS[key]}<span>${label}</span></a>`);
    return items.length ? `<div class="project-links">${items.join("")}</div>` : "";
  }

  function renderTags(p) {
    const tags = [];
    if (p.engine) tags.push(`<span class="tag-pill engine">${esc(p.engine)}</span>`);
    if (Array.isArray(p.roles)) {
      p.roles.forEach(r => tags.push(`<span class="tag-pill">${esc(r)}</span>`));
    }
    return tags.length ? `<div class="project-tags">${tags.join("")}</div>` : "";
  }

  function renderRoleDetails(roleDetails) {
    if (!roleDetails || !String(roleDetails).trim()) return "";
    return `<div class="role-credit"><span class="role-label">My Role/s</span><p>${esc(roleDetails)}</p></div>`;
  }

  function media(m) {
    if (!m || !m.src) return `<div class="frame empty"><span>Media goes here.<br>Add an image or video in js/projects.js</span></div>`;
    if (m.type === "youtube") {
      const ytId = extractYouTubeId(m.src) || m.src;
      return `<div class="frame"><iframe src="https://www.youtube.com/embed/${esc(ytId)}" title="${esc(m.alt || "Project video")}" loading="lazy" allowfullscreen></iframe></div>`;
    }
    if (m.type === "video") return `<div class="frame"><video controls preload="metadata"${m.poster ? ` poster="${esc(m.poster)}"` : ""}><source src="${esc(m.src)}"></video></div>`;
    return `<div class="frame"><img src="${esc(m.src)}" alt="${esc(m.alt || "")}" loading="lazy"></div>`;
  }

  const byPriority = (a, b) => (Number(a.priority) || 999) - (Number(b.priority) || 999);
  const sortedProjects = ALL_PROJECTS.slice().sort(byPriority);

  function renderModules(root, list) {
    if (!list.length) {
      root.innerHTML = `<div class="wrap empty-state"><p>No projects match the selected filters.</p></div>`;
      return;
    }
    root.innerHTML = list.map(p =>
      `<article class="module wrap">${media(p.media)}<div class="meta"><div><h2>${esc(p.title)}</h2><h3>${esc(p.subtitle)}</h3>${renderTags(p)}</div><div class="desc">` +
      renderRoleDetails(p.roleDetails) +
      String(p.description || "").split(/\n\s*\n/).map(t => `<p>${esc(t)}</p>`).join("") +
      renderButtons(p.links) + `</div></div></article>`
    ).join("");
  }

  const root = document.getElementById("modules");
  if (!root) return;

  if (root.dataset.list === "top3") {
    const top = sortedProjects.filter(p => p.top3).slice(0, 3);
    renderModules(root, top.length ? top : sortedProjects.slice(0, 3));
    return;
  }

  // Multi-select chip filters
  const engineGroup = document.getElementById("filter-engine");
  const roleGroup = document.getElementById("filter-role");
  const countEl = document.getElementById("filter-count");
  const resetBtn = document.getElementById("filter-reset");

  const selectedEngines = new Set();
  const selectedRoles = new Set();

  function buildChipGroup(container, options, selectedSet) {
    if (!container) return;
    container.innerHTML =
      `<button type="button" class="filter-chip" data-value="all" aria-pressed="true">All</button>` +
      options.map(opt => `<button type="button" class="filter-chip" data-value="${esc(opt)}" aria-pressed="false">${esc(opt)}</button>`).join("");

    container.addEventListener("click", e => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      const val = btn.dataset.value;

      if (val === "all") {
        selectedSet.clear();
      } else if (selectedSet.has(val)) {
        selectedSet.delete(val);
      } else {
        selectedSet.add(val);
      }

      syncChipStates(container, selectedSet);
      applyFilters();
    });
  }

  function syncChipStates(container, selectedSet) {
    if (!container) return;
    const isAll = selectedSet.size === 0;
    container.querySelectorAll(".filter-chip").forEach(btn => {
      const val = btn.dataset.value;
      btn.setAttribute("aria-pressed", val === "all" ? String(isAll) : String(selectedSet.has(val)));
    });
  }

  const engines = [...new Set(sortedProjects.map(p => p.engine).filter(Boolean))];
  const roles = [...new Set(sortedProjects.flatMap(p => Array.isArray(p.roles) ? p.roles : []).filter(Boolean))];

  buildChipGroup(engineGroup, engines, selectedEngines);
  buildChipGroup(roleGroup, roles, selectedRoles);

  function applyFilters() {
    const isFiltered = selectedEngines.size > 0 || selectedRoles.size > 0;

    const filtered = sortedProjects.filter(p => {
      const matchEngine = selectedEngines.size === 0 || selectedEngines.has(p.engine);
      const matchRole = selectedRoles.size === 0 || (Array.isArray(p.roles) && [...selectedRoles].some(r => p.roles.includes(r)));
      return matchEngine && matchRole;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`;
    }
    if (resetBtn) {
      resetBtn.hidden = !isFiltered;
    }
    renderModules(root, filtered);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      selectedEngines.clear();
      selectedRoles.clear();
      syncChipStates(engineGroup, selectedEngines);
      syncChipStates(roleGroup, selectedRoles);
      applyFilters();
    });
  }

  applyFilters();
})();