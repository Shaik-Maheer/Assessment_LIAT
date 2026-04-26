import { property, navItems, globalCTAs } from "../data/property-data.js";

const app = {
  nav: document.querySelector("[data-nav]"),
  ctaRail: document.querySelector("[data-cta-rail]"),
  heroStats: document.querySelector("[data-hero-stats]"),
  sections: document.querySelector("[data-sections]"),
  modulesGrid: document.querySelector("[data-modules-grid]"),
  progress: document.querySelector("[data-progress]"),
  drawer: document.querySelector("[data-module-drawer]"),
  drawerBackdrop: document.querySelector("[data-drawer-backdrop]"),
  drawerTitle: document.querySelector("[data-drawer-title]"),
  drawerIntro: document.querySelector("[data-drawer-intro]"),
  drawerHighlights: document.querySelector("[data-drawer-highlights]"),
  drawerCta: document.querySelector("[data-drawer-cta]"),
  drawerClose: document.querySelector("[data-drawer-close]")
};

const MODULE_KEYS = ["events", "sponsorship", "leasing", "venues"];

function youtubeEmbed(id) {
  return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&rel=0&modestbranding=1&playsinline=1`;
}

function buildNav() {
  app.nav.innerHTML = navItems
    .map(
      (item) => `
      <button class="nav-dot" data-nav-target="${item.id}" aria-label="Jump to ${item.label}">
        <span>${item.label}</span>
      </button>
    `
    )
    .join("");
}

function buildGlobalCTAs() {
  app.ctaRail.innerHTML = globalCTAs
    .map(
      (cta) => `
      <a class="chip-button" href="${cta.href}">
        ${cta.label}
      </a>
    `
    )
    .join("");
}

function buildHeroStats() {
  app.heroStats.innerHTML = property.stats
    .slice(0, 4)
    .map(
      (stat) => `
      <div class="hero-stat">
        <strong>${stat.value}</strong>
        <span>${stat.label}</span>
      </div>
    `
    )
    .join("");
}

function buildSections() {
  app.sections.innerHTML = property.sections
    .filter((section) => section.id !== "opening")
    .map((section) => {
      const bullets = section.bullets
        ? `<ul class="section-bullets">${section.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>`
        : "";

      const cta = section.id === "events"
        ? `<button class="inline-cta" data-open-module="events">${section.cta}</button>`
        : "";

      return `
        <article class="deck-section" id="${section.id}" data-section="${section.id}">
          <div class="section-copy">
            <p class="kicker">${section.kicker}</p>
            <h2>${section.title}</h2>
            <p class="body">${section.description}</p>
            ${bullets}
            ${cta}
          </div>
          <div class="video-panel">
            <div class="video-frame">
              <iframe
                title="${section.title}"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                data-src="${youtubeEmbed(section.videoId)}"
              ></iframe>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function buildModulesGrid() {
  app.modulesGrid.innerHTML = MODULE_KEYS.map((key) => {
    const module = property.modules[key];

    return `
      <article class="module-card">
        <p class="kicker">Expandable</p>
        <h3>${module.title}</h3>
        <p>${module.intro}</p>
        <button class="inline-cta" data-open-module="${key}">Open ${module.title.replace(" Module", "")}</button>
      </article>
    `;
  }).join("");
}

function bindNavigation() {
  app.nav.addEventListener("click", (event) => {
    const target = event.target.closest("[data-nav-target]");
    if (!target) return;

    const section = document.getElementById(target.dataset.navTarget);
    if (!section) return;

    section.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function bindModuleTriggers() {
  document.body.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-module]");
    if (!trigger) return;

    const moduleKey = trigger.dataset.openModule;
    openModule(moduleKey);
  });
}

function openModule(moduleKey) {
  const data = property.modules[moduleKey];
  if (!data) return;

  app.drawerTitle.textContent = data.title;
  app.drawerIntro.textContent = data.intro;
  app.drawerHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
  app.drawerCta.textContent = data.ctaText;
  app.drawerCta.href = data.ctaHref;

  app.drawer.classList.add("is-open");
  document.body.classList.add("drawer-open");
}

function closeModule() {
  app.drawer.classList.remove("is-open");
  document.body.classList.remove("drawer-open");
}

function bindDrawer() {
  app.drawerClose.addEventListener("click", closeModule);
  app.drawerBackdrop.addEventListener("click", closeModule);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModule();
  });
}

function setupActiveSectionTracking() {
  const navButtons = [...document.querySelectorAll("[data-nav-target]")];
  const firstButton = navButtons.find((button) => button.dataset.navTarget === "opening");
  if (firstButton) firstButton.classList.add("is-active");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const activeId = entry.target.dataset.section;

        navButtons.forEach((button) => {
          const active = button.dataset.navTarget === activeId;
          button.classList.toggle("is-active", active);
        });
      });
    },
    { threshold: 0.55 }
  );

  document.querySelectorAll("[data-section]").forEach((section) => observer.observe(section));
}

function setupLazyVideos() {
  const frames = [...document.querySelectorAll("iframe[data-src]")];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const frame = entry.target;
        if (!frame.src) frame.src = frame.dataset.src;

        observer.unobserve(frame);
      });
    },
    { rootMargin: "250px 0px", threshold: 0.1 }
  );

  frames.forEach((frame) => observer.observe(frame));
}

function setupProgressBar() {
  const update = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = total > 0 ? (window.scrollY / total) * 100 : 0;
    app.progress.style.width = `${Math.min(100, Math.max(0, ratio))}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function init() {
  document.title = `${property.name} | Interactive Sales Deck`;
  document.querySelector("[data-property-name]").textContent = property.name;
  document.querySelector("[data-property-tagline]").textContent = `${property.city} • ${property.positioning}`;
  document.querySelector("[data-hero-title]").innerHTML = property.headline;
  document.querySelector("[data-hero-subtitle]").textContent = property.subheadline;

  buildNav();
  buildGlobalCTAs();
  buildHeroStats();
  buildSections();
  buildModulesGrid();

  bindNavigation();
  bindModuleTriggers();
  bindDrawer();
  setupActiveSectionTracking();
  setupLazyVideos();
  setupProgressBar();

  const heroVideo = document.querySelector("[data-hero-video]");
  heroVideo.src = youtubeEmbed(property.sections[0].videoId);
}

init();
