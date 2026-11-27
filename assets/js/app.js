(function () {
  "use strict";

  const products = window.KIS_PRODUCTS || [];
  const config = window.KIS_CONFIG || { email: "", whatsapp: "" };
  const currentFile = location.pathname.split("/").filter(Boolean).pop() || "index.html";

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function toast(message) {
    let element = document.querySelector(".toast");
    if (!element) {
      element = document.createElement("div");
      element.className = "toast";
      element.setAttribute("role", "status");
      element.setAttribute("aria-live", "polite");
      document.body.append(element);
    }
    element.textContent = message;
    element.classList.add("is-visible");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => element.classList.remove("is-visible"), 3600);
  }

  function configuredWhatsApp() {
    return String(config.whatsapp || "").replace(/\D/g, "");
  }

  function whatsappControl(label, className) {
    const number = configuredWhatsApp();
    if (number) {
      return `<a class="${className}" href="https://wa.me/${number}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`;
    }
    return `<button class="${className}" type="button" data-whatsapp title="Numéro WhatsApp à confirmer">${escapeHTML(label)} <span aria-hidden="true">↗</span></button>`;
  }

  function renderHeader() {
    const host = document.querySelector("[data-site-header]");
    if (!host) return;
    const links = [
      ["index.html", "Accueil"],
      ["catalogue.html", "Produits"],
      ["a-propos.html", "À propos"],
      ["contact.html", "Contact"]
    ];
    host.innerHTML = `
      <a class="skip-link" href="#contenu">Aller au contenu</a>
      <header class="site-header">
        <div class="wrap header-inner">
          <a class="brand" href="index.html" aria-label="KIS Solutions, accueil">
            <span class="brand-mark" aria-hidden="true">K</span>
            <span class="brand-copy"><strong>KIS Solutions</strong><small>Logiciels de gestion</small></span>
          </a>
          <button class="menu-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="site-navigation" data-menu-toggle>☰</button>
          <nav class="site-nav" id="site-navigation" aria-label="Navigation principale">
            ${links.map(([href, label]) => `<a href="${href}"${currentFile === href ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
          </nav>
          <a class="button button-primary header-action" href="contact.html#demande">Nous contacter <span aria-hidden="true">↗</span></a>
        </div>
      </header>`;

    const toggle = host.querySelector("[data-menu-toggle]");
    const nav = host.querySelector(".site-nav");
    toggle?.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
      toggle.textContent = isOpen ? "×" : "☰";
    });
  }

  function renderFooter() {
    const host = document.querySelector("[data-site-footer]");
    if (!host) return;
    host.innerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <div class="footer-top">
            <div class="footer-brand">
              <a class="brand" href="index.html">
                <span class="brand-mark" aria-hidden="true">K</span>
                <span class="brand-copy"><strong>KIS Solutions</strong><small>Logiciels de gestion</small></span>
              </a>
              <p class="footer-note">Une gamme de logiciels portée par Kissima Informatique Services.</p>
            </div>
            <div class="footer-column">
              <h2>Découvrir</h2>
              <a href="catalogue.html">Catalogue des produits</a>
              <a href="a-propos.html">À propos de KIS</a>
              <a href="contact.html#demande">Faire une demande</a>
            </div>
            <div class="footer-column">
              <h2>Contact</h2>
              <a href="contact.html">Formulaire de demande</a>
              ${whatsappControl("WhatsApp", "footer-whatsapp")}
            </div>
          </div>
          <div class="footer-bottom">
            <p>Kissima Informatique Services</p>
            <p class="footer-legal">KIS Solutions est sa marque et son activité d’édition logicielle, sans reconnaissance juridique indépendante. Entreprise mère officiellement reconnue depuis 2011.</p>
          </div>
        </div>
      </footer>`;
  }

  function renderProductCard(product) {
    const devices = product.devices.slice(0, 2).map((device) => `<span class="tag tag-subtle">${escapeHTML(device)}</span>`).join("");
    return `
      <article class="product-card">
        <a class="product-card-media" href="produit.html?id=${encodeURIComponent(product.id)}" tabindex="-1" aria-hidden="true">
          <img src="${escapeHTML(product.cardImage)}" alt="" loading="lazy">
        </a>
        <div class="product-card-body">
          <p class="eyebrow">${escapeHTML(product.categoryLabel)}</p>
          <h3><a href="produit.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a></h3>
          <p class="card-copy">${escapeHTML(product.short)}</p>
          <div class="tag-row">${devices}</div>
          <a class="card-link" href="produit.html?id=${encodeURIComponent(product.id)}">Découvrir la fiche <span aria-hidden="true">→</span></a>
        </div>
      </article>`;
  }

  function renderProductLists() {
    const featured = document.querySelector("[data-featured-grid]");
    if (featured) {
      const picks = ["kis-pro", "kis-kalanso", "kis-pointage"];
      featured.innerHTML = picks.map((id) => products.find((product) => product.id === id)).filter(Boolean).map(renderProductCard).join("");
    }

    const grid = document.querySelector("[data-product-grid]");
    if (!grid) return;
    const search = document.querySelector("[data-product-search]");
    const select = document.querySelector("[data-category-select]");
    const count = document.querySelector("[data-result-count]");
    const empty = document.querySelector("[data-empty-state]");
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get("categorie");
    if (categoryFromUrl && select && [...select.options].some((option) => option.value === categoryFromUrl)) select.value = categoryFromUrl;

    const draw = () => {
      const needle = (search?.value || "").trim().toLocaleLowerCase("fr");
      const category = select?.value || "all";
      const filtered = products.filter((product) => {
        const matchesCategory = category === "all" || product.category === category;
        const text = `${product.name} ${product.categoryLabel} ${product.short} ${product.devices.join(" ")}`.toLocaleLowerCase("fr");
        return matchesCategory && (!needle || text.includes(needle));
      });
      grid.innerHTML = filtered.map(renderProductCard).join("");
      if (count) count.textContent = `${filtered.length} produit${filtered.length > 1 ? "s" : ""}`;
      if (empty) empty.hidden = filtered.length > 0;
    };
    search?.addEventListener("input", draw);
    select?.addEventListener("change", draw);
    draw();
  }

  function renderMatrix(matrix) {
    const headers = matrix.columns.map((column) => `<th scope="col">${escapeHTML(column)}</th>`).join("");
    const rows = matrix.rows.map(([label, values]) => `
      <tr><th scope="row">${escapeHTML(label)}</th>${values.map((value) => `<td aria-label="${value ? "Inclus" : "Non inclus"}">${value ? "✓" : "—"}</td>`).join("")}</tr>`).join("");
    return `<details class="edition-matrix"><summary>${escapeHTML(matrix.title)}</summary><div class="table-scroll"><table class="edition-table"><thead><tr><th scope="col">Fonction</th>${headers}</tr></thead><tbody>${rows}</tbody></table></div></details>`;
  }

  function renderProductSpecial(product) {
    const host = document.querySelector("[data-product-special]");
    if (!host) return;
    const pieces = [];
    if (product.process) {
      pieces.push(`<section class="pointage-process" aria-labelledby="pointage-process-title"><h3 id="pointage-process-title">KIS Pointage : le parcours réel</h3><div class="process-steps">${product.process.map(([title, description], index) => `
        <div class="process-step"><span>0${index + 1}</span><strong>${escapeHTML(title)}</strong><p>${escapeHTML(description)}</p></div>`).join("")}</div></section>`);
    }
    if (product.matrix) pieces.push(renderMatrix(product.matrix));
    host.innerHTML = pieces.join("");
  }

  function renderProductPage() {
    const host = document.querySelector("[data-product-detail]");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id");
    const product = products.find((entry) => entry.id === id);
    if (!product) {
      host.hidden = true;
      document.querySelector("[data-product-not-found]")?.removeAttribute("hidden");
      return;
    }
    document.title = `${product.name} — KIS Solutions`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", product.summary);
    host.querySelector("[data-product-category]").textContent = product.categoryLabel;
    host.querySelector("[data-product-name]").textContent = product.name;
    host.querySelector("[data-product-summary]").textContent = product.summary;
    host.querySelector("[data-product-audience]").textContent = product.audience;
    host.querySelector("[data-product-features]").innerHTML = product.features.map((feature) => `<li>${escapeHTML(feature)}</li>`).join("");
    host.querySelector("[data-product-tags]").innerHTML = product.devices.map((device) => `<span class="tag">${escapeHTML(device)}</span>`).join("");
    const cover = host.querySelector("[data-product-cover]");
    cover.src = product.cover.src;
    cover.alt = product.cover.alt;
    host.querySelector("[data-product-cover-caption]").textContent = product.cover.caption;
    const requestHref = `contact.html?produit=${encodeURIComponent(product.id)}#demande`;
    host.querySelector("[data-product-request]").href = requestHref;
    host.querySelector("[data-product-request-bottom]").href = requestHref;
    const gallery = host.querySelector("[data-product-gallery]");
    gallery.innerHTML = product.gallery.map((image) => `
      <figure class="gallery-card">
        <a href="${escapeHTML(image.src)}" target="_blank" rel="noopener noreferrer" aria-label="Ouvrir la capture : ${escapeHTML(image.caption)}">
          <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt)}" loading="lazy">
        </a>
        <figcaption>${escapeHTML(image.caption)}</figcaption>
      </figure>`).join("");
    renderProductSpecial(product);
  }

  function fillProductSelect() {
    const select = document.querySelector("[data-product-options]");
    if (!select) return;
    select.insertAdjacentHTML("beforeend", products.map((product) => `<option value="${escapeHTML(product.id)}">${escapeHTML(product.name)}</option>`).join(""));
    const requested = new URLSearchParams(location.search).get("produit");
    if (requested && products.some((product) => product.id === requested)) select.value = requested;
  }

  function updateContactStatus() {
    const email = String(config.email || "").trim();
    const whatsapp = configuredWhatsApp();
    document.querySelectorAll("[data-email-status]").forEach((node) => { node.textContent = email || "Adresse à confirmer"; });
    document.querySelectorAll("[data-whatsapp-status]").forEach((node) => { node.textContent = whatsapp ? `+${whatsapp}` : "Numéro à confirmer"; });
    document.querySelectorAll("[data-email-link]").forEach((link) => {
      if (email) link.href = `mailto:${email}`;
      else link.removeAttribute("href");
    });
    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
      if (whatsapp) link.href = `https://wa.me/${whatsapp}`;
      else link.removeAttribute("href");
    });
  }

  function downloadRequest(formData) {
    const productId = formData.get("product");
    const product = products.find((entry) => entry.id === productId);
    const rows = [
      "Demande KIS Solutions",
      `Nom : ${formData.get("name")}`,
      `Organisation : ${formData.get("organization") || "Non renseignée"}`,
      `Contact pour réponse : ${formData.get("reply")}`,
      `Produit : ${product ? product.name : "À préciser"}`,
      "",
      "Message :",
      formData.get("message")
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "demande-kis-solutions.txt";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function sendWhatsApp(formData) {
    const number = configuredWhatsApp();
    if (!number) return false;
    const product = products.find((entry) => entry.id === formData.get("product"));
    const message = [
      "Bonjour KIS Solutions,",
      `Je m’appelle ${formData.get("name")}.`,
      product ? `Je souhaite des renseignements sur ${product.name}.` : "Je souhaite des renseignements sur vos logiciels.",
      String(formData.get("message"))
    ].join("\n");
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    return true;
  }

  function sendEmail(formData) {
    const email = String(config.email || "").trim();
    if (!email) return false;
    const product = products.find((entry) => entry.id === formData.get("product"));
    const subject = `Demande KIS Solutions${product ? ` — ${product.name}` : ""}`;
    const body = [
      `Nom : ${formData.get("name")}`,
      `Organisation : ${formData.get("organization") || "Non renseignée"}`,
      `Contact pour réponse : ${formData.get("reply")}`,
      `Produit : ${product ? product.name : "À préciser"}`,
      "",
      String(formData.get("message"))
    ].join("\n");
    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return true;
  }

  function bindRequestForm() {
    const form = document.querySelector("[data-request-form]");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const preference = data.get("preferred-contact") || "auto";
      let opened = false;
      if (preference === "whatsapp") opened = sendWhatsApp(data);
      else if (preference === "email") opened = sendEmail(data);
      else opened = sendEmail(data) || sendWhatsApp(data);

      const status = document.querySelector("[data-form-status]");
      if (opened) {
        status.textContent = "Votre application de messagerie a été ouverte avec la demande préparée. Vérifiez puis envoyez le message.";
        status.classList.remove("is-error");
      } else {
        downloadRequest(data);
        status.textContent = "Aucune coordonnée de réception n’est configurée. La demande a été téléchargée sur cet appareil, sans être envoyée.";
        status.classList.remove("is-error");
      }
    });
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-whatsapp]");
    if (!button) return;
    const number = configuredWhatsApp();
    if (!number) {
      toast("Le numéro WhatsApp de KIS Solutions reste à confirmer.");
      return;
    }
    window.open(`https://wa.me/${number}`, "_blank", "noopener,noreferrer");
  });

  renderHeader();
  renderFooter();
  renderProductLists();
  renderProductPage();
  fillProductSelect();
  updateContactStatus();
  bindRequestForm();
})();
