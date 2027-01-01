(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;

  const SECTION_META = [
    { id: "portada", roman: "I", label: "PORTADA" },
    { id: "trabajo", roman: "II", label: "TRABAJO DESTACADO" },
    { id: "opinion", roman: "III", label: "LA OPINIÓN" },
    { id: "cobertura", roman: "IV", label: "LO QUE CUBRO" },
    { id: "mesa", roman: "V", label: "EN MI MESA" },
    { id: "wallpapers", roman: "VI", label: "WALLPAPERS" },
    { id: "instagram", roman: "VII", label: "EN INSTAGRAM" },
    { id: "newsletter", roman: "VIII", label: "APPSTRACT" },
    { id: "colaboraciones", roman: "IX", label: "COLABORACIONES" },
    { id: "contacto", roman: "X", label: "CONTACTO" }
  ];

  const state = {
    topic: "Todos",
    format: "Todos",
    showAllWork: false,
    isMobile: window.innerWidth < 768,
    selectedDeskId: content.desk.items[0] ? content.desk.items[0].id : null,
    wallpaperCategory: "Todos",
    selectedWallpaperId:
      content.wallpapers && content.wallpapers.items[0] ? content.wallpapers.items[0].id : null,
    wallpaperClockTone:
      content.wallpapers && content.wallpapers.items[0]
        ? content.wallpapers.items[0].clockTone
        : "light",
    wallpaperNotifications: false,
    selectedIgId:
      content.instagram && content.instagram.items[0] ? content.instagram.items[0].id : null,
    igEmbedActivated: false,
    fastRead: false
  };

  const carouselControllers = {};

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatSpanishDate(date) {
    const months = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
    const dd = String(date.getDate()).padStart(2, "0");
    return `${dd} ${months[date.getMonth()]} ${date.getFullYear()}`;
  }

  function renderPhotoBox({ image, alt, ratioClass, imgClass, imageFit, imagePosition, eager, topLeft, topRight, title, hint }) {
    if (image) {
      const loadingAttr = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
      const extraClass = imgClass ? ` class="${escapeHTML(imgClass)}"` : "";
      const posStyle = imagePosition ? ` style="object-position:${escapeHTML(imagePosition)}"` : "";
      const fitClass = imageFit === "contain" ? " photo-box--contain" : "";
      return `
        <div class="photo-box ${ratioClass}${fitClass}">
          <img src="${escapeHTML(image)}" alt="${escapeHTML(alt)}"${extraClass}${posStyle} ${loadingAttr} />
        </div>
      `;
    }

    return `
      <div class="photo-box ${ratioClass}">
        <div class="photo-placeholder">
          <div class="photo-placeholder-top">
            <span>${escapeHTML(topLeft)}</span>
            <span>${escapeHTML(topRight)}</span>
          </div>
          <div class="photo-placeholder-center">
            <div class="photo-placeholder-title">${escapeHTML(title)}</div>
            ${hint ? `<p class="photo-placeholder-hint">${escapeHTML(hint)}</p>` : ""}
          </div>
          <div class="photo-accent-bar" aria-hidden="true"></div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     1. CABECERA, PORTADA Y PIE
     ======================================================================== */
  function renderChromeAndHero() {
    document.title = content.meta.siteTitle;

    const nameEl = document.getElementById("masthead-name");
    const edEl = document.getElementById("masthead-edition");
    const dateEl = document.getElementById("masthead-date");
    const colophonEl = document.getElementById("footer-colophon");

    if (nameEl) nameEl.textContent = content.meta.brandShort;
    if (edEl) edEl.textContent = content.meta.editionLabel;
    if (dateEl) dateEl.textContent = formatSpanishDate(new Date());
    if (colophonEl) {
      const parts = [
        content.meta.colophonName || content.meta.brandShort,
        content.meta.year,
        content.meta.location
      ].filter(Boolean);
      colophonEl.textContent = parts.join(" · ");
    }

    // Titular de portada
    const heroTitle = document.getElementById("hero-title");
    if (heroTitle) {
      heroTitle.innerHTML = content.hero.headlineLines
        .map((line, idx) => {
          const cls = idx === content.hero.accentLineIndex ? ' class="is-accent"' : "";
          return `<span${cls}>${escapeHTML(line)}</span>`;
        })
        .join("<br />");
    }

    // Entradilla con marcas para «Lectura en 20 s»
    const heroLead = document.getElementById("hero-lead");
    if (heroLead) {
      heroLead.innerHTML = content.hero.leadSegments
        .map((seg) =>
          seg.highlight
            ? `<span class="fast-key">${escapeHTML(seg.text)}</span>`
            : `<span class="fast-dim">${escapeHTML(seg.text)}</span>`
        )
        .join("");
    }

    const ctaPrimary = document.getElementById("hero-cta-primary");
    const ctaSecondary = document.getElementById("hero-cta-secondary");
    if (ctaPrimary) {
      ctaPrimary.innerHTML = `<span class="fast-key">${escapeHTML(content.hero.primaryCtaLabel)}</span> <span class="cta-arrow" aria-hidden="true">→</span>`;
    }
    if (ctaSecondary) {
      ctaSecondary.textContent = content.hero.secondaryCtaLabel;
    }

    // Banda de estado editorial «Probando ahora» en portada
    const testingEl = document.getElementById("hero-testing-now");
    if (testingEl) {
      const list = Array.isArray(content.hero.testingNow) ? content.hero.testingNow.filter(Boolean) : [];
      if (list.length > 0) {
        testingEl.innerHTML = `<span class="testing-dot" aria-hidden="true"></span>PROBANDO AHORA: <strong>${escapeHTML(list.join(" · "))}</strong>`;
      } else {
        testingEl.innerHTML = `SECCIÓN ACTIVA: <strong>I. PORTADA</strong>`;
      }
    }

    // Retrato real (o espacio técnico limpio)
    const portrait = content.hero.portrait;
    const figureEl = document.getElementById("hero-figure");
    if (figureEl) {
      figureEl.innerHTML = `
        ${renderPhotoBox({
          image: portrait.image,
          alt: portrait.alt,
          ratioClass: "photo-box--portrait",
          imgClass: "hero-portrait-img",
          eager: true,
          topLeft: portrait.placeholderLabel,
          topRight: "4:5",
          title: "RETRATO REAL",
          hint: portrait.placeholderHint
        })}
        ${portrait.caption ? `<figcaption class="photo-caption">${escapeHTML(portrait.caption)}</figcaption>` : ""}
      `;
    }
  }

  /* ========================================================================
     2. TRABAJO DESTACADO + FILTROS
     ======================================================================== */
  function renderWorkFilters() {
    const topicBox = document.getElementById("topic-filters");
    const formatBox = document.getElementById("format-filters");
    const introEl = document.getElementById("work-intro");
    if (introEl) introEl.textContent = content.work.intro;

    if (topicBox) {
      topicBox.innerHTML = content.work.topics
        .map(
          (topic) => `
          <button
            type="button"
            class="filter-btn"
            data-filter-topic="${escapeHTML(topic)}"
            aria-pressed="${state.topic === topic ? "true" : "false"}"
          >
            ${escapeHTML(topic)}
          </button>`
        )
        .join("");

      topicBox.querySelectorAll("[data-filter-topic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.topic = btn.getAttribute("data-filter-topic");
          state.showAllWork = false;
          renderWorkFilters();
          renderWorkItems();
        });
      });
    }

    if (formatBox) {
      formatBox.innerHTML = content.work.formats
        .map(
          (fmt) => `
          <button
            type="button"
            class="filter-btn"
            data-filter-format="${escapeHTML(fmt)}"
            aria-pressed="${state.format === fmt ? "true" : "false"}"
          >
            ${escapeHTML(fmt)}
          </button>`
        )
        .join("");

      formatBox.querySelectorAll("[data-filter-format]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.format = btn.getAttribute("data-filter-format");
          state.showAllWork = false;
          renderWorkFilters();
          renderWorkItems();
        });
      });
    }
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(url || "");
  }

  function getActionLabel(format, compact) {
    if (format === "Vídeo") return compact ? "Ver vídeo ↗" : "Ver vídeo en YouTube ↗";
    if (format === "Instagram") return compact ? "Instagram ↗" : "Ver en Instagram ↗";
    return compact ? "Leer ↗" : "Leer artículo ↗";
  }

  function formatMetaParts(item) {
    const seen = new Set();
    const parts = [];
    [item.topic, item.format, item.outlet, item.date].forEach((raw) => {
      const val = String(raw || "").trim();
      if (!val) return;
      const key = val.toUpperCase();
      if (seen.has(key)) return;
      seen.add(key);
      parts.push(val);
    });
    return parts;
  }

  function parseSpanishDateMs(dateStr) {
    const m = String(dateStr || "")
      .trim()
      .toUpperCase()
      .match(/^(\d{1,2})\s+([A-Z]{3})\s+(\d{4})$/);
    if (!m) return 0;
    const months = {
      ENE: 0, FEB: 1, MAR: 2, ABR: 3, MAY: 4, JUN: 5,
      JUL: 6, AGO: 7, SEP: 8, OCT: 9, NOV: 10, DIC: 11
    };
    const monthIdx = months[m[2]];
    if (monthIdx === undefined) return 0;
    return new Date(Number(m[3]), monthIdx, Number(m[1]), 12, 0, 0).getTime();
  }

  /**
   * Elige dinámicamente la pieza grande de apertura en Trabajo destacado:
   * 1. Si hay una pieza publicada en los últimos 3 días, siempre abre portada la más reciente.
   * 2. Pasados esos 3 días, rota automáticamente cada día entre las piezas recientes
   *    con imagen del filtro activo para que el destacado nunca se quede estancado.
   */
  function pickDynamicLead(items) {
    if (!items || items.length <= 1) return items[0];

    const now = Date.now();
    const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

    const dated = items
      .map((item) => ({ item, ts: parseSpanishDateMs(item.date) }))
      .filter((entry) => entry.ts > 0)
      .sort((a, b) => b.ts - a.ts);

    // 1. Novedad reciente (<= 3 días) con imagen: toma el foco principal automáticamente
    const latestVisual = dated.find((entry) => entry.item.image) || dated[0];
    if (
      latestVisual &&
      now - latestVisual.ts <= THREE_DAYS_MS &&
      latestVisual.ts <= now + 86400000
    ) {
      return latestVisual.item;
    }

    // 2. Rotación diaria determinista entre las piezas más recientes con imagen
    const visualPool = [];
    const seenIds = new Set();
    dated.forEach(({ item }) => {
      if (item.image && !seenIds.has(item.id) && visualPool.length < 5) {
        seenIds.add(item.id);
        visualPool.push(item);
      }
    });
    items.forEach((item) => {
      if (item.image && !seenIds.has(item.id) && visualPool.length < 5) {
        seenIds.add(item.id);
        visualPool.push(item);
      }
    });

    const pool = visualPool.length > 0 ? visualPool : items.slice(0, 5);
    const daySeed = Math.floor(now / 86400000);
    return pool[daySeed % pool.length];
  }

  function renderWorkItems() {
    const listBox = document.getElementById("work-list");
    const moreWrap = document.getElementById("work-more-wrap");
    const statusEl = document.getElementById("work-status");
    if (!listBox) return;

    const filtered = content.work.items.filter((item) => {
      const okTopic = state.topic === "Todos" || item.topic === state.topic;
      const okFormat = state.format === "Todos" || item.format === state.format;
      return okTopic && okFormat;
    });

    if (statusEl) {
      statusEl.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "pieza" : "piezas"} (${state.topic}, ${state.format}).`;
    }

    if (filtered.length === 0) {
      listBox.innerHTML = `<li class="empty-state">No hay piezas con esa combinación de tema y formato todavía.</li>`;
      if (moreWrap) moreWrap.innerHTML = "";
      refreshCarousel("work-list", true);
      return;
    }

    const dynamicLead = pickDynamicLead(filtered);
    const ordered = dynamicLead
      ? [dynamicLead, ...filtered.filter((item) => item !== dynamicLead)]
      : filtered;

    const isUnfiltered = state.topic === "Todos" && state.format === "Todos";
    const limit = content.work.initialVisibleCount || 7;
    const isMobileView = window.innerWidth < 768;
    const visibleItems =
      !isMobileView && isUnfiltered && !state.showAllWork && ordered.length > limit
        ? ordered.slice(0, limit)
        : ordered;

    const [lead, ...rest] = visibleItems;
    const leadExternal = isExternalUrl(lead.url);
    const leadActionLabel = getActionLabel(lead.format, false);
    const hasLeadPhoto = Boolean(lead.image);

    const leadHtml = `
      <li class="work-item work-item--lead ${hasLeadPhoto ? "" : "work-lead-piece--typographic"}">
        <article class="work-lead-piece ${hasLeadPhoto ? "" : "work-lead-piece--typographic"}">
          ${
            hasLeadPhoto
              ? `
            <div class="work-lead-media">
              ${renderPhotoBox({
                image: lead.image,
                alt: lead.imageAlt,
                ratioClass: "photo-box--landscape"
              })}
            </div>
          `
              : ""
          }

          <div class="work-lead-body">
            <div>
              <p class="work-meta-line">
                ${formatMetaParts(lead)
                  .map((p) => escapeHTML(p))
                  .join('<span class="accent-sep">/</span>')}
              </p>
              <h3 class="work-lead-title">
                <a href="${escapeHTML(lead.url)}" ${leadExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}>
                  ${escapeHTML(lead.title)}
                </a>
              </h3>
              <p class="work-lead-summary fast-dim">${escapeHTML(lead.summary)}</p>
            </div>

            <div class="work-lead-cta">
              <a
                href="${escapeHTML(lead.url)}"
                class="link-primary"
                ${leadExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}
              >
                ${leadActionLabel}
              </a>
            </div>
          </div>
        </article>
      </li>
    `;

    const rowsHtml = rest
      .map((item) => {
        const external = isExternalUrl(item.url);
        const linkText = getActionLabel(item.format, true);
        const hasThumb = Boolean(item.image);
        const subMeta = [item.topic, item.format, item.date]
          .filter((v) => v && v.toUpperCase() !== String(item.outlet || "").toUpperCase())
          .filter((v, idx, arr) => arr.findIndex((x) => x.toUpperCase() === v.toUpperCase()) === idx);
        return `
          <li class="work-item work-row ${hasThumb ? "work-row--with-thumb" : ""}">
            <div class="work-row-meta">
              <strong>${escapeHTML(item.outlet)}</strong><br />
              ${escapeHTML(subMeta.join(" · "))}
            </div>
            <div class="work-row-content">
              ${
                hasThumb
                  ? `
                <a
                  href="${escapeHTML(item.url)}"
                  class="work-thumb-link"
                  aria-hidden="true"
                  tabindex="-1"
                  ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}
                >
                  <img src="${escapeHTML(item.image)}" alt="" class="work-thumb-img" loading="lazy" />
                </a>
              `
                  : ""
              }
              <div class="work-row-text">
                <h3 class="work-row-title">
                  <a href="${escapeHTML(item.url)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
                    ${escapeHTML(item.title)}
                  </a>
                </h3>
                <p class="work-row-summary fast-dim">${escapeHTML(item.summary)}</p>
              </div>
            </div>
            <a
              href="${escapeHTML(item.url)}"
              class="work-row-link"
              ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}
            >
              ${linkText}
            </a>
          </li>
        `;
      })
      .join("");

    listBox.innerHTML = leadHtml + rowsHtml;

    if (moreWrap) {
      if (!isMobileView && isUnfiltered && filtered.length > limit) {
        moreWrap.innerHTML = `
          <button type="button" id="toggle-all-work-btn" class="control-btn">
            ${
              state.showAllWork
                ? `Mostrar selección principal (${limit})`
                : `Ver todas las piezas (${filtered.length}) ↓`
            }
          </button>
        `;
        const toggleBtn = document.getElementById("toggle-all-work-btn");
        if (toggleBtn) {
          toggleBtn.addEventListener("click", () => {
            state.showAllWork = !state.showAllWork;
            renderWorkItems();
          });
        }
      } else {
        moreWrap.innerHTML = "";
      }
    }

    refreshCarousel("work-list", true);
  }

  /* ========================================================================
     3. LO QUE CUBRO
     ======================================================================== */
  function renderCoverage() {
    const noteEl = document.getElementById("coverage-note");
    const listEl = document.getElementById("coverage-list");
    if (noteEl) noteEl.textContent = content.coverage.sideNote;
    if (!listEl) return;

    listEl.innerHTML = content.coverage.areas
      .map(
        (area) => `
        <li class="coverage-item">
          <span class="coverage-num">${escapeHTML(area.number)}</span>
          <div>
            <h3 class="coverage-name">
              <span class="${area.highlight ? "fast-key" : ""}">${escapeHTML(area.name)}</span>
            </h3>
            <p class="coverage-desc fast-dim">${escapeHTML(area.description)}</p>
            <p class="coverage-focus">${escapeHTML(area.focus)}</p>
          </div>
        </li>
      `
      )
      .join("");
  }

  /* ========================================================================
     4. EN MI MESA (LISTA + VISOR FOTOGRÁFICO + ENLACE AMAZON)
     ======================================================================== */
  function renderDeskPreview(item) {
    const previewEl = document.getElementById("desk-preview");
    if (!previewEl || !item) return;

    const buyHtml = item.buyUrl
      ? `
        <div class="desk-preview-actions">
          <a
            href="${escapeHTML(item.buyUrl)}"
            class="link-primary"
            target="_blank"
            rel="noopener noreferrer sponsored"
          >
            ${escapeHTML(item.buyLabel || "Ver en Amazon")} ↗
          </a>
        </div>
      `
      : "";

    const ambientStyle = item.image
      ? ` style="--ambient-photo:url('${escapeHTML(item.image)}')"`
      : "";

    previewEl.innerHTML = `
      <div class="desk-preview-card"${ambientStyle}>
        ${renderPhotoBox({
          image: item.image,
          alt: item.imageAlt,
          ratioClass: "photo-box--desk",
          imageFit: item.imageFit,
          imagePosition: item.imagePosition,
          topLeft: item.role,
          topRight: item.since,
          title: item.device,
          hint: "Sube una foto real de este aparato en assets/desk/ y enlázala en data/content.js"
        })}
        <div class="desk-preview-header">
          <span class="mono-meta">${escapeHTML(item.role)} · ${escapeHTML(item.since)}</span>
          <h3 class="desk-preview-title">${escapeHTML(item.device)}</h3>
        </div>
        <p class="desk-preview-verdict">${escapeHTML(item.verdict)}</p>
        ${buyHtml}
      </div>
    `;
  }

  function renderDesk() {
    const introEl = document.getElementById("desk-intro");
    const listEl = document.getElementById("desk-list");
    if (introEl) introEl.textContent = content.desk.intro;
    if (!listEl) return;

    listEl.innerHTML = content.desk.items
      .map((item) => {
        const isSelected = item.id === state.selectedDeskId;
        const buyLinkInline = item.buyUrl
          ? `
            <a
              href="${escapeHTML(item.buyUrl)}"
              class="desk-buy-link"
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              ${escapeHTML(item.buyLabel || "Ver en Amazon")} ↗
            </a>
          `
          : "";
        const ambientStyle = item.image
          ? ` style="--ambient-photo:url('${escapeHTML(item.image)}')"`
          : "";
        return `
          <div class="desk-item ${isSelected ? "is-selected" : ""}" role="listitem" data-desk-id="${escapeHTML(item.id)}"${ambientStyle}>
            <div class="desk-row-shell">
              <button
                type="button"
                class="desk-trigger"
                aria-expanded="${isSelected ? "true" : "false"}"
                data-desk-select="${escapeHTML(item.id)}"
              >
                <div>
                  <div class="desk-role">${escapeHTML(item.role)} · ${escapeHTML(item.since)}</div>
                  <div class="desk-device">${escapeHTML(item.device)}</div>
                  <p class="desk-verdict-inline fast-dim">${escapeHTML(item.verdict)}</p>
                </div>
                <span class="desk-indicator" aria-hidden="true">${isSelected ? "→" : "+"}</span>
              </button>
              ${buyLinkInline}
            </div>

            <div class="desk-mobile-detail" ${isSelected ? "" : "hidden"}>
              ${renderPhotoBox({
                image: item.image,
                alt: item.imageAlt,
                ratioClass: "photo-box--desk",
                imageFit: item.imageFit,
                imagePosition: item.imagePosition,
                topLeft: item.role,
                topRight: item.since,
                title: item.device,
                hint: "Añade tu foto real en assets/desk/ y enlázala en data/content.js"
              })}
            </div>
          </div>
        `;
      })
      .join("");

    const activeItem =
      content.desk.items.find((i) => i.id === state.selectedDeskId) || content.desk.items[0];
    renderDeskPreview(activeItem);

    listEl.querySelectorAll("[data-desk-select]").forEach((btn) => {
      const id = btn.getAttribute("data-desk-select");

      const activate = () => {
        if (state.selectedDeskId === id) return;
        state.selectedDeskId = id;
        updateDeskSelection();
      };

      btn.addEventListener("click", () => {
        state.selectedDeskId = id;
        updateDeskSelection();
      });

      // En escritorio, cambiar el visor suavemente al pasar el cursor o tabular
      btn.addEventListener("mouseenter", () => {
        if (window.innerWidth >= 768) activate();
      });
      btn.addEventListener("focus", () => {
        if (window.innerWidth >= 768) activate();
      });
    });
  }

  function updateDeskSelection() {
    const listEl = document.getElementById("desk-list");
    if (!listEl) return;

    listEl.querySelectorAll(".desk-item").forEach((row) => {
      const id = row.getAttribute("data-desk-id");
      const selected = id === state.selectedDeskId;
      row.classList.toggle("is-selected", selected);

      const trigger = row.querySelector(".desk-trigger");
      const indicator = row.querySelector(".desk-indicator");
      const mobileDetail = row.querySelector(".desk-mobile-detail");
      if (trigger) trigger.setAttribute("aria-expanded", selected ? "true" : "false");
      if (indicator) indicator.textContent = selected ? "→" : "+";
      if (mobileDetail) mobileDetail.hidden = !selected;
    });

    const activeItem = content.desk.items.find((i) => i.id === state.selectedDeskId);
    renderDeskPreview(activeItem);
  }

  /* ========================================================================
     5. WALLPAPERS (HOJA DE CONTACTOS + PANTALLA DE BLOQUEO + LIGHTBOX)
     ======================================================================== */
  function getLockscreenTimeParts() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const days = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    const months = [
      "enero", "febrero", "marzo", "abril", "mayo", "junio",
      "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];
    return {
      time: `${hh}:${mm}`,
      date: `${days[now.getDay()]}, ${now.getDate()} de ${months[now.getMonth()]}`
    };
  }

  function openWallpaperLightbox(item) {
    const modal = document.getElementById("wallpaper-lightbox");
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const dl = document.getElementById("lightbox-download");
    if (!modal || !img || !item) return;

    img.src = item.full;
    img.alt = item.title;
    if (caption) {
      caption.textContent = `${item.number} · ${item.title} · ${item.resolution} · ${item.size}`;
    }
    if (dl) {
      dl.href = item.full;
      dl.setAttribute("download", item.filename);
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeWallpaperLightbox() {
    const modal = document.getElementById("wallpaper-lightbox");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderWallpaperStage() {
    const stageEl = document.getElementById("wallpaper-stage");
    if (!stageEl || !content.wallpapers) return;

    const item =
      content.wallpapers.items.find((w) => w.id === state.selectedWallpaperId) ||
      content.wallpapers.items[0];
    if (!item) return;

    const clock = getLockscreenTimeParts();
    const toneClass = state.wallpaperClockTone === "dark" ? "is-clock-dark" : "is-clock-light";

    const notificationsHtml = state.wallpaperNotifications
      ? `
        <div class="phone-notifs" aria-hidden="true">
          <div class="phone-notif">
            <span class="phone-notif-app">ANDRO4ALL</span>
            <span class="phone-notif-text">Nuevo análisis publicado · Hace 4 min</span>
          </div>
          <div class="phone-notif">
            <span class="phone-notif-app">MENSAJE</span>
            <span class="phone-notif-text">¿Qué tal la cámara de noche?</span>
          </div>
        </div>
      `
      : "";

    const ambientStyle = item.thumb || item.full
      ? ` style="--ambient-photo:url('${escapeHTML(item.thumb || item.full)}')"`
      : "";

    stageEl.innerHTML = `
      <div class="wallpaper-stage-card"${ambientStyle}>
        <div class="phone-stage-frame">
          <div class="phone-mockup ${toneClass}">
            <img
              src="${escapeHTML(item.thumb || item.full)}"
              alt="Vista previa de ${escapeHTML(item.title)} en pantalla de bloqueo"
              class="phone-bg-img"
            />
            <div class="phone-island" aria-hidden="true"></div>
            <div class="phone-lock-ui">
              <div class="phone-date" data-lock-date>${escapeHTML(clock.date)}</div>
              <div class="phone-time" data-lock-time>${escapeHTML(clock.time)}</div>
            </div>
            ${notificationsHtml}
            <div class="phone-home-bar" aria-hidden="true"></div>
          </div>
        </div>

        <div class="wallpaper-stage-meta">
          <div class="wallpaper-stage-top">
            <span class="mono-meta">${escapeHTML(item.number)} / ${formatPad(content.wallpapers.items.length)} · ${escapeHTML(item.category)}</span>
            <span class="mono-meta">${escapeHTML(item.resolution)} · ${escapeHTML(item.size)}</span>
          </div>
          <h3 class="wallpaper-stage-title">${escapeHTML(item.title)}</h3>

          <div class="wallpaper-toggles">
            <button
              type="button"
              class="control-btn"
              id="wp-toggle-clock"
              aria-pressed="${state.wallpaperClockTone === "dark" ? "true" : "false"}"
            >
              Reloj: ${state.wallpaperClockTone === "dark" ? "Oscuro" : "Claro"}
            </button>
            <button
              type="button"
              class="control-btn"
              id="wp-toggle-notifs"
              aria-pressed="${state.wallpaperNotifications ? "true" : "false"}"
            >
              ${state.wallpaperNotifications ? "Notificaciones: ON" : "Simular avisos"}
            </button>
          </div>

          <div class="wallpaper-stage-actions">
            <a
              href="${escapeHTML(item.full)}"
              download="${escapeHTML(item.filename)}"
              class="action-solid"
            >
              Descargar original ↓
            </a>
            <button type="button" id="wp-open-lightbox" class="link-secondary">
              Ver completo
            </button>
          </div>
        </div>
      </div>
    `;

    const clockBtn = document.getElementById("wp-toggle-clock");
    if (clockBtn) {
      clockBtn.addEventListener("click", () => {
        state.wallpaperClockTone = state.wallpaperClockTone === "dark" ? "light" : "dark";
        renderWallpaperStage();
      });
    }

    const notifsBtn = document.getElementById("wp-toggle-notifs");
    if (notifsBtn) {
      notifsBtn.addEventListener("click", () => {
        state.wallpaperNotifications = !state.wallpaperNotifications;
        renderWallpaperStage();
      });
    }

    const fullBtn = document.getElementById("wp-open-lightbox");
    if (fullBtn) {
      fullBtn.addEventListener("click", () => openWallpaperLightbox(item));
    }
  }

  function renderWallpaperFilters() {
    const filterBox = document.getElementById("wallpaper-filters");
    const introEl = document.getElementById("wallpapers-intro");
    if (!content.wallpapers) return;
    if (introEl) introEl.textContent = content.wallpapers.intro;
    if (!filterBox) return;

    filterBox.innerHTML = content.wallpapers.categories
      .map((cat) => {
        const count =
          cat === "Todos"
            ? content.wallpapers.items.length
            : content.wallpapers.items.filter((i) => i.category === cat).length;
        return `
          <button
            type="button"
            class="filter-btn"
            data-wp-cat="${escapeHTML(cat)}"
            aria-pressed="${state.wallpaperCategory === cat ? "true" : "false"}"
          >
            ${escapeHTML(cat)} <span class="filter-count">${count}</span>
          </button>
        `;
      })
      .join("");

    filterBox.querySelectorAll("[data-wp-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.wallpaperCategory = btn.getAttribute("data-wp-cat");
        renderWallpaperFilters();
        renderWallpapersList();
      });
    });
  }

  function renderWallpapersList() {
    const listEl = document.getElementById("wallpapers-list");
    const statusEl = document.getElementById("wallpapers-status");
    if (!listEl || !content.wallpapers) return;

    const filtered = content.wallpapers.items.filter(
      (item) => state.wallpaperCategory === "Todos" || item.category === state.wallpaperCategory
    );

    if (!filtered.some((i) => i.id === state.selectedWallpaperId) && filtered[0]) {
      state.selectedWallpaperId = filtered[0].id;
      state.wallpaperClockTone = filtered[0].clockTone;
    }

    if (statusEl) {
      statusEl.textContent = `Mostrando ${filtered.length} fondos en ${state.wallpaperCategory}.`;
    }

    listEl.innerHTML = filtered
      .map((item) => {
        const selected = item.id === state.selectedWallpaperId;
        return `
          <li class="wp-tile ${selected ? "is-selected" : ""}">
            <button
              type="button"
              class="wp-tile-btn"
              data-wp-select="${escapeHTML(item.id)}"
              aria-pressed="${selected ? "true" : "false"}"
              aria-label="Previsualizar fondo ${escapeHTML(item.number)}: ${escapeHTML(item.title)}"
            >
              <span class="wp-thumb-wrap">
                <img
                  src="${escapeHTML(item.thumb)}"
                  alt="${escapeHTML(item.title)}"
                  class="wp-thumb-img"
                  loading="lazy"
                />
              </span>
              <span class="wp-tile-meta">
                <span class="wp-tile-num">${escapeHTML(item.number)}</span>
                <span class="wp-tile-title">${escapeHTML(item.title)}</span>
              </span>
            </button>
          </li>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-wp-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-wp-select");
        const found = content.wallpapers.items.find((i) => i.id === id);
        if (!found) return;
        state.selectedWallpaperId = found.id;
        state.wallpaperClockTone = found.clockTone;

        listEl.querySelectorAll(".wp-tile").forEach((tile) => {
          const b = tile.querySelector("[data-wp-select]");
          const isMatch = b && b.getAttribute("data-wp-select") === id;
          tile.classList.toggle("is-selected", Boolean(isMatch));
          if (b) b.setAttribute("aria-pressed", isMatch ? "true" : "false");
        });
        renderWallpaperStage();
      });
    });

    renderWallpaperStage();
    refreshCarousel("wallpapers-list", true);
  }

  function setupWallpaperLightboxAndClock() {
    const closeBtn = document.getElementById("lightbox-close");
    const modal = document.getElementById("wallpaper-lightbox");
    if (closeBtn) closeBtn.addEventListener("click", closeWallpaperLightbox);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target.classList.contains("lightbox-stage")) {
          closeWallpaperLightbox();
        }
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeWallpaperLightbox();
    });

    // Actualiza la hora del simulador de pantalla de bloqueo cada 30 s
    setInterval(() => {
      const clock = getLockscreenTimeParts();
      document.querySelectorAll("[data-lock-time]").forEach((el) => (el.textContent = clock.time));
      document.querySelectorAll("[data-lock-date]").forEach((el) => (el.textContent = clock.date));
    }, 30000);
  }

  /* ========================================================================
     6. EN INSTAGRAM (VISOR DE REELS / POSTS + SELECTOR / CARRUSEL MÓVIL)
     ======================================================================== */
  function getInstagramEmbedUrl(url) {
    const m = String(url || "").match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/i);
    if (!m) return "";
    return `https://www.instagram.com/${m[1].toLowerCase()}/${m[2]}/embed/`;
  }

  function renderInstagramStage() {
    const stageEl = document.getElementById("ig-stage");
    if (!stageEl || !content.instagram) return;

    const items = content.instagram.items;
    const activeIdx = Math.max(
      0,
      items.findIndex((item) => item.id === state.selectedIgId)
    );
    const item = items[activeIdx];
    if (!item) return;

    const embedUrl = getInstagramEmbedUrl(item.url);
    const hasNativeVideo = Boolean(item.video);

    let playerHtml = "";
    if (hasNativeVideo) {
      playerHtml = `
        <div class="ig-native-wrap">
          <video
            class="ig-native-video"
            src="${escapeHTML(item.video)}"
            ${item.poster ? `poster="${escapeHTML(item.poster)}"` : ""}
            controls
            playsinline
            preload="metadata"
          ></video>
        </div>
      `;
    } else if (state.igEmbedActivated && embedUrl) {
      playerHtml = `
        <div class="ig-embed-wrap">
          <iframe
            id="ig-embed-frame"
            class="ig-embed-frame"
            src="${escapeHTML(embedUrl)}"
            title="Publicación de Instagram: ${escapeHTML(item.title)}"
            scrolling="no"
            frameborder="0"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>
      `;
    } else {
      playerHtml = `
        <div class="ig-lazy-cover">
          ${
            item.poster
              ? `<img src="${escapeHTML(item.poster)}" alt="${escapeHTML(item.title)}" class="ig-lazy-img" />`
              : ""
          }
          <div class="ig-lazy-overlay">
            <span class="mono-meta">${escapeHTML(item.number)} · ${escapeHTML(item.type)}</span>
            <h3 class="ig-lazy-title">${escapeHTML(item.title)}</h3>
            <button type="button" id="ig-load-embed-btn" class="action-solid">
              Cargar y reproducir aquí ▶
            </button>
          </div>
        </div>
      `;
    }

    stageEl.innerHTML = `
      <div class="ig-stage-card">
        <div class="ig-stage-bar">
          <span class="mono-meta"><strong>${escapeHTML(item.number)} / ${formatPad(items.length)}</strong> · ${escapeHTML(item.type)}</span>
          <a
            href="${escapeHTML(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="mono-meta mono-link"
          >
            Abrir en Instagram ↗
          </a>
        </div>

        ${playerHtml}

        <div class="ig-stage-foot">
          <div class="ig-stage-nav">
            <button
              type="button"
              class="carousel-btn"
              id="ig-stage-prev"
              aria-label="Publicación anterior"
              ${activeIdx <= 0 ? "disabled" : ""}
            >
              ←
            </button>
            <button
              type="button"
              class="carousel-btn"
              id="ig-stage-next"
              aria-label="Siguiente publicación"
              ${activeIdx >= items.length - 1 ? "disabled" : ""}
            >
              →
            </button>
          </div>
          <span class="mono-meta">${escapeHTML(item.title)}</span>
        </div>
      </div>
    `;

    const loadBtn = document.getElementById("ig-load-embed-btn");
    if (loadBtn) {
      loadBtn.addEventListener("click", () => {
        state.igEmbedActivated = true;
        renderInstagramStage();
      });
    }

    const prevBtn = document.getElementById("ig-stage-prev");
    const nextBtn = document.getElementById("ig-stage-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (activeIdx > 0) selectInstagramItem(items[activeIdx - 1].id, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (activeIdx < items.length - 1) selectInstagramItem(items[activeIdx + 1].id, true);
      });
    }
  }

  function selectInstagramItem(id, activateEmbed) {
    state.selectedIgId = id;
    if (activateEmbed) state.igEmbedActivated = true;

    const listEl = document.getElementById("ig-list");
    if (listEl) {
      listEl.querySelectorAll(".ig-card").forEach((card) => {
        const btn = card.querySelector("[data-ig-select]");
        const match = btn && btn.getAttribute("data-ig-select") === id;
        card.classList.toggle("is-selected", Boolean(match));
        if (btn) btn.setAttribute("aria-pressed", match ? "true" : "false");
      });
    }
    renderInstagramStage();
  }

  function renderInstagram() {
    if (!content.instagram) return;

    const introEl = document.getElementById("instagram-intro");
    const handleEl = document.getElementById("ig-handle");
    const profileLink = document.getElementById("ig-profile-link");
    const listEl = document.getElementById("ig-list");

    if (introEl) introEl.textContent = content.instagram.intro;
    if (handleEl) handleEl.textContent = content.instagram.handle;
    if (profileLink) profileLink.href = content.instagram.profileUrl;
    if (!listEl) return;

    listEl.innerHTML = content.instagram.items
      .map((item) => {
        const selected = item.id === state.selectedIgId;
        return `
          <li class="ig-card ${selected ? "is-selected" : ""}">
            <button
              type="button"
              class="ig-card-btn"
              data-ig-select="${escapeHTML(item.id)}"
              aria-pressed="${selected ? "true" : "false"}"
            >
              ${
                item.poster
                  ? `
                <span class="ig-card-poster">
                  <img src="${escapeHTML(item.poster)}" alt="${escapeHTML(item.title)}" loading="lazy" />
                </span>
              `
                  : ""
              }
              <span class="ig-card-top">
                <span class="ig-card-num">${escapeHTML(item.number)}</span>
                <span class="ig-card-type">${escapeHTML(item.type)} · ${escapeHTML(item.date)}</span>
              </span>
              <span class="ig-card-title">${escapeHTML(item.title)}</span>
              <span class="ig-card-caption fast-dim">${escapeHTML(item.caption)}</span>
              <span class="ig-card-cta">${selected ? "Mostrando en el visor →" : "Ver en el visor →"}</span>
            </button>
          </li>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-ig-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectInstagramItem(btn.getAttribute("data-ig-select"), true);
      });
    });

    renderInstagramStage();
    refreshCarousel("ig-list", true);

    // Escucha el evento MEASURE oficial de los embeds de Instagram para ajustar la altura exacta sin scroll
    if (!window.__igMeasureBound) {
      window.__igMeasureBound = true;
      window.addEventListener("message", (event) => {
        if (!event.origin || !/instagram\.com$/i.test(event.origin)) return;
        let data = event.data;
        if (typeof data === "string") {
          try {
            data = JSON.parse(data);
          } catch (e) {
            return;
          }
        }
        if (data && data.type === "MEASURE" && data.details && typeof data.details.height === "number") {
          const frame = document.getElementById("ig-embed-frame");
          if (frame) {
            const clamped = Math.max(480, Math.min(1050, Math.ceil(data.details.height)));
            frame.style.height = `${clamped}px`;
          }
        }
      });
    }

    // Activa automáticamente el embed oficial solo cuando el visitante se acerca a la sección
    const igSection = document.getElementById("instagram");
    if (igSection && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting) && !state.igEmbedActivated) {
            state.igEmbedActivated = true;
            renderInstagramStage();
            obs.disconnect();
          }
        },
        { rootMargin: "320px 0px" }
      );
      obs.observe(igSection);
    } else {
      state.igEmbedActivated = true;
      renderInstagramStage();
    }
  }

  /* ========================================================================
     7. NEWSLETTER APPSTRACT (SUBSTACK)
     ======================================================================== */
  function bindNewsletterForm(formEl, emailInput, feedbackEl, subscribeBaseUrl) {
    if (!formEl || !emailInput) return;
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!isValid) {
        emailInput.focus();
        if (feedbackEl) {
          feedbackEl.textContent = "Introduce un correo electrónico válido.";
          feedbackEl.classList.add("is-error");
        }
        return;
      }

      if (feedbackEl) {
        feedbackEl.classList.remove("is-error");
        feedbackEl.textContent =
          "Abriendo Substack con tu correo pre-rellenado para confirmar…";
      }

      const targetUrl = `${subscribeBaseUrl}?email=${encodeURIComponent(email)}`;
      const opened = window.open(targetUrl, "_blank", "noopener,noreferrer");
      if (!opened) {
        window.location.href = targetUrl;
      }
    });
  }

  function renderNewsletter() {
    const nl = content.newsletter;
    if (!nl) return;

    const subtitleEl = document.getElementById("newsletter-subtitle");
    const leadEl = document.getElementById("newsletter-lead");
    const pillarsEl = document.getElementById("newsletter-pillars");
    const cadenceEl = document.getElementById("newsletter-cadence");
    const boxHeadEl = document.getElementById("newsletter-box-headline");
    const boxNoteEl = document.getElementById("newsletter-box-note");
    const pubLinkEl = document.getElementById("newsletter-pub-link");
    const formEl = document.getElementById("newsletter-form");
    const emailInput = document.getElementById("newsletter-email");
    const feedbackEl = document.getElementById("newsletter-feedback");

    if (subtitleEl) {
      subtitleEl.innerHTML = `<span class="fast-key">${escapeHTML(nl.subtitle)}</span>`;
    }
    if (leadEl) {
      leadEl.className = "newsletter-lead fast-dim";
      leadEl.textContent = nl.lead;
    }
    if (cadenceEl) cadenceEl.textContent = nl.cadence;
    if (boxHeadEl) boxHeadEl.textContent = nl.boxHeadline;
    if (boxNoteEl) boxNoteEl.textContent = nl.boxNote;
    if (pubLinkEl) {
      pubLinkEl.href = nl.publicationUrl;
      pubLinkEl.textContent = `${nl.publicationLabel} ↗`;
    }

    if (pillarsEl) {
      pillarsEl.innerHTML = nl.pillars
        .map(
          (p) => `
          <li class="newsletter-pillar">
            <span class="newsletter-pillar-num">${escapeHTML(p.num)}</span>
            <div>
              <h3 class="newsletter-pillar-title">${escapeHTML(p.title)}</h3>
              <p class="newsletter-pillar-text fast-dim">${escapeHTML(p.text)}</p>
            </div>
          </li>
        `
        )
        .join("");
    }

    bindNewsletterForm(formEl, emailInput, feedbackEl, nl.subscribeBaseUrl);

    // Dock flotante rápido de suscripción (no intrusivo, visible en cualquier scroll salvo en #newsletter)
    const dock = document.getElementById("newsletter-dock");
    const trigger = document.getElementById("nl-dock-trigger");
    const panel = document.getElementById("nl-dock-panel");
    const closeBtn = document.getElementById("nl-dock-close");
    const pitchEl = document.getElementById("nl-dock-pitch");
    const dockForm = document.getElementById("nl-dock-form");
    const dockEmail = document.getElementById("nl-dock-email");
    const dockFeedback = document.getElementById("nl-dock-feedback");
    const dockMore = document.getElementById("nl-dock-more");
    const dockSubstack = document.getElementById("nl-dock-substack");

    if (pitchEl && nl.dockPitch) pitchEl.textContent = nl.dockPitch;
    if (dockSubstack) dockSubstack.href = nl.publicationUrl;
    bindNewsletterForm(dockForm, dockEmail, dockFeedback, nl.subscribeBaseUrl);

    function setDockOpen(open) {
      if (!panel || !trigger) return;
      panel.hidden = !open;
      trigger.setAttribute("aria-expanded", String(open));
      if (dock) dock.classList.toggle("is-open", open);
      if (open && dockEmail) {
        setTimeout(() => dockEmail.focus(), 40);
      }
    }

    if (trigger && panel) {
      trigger.addEventListener("click", () => {
        setDockOpen(panel.hidden);
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", () => setDockOpen(false));
    }
    if (dockMore) {
      dockMore.addEventListener("click", () => setDockOpen(false));
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel && !panel.hidden) {
        setDockOpen(false);
        if (trigger) trigger.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (dock && panel && !panel.hidden && !dock.contains(e.target)) {
        setDockOpen(false);
      }
    });

    // Oculta el botón flotante automáticamente cuando #newsletter o el pie (.site-footer) están en pantalla
    const nlSection = document.getElementById("newsletter");
    const siteFooter = document.querySelector(".site-footer");
    if (dock && (nlSection || siteFooter) && "IntersectionObserver" in window) {
      let nlInView = false;
      let footerInView = false;

      const syncDockVisibility = () => {
        const shouldHide = nlInView || footerInView;
        dock.classList.toggle("is-section-visible", shouldHide);
        if (shouldHide) setDockOpen(false);
      };

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === nlSection) nlInView = entry.isIntersecting;
            if (entry.target === siteFooter) footerInView = entry.isIntersecting;
          });
          syncDockVisibility();
        },
        { threshold: 0.12 }
      );

      if (nlSection) obs.observe(nlSection);
      if (siteFooter) obs.observe(siteFooter);
    }
  }

  /* ========================================================================
     3. LA OPINIÓN DE CHRISTIAN (COLUMNA DESTACADA + INVITACIÓN A APPSTRACT)
     ======================================================================== */
  function renderOpinion() {
    const op = content.opinion;
    if (!op) return;

    const introEl = document.getElementById("opinion-intro");
    const leadEl = document.getElementById("opinion-lead");
    const archiveEl = document.getElementById("opinion-archive");
    const nlKickerEl = document.getElementById("opinion-nl-kicker");
    const nlHeadEl = document.getElementById("opinion-nl-headline");
    const nlBodyEl = document.getElementById("opinion-nl-body");
    const nlNoteEl = document.getElementById("opinion-nl-note");
    const nlForm = document.getElementById("opinion-nl-form");
    const nlEmail = document.getElementById("opinion-nl-email");
    const nlFeedback = document.getElementById("opinion-nl-feedback");

    if (introEl) introEl.textContent = op.intro || "";

    const items = Array.isArray(op.items) ? op.items : [];
    const leadItem = items.find((i) => i.featured) || items[0];
    const restItems = items.filter((i) => i !== leadItem);

    if (leadEl && leadItem) {
      const photoHtml = leadItem.image
        ? `
          <a href="${escapeHTML(leadItem.url)}" target="_blank" rel="noopener noreferrer" class="opinion-lead-media">
            ${renderPhotoBox({
              image: leadItem.image,
              alt: leadItem.imageAlt || leadItem.title,
              ratioClass: "photo-box--landscape"
            })}
          </a>
        `
        : "";

      const quoteHtml = leadItem.quote
        ? `<blockquote class="opinion-quote">${escapeHTML(leadItem.quote)}</blockquote>`
        : "";

      leadEl.innerHTML = `
        ${photoHtml}
        <div class="opinion-lead-body">
          <div class="work-meta-line">
            <span>${escapeHTML(leadItem.label || "Opinión")}</span>
            <span class="accent-sep">/</span>
            <span>${escapeHTML(leadItem.outlet)}</span>
            <span class="accent-sep">/</span>
            <span>${escapeHTML(leadItem.date)}</span>
          </div>
          <h3 class="opinion-lead-title">
            <a href="${escapeHTML(leadItem.url)}" target="_blank" rel="noopener noreferrer" class="fast-key">
              ${escapeHTML(leadItem.title)}
            </a>
          </h3>
          <p class="opinion-lead-summary fast-dim">${escapeHTML(leadItem.summary)}</p>
          ${quoteHtml}
          <div class="opinion-lead-actions">
            <a href="${escapeHTML(leadItem.url)}" target="_blank" rel="noopener noreferrer" class="link-primary">
              Leer columna completa en ${escapeHTML(leadItem.outlet)} ↗
            </a>
          </div>
        </div>
      `;
    }

    if (archiveEl) {
      if (restItems.length > 0) {
        archiveEl.hidden = false;
        archiveEl.innerHTML = restItems
          .map(
            (item) => `
            <li class="opinion-row">
              <div class="work-row-meta">
                <strong>${escapeHTML(item.outlet)}</strong> · ${escapeHTML(item.date)}
              </div>
              <div class="opinion-row-body">
                <h4 class="opinion-row-title">
                  <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" class="fast-key">
                    ${escapeHTML(item.title)}
                  </a>
                </h4>
                <p class="opinion-row-summary fast-dim">${escapeHTML(item.summary)}</p>
              </div>
              <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" class="work-row-link">
                Leer ↗
              </a>
            </li>
          `
          )
          .join("");
      } else {
        archiveEl.hidden = true;
      }
    }

    if (op.newsletterCallout) {
      if (nlKickerEl) nlKickerEl.textContent = op.newsletterCallout.kicker;
      if (nlHeadEl) nlHeadEl.textContent = op.newsletterCallout.headline;
      if (nlBodyEl) {
        nlBodyEl.className = "opinion-nl-body fast-dim";
        nlBodyEl.textContent = op.newsletterCallout.body;
      }
      if (nlNoteEl) nlNoteEl.textContent = op.newsletterCallout.note;
    }

    if (content.newsletter && content.newsletter.subscribeBaseUrl) {
      bindNewsletterForm(nlForm, nlEmail, nlFeedback, content.newsletter.subscribeBaseUrl);
    }
  }

  /* ========================================================================
     8. COLABORACIONES
     ======================================================================== */
  function renderCollaborations() {
    const leadEl = document.getElementById("collab-lead");
    const noteEl = document.getElementById("collab-note");
    const outletsEl = document.getElementById("collab-outlets");
    const formatsEl = document.getElementById("collab-formats");
    const mediaKitEl = document.getElementById("collab-mediakit");

    if (leadEl) {
      leadEl.innerHTML = `<span class="fast-key">${escapeHTML(content.collaborations.lead)}</span>`;
    }
    if (noteEl) {
      noteEl.className = "collab-note fast-dim";
      noteEl.textContent = content.collaborations.editorialNote;
    }
    if (outletsEl) {
      outletsEl.innerHTML = content.collaborations.outlets
        .map(
          (o) => `
          <div class="outlet-entry">
            <dt>
              ${
                o.url
                  ? `<a href="${escapeHTML(o.url)}" class="outlet-name outlet-link fast-key" target="_blank" rel="noopener noreferrer">${escapeHTML(o.name)} ↗</a>`
                  : `<span class="outlet-name fast-key">${escapeHTML(o.name)}</span>`
              }
              <span class="outlet-role">${escapeHTML(o.role)}</span>
            </dt>
            <dd class="outlet-detail fast-dim">${escapeHTML(o.detail)}</dd>
          </div>
        `
        )
        .join("");
    }
    if (formatsEl) {
      formatsEl.innerHTML = content.collaborations.formats
        .map(
          (f) => `
          <li class="format-item">
            <span class="format-code">${escapeHTML(f.code)}</span>
            <div>
              <h4 class="format-title">${escapeHTML(f.title)}</h4>
              <p class="format-desc fast-dim">${escapeHTML(f.description)}</p>
            </div>
          </li>
        `
        )
        .join("");
    }
    if (mediaKitEl) {
      mediaKitEl.textContent = content.collaborations.mediaKitNote;
    }
  }

  /* ========================================================================
     6. CONTACTO
     ======================================================================== */
  function renderContact() {
    const headlineEl = document.getElementById("contact-headline");
    const descEl = document.getElementById("contact-description");
    const emailLink = document.getElementById("contact-email-link");
    const openMailBtn = document.getElementById("open-mail-btn");
    const responseEl = document.getElementById("contact-response");
    const linksEl = document.getElementById("contact-links");
    const copyBtn = document.getElementById("copy-email-btn");
    const feedbackEl = document.getElementById("copy-feedback");

    const email = content.contact.email;
    if (headlineEl) headlineEl.textContent = content.contact.headline;
    if (descEl) {
      descEl.className = "contact-description fast-dim";
      descEl.textContent = content.contact.description;
    }
    if (emailLink) {
      emailLink.textContent = content.contact.emailIsPlaceholder ? `[PENDIENTE: ${email}]` : email;
      emailLink.href = `mailto:${email}`;
    }
    if (openMailBtn) {
      openMailBtn.href = `mailto:${email}`;
    }
    if (responseEl) {
      responseEl.textContent = content.contact.responseNote;
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const temp = document.createElement("textarea");
            temp.value = email;
            temp.setAttribute("readonly", "");
            temp.style.position = "absolute";
            temp.style.left = "-9999px";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          if (feedbackEl) {
            feedbackEl.textContent = `Correo copiado: ${email}`;
          }
          copyBtn.textContent = "Copiado";
          setTimeout(() => {
            copyBtn.textContent = "Copiar correo";
          }, 2200);
        } catch (err) {
          if (feedbackEl) {
            feedbackEl.textContent = `No se pudo copiar automáticamente. Correo: ${email}`;
          }
        }
      });
    }

    if (linksEl) {
      linksEl.innerHTML = content.contact.links
        .map((item) => {
          const hasUrl = Boolean(item.url);
          if (hasUrl) {
            return `
              <li class="contact-link-row">
                <a href="${escapeHTML(item.url)}" class="contact-link-anchor" target="_blank" rel="noopener noreferrer">
                  <span class="contact-link-label">${escapeHTML(item.label)}</span>
                  <span class="contact-link-handle">${escapeHTML(item.handle)} ↗</span>
                </a>
              </li>
            `;
          }
          return `
            <li class="contact-link-row">
              <span class="contact-link-anchor is-pending">
                <span class="contact-link-label">${escapeHTML(item.label)}</span>
                <span class="contact-link-handle">${escapeHTML(item.handle)}</span>
              </span>
            </li>
          `;
        })
        .join("");
    }
  }

  /* ========================================================================
     CONTROLES GLOBALES: TEMA CLARO/OSCURO + LECTURA EN 20 S + BARRA SECCIÓN
     ======================================================================== */
  function syncThemeUI() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    document.querySelectorAll("[data-theme-label]").forEach((el) => {
      el.textContent = current === "dark" ? "Claro" : "Oscuro";
    });
  }

  function setupGlobalControls() {
    syncThemeUI();

    document.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("christian-theme", next);
        } catch (e) {}
        syncThemeUI();
      });
    });

    document.querySelectorAll('[data-action="toggle-fast-read"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fastRead = !state.fastRead;
        document.documentElement.setAttribute("data-fast-read", String(state.fastRead));
        document.querySelectorAll('[data-action="toggle-fast-read"]').forEach((b) => {
          b.setAttribute("aria-pressed", String(state.fastRead));
          if (b.textContent.trim().startsWith("Lectura")) {
            b.textContent = state.fastRead ? "Lectura 20 s: activa" : "Lectura en 20 s";
          }
        });
      });
    });

    // Menú desplegable de secciones en móvil
    const mobileToggle = document.getElementById("mobile-nav-toggle");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");

    function closeMobileDrawer() {
      if (!mobileToggle || !mobileDrawer) return;
      mobileToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    }

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener("click", () => {
        const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
        mobileToggle.setAttribute("aria-expanded", String(!expanded));
        mobileDrawer.hidden = expanded;
      });

      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileDrawer);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMobileDrawer();
      });
    }
  }

  function setupSectionTracking() {
    const railProgress = document.getElementById("rail-progress");
    const mobileProgress = document.getElementById("mobile-progress");
    const railCounter = document.getElementById("rail-counter");
    const mobileActiveLabel = document.getElementById("mobile-section-active");

    function setActiveSection(sectionId) {
      const meta = SECTION_META.find((s) => s.id === sectionId) || SECTION_META[0];

      document.querySelectorAll(".rail-link").forEach((link) => {
        const active = link.getAttribute("data-section") === meta.id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });

      document.querySelectorAll(".mobile-drawer-link").forEach((link) => {
        const active = link.getAttribute("data-section") === meta.id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });

      if (railCounter) railCounter.textContent = `${meta.roman} / X`;
      if (mobileActiveLabel) mobileActiveLabel.textContent = `${meta.roman} · ${meta.label}`;
    }

    let ticking = false;
    function updateScrollMetrics() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));

      if (railProgress) railProgress.style.height = `${Math.max(10, pct)}%`;
      if (mobileProgress) mobileProgress.style.width = `${pct}%`;

      // Detecta la sección activa según posición real en viewport
      const offset = window.innerHeight * 0.3;
      let currentId = SECTION_META[0].id;
      for (const s of SECTION_META) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          currentId = s.id;
        }
      }
      // Si llegamos al final del documento, marcar VI. Contacto
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 24) {
        currentId = "contacto";
      }
      setActiveSection(currentId);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollMetrics);
          ticking = true;
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollMetrics);
        ticking = true;
      }
    });

    updateScrollMetrics();
  }

  /* ========================================================================
     CARRUSELES HORIZONTALES EN MÓVIL (< 768px)
     ======================================================================== */
  function formatPad(n) {
    return String(n).padStart(2, "0");
  }

  function refreshCarousel(listId, resetScroll) {
    const ctrl = carouselControllers[listId];
    if (!ctrl) return;
    if (resetScroll && ctrl.track) {
      ctrl.track.scrollLeft = 0;
    }
    ctrl.update();
  }

  function setupMobileCarousels() {
    document.querySelectorAll(".carousel-bar[data-carousel-for]").forEach((bar) => {
      const listId = bar.getAttribute("data-carousel-for");
      const track = document.getElementById(listId);
      const counterEl = bar.querySelector(".carousel-counter");
      const prevBtn = bar.querySelector('[data-carousel-dir="prev"]');
      const nextBtn = bar.querySelector('[data-carousel-dir="next"]');
      if (!track) return;

      function getSlides() {
        return Array.from(track.children).filter((el) => !el.classList.contains("empty-state"));
      }

      function getActiveIndex(slides) {
        if (slides.length <= 1) return 0;
        const padLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
        const refLeft = track.scrollLeft + padLeft + 8;
        let closest = 0;
        let minDist = Infinity;
        slides.forEach((slide, idx) => {
          const dist = Math.abs(slide.offsetLeft - refLeft);
          if (dist < minDist) {
            minDist = dist;
            closest = idx;
          }
        });
        // Si estamos pegados al final del carrusel, marcar la última slide
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) {
          return slides.length - 1;
        }
        return closest;
      }

      function update() {
        const slides = getSlides();
        const total = slides.length;
        bar.hidden = total <= 1;
        if (total <= 1) return;

        const idx = getActiveIndex(slides);
        if (counterEl) {
          counterEl.textContent = `${formatPad(idx + 1)} / ${formatPad(total)}`;
        }
        if (prevBtn) prevBtn.disabled = idx <= 0;
        if (nextBtn) nextBtn.disabled = idx >= total - 1;
      }

      function step(delta) {
        const slides = getSlides();
        if (slides.length <= 1) return;
        const current = getActiveIndex(slides);
        const targetIdx = Math.max(0, Math.min(slides.length - 1, current + delta));
        const target = slides[targetIdx];
        if (!target) return;
        const padLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
        track.scrollTo({
          left: Math.max(0, target.offsetLeft - padLeft),
          behavior: "smooth"
        });
      }

      let rafPending = false;
      track.addEventListener(
        "scroll",
        () => {
          if (!rafPending) {
            rafPending = true;
            window.requestAnimationFrame(() => {
              rafPending = false;
              update();
            });
          }
        },
        { passive: true }
      );

      if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
      if (nextBtn) nextBtn.addEventListener("click", () => step(1));

      carouselControllers[listId] = { track, update };
      update();
    });

    // Al cruzar el breakpoint móvil/escritorio, re-renderizar Trabajo destacado
    window.addEventListener("resize", () => {
      const nowMobile = window.innerWidth < 768;
      if (nowMobile !== state.isMobile) {
        state.isMobile = nowMobile;
        renderWorkItems();
      }
      Object.keys(carouselControllers).forEach((id) => refreshCarousel(id, false));
    });
  }

  /* ========================================================================
     EFECTO DE NIEVE NAVIDEÑA (SOLO MODO OSCURO, HASTA EL 6 DE ENERO DE 2027)
     ======================================================================== */
  function setupHolidaySnow() {
    // Desaparece automáticamente a partir del 7 de enero de 2027 a las 00:00
    const SNOW_EXPIRY = new Date(2027, 0, 7, 0, 0, 0).getTime();
    if (Date.now() >= SNOW_EXPIRY) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = document.createElement("canvas");
    canvas.className = "snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let rafId = null;
    let lastTime = 0;
    let windPhase = 0;

    function createFlake(randomY) {
      // 3 planos de profundidad: 0 fondo, 1 medio, 2 primer plano desenfocado
      const r = Math.random();
      const layer = r < 0.55 ? 0 : r < 0.87 ? 1 : 2;
      const radius =
        layer === 0
          ? 0.7 + Math.random() * 0.7
          : layer === 1
            ? 1.4 + Math.random() * 0.9
            : 2.4 + Math.random() * 1.4;
      const speedY =
        layer === 0
          ? 14 + Math.random() * 12
          : layer === 1
            ? 28 + Math.random() * 18
            : 44 + Math.random() * 22;
      const opacity =
        layer === 0
          ? 0.16 + Math.random() * 0.16
          : layer === 1
            ? 0.3 + Math.random() * 0.22
            : 0.42 + Math.random() * 0.22;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -radius * 3,
        radius,
        speedY,
        driftAmp: (layer + 1) * (4 + Math.random() * 6),
        driftFreq: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        opacity,
        soft: layer === 2
      };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const isNarrow = width < 768;
      dpr = isNarrow ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = isNarrow ? 24 : width < 1100 ? 64 : 86;
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    function isDarkTheme() {
      return document.documentElement.getAttribute("data-theme") === "dark";
    }

    function stop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      canvas.classList.remove("is-active");
      ctx.clearRect(0, 0, width, height);
    }

    function tick(now) {
      if (Date.now() >= SNOW_EXPIRY) {
        stop();
        canvas.remove();
        return;
      }
      if (!isDarkTheme() || document.hidden) {
        stop();
        return;
      }

      const dt = Math.min(0.05, lastTime ? (now - lastTime) / 1000 : 0.016);
      lastTime = now;
      windPhase += dt * 0.25;
      const globalWind = Math.sin(windPhase) * 9 + Math.sin(windPhase * 0.43) * 5;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += dt * f.driftFreq;
        f.y += f.speedY * dt;
        f.x += (globalWind + Math.sin(f.phase) * f.driftAmp) * dt;

        if (f.y > height + f.radius * 3) {
          f.y = -f.radius * 3;
          f.x = Math.random() * width;
        }
        if (f.x > width + 12) f.x = -12;
        if (f.x < -12) f.x = width + 12;

        if (f.soft) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.45);
          grad.addColorStop(0, `rgba(247, 246, 242, ${f.opacity.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(247, 246, 242, ${(f.opacity * 0.45).toFixed(3)})`);
          grad.addColorStop(1, "rgba(247, 246, 242, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(247, 246, 242, ${f.opacity.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function syncSnowState() {
      if (Date.now() >= SNOW_EXPIRY) {
        stop();
        canvas.remove();
        return;
      }
      if (isDarkTheme() && !document.hidden) {
        if (rafId === null) {
          lastTime = 0;
          canvas.classList.add("is-active");
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stop();
      }
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", syncSnowState);

    if ("MutationObserver" in window) {
      const themeObserver = new MutationObserver(syncSnowState);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
    }

    syncSnowState();
  }

  /* ========================================================================
     BUSCADOR EDITORIAL RÁPIDO (⌘K / CTRL+K)
     ======================================================================== */
  function setupCommandPalette() {
    const modal = document.getElementById("cmdk-modal");
    const input = document.getElementById("cmdk-input");
    const resultsEl = document.getElementById("cmdk-results");
    const countEl = document.getElementById("cmdk-count");
    if (!modal || !input || !resultsEl) return;

    function normalize(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    }

    const index = [];

    // Secciones y páginas dedicadas
    SECTION_META.forEach((s) => {
      index.push({
        group: "Sección",
        title: `${s.roman}. ${s.label}`,
        meta: "Ir a la sección",
        keywords: `${s.roman} ${s.label} ${s.id}`,
        href: `#${s.id}`,
        external: false
      });
    });
    index.push(
      {
        group: "Página",
        title: "Archivo completo de Appstract",
        meta: "/appstract/ · Todas las ediciones",
        keywords: "appstract newsletter archivo ediciones substack",
        href: "appstract/",
        external: false
      },
      {
        group: "Página",
        title: "Prensa y Media Kit",
        meta: "/prensa/ · Biografías copiables y retratos oficiales",
        keywords: "prensa media kit bio biografia fotos retratos ponencias marcas",
        href: "prensa/",
        external: false
      },
      {
        group: "Página",
        title: "Ofertas recomendadas",
        meta: "/ofertas/ · Selección personal de tecnología probada",
        keywords: "ofertas chollos amazon recomendaciones comprar descuentos",
        href: "ofertas/",
        external: false
      },
      {
        group: "Página",
        title: "Enlaces rápidos (Link in Bio)",
        meta: "/links/ · Appstract, últimos análisis y contacto para marcas",
        keywords: "links enlaces bio instagram tiktok youtube redes",
        href: "links/",
        external: false
      }
    );

    // Opinión
    if (content.opinion && Array.isArray(content.opinion.items)) {
      content.opinion.items.forEach((item) => {
        index.push({
          group: "Opinión",
          title: item.title,
          meta: `${item.outlet} · ${item.date}`,
          keywords: `${item.title} ${item.summary} ${item.quote || ""} opinion columna`,
          href: item.url,
          external: true
        });
      });
    }

    // Trabajo destacado
    if (content.work && Array.isArray(content.work.items)) {
      content.work.items.forEach((item) => {
        index.push({
          group: item.topic,
          title: item.title,
          meta: `${item.format} · ${item.outlet} · ${item.date}`,
          keywords: `${item.title} ${item.summary} ${item.topic} ${item.format} ${item.outlet}`,
          href: item.url,
          external: isExternalUrl(item.url)
        });
      });
    }

    // Ediciones de Appstract
    if (content.newsletter && Array.isArray(content.newsletter.issues)) {
      content.newsletter.issues.forEach((issue) => {
        index.push({
          group: "Appstract",
          title: issue.title,
          meta: `${issue.number} · ${issue.date}`,
          keywords: `${issue.title} ${issue.subtitle || ""} ${issue.number} appstract newsletter`,
          href: issue.url,
          external: true
        });
      });
    }

    // En mi mesa
    if (content.desk && Array.isArray(content.desk.items)) {
      content.desk.items.forEach((item) => {
        index.push({
          group: "En mi mesa",
          title: item.device,
          meta: `${item.role} · ${item.verdict}`,
          keywords: `${item.device} ${item.role} ${item.verdict} equipo mesa amazon`,
          deskId: item.id,
          href: "#mesa",
          external: false
        });
      });
    }

    // Ofertas recomendadas
    if (content.deals && Array.isArray(content.deals.items)) {
      content.deals.items.forEach((item) => {
        index.push({
          group: "Ofertas",
          title: item.name,
          meta: `${item.category} · Amazon afiliado`,
          keywords: `${item.name} ${item.category} ${item.note || ""} ofertas amazon recomendado`,
          href: item.url,
          external: true
        });
      });
    }

    // Wallpapers
    if (content.wallpapers && Array.isArray(content.wallpapers.items)) {
      content.wallpapers.items.forEach((w) => {
        index.push({
          group: "Wallpaper",
          title: `${w.number} · ${w.title}`,
          meta: `${w.category} · ${w.resolution}`,
          keywords: `${w.title} ${w.category} wallpaper fondo pantalla`,
          wallpaperId: w.id,
          href: "#wallpapers",
          external: false
        });
      });
    }

    let currentMatches = [];
    let activeIdx = 0;

    function openModal() {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      input.value = "";
      renderResults("");
      setTimeout(() => input.focus(), 20);
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    function activateItem(item) {
      if (!item) return;
      closeModal();
      if (item.deskId) {
        state.selectedDeskId = item.deskId;
        updateDeskSelection();
      }
      if (item.wallpaperId) {
        state.selectedWallpaperId = item.wallpaperId;
        const found = content.wallpapers.items.find((w) => w.id === item.wallpaperId);
        if (found) state.wallpaperClockTone = found.clockTone;
        state.wallpaperCategory = "Todos";
        renderWallpaperFilters();
        renderWallpapersList();
      }
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else if (item.href && item.href.startsWith("#")) {
        const target = document.querySelector(item.href);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      } else if (item.href) {
        window.location.href = item.href;
      }
    }

    function renderResults(rawQuery) {
      const q = normalize(rawQuery.trim());
      if (!q) {
        currentMatches = index.slice(0, 12);
      } else {
        const tokens = q.split(/\s+/).filter(Boolean);
        currentMatches = index
          .filter((entry) => {
            const hay = normalize(`${entry.group} ${entry.title} ${entry.meta} ${entry.keywords}`);
            return tokens.every((t) => hay.includes(t));
          })
          .slice(0, 14);
      }

      activeIdx = 0;
      if (countEl) {
        countEl.textContent =
          currentMatches.length === 0
            ? "0 RESULTADOS"
            : `${String(currentMatches.length).padStart(2, "0")} ${currentMatches.length === 1 ? "RESULTADO" : "RESULTADOS"}`;
      }

      if (currentMatches.length === 0) {
        resultsEl.innerHTML =
          '<li class="cmdk-empty">No hay coincidencias. Prueba con «HONOR», «Sony», «Appstract», «coches» o «prensa».</li>';
        return;
      }

      resultsEl.innerHTML = currentMatches
        .map(
          (item, idx) => `
          <li role="option" aria-selected="${idx === activeIdx ? "true" : "false"}">
            <button type="button" class="cmdk-item ${idx === activeIdx ? "is-active" : ""}" data-cmdk-idx="${idx}">
              <span class="cmdk-badge">${escapeHTML(item.group)}</span>
              <span class="cmdk-item-text">
                <span class="cmdk-item-title">${escapeHTML(item.title)}</span>
                <span class="cmdk-item-meta">${escapeHTML(item.meta)}</span>
              </span>
              <span class="cmdk-arrow" aria-hidden="true">${item.external ? "↗" : "→"}</span>
            </button>
          </li>
        `
        )
        .join("");

      resultsEl.querySelectorAll("[data-cmdk-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-cmdk-idx"));
          activateItem(currentMatches[idx]);
        });
        btn.addEventListener("mouseenter", () => {
          activeIdx = Number(btn.getAttribute("data-cmdk-idx"));
          syncActiveRow();
        });
      });
    }

    function syncActiveRow() {
      resultsEl.querySelectorAll("[data-cmdk-idx]").forEach((btn, idx) => {
        const active = idx === activeIdx;
        btn.classList.toggle("is-active", active);
        if (btn.parentElement) btn.parentElement.setAttribute("aria-selected", String(active));
        if (active) btn.scrollIntoView({ block: "nearest" });
      });
    }

    document.querySelectorAll('[data-action="open-search"]').forEach((btn) => {
      btn.addEventListener("click", openModal);
    });

    modal.querySelectorAll("[data-cmdk-close]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });

    input.addEventListener("input", () => renderResults(input.value));

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentMatches.length) {
          activeIdx = (activeIdx + 1) % currentMatches.length;
          syncActiveRow();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentMatches.length) {
          activeIdx = (activeIdx - 1 + currentMatches.length) % currentMatches.length;
          syncActiveRow();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (currentMatches[activeIdx]) activateItem(currentMatches[activeIdx]);
      }
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const inField = tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.hidden) openModal();
        else closeModal();
      } else if (e.key === "/" && !inField && modal.hidden) {
        e.preventDefault();
        openModal();
      } else if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ========================================================================
     ARRANQUE
     ======================================================================== */
  renderChromeAndHero();
  renderWorkFilters();
  renderWorkItems();
  renderOpinion();
  renderCoverage();
  renderDesk();
  renderWallpaperFilters();
  renderWallpapersList();
  setupWallpaperLightboxAndClock();
  renderInstagram();
  renderNewsletter();
  renderCollaborations();
  renderContact();
  setupGlobalControls();
  setupCommandPalette();
  setupSectionTracking();
  setupMobileCarousels();
  setupHolidaySnow();
})();
