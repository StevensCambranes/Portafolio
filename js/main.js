// Idioma, menú del celular, tarjetas de proyectos, ventana de detalle y animaciones.
(() => {
  const $ = (s) => document.querySelector(s);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lang = "es";

  const t = (key) => I18N[lang][key] ?? I18N.es[key] ?? key;
  const pick = (v) => (typeof v === "object" ? v[lang] : v);

  // ---------- Idioma ----------
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => (el.alt = t(el.dataset.i18nAlt)));
    $("#lang-label").textContent = lang === "es" ? "EN" : "ES";
    $("#lang-toggle").setAttribute("aria-label", t("aria.lang"));
    $("#menu-btn").setAttribute("aria-label", t("aria.menu"));
    $("#modal-close").setAttribute("aria-label", t("aria.close"));
    $("#mail-link").href = "mailto:cambranesstevens@gmail.com?subject=" + encodeURIComponent(t("contact.subject"));
    renderProjects();
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem("lang", lang); } catch {}
    if (reduceMotion) return applyLang();
    document.body.classList.add("lang-fading"); // el texto se desvanece, cambia y vuelve a aparecer
    setTimeout(() => { applyLang(); document.body.classList.remove("lang-fading"); }, 200);
  }

  // ---------- Proyectos ----------
  function renderProjects() {
    $("#project-grid").innerHTML = PROJECTS.map((p, i) => `
      <button type="button" class="card project-card reveal is-visible" data-index="${i}">
        <span class="text-xs text-brand">${pick(p.tag)}</span>
        <span class="text-lg font-semibold text-white">${lang === "en" && p.nameEn ? p.nameEn : p.name}</span>
        <span class="text-sm leading-relaxed text-gray-400 line-clamp-3">${pick(p.desc)}</span>
        <span class="mt-auto pt-2 text-sm font-semibold text-brand">${t("projects.open")} &rarr;</span>
      </button>`).join("");
  }

  const modal = $("#project-modal");
  function openProject(i) {
    const p = PROJECTS[i];
    $("#modal-title").textContent = lang === "en" && p.nameEn ? p.nameEn : p.name;
    $("#modal-tag").textContent = pick(p.tag);
    $("#modal-desc").textContent = pick(p.desc);
    $("#modal-role").textContent = pick(p.role);
    $("#modal-tech").innerHTML = p.tech.map((x) => `<li class="chip">${x}</li>`).join("");
    $("#modal-link").innerHTML = p.repo
      ? `<a class="btn-future" href="${p.repo}" target="_blank" rel="noopener noreferrer">${t("projects.repo")}</a>` : "";
    modal.showModal();
    requestAnimationFrame(() => modal.classList.add("is-visible"));
  }
  function closeProject() {
    modal.classList.remove("is-visible");
    setTimeout(() => modal.close(), reduceMotion ? 0 : 250);
  }

  $("#project-grid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-index]");
    if (card) openProject(+card.dataset.index);
  });
  $("#modal-close").addEventListener("click", closeProject);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeProject(); }); // clic fuera de la ventana
  modal.addEventListener("cancel", (e) => { e.preventDefault(); closeProject(); }); // tecla Esc

  // ---------- Menú del celular ----------
  const menu = $("#mobile-menu"), menuBtn = $("#menu-btn");
  menuBtn.addEventListener("click", () => {
    const open = menu.classList.toggle("hidden") === false;
    menuBtn.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { menu.classList.add("hidden"); menuBtn.setAttribute("aria-expanded", false); }
  });

  // ---------- Aparición al hacer scroll y enlace activo del menú ----------
  const revealer = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-visible"); revealer.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

  const links = document.querySelectorAll(".nav-link");
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach((s) => spy.observe(s));

  // ---------- Inicio ----------
  $("#year").textContent = new Date().getFullYear();
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  lang = saved || (navigator.language.startsWith("es") ? "es" : "en");
  $("#lang-toggle").addEventListener("click", () => setLang(lang === "es" ? "en" : "es"));
  applyLang();
})();
