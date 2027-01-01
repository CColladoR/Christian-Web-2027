(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  const press = content && content.press ? content.press : null;
  const contact = content && content.contact ? content.contact : null;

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

  function renderPress() {
    if (!press) return;

    const introEl = document.getElementById("prensa-intro");
    const factsEl = document.getElementById("prensa-facts");
    const biosEl = document.getElementById("prensa-bios");
    const assetsEl = document.getElementById("prensa-assets");

    if (introEl && press.intro) introEl.textContent = press.intro;

    if (factsEl && Array.isArray(press.facts)) {
      factsEl.innerHTML = press.facts
        .map(
          (f) => `
          <div class="prensa-fact">
            <dt class="mono-meta">${escapeHTML(f.label)}</dt>
            <dd class="prensa-fact-value">${escapeHTML(f.value)}</dd>
          </div>
        `
        )
        .join("");
    }

    if (biosEl && Array.isArray(press.bios)) {
      biosEl.innerHTML = press.bios
        .map(
          (b, idx) => `
          <article class="prensa-bio-card">
            <div class="prensa-bio-head">
              <div>
                <span class="mono-meta appstract-kicker">${escapeHTML(b.kicker)}</span>
                <h3 class="prensa-bio-title">${escapeHTML(b.title)}</h3>
              </div>
              <button type="button" class="control-btn" data-copy-bio="${idx}">
                Copiar texto
              </button>
            </div>
            <p class="prensa-bio-text">${escapeHTML(b.text)}</p>
          </article>
        `
        )
        .join("");

      biosEl.querySelectorAll("[data-copy-bio]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const idx = Number(btn.getAttribute("data-copy-bio"));
          const bio = press.bios[idx];
          if (!bio) return;
          try {
            await copyText(bio.text);
            btn.textContent = "Copiado ✓";
            setTimeout(() => {
              btn.textContent = "Copiar texto";
            }, 2000);
          } catch (e) {}
        });
      });
    }

    if (assetsEl && Array.isArray(press.assets)) {
      assetsEl.innerHTML = press.assets
        .map(
          (a) => `
          <figure class="prensa-asset-card">
            <div class="prensa-asset-thumb ${a.ratio === "portrait" ? "prensa-asset-thumb--portrait" : a.ratio === "square" ? "prensa-asset-thumb--square" : ""}">
              <img src="../${escapeHTML(a.src)}" alt="${escapeHTML(a.alt)}" loading="lazy" />
            </div>
            <figcaption class="prensa-asset-meta">
              <span class="mono-meta">${escapeHTML(a.specs)}</span>
              <h3 class="prensa-asset-title">${escapeHTML(a.title)}</h3>
              <a href="../${escapeHTML(a.src)}" download="${escapeHTML(a.filename)}" class="link-primary">
                Descargar ↓
              </a>
            </figcaption>
          </figure>
        `
        )
        .join("");
    }

    const email = (contact && contact.email) || "christiancolladoruiz@gmail.com";
    const emailLink = document.getElementById("prensa-email-link");
    const mailtoLink = document.getElementById("prensa-mailto");
    const copyBtn = document.getElementById("prensa-copy-email");
    const feedback = document.getElementById("prensa-copy-feedback");

    if (emailLink) {
      emailLink.textContent = email;
      emailLink.href = `mailto:${email}`;
    }
    if (mailtoLink) mailtoLink.href = `mailto:${email}`;

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await copyText(email);
          copyBtn.textContent = "Copiado";
          if (feedback) feedback.textContent = `Correo copiado: ${email}`;
          setTimeout(() => {
            copyBtn.textContent = "Copiar correo";
          }, 2200);
        } catch (e) {
          if (feedback) feedback.textContent = `Correo: ${email}`;
        }
      });
    }
  }

  setupThemeToggle();
  renderPress();
})();
