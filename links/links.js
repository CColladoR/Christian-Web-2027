(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "absolute";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  }

  function syncThemeUI() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    document.querySelectorAll("[data-theme-label]").forEach((el) => {
      el.textContent = current === "dark" ? "Claro" : "Oscuro";
    });
  }

  function setupThemeToggle() {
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
  }

  function renderLatestAppstract() {
    const nl = content.newsletter;
    if (!nl) return;

    const latest = Array.isArray(nl.issues) && nl.issues.length ? nl.issues[0] : null;
    const banner = document.getElementById("links-latest-issue");
    const numEl = document.getElementById("links-issue-num");
    const titleEl = document.getElementById("links-issue-title");
    const dateEl = document.getElementById("links-issue-date");

    if (latest && banner) {
      banner.href = latest.url;
      if (numEl) numEl.textContent = latest.number;
      if (titleEl) titleEl.textContent = latest.title;
      if (dateEl) dateEl.textContent = `${latest.date} · Leer entrega ↗`;
    }

    const formEl = document.getElementById("links-nl-form");
    const emailInput = document.getElementById("links-nl-email");
    const feedbackEl = document.getElementById("links-nl-feedback");
    if (!formEl || !emailInput) return;

    const subscribeBaseUrl = nl.subscribeBaseUrl || "https://appstract.substack.com/subscribe";
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw);
      if (!valid) {
        if (feedbackEl) {
          feedbackEl.textContent = "Introduce un correo válido para suscribirte en Substack.";
          feedbackEl.classList.add("is-error");
        }
        emailInput.focus();
        return;
      }
      if (feedbackEl) {
        feedbackEl.classList.remove("is-error");
        feedbackEl.textContent = "Abriendo Substack para confirmar tu suscripción…";
      }
      const targetUrl = `${subscribeBaseUrl}?email=${encodeURIComponent(raw)}`;
      const popup = window.open(targetUrl, "_blank", "noopener,noreferrer");
      if (!popup) window.location.href = targetUrl;
    });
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

  function renderAudienceLinks() {
    const listEl = document.getElementById("links-audience-list");
    if (!listEl) return;

    const workItems = (content.work && content.work.items) || [];
    const latestArticle = workItems
      .filter((w) => w.format === "Artículo")
      .sort((a, b) => parseSpanishDateMs(b.date) - parseSpanishDateMs(a.date))[0];
    const latestOpinion =
      content.opinion && Array.isArray(content.opinion.items) && content.opinion.items[0];
    const deskCount = (content.desk && content.desk.items && content.desk.items.length) || 0;
    const dealsCount = (content.deals && content.deals.items && content.deals.items.length) || 0;
    const wpCount =
      (content.wallpapers && content.wallpapers.items && content.wallpapers.items.length) || 0;
    const issuesCount =
      (content.newsletter && content.newsletter.issues && content.newsletter.issues.length) || 0;

    const rows = [];

    if (dealsCount > 0) {
      rows.push({
        num: "01",
        kicker: `SELECCIÓN PERSONAL · ${String(dealsCount).padStart(2, "0")} PRODUCTOS PROBADOS`,
        title: "Ofertas recomendadas (solo lo que yo me compraría)",
        href: "../ofertas/",
        external: false
      });
    }

    if (latestArticle) {
      rows.push({
        num: String(rows.length + 1).padStart(2, "0"),
        kicker: `ÚLTIMO ANÁLISIS · ${latestArticle.outlet.toUpperCase()} · ${latestArticle.date}`,
        title: latestArticle.title,
        href: latestArticle.url,
        external: true
      });
    }

    if (latestOpinion) {
      rows.push({
        num: String(rows.length + 1).padStart(2, "0"),
        kicker: `LA OPINIÓN DE CHRISTIAN · ${latestOpinion.date}`,
        title: latestOpinion.title,
        href: latestOpinion.url,
        external: true
      });
    }

    rows.push(
      {
        kicker: `EN MI MESA · ${deskCount} PRODUCTOS CON ENLACE A AMAZON`,
        title: "Los dispositivos que uso cada día",
        href: "../#mesa",
        external: false
      },
      {
        kicker: `DESCARGA GRATUITA · ${wpCount} FONDOS SIN COMPRESIÓN`,
        title: "Galería de Wallpapers para tu móvil",
        href: "../#wallpapers",
        external: false
      },
      {
        kicker: `APPSTRACT · ${String(issuesCount).padStart(2, "0")} ENTREGAS PUBLICADAS`,
        title: "Ver archivo completo de la newsletter",
        href: "../appstract/",
        external: false
      }
    );

    rows.forEach((row, idx) => {
      row.num = String(idx + 1).padStart(2, "0");
    });

    listEl.innerHTML = rows
      .map((row) => {
        const extAttrs = row.external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `
          <li class="links-item">
            <a href="${escapeHTML(row.href)}" class="links-item-anchor"${extAttrs}>
              <span class="links-item-num">${escapeHTML(row.num)}</span>
              <span class="links-item-body">
                <span class="mono-meta links-item-kicker">${escapeHTML(row.kicker)}</span>
                <span class="links-item-title">${escapeHTML(row.title)}</span>
              </span>
              <span class="links-item-arrow" aria-hidden="true">${row.external ? "↗" : "→"}</span>
            </a>
          </li>
        `;
      })
      .join("");
  }

  function setupBrandsContact() {
    const email = (content.contact && content.contact.email) || "christiancolladoruiz@gmail.com";
    const copyBtn = document.getElementById("links-copy-email");
    const mailto = document.getElementById("links-mailto");
    const feedback = document.getElementById("links-copy-feedback");

    if (mailto) mailto.href = `mailto:${email}`;
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await copyText(email);
          copyBtn.textContent = "Correo copiado ✓";
          if (feedback) feedback.textContent = email;
          setTimeout(() => {
            copyBtn.textContent = "Copiar correo";
          }, 2200);
        } catch (e) {
          if (feedback) feedback.textContent = email;
        }
      });
    }
  }

  setupThemeToggle();
  renderLatestAppstract();
  renderAudienceLinks();
  setupBrandsContact();
})();
