(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  const deals = content && content.deals ? content.deals : null;
  const nl = content && content.newsletter ? content.newsletter : null;

  let activeCategory = "Todos";

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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

  function getCategories(items) {
    const cats = ["Todos"];
    items.forEach((item) => {
      if (item.category && !cats.includes(item.category)) {
        cats.push(item.category);
      }
    });
    return cats;
  }

  function renderHeader() {
    if (!deals) return;
    const introEl = document.getElementById("deals-intro");
    const pledgeEl = document.getElementById("deals-pledge");
    const updatedEl = document.getElementById("deals-updated");
    const countEl = document.getElementById("deals-count-badge");
    const disclosureEl = document.getElementById("deals-disclosure");

    const items = Array.isArray(deals.items) ? deals.items : [];

    if (introEl) introEl.textContent = deals.intro || "";
    if (pledgeEl) pledgeEl.textContent = deals.pledge || "";
    if (updatedEl && deals.updatedAt) updatedEl.textContent = `REVISADO: ${deals.updatedAt}`;
    if (countEl) {
      countEl.textContent = `${String(items.length).padStart(2, "0")} PRODUCTOS SELECCIONADOS`;
    }
    if (disclosureEl) disclosureEl.textContent = deals.disclosure || "";
  }

  function renderFilters() {
    if (!deals) return;
    const box = document.getElementById("deals-filters");
    if (!box) return;

    const items = Array.isArray(deals.items) ? deals.items : [];
    const categories = getCategories(items);

    box.innerHTML = categories
      .map((cat) => {
        const count =
          cat === "Todos" ? items.length : items.filter((i) => i.category === cat).length;
        return `
          <button
            type="button"
            class="filter-btn"
            data-deal-cat="${escapeHTML(cat)}"
            aria-pressed="${activeCategory === cat ? "true" : "false"}"
          >
            ${escapeHTML(cat)} <span class="filter-count">(${count})</span>
          </button>
        `;
      })
      .join("");

    box.querySelectorAll("[data-deal-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-deal-cat");
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    if (!deals) return;
    const gridEl = document.getElementById("deals-grid");
    const statusEl = document.getElementById("deals-status");
    if (!gridEl) return;

    const allItems = Array.isArray(deals.items) ? deals.items : [];
    const visible =
      activeCategory === "Todos"
        ? allItems
        : allItems.filter((item) => item.category === activeCategory);

    if (statusEl) {
      statusEl.textContent = `Mostrando ${visible.length} productos en ${activeCategory}.`;
    }

    if (visible.length === 0) {
      gridEl.innerHTML = '<li class="empty-state">No hay productos en esta categoría ahora mismo.</li>';
      return;
    }

    gridEl.innerHTML = visible
      .map((item) => {
        const num = String(allItems.indexOf(item) + 1).padStart(2, "0");
        const mediaHtml = item.image
          ? `
            <div class="deal-card-media ${item.imageFit === "contain" ? "deal-card-media--contain" : ""}">
              <img src="../${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy" />
            </div>
          `
          : "";
        const priceHtml = item.price
          ? `
            <div class="deal-price-row">
              <strong class="deal-price">${escapeHTML(item.price)}</strong>
              ${item.oldPrice ? `<span class="deal-old-price">${escapeHTML(item.oldPrice)}</span>` : ""}
            </div>
          `
          : "";
        const badgeHtml = item.badge
          ? `<span class="deal-badge">${escapeHTML(item.badge)}</span>`
          : "";

        return `
          <li class="deal-card">
            ${mediaHtml}
            <div class="deal-card-body">
              <div class="deal-card-top">
                <span class="deal-num">${num}</span>
                <span class="mono-meta deal-cat">${escapeHTML(item.category)}</span>
                ${badgeHtml}
              </div>

              <h3 class="deal-name">${escapeHTML(item.name)}</h3>
              ${item.note ? `<p class="deal-note">${escapeHTML(item.note)}</p>` : ""}
              ${priceHtml}

              <div class="deal-card-foot">
                <a
                  href="${escapeHTML(item.url)}"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  class="action-solid deal-cta"
                >
                  Ver en Amazon ↗
                </a>
              </div>
            </div>
          </li>
        `;
      })
      .join("");
  }

  function setupNewsletterForm() {
    const formEl = document.getElementById("deals-nl-form");
    const emailInput = document.getElementById("deals-nl-email");
    const feedbackEl = document.getElementById("deals-nl-feedback");
    if (!formEl || !emailInput) return;

    const subscribeBaseUrl =
      (nl && nl.subscribeBaseUrl) || "https://appstract.substack.com/subscribe";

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

  setupThemeToggle();
  renderHeader();
  renderFilters();
  renderGrid();
  setupNewsletterForm();
})();
