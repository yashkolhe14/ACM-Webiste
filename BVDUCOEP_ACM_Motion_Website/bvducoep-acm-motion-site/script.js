(() => {
  "use strict";

  const content = window.CHAPTER_CONTENT || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const select = (selector, scope = document) => scope.querySelector(selector);
  const selectAll = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const iconPaths = {
    brain: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4.5A3.5 3.5 0 0 0 6 8v.5a3.5 3.5 0 0 0-1 6.85V16a4 4 0 0 0 4 4c1.1 0 2-.9 2-2V6.5a2 2 0 0 0-1.5-2Z"/><path d="M14.5 4.5A3.5 3.5 0 0 1 18 8v.5a3.5 3.5 0 0 1 1 6.85V16a4 4 0 0 1-4 4c-1.1 0-2-.9-2-2V6.5a2 2 0 0 1 1.5-2ZM6 9.5c1.5 0 2.5.8 3 2M18 9.5c-1.5 0-2.5.8-3 2M6 15c1.5 0 2.5-.6 3-1.5M18 15c-1.5 0-2.5-.6-3-1.5"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-3.7 8-10V5l-8-3-8 3v7c0 6.3 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/></svg>`,
    code: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/><rect x="2" y="3" width="20" height="18" rx="3"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3M12 15h5"/></svg>`,
    research: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v5l-5.5 9.5A2.3 2.3 0 0 0 6.5 21h11a2.3 2.3 0 0 0 2-3.5L14 8V3"/><path d="M8 14h8M9.5 17.5h5"/></svg>`,
    community: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  };

  function assignLinks() {
    selectAll("[data-link]").forEach((link) => {
      const key = link.dataset.link;
      if (content.links?.[key]) link.href = content.links[key];
    });
  }

  function renderStats() {
    const grid = select("#statsGrid");
    if (!grid || !Array.isArray(content.stats)) return;

    const fragment = document.createDocumentFragment();
    content.stats.forEach((stat, index) => {
      const card = document.createElement("article");
      card.className = "stat-card reveal";
      card.dataset.reveal = "";
      card.dataset.delay = String(index * 70);

      const value = document.createElement("strong");
      value.textContent = stat.value;
      value.dataset.finalValue = stat.value;
      if (Number.isFinite(stat.numeric) && stat.numeric < 1000) {
        value.dataset.count = String(stat.numeric);
        value.dataset.suffix = stat.suffix || "";
      }

      const label = document.createElement("span");
      label.textContent = stat.label;

      const line = document.createElement("i");
      line.setAttribute("aria-hidden", "true");

      card.append(value, label, line);
      fragment.append(card);
    });
    grid.replaceChildren(fragment);
  }

  function renderPrograms() {
    const grid = select("#programGrid");
    if (!grid || !Array.isArray(content.programs)) return;

    const fragment = document.createDocumentFragment();
    content.programs.forEach((program, index) => {
      const card = document.createElement("article");
      card.className = "program-card reveal";
      card.dataset.reveal = "";
      card.dataset.delay = String((index % 3) * 70);
      card.innerHTML = `
        <div class="program-card__top">
          <div class="program-icon">${iconPaths[program.icon] || iconPaths.code}</div>
          <span class="program-number">${program.number}</span>
        </div>
        <h3>${program.title}</h3>
        <p>${program.description}</p>
        <div class="program-tags">${program.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      `;
      fragment.append(card);
    });
    grid.replaceChildren(fragment);
  }

  function renderUpcoming() {
    const card = select("#upcomingCard");
    const upcoming = content.upcoming;
    if (!card || !upcoming) return;

    card.innerHTML = `
      <div class="upcoming-content">
        <span class="upcoming-label"><i aria-hidden="true"></i>${upcoming.eyebrow}</span>
        <h3>${upcoming.title}</h3>
        <p>${upcoming.description}</p>
        <a class="button button--primary" href="${upcoming.ctaUrl}" target="_blank" rel="noreferrer">
          ${upcoming.ctaLabel}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </a>
      </div>
      <div class="upcoming-art" aria-hidden="true">
        <div class="radar">
          <span class="radar-sweep"></span>
          <i class="radar-dot radar-dot--one"></i>
          <i class="radar-dot radar-dot--two"></i>
          <i class="radar-dot radar-dot--three"></i>
        </div>
      </div>
    `;
  }

  function renderEvents() {
    const track = select("#eventTrack");
    if (!track || !Array.isArray(content.events)) return;

    const fragment = document.createDocumentFragment();
    content.events.forEach((event) => {
      const card = document.createElement("article");
      card.className = "event-card";

      const media = document.createElement("div");
      if (event.image) {
        media.className = "event-card__media";
        const image = document.createElement("img");
        image.src = event.image;
        image.alt = event.alt || "";
        image.loading = "lazy";
        media.append(image);
      } else {
        media.className = "event-card__graphic";
        media.innerHTML = `<div class="data-graphic" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>`;
      }

      const date = document.createElement("span");
      date.className = "event-date-badge";
      date.textContent = event.date;
      media.append(date);

      const body = document.createElement("div");
      body.className = "event-card__body";
      body.innerHTML = `
        <span class="event-type">${event.type}</span>
        <h3>${event.title}</h3>
        <p>${event.description}</p>
        <div class="event-highlights">${event.highlights.map((item) => `<span>${item}</span>`).join("")}</div>
      `;

      card.append(media, body);
      fragment.append(card);
    });
    track.replaceChildren(fragment);
  }

  let visibleGallery = [];
  let currentLightboxIndex = 0;

  function renderGallery() {
    const grid = select("#galleryGrid");
    if (!grid || !Array.isArray(content.gallery)) return;

    const fragment = document.createDocumentFragment();
    content.gallery.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `gallery-item${item.shape === "wide" ? " is-wide" : ""}${item.shape === "portrait" ? " is-portrait" : ""}`;
      button.dataset.category = item.category;
      button.dataset.galleryIndex = String(index);
      button.setAttribute("aria-label", `Open image: ${item.title}`);
      button.innerHTML = `
        <img src="${item.src}" alt="${item.alt}" loading="lazy" />
        <span class="gallery-item__zoom" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/></svg>
        </span>
        <span class="gallery-item__copy"><strong>${item.title}</strong><span>${item.meta}</span></span>
      `;
      button.addEventListener("click", () => openLightbox(index));
      fragment.append(button);
    });
    grid.replaceChildren(fragment);
    setGalleryFilter("all");
  }

  function setGalleryFilter(filter) {
    const items = selectAll(".gallery-item");
    visibleGallery = [];

    items.forEach((item) => {
      const matches = filter === "all" || item.dataset.category === filter;
      item.hidden = !matches;
      if (matches) visibleGallery.push(Number(item.dataset.galleryIndex));
    });

    selectAll(".filter-button").forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    const count = select("#galleryCount");
    if (count) count.textContent = `${visibleGallery.length} ${visibleGallery.length === 1 ? "moment" : "moments"}`;
  }

  function setupGalleryFilters() {
    selectAll(".filter-button").forEach((button) => {
      button.addEventListener("click", () => setGalleryFilter(button.dataset.filter || "all"));
    });
  }

  function updateLightbox(originalIndex) {
    const item = content.gallery?.[originalIndex];
    if (!item) return;
    const image = select("#lightboxImage");
    const title = select("#lightboxTitle");
    const meta = select("#lightboxMeta");
    if (image) {
      image.src = item.src;
      image.alt = item.alt;
    }
    if (title) title.textContent = item.title;
    if (meta) meta.textContent = item.meta;
    currentLightboxIndex = Math.max(0, visibleGallery.indexOf(originalIndex));
  }

  function openLightbox(originalIndex) {
    const dialog = select("#lightbox");
    if (!dialog) return;
    updateLightbox(originalIndex);
    document.body.classList.add("lightbox-open");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeLightbox() {
    const dialog = select("#lightbox");
    if (!dialog) return;
    document.body.classList.remove("lightbox-open");
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
  }

  function stepLightbox(direction) {
    if (!visibleGallery.length) return;
    currentLightboxIndex = (currentLightboxIndex + direction + visibleGallery.length) % visibleGallery.length;
    updateLightbox(visibleGallery[currentLightboxIndex]);
  }

  function setupLightbox() {
    const dialog = select("#lightbox");
    select("#lightboxClose")?.addEventListener("click", closeLightbox);
    select("#lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
    select("#lightboxNext")?.addEventListener("click", () => stepLightbox(1));

    dialog?.addEventListener("click", (event) => {
      if (event.target === dialog) closeLightbox();
    });
    dialog?.addEventListener("close", () => document.body.classList.remove("lightbox-open"));

    document.addEventListener("keydown", (event) => {
      if (!dialog?.open) return;
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "Escape") closeLightbox();
    });
  }

  function renderTeam() {
    const grid = select("#teamGrid");
    if (!grid || !Array.isArray(content.leadership)) return;

    const fragment = document.createDocumentFragment();
    content.leadership.forEach((member, index) => {
      const card = document.createElement("article");
      card.className = "team-card reveal";
      card.dataset.reveal = "";
      card.dataset.delay = String(index * 75);
      card.innerHTML = `
        <div class="team-avatar" aria-hidden="true">${member.initials}</div>
        <h3>${member.name}</h3>
        <span class="team-role">${member.role}</span>
        <span class="team-group">${member.group}</span>
      `;
      fragment.append(card);
    });
    grid.replaceChildren(fragment);
  }

  function setupTheme() {
    const root = document.documentElement;
    const toggle = select("#themeToggle");
    const meta = select('meta[name="theme-color"]');
    const stored = localStorage.getItem("bvdu-acm-theme");
    const initial = stored === "light" || stored === "dark" ? stored : "dark";

    const apply = (theme) => {
      root.dataset.theme = theme;
      if (toggle) toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      if (meta) meta.content = theme === "dark" ? "#07111f" : "#edf5fb";
    };

    apply(initial);
    toggle?.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      apply(next);
      localStorage.setItem("bvdu-acm-theme", next);
    });
  }

  function setupMobileMenu() {
    const toggle = select("#menuToggle");
    const menu = select("#mobileMenu");
    if (!toggle || !menu) return;

    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      menu.hidden = true;
      document.body.classList.remove("menu-open");
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        close();
      } else {
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close navigation menu");
        menu.hidden = false;
        document.body.classList.add("menu-open");
      }
    });

    selectAll("a", menu).forEach((link) => link.addEventListener("click", close));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) close();
    });
  }

  function setupReveal() {
    const elements = selectAll("[data-reveal]");
    elements.forEach((element) => {
      if (element.dataset.delay) element.style.setProperty("--reveal-delay", `${element.dataset.delay}ms`);
    });

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px" });

    elements.forEach((element) => observer.observe(element));
  }

  function setupCounters() {
    const values = selectAll("[data-count]");
    if (!values.length) return;

    const animate = (element) => {
      if (element.dataset.animated === "true") return;
      element.dataset.animated = "true";
      const target = Number(element.dataset.count || 0);
      const suffix = element.dataset.suffix || "";
      const duration = 1050;
      const start = performance.now();

      const frame = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };

    if (reducedMotion.matches) {
      values.forEach((value) => {
        value.dataset.animated = "true";
        value.textContent = `${value.dataset.count || "0"}${value.dataset.suffix || ""}`;
      });
      return;
    }

    if (!("IntersectionObserver" in window)) {
      values.forEach((value) => animate(value));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.55 });

    values.forEach((value) => observer.observe(value));
  }

  function setupScrollEffects() {
    const header = select("#siteHeader");
    const progress = select("#pageProgress");
    let ticking = false;

    const update = () => {
      const top = window.scrollY;
      header?.classList.toggle("is-scrolled", top > 18);
      if (progress) {
        const range = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${range > 0 ? Math.min(100, (top / range) * 100) : 0}%`;
      }
      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  function setupActiveNavigation() {
    const links = selectAll('.desktop-nav a[href^="#"]');
    const sections = links.map((link) => select(link.getAttribute("href"))).filter(Boolean);
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`));
    }, { rootMargin: "-30% 0px -58%", threshold: [0.01, 0.15, 0.3] });

    sections.forEach((section) => observer.observe(section));
  }

  function setupEventCarousel() {
    const track = select("#eventTrack");
    if (!track) return;
    const amount = () => Math.min(430, track.clientWidth * 0.82);
    select("#eventsPrev")?.addEventListener("click", () => track.scrollBy({ left: -amount(), behavior: reducedMotion.matches ? "auto" : "smooth" }));
    select("#eventsNext")?.addEventListener("click", () => track.scrollBy({ left: amount(), behavior: reducedMotion.matches ? "auto" : "smooth" }));
  }

  function setupCursorGlow() {
    const glow = select("#cursorGlow");
    if (!glow || reducedMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    window.addEventListener("pointermove", (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  function setupTiltCards() {
    if (reducedMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    selectAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(x * 7).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  function setupNetworkCanvas() {
    const canvas = select("#networkCanvas");
    if (!canvas || reducedMotion.matches) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let width = 0;
    let height = 0;
    let ratio = 1;
    let nodes = [];
    let pointer = { x: -1000, y: -1000, active: false };
    let animationFrame = 0;

    const makeNodes = () => {
      const count = Math.max(24, Math.min(58, Math.round((width * height) / 24000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.17,
        vy: (Math.random() - 0.5) * 0.17,
        r: Math.random() * 1.5 + 0.7
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      makeNodes();
    };

    const drawLine = (a, b, distance, maxDistance, pointerLine = false) => {
      const alpha = Math.max(0, 1 - distance / maxDistance) * (pointerLine ? 0.27 : 0.11);
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.strokeStyle = pointerLine ? `rgba(34, 211, 197, ${alpha})` : `rgba(84, 175, 235, ${alpha})`;
      context.lineWidth = pointerLine ? 0.9 : 0.65;
      context.stroke();
    };

    const frame = () => {
      context.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -5) node.x = width + 5;
        if (node.x > width + 5) node.x = -5;
        if (node.y < -5) node.y = height + 5;
        if (node.y > height + 5) node.y = -5;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 125) drawLine(node, other, distance, 125);
        }

        if (pointer.active) {
          const distance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
          if (distance < 180) drawLine(node, pointer, distance, 180, true);
        }

        context.beginPath();
        context.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        context.fillStyle = "rgba(122, 202, 249, 0.38)";
        context.fill();
      }
      animationFrame = requestAnimationFrame(frame);
    };

    const hero = select("#home");
    hero?.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true };
    }, { passive: true });
    hero?.addEventListener("pointerleave", () => { pointer.active = false; });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();
    frame();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
      } else {
        cancelAnimationFrame(animationFrame);
        frame();
      }
    });
  }

  function setupImageFallbacks() {
    selectAll("img").forEach((image) => {
      image.addEventListener("error", () => {
        image.closest(".gallery-item, .event-card__media, .hero-photo, .about-story__media")?.classList.add("image-missing");
        image.hidden = true;
      }, { once: true });
    });
  }

  function initialize() {
    renderStats();
    renderPrograms();
    renderUpcoming();
    renderEvents();
    renderGallery();
    renderTeam();

    assignLinks();
    setupTheme();
    setupMobileMenu();
    setupGalleryFilters();
    setupLightbox();
    setupReveal();
    setupCounters();
    setupScrollEffects();
    setupActiveNavigation();
    setupEventCarousel();
    setupCursorGlow();
    setupTiltCards();
    setupNetworkCanvas();
    setupImageFallbacks();

    const year = select("#currentYear");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
