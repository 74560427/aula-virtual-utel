/* =========================================================
   AULA VIRTUAL - LAYOUT Y NAVBAR DINÁMICA (LAYOUT.JS)
   Uso: incluir en <head> con defer en cualquier HTML
   ========================================================= */
(() => {
  // 1. Calcular prefijo relativo hacia la raíz /aula-virtual/
  function getRootPrefix() {
    const path = window.location.pathname.replace(/\\/g, "/");
    const marker = "/aula-virtual/";
    const idx = path.toLowerCase().indexOf(marker);

    if (idx !== -1) {
      const subPath = path.slice(idx + marker.length);
      const segments = subPath.split("/").filter(Boolean);
      const depth = Math.max(0, segments.length - 1);
      return depth === 0 ? "./" : "../".repeat(depth);
    }

    // Fallback si no está bajo /aula-virtual/
    if (path.includes("/pages/")) {
      const afterPages = path.split("/pages/")[1] || "";
      const depth = afterPages.split("/").filter(Boolean).length;
      return "../".repeat(depth);
    }
    return "./";
  }

  // 2. Formatear slug -> Título legible (sin lista fija obligatoria)
  function formatSlug(slug) {
    return decodeURIComponent(slug)
      .replace(/\.html?$/i, "")
      .replace(/[-_]+/g, " ")
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  // 3. Detectar asignatura y semana desde la ruta o <title>
  function getRouteInfo() {
    const path = window.location.pathname.replace(/\\/g, "/");
    const match = path.match(/\/pages\/asignaturas\/([^/]+)(?:\/([^/]+))?/i);

    const subjectSlug = match ? match[1] : null;
    const fileName = match && match[2] ? match[2] : "";

    const subjectTitle = subjectSlug
      ? formatSlug(subjectSlug)
      : "Asignatura";

    const isWeek = /semana/i.test(fileName);
    const weekTitle = isWeek
      ? formatSlug(fileName)
      : null;

    return { subjectSlug, subjectTitle, weekTitle, fileName };
  }

  // 4. Inyectar estilos de la barra (colores y orden de Ingeniería de métodos)
  function injectStyles() {
    if (document.getElementById("av-layout-styles")) return;
    const style = document.createElement("style");
    style.id = "av-layout-styles";
    style.textContent = `
      .av-navbar {
        position: sticky;
        top: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 56px;
        padding: 0 20px;
        background-color: #ffffff;
        border-bottom: 1px solid #e2e8f0;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        box-sizing: border-box;
      }
      .av-navbar * {
        box-sizing: border-box;
      }
      .av-nav-left {
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 0;
      }
      .av-logo-circle {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
        border-radius: 50%;
        background-color: #22c55e;
        color: #ffffff !important;
        font-size: 16px;
        font-weight: 700;
        text-decoration: none;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
      }
      .av-nav-menu {
        display: flex;
        align-items: center;
        gap: 6px;
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .av-nav-item {
        position: relative;
      }
      .av-nav-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 10px;
        border-radius: 6px;
        color: #334155 !important;
        text-decoration: none;
        font-size: 13.5px;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color 0.15s, color 0.15s;
      }
      .av-nav-link:hover {
        background-color: #f1f5f9;
        color: #0f172a !important;
      }
      .av-nav-caret {
        font-size: 10px;
        color: #64748b;
      }
      .av-dropdown {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        min-width: 190px;
        margin-top: 2px;
        padding: 6px 0;
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        list-style: none;
        z-index: 1001;
      }
      .av-nav-item:hover .av-dropdown {
        display: block;
      }
      .av-dropdown a {
        display: block;
        padding: 8px 14px;
        color: #334155 !important;
        text-decoration: none;
        font-size: 13px;
      }
      .av-dropdown a:hover {
        background-color: #f1f5f9;
        color: #0f172a !important;
      }
      .av-nav-right {
        display: flex;
        align-items: center;
      }
      .av-btn-login {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 14px;
        border-radius: 999px;
        border: 1px solid #cbd5e1;
        background-color: #f1f5f9;
        color: #334155 !important;
        font-size: 13px;
        font-weight: 500;
        text-decoration: none;
        white-space: nowrap;
        transition: background-color 0.15s;
      }
      .av-btn-login:hover {
        background-color: #e2e8f0;
      }
      .av-avatar-dot {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background-color: #94a3b8;
        color: #ffffff;
        font-size: 11px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .av-breadcrumbs {
        max-width: 1100px;
        margin: 18px auto 12px;
        padding: 0 20px;
        font-size: 12px;
        color: #64748b;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      }
      .av-breadcrumbs a {
        color: #64748b;
        text-decoration: none;
      }
      .av-breadcrumbs a:hover {
        text-decoration: underline;
        color: #334155;
      }
      .av-breadcrumbs span {
        margin: 0 6px;
      }
    `;
    document.head.appendChild(style);
  }

  // 5. Quitar residuos de Moodle SIN tocar videos, podcasts ni drive-player
  function cleanMoodleArtifacts() {
    const junkSelectors = [
      "#nav-drawer",
      "#topBar",
      "#space-drawers-courseindex",
      "#botacademia-widget-host",
      ".message-drawer",
      ".message-drawer-backdrop",
      ".skip-links",
      "#ZN_cHKjf37euWL5HHU",
      ".rui-breadcrumbs"
    ];
    junkSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => el.remove());
    });
  }

  // 6. Construir barra de navegación y breadcrumbs
  function mountNavbar() {
    if (document.querySelector(".av-navbar")) return;

    const root = getRootPrefix();
    const { subjectSlug, subjectTitle, weekTitle } = getRouteInfo();
    const subjectUrl = subjectSlug
      ? `${root}pages/asignaturas/${subjectSlug}/index.html`
      : `${root}views/asignaturas.html`;

    const nav = document.createElement("nav");
    nav.className = "av-navbar";
    nav.setAttribute("aria-label", "Navegación principal");
    nav.innerHTML = `
      <div class="av-nav-left">
        <a href="${root}index.html" class="av-logo-circle" title="Inicio">U</a>
        <ul class="av-nav-menu">
          <li class="av-nav-item">
            <a class="av-nav-link">Accesos directos <span class="av-nav-caret">▾</span></a>
            <ul class="av-dropdown">
              <li><a href="${subjectUrl}">Mi asignatura</a></li>
              <li><a href="${root}views/openclass.html">Open class</a></li>
              <li><a href="${root}views/extras.html">Puntos extra</a></li>
            </ul>
          </li>
          <li class="av-nav-item">
            <a href="${root}views/asignaturas.html" class="av-nav-link">Mis cursos</a>
          </li>
          ${subjectSlug ? `
          <li class="av-nav-item">
            <a href="${subjectUrl}" class="av-nav-link">${subjectTitle}</a>
          </li>` : ""}
          <li class="av-nav-item">
            <a class="av-nav-link">Bibliotecas <span class="av-nav-caret">▾</span></a>
            <ul class="av-dropdown">
              <li><a href="https://elibro.net/es/lc/utel/inicio/" target="_blank" rel="noopener">eLibro</a></li>
              <li><a href="https://dialnet.unirioja.es/" target="_blank" rel="noopener">Dialnet</a></li>
              <li><a href="http://www.cervantesvirtual.com/" target="_blank" rel="noopener">Cervantes</a></li>
            </ul>
          </li>
          <li class="av-nav-item">
            <a class="av-nav-link">Servicios <span class="av-nav-caret">▾</span></a>
            <ul class="av-dropdown">
              <li><a href="https://estudiantes.utel.edu.mx/" target="_blank" rel="noopener">PEAP</a></li>
              <li><a href="https://estudiantes.utel.edu.mx/eventos" target="_blank" rel="noopener">Cartelera de eventos</a></li>
            </ul>
          </li>
        </ul>
      </div>
      <div class="av-nav-right">
        <a href="${root}index.html" class="av-btn-login">
          Iniciar sesión <span class="av-avatar-dot">U</span>
        </a>
      </div>
    `;

    document.body.prepend(nav);

    // Breadcrumb automático solo dentro de asignaturas
    if (subjectSlug && !document.querySelector(".av-breadcrumbs")) {
      const crumbs = document.createElement("div");
      crumbs.className = "av-breadcrumbs";
      crumbs.innerHTML = `
        <a href="${root}index.html">Inicio</a><span>-</span>
        <a href="${root}views/asignaturas.html">Mis cursos</a><span>-</span>
        <a href="${subjectUrl}">${subjectTitle}</a>
        ${weekTitle ? `<span>-</span><strong>${weekTitle}</strong>` : ""}
      `;
      nav.insertAdjacentElement("afterend", crumbs);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    cleanMoodleArtifacts();
    injectStyles();
    mountNavbar();
  });
})();
