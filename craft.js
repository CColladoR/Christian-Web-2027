/* ==========================================================================
   CRAFT.JS — Capa de refinamiento editorial, óptica y microinteracciones
   - Cero dependencias externas, 100% no destructivo con app.js y subpáginas
   - Respeta prefers-reduced-motion y dispositivos táctiles automáticamente
   ========================================================================== */
(function () {
  "use strict";

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------------------
     1. TRANSICIÓN CIRCULAR DE TEMA (VIEW TRANSITIONS API)
     Expande una onda limpia desde las coordenadas exactas del botón pulsado
     ------------------------------------------------------------------------ */
  function syncThemeLabels(theme) {
    document.querySelectorAll("[data-theme-label]").forEach((el) => {
      el.textContent = theme === "dark" ? "Claro" : "Oscuro";
    });
  }

  function initThemeRipple() {
    if (reducedMotion || typeof document.startViewTransition !== "function") return;

    document.addEventListener(
      "click",
      (e) => {
        const btn = e.target.closest('[data-action="toggle-theme"]');
        if (!btn) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        const rect = btn.getBoundingClientRect();
        const x =
          e.clientX && e.clientY ? e.clientX : rect.left + rect.width / 2;
        const y =
          e.clientX && e.clientY ? e.clientY : rect.top + rect.height / 2;

        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        const current =
          document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";

        const applyTheme = () => {
          document.documentElement.setAttribute("data-theme", next);
          try {
            localStorage.setItem("christian-theme", next);
          } catch (err) {}
          syncThemeLabels(next);
        };

        document.documentElement.classList.add("is-theme-transitioning");
        const transition = document.startViewTransition(applyTheme);

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`
                ]
              },
              {
                duration: 560,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)"
              }
            );
          })
          .catch(() => {});

        transition.finished
          .finally(() => {
            document.documentElement.classList.remove("is-theme-transitioning");
          })
          .catch(() => {});
      },
      true
    );
  }

  /* ------------------------------------------------------------------------
     2. ENTRADA TIPOGRÁFICA DE PORTADA (SOLO EN CARGA INICIAL)
     ------------------------------------------------------------------------ */
  function initHeroEntrance() {
    if (reducedMotion) return;
    const heroTitle = document.getElementById("hero-title");
    if (!heroTitle || heroTitle.dataset.craftMasked) return;

    const lines = Array.from(heroTitle.querySelectorAll(":scope > span"));
    if (lines.length === 0) return;

    heroTitle.dataset.craftMasked = "true";
    heroTitle.innerHTML = lines
      .map((line, idx) => {
        const cls = line.className ? ` class="${line.className}"` : "";
        return `<span class="hero-line-clip"><span class="hero-line-inner" style="--line-delay:${idx * 85}ms"><span${cls}>${line.innerHTML}</span></span></span>`;
      })
      .join("");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroTitle.classList.add("is-revealed");
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. VISOR ÓPTICO INTERACTIVO + DISPARADOR EN EL RETRATO DE PORTADA
     ------------------------------------------------------------------------ */
  function initHeroViewfinder() {
    const figure = document.getElementById("hero-figure");
    if (!figure) return;
    const box = figure.querySelector(".photo-box--portrait");
    if (!box || box.querySelector(".vf-hud")) return;

    let frameNum = 1;
    const hud = document.createElement("div");
    hud.className = "vf-hud";
    hud.setAttribute("aria-hidden", "true");
    hud.innerHTML = `
      <div class="vf-top">
        <span class="vf-status"><span class="vf-rec-dot"></span><span class="vf-mode">AF-C</span></span>
        <span class="vf-frame">FRAME 01 / 36</span>
      </div>
      <div class="vf-reticle">
        <span class="vf-b vf-b--tl"></span>
        <span class="vf-b vf-b--tr"></span>
        <span class="vf-b vf-b--bl"></span>
        <span class="vf-b vf-b--br"></span>
        <span class="vf-cross"></span>
      </div>
      <div class="vf-bottom">
        <span>30MM · f/1.4 · ISO 100</span>
        <span class="vf-coords">0.50 · 0.38</span>
      </div>
      <div class="vf-shutter"></div>
    `;
    box.appendChild(hud);

    const reticle = hud.querySelector(".vf-reticle");
    const coordsEl = hud.querySelector(".vf-coords");
    const frameEl = hud.querySelector(".vf-frame");
    const modeEl = hud.querySelector(".vf-mode");
    const shutterEl = hud.querySelector(".vf-shutter");

    let targetX = 0.5;
    let targetY = 0.38;
    let curX = 0.5;
    let curY = 0.38;
    let hovering = false;
    let rafId = null;

    function tick() {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;

      reticle.style.left = `${(curX * 100).toFixed(2)}%`;
      reticle.style.top = `${(curY * 100).toFixed(2)}%`;

      if (!reducedMotion) {
        const px = ((curX - 0.5) * 9).toFixed(2);
        const py = ((curY - 0.5) * 9).toFixed(2);
        figure.style.setProperty("--vf-px", `${px}px`);
        figure.style.setProperty("--vf-py", `${py}px`);
      }

      if (hovering || Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function ensureTick() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    if (finePointer) {
      box.addEventListener("pointerenter", () => {
        hovering = true;
        figure.classList.add("is-vf-active");
        ensureTick();
      });

      box.addEventListener("pointermove", (e) => {
        const rect = box.getBoundingClientRect();
        const nx = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
        const ny = Math.max(0.08, Math.min(0.92, (e.clientY - rect.top) / rect.height));
        targetX = nx;
        targetY = ny;
        coordsEl.textContent = `${nx.toFixed(2)} · ${ny.toFixed(2)}`;
        ensureTick();
      });

      box.addEventListener("pointerleave", () => {
        hovering = false;
        figure.classList.remove("is-vf-active");
        targetX = 0.5;
        targetY = 0.38;
        coordsEl.textContent = "0.50 · 0.38";
        ensureTick();
      });
    }

    // Disparo táctil al hacer clic en el retrato
    let lockTimer = null;
    box.addEventListener("click", () => {
      frameNum = frameNum >= 36 ? 1 : frameNum + 1;
      frameEl.textContent = `FRAME ${String(frameNum).padStart(2, "0")} / 36`;
      modeEl.textContent = "AF-LOCK";
      hud.classList.add("is-locked");
      shutterEl.classList.remove("is-firing");
      void shutterEl.offsetWidth;
      shutterEl.classList.add("is-firing");

      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => {
        modeEl.textContent = "AF-C";
        hud.classList.remove("is-locked");
      }, 650);
    });
  }

  /* ------------------------------------------------------------------------
     4. INCLINACIÓN 3D FÍSICA + REFLEJO SPECULAR EN EL SIMULADOR DE MÓVIL
     ------------------------------------------------------------------------ */
  function initPhone3D() {
    if (reducedMotion || !finePointer) return;
    const stage = document.getElementById("wallpaper-stage");
    if (!stage) return;

    function ensureGlare() {
      const phone = stage.querySelector(".phone-mockup");
      if (phone && !phone.querySelector(".phone-glare")) {
        const glare = document.createElement("div");
        glare.className = "phone-glare";
        glare.setAttribute("aria-hidden", "true");
        phone.appendChild(glare);
      }
    }

    ensureGlare();
    const obs = new MutationObserver(ensureGlare);
    obs.observe(stage, { childList: true, subtree: true });

    let tRx = 0;
    let tRy = 0;
    let cRx = 0;
    let cRy = 0;
    let gx = 50;
    let gy = 50;
    let active = false;
    let rafId = null;

    function animatePhone() {
      const phone = stage.querySelector(".phone-mockup");
      if (!phone) {
        rafId = null;
        return;
      }

      cRx += (tRx - cRx) * 0.14;
      cRy += (tRy - cRy) * 0.14;

      phone.style.setProperty("--phone-rx", `${cRx.toFixed(2)}deg`);
      phone.style.setProperty("--phone-ry", `${cRy.toFixed(2)}deg`);
      phone.style.setProperty("--phone-sx", `${(-cRy * 0.42).toFixed(2)}px`);
      phone.style.setProperty("--phone-sy", `${(cRx * 0.42).toFixed(2)}px`);
      phone.style.setProperty("--phone-gx", `${gx.toFixed(1)}%`);
      phone.style.setProperty("--phone-gy", `${gy.toFixed(1)}%`);

      if (active || Math.abs(tRx - cRx) > 0.04 || Math.abs(tRy - cRy) > 0.04) {
        rafId = requestAnimationFrame(animatePhone);
      } else {
        phone.style.setProperty("--phone-rx", "0deg");
        phone.style.setProperty("--phone-ry", "0deg");
        phone.style.setProperty("--phone-sx", "0px");
        phone.style.setProperty("--phone-sy", "0px");
        rafId = null;
      }
    }

    stage.addEventListener("pointermove", (e) => {
      const frame = e.target.closest(".phone-stage-frame");
      const phone = stage.querySelector(".phone-mockup");
      if (!frame || !phone) {
        if (active) {
          active = false;
          tRx = 0;
          tRy = 0;
          if (phone) phone.classList.remove("is-tilting");
        }
        return;
      }

      const rect = phone.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

      active = true;
      tRy = nx * 11;
      tRx = -ny * 9;
      gx = (1 - (nx + 1) / 2) * 100;
      gy = (1 - (ny + 1) / 2) * 100;

      phone.classList.add("is-tilting");
      if (!rafId) rafId = requestAnimationFrame(animatePhone);
    });

    stage.addEventListener("pointerleave", () => {
      active = false;
      tRx = 0;
      tRy = 0;
      const phone = stage.querySelector(".phone-mockup");
      if (phone) phone.classList.remove("is-tilting");
      if (!rafId) rafId = requestAnimationFrame(animatePhone);
    });
  }

  /* ------------------------------------------------------------------------
     5. REFRACCIÓN ESPECULAR DINÁMICA EN TARJETAS FROSTED GLASS
     ------------------------------------------------------------------------ */
  function initGlassSheen() {
    if (!finePointer) return;

    const GLASS_SELECTOR = [
      ".desk-preview-card",
      ".wallpaper-stage-card",
      ".opinion-nl-card",
      ".newsletter-box",
      ".deals-pledge-card",
      ".appstract-sub-card",
      ".nl-dock-panel"
    ].join(", ");

    let activeCard = null;

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(GLASS_SELECTOR);
      if (activeCard && activeCard !== card) {
        activeCard.classList.remove("is-glass-lit");
      }
      activeCard = card;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--gx", `${x.toFixed(1)}%`);
      card.style.setProperty("--gy", `${y.toFixed(1)}%`);
      card.classList.add("is-glass-lit");
    });

    document.addEventListener("pointerleave", () => {
      if (activeCard) {
        activeCard.classList.remove("is-glass-lit");
        activeCard = null;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. PARALAJE SUTIL DE FILIGRANAS ROMANAS DETRÁS DEL CRISTAL ESMERILADO
     ------------------------------------------------------------------------ */
  function initWatermarkParallax() {
    if (reducedMotion) return;
    const targets = Array.from(document.querySelectorAll("[data-watermark]"));
    if (targets.length === 0) return;

    let ticking = false;

    function update() {
      ticking = false;
      if (window.innerWidth < 768) {
        for (let i = 0; i < targets.length; i++) {
          targets[i].style.setProperty("--wm-y", "0px");
        }
        return;
      }
      const vh = window.innerHeight || 800;
      for (let i = 0; i < targets.length; i++) {
        const el = targets[i];
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const centerOffset = (rect.top + rect.height * 0.35 - vh * 0.5) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        const shift = (clamped * 32).toFixed(1);
        el.style.setProperty("--wm-y", `${shift}px`);
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     7. INDICADOR DESLIZANTE DE TINTA EN FILTROS (TRABAJO, WALLPAPERS, OFERTAS)
     ------------------------------------------------------------------------ */
  function initSlidingFilters() {
    const groups = [
      document.getElementById("topic-filters"),
      document.getElementById("format-filters"),
      document.getElementById("wallpaper-filters"),
      document.getElementById("deals-filters")
    ].filter(Boolean);

    if (groups.length === 0) return;

    const prevRects = new WeakMap();

    function syncGroup(group, animate) {
      const activeBtn = group.querySelector('.filter-btn[aria-pressed="true"]');
      if (!activeBtn) return;

      group.classList.add("has-ink-bar");
      let bar = group.querySelector(":scope > .filter-ink-bar");
      if (!bar) {
        bar = document.createElement("span");
        bar.className = "filter-ink-bar";
        bar.setAttribute("aria-hidden", "true");
        group.appendChild(bar);
      }

      const nextLeft = activeBtn.offsetLeft;
      const nextTop = activeBtn.offsetTop + activeBtn.offsetHeight - 2;
      const nextWidth = activeBtn.offsetWidth;
      const prev = prevRects.get(group);

      if (animate && !reducedMotion && prev) {
        bar.style.transition = "none";
        bar.style.transform = `translate3d(${prev.left}px, ${prev.top}px, 0)`;
        bar.style.width = `${prev.width}px`;
        void bar.offsetWidth;
        bar.style.transition = "";
      } else {
        bar.style.transition = "none";
      }

      bar.style.transform = `translate3d(${nextLeft}px, ${nextTop}px, 0)`;
      bar.style.width = `${nextWidth}px`;
      prevRects.set(group, { left: nextLeft, top: nextTop, width: nextWidth });
    }

    groups.forEach((group) => {
      syncGroup(group, false);

      let scheduled = false;
      const obs = new MutationObserver(() => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
          scheduled = false;
          syncGroup(group, true);
        });
      });

      obs.observe(group, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
    });

    window.addEventListener(
      "resize",
      () => {
        groups.forEach((g) => syncGroup(g, false));
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     8. ENFOQUE ÓPTICO («RACK FOCUS») AL CAMBIAR DISPOSITIVO EN MI MESA
     ------------------------------------------------------------------------ */
  function initDeskRackFocus() {
    if (reducedMotion) return;
    const preview = document.getElementById("desk-preview");
    if (!preview) return;

    let initialized = false;
    const obs = new MutationObserver(() => {
      if (!initialized) {
        initialized = true;
        return;
      }
      const img = preview.querySelector(".photo-box img");
      if (!img) return;
      img.classList.remove("is-rack-focus");
      void img.offsetWidth;
      img.classList.add("is-rack-focus");
    });

    obs.observe(preview, { childList: true, subtree: true });
    // Marca como inicializado tras el primer pintado
    setTimeout(() => {
      initialized = true;
    }, 300);
  }

  /* ------------------------------------------------------------------------
     9. BOTONES MAGNÉTICOS SUTILES (SOLO ESCRITORIO CON PUNTERO FINO)
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (reducedMotion || !finePointer) return;

    const MAG_SELECTOR = ".hero-cta-solid, .rail-mark, .nl-dock-trigger";
    const STRENGTH = 0.2;
    const MAX_PULL = 5;

    let current = null;

    document.addEventListener("pointermove", (e) => {
      const btn = e.target.closest(MAG_SELECTOR);
      if (current && current !== btn) {
        current.style.setProperty("--mag-x", "0px");
        current.style.setProperty("--mag-y", "0px");
        current.classList.remove("is-magnetic-active");
      }
      current = btn;
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * STRENGTH;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * STRENGTH;
      const cx = Math.max(-MAX_PULL, Math.min(MAX_PULL, dx));
      const cy = Math.max(-MAX_PULL, Math.min(MAX_PULL, dy));

      btn.style.setProperty("--mag-x", `${cx.toFixed(2)}px`);
      btn.style.setProperty("--mag-y", `${cy.toFixed(2)}px`);
      btn.classList.add("is-magnetic-active");
    });

    document.addEventListener("pointerleave", () => {
      if (current) {
        current.style.setProperty("--mag-x", "0px");
        current.style.setProperty("--mag-y", "0px");
        current.classList.remove("is-magnetic-active");
        current = null;
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. ETIQUETA EDITORIAL CONTEXTUAL DEL PUNTERO (DISCRETA Y PRECISA)
     Solo aparece sobre piezas visuales, análisis, ofertas y wallpapers
     ------------------------------------------------------------------------ */
  function initEditorialCursor() {
    if (reducedMotion || !finePointer) return;

    const pill = document.createElement("div");
    pill.className = "craft-cursor-pill";
    pill.setAttribute("aria-hidden", "true");
    document.body.appendChild(pill);

    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let visible = false;
    let rafId = null;

    function getCursorLabel(target) {
      if (!target || target.closest("input, textarea, select, iframe, #cmdk-modal, #wallpaper-lightbox")) {
        return "";
      }
      if (target.closest("#hero-figure .photo-box--portrait")) return "DISPARAR ○";
      if (target.closest(".opinion-lead-media")) return "LEER COLUMNA ↗";
      if (target.closest(".wp-tile")) return "PROBAR FONDO";
      if (target.closest(".ig-card")) return "VER EN VISOR";
      if (target.closest(".deal-card")) return "VER EN AMAZON ↗";

      const workMedia = target.closest(".work-lead-media, .work-thumb-link");
      if (workMedia) {
        const item = workMedia.closest(".work-item");
        const metaText = item ? item.textContent.toUpperCase() : "";
        if (metaText.includes("YOUTUBE") || metaText.includes("VÍDEO")) return "VER VÍDEO ↗";
        if (metaText.includes("INSTAGRAM")) return "INSTAGRAM ↗";
        return "LEER ANÁLISIS ↗";
      }

      return "";
    }

    function animatePill() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      pill.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;

      if (visible || Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
        rafId = requestAnimationFrame(animatePill);
      } else {
        rafId = null;
      }
    }

    document.addEventListener("pointermove", (e) => {
      tx = e.clientX + 16;
      ty = e.clientY + 16;
      const label = getCursorLabel(e.target);

      if (label) {
        if (!visible) {
          cx = tx;
          cy = ty;
        }
        if (pill.textContent !== label) pill.textContent = label;
        visible = true;
        pill.classList.add("is-visible");
        if (!rafId) rafId = requestAnimationFrame(animatePill);
      } else if (visible) {
        visible = false;
        pill.classList.remove("is-visible");
      }
    });

    document.addEventListener("pointerleave", () => {
      visible = false;
      pill.classList.remove("is-visible");
    });

    window.addEventListener(
      "scroll",
      () => {
        if (visible) {
          visible = false;
          pill.classList.remove("is-visible");
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     ARRANQUE SEGURO
     ------------------------------------------------------------------------ */
  function boot() {
    initThemeRipple();
    initHeroEntrance();
    initHeroViewfinder();
    initPhone3D();
    initGlassSheen();
    initWatermarkParallax();
    initSlidingFilters();
    initDeskRackFocus();
    initMagneticButtons();
    initEditorialCursor();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
