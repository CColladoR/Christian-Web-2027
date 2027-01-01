(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  const nl = content && content.newsletter ? content.newsletter : null;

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

  function renderIssues() {
    const listEl = document.getElementById("appstract-issues-list");
    const countEl = document.getElementById("appstract-count");
    const leadEl = document.getElementById("appstract-lead");
    const cadenceEl = document.getElementById("appstract-sub-cadence");
    const directEl = document.getElementById("appstract-sub-direct");

    if (!nl) return;

    if (leadEl && nl.lead) leadEl.textContent = nl.lead;
    if (cadenceEl && nl.cadence) cadenceEl.textContent = nl.cadence;
    if (directEl && nl.publicationUrl) directEl.href = nl.publicationUrl;

    const issues = Array.isArray(nl.issues) ? nl.issues : [];
    if (countEl) {
      const label = issues.length === 1 ? "ENTREGA" : "ENTREGAS";
      countEl.textContent = `${String(issues.length).padStart(2, "0")} ${label}`;
    }

    if (!listEl) return;

    if (issues.length === 0) {
      listEl.innerHTML =
        '<li class="empty-state">Todavía no hay entregas publicadas. Suscríbete abajo para recibir la primera.</li>';
      return;
    }

    listEl.innerHTML = issues
      .map(
        (issue) => `
        <li class="appstract-issue-row">
          <a
            href="${escapeHTML(issue.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="appstract-issue-link"
          >
            <div class="appstract-issue-left">
              <span class="appstract-issue-num">${escapeHTML(issue.number)}</span>
              <time class="mono-meta appstract-issue-date">${escapeHTML(issue.date)}</time>
            </div>
            <div class="appstract-issue-center">
              <h3 class="appstract-issue-title">${escapeHTML(issue.title)}</h3>
              ${issue.subtitle ? `<p class="appstract-issue-sub">${escapeHTML(issue.subtitle)}</p>` : ""}
            </div>
            <span class="appstract-issue-cta">Leer entrega ↗</span>
          </a>
        </li>
      `
      )
      .join("");
  }

  function setupSubscribeForm() {
    const formEl = document.getElementById("appstract-sub-form");
    const emailInput = document.getElementById("appstract-sub-email");
    const feedbackEl = document.getElementById("appstract-sub-feedback");
    if (!formEl || !emailInput) return;

    const subscribeBaseUrl =
      (nl && nl.subscribeBaseUrl) || "https://appstract.substack.com/subscribe";

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw);
      if (!valid) {
        if (feedbackEl) {
          feedbackEl.textContent = "Introduce un correo electrónico válido para continuar en Substack.";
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
      if (!popup) {
        window.location.href = targetUrl;
      }
    });
  }

  setupThemeToggle();
  renderIssues();
  setupSubscribeForm();
})();
