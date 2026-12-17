(function () {
  "use strict";

  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav-primary]");

  function closeNav() {
    if (!toggle || !nav) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    document.addEventListener("click", function (event) {
      if (nav.classList.contains("is-open") && !nav.contains(event.target) && !toggle.contains(event.target)) closeNav();
    });
  }

  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  var currentYear = document.getElementById("current-year");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());

  if (window.SITE_CONFIG) {
    var cfg = window.SITE_CONFIG;
    document.querySelectorAll("[data-social]").forEach(function (el) {
      var key = el.getAttribute("data-social");
      if (cfg.social && cfg.social[key]) el.setAttribute("href", cfg.social[key]);
    });
    document.querySelectorAll("[data-email]").forEach(function (el) {
      if (cfg.email) el.setAttribute("href", "mailto:" + cfg.email);
    });
    document.querySelectorAll("[data-phone]").forEach(function (el) {
      if (cfg.phoneIntl) el.setAttribute("href", "tel:" + cfg.phoneIntl);
    });
  }

  var previewMount = document.querySelector("[data-project-preview]");
  if (!previewMount || !Array.isArray(window.PROJECTS)) return;

  function createPreviewCard(project, index, metadata) {
    var card = document.createElement("a");
    card.className = "project-preview-card";
    card.href = project.caseStudyUrl;

    var imageWrap = document.createElement("div");
    imageWrap.className = "project-image-wrapper";
    var imageUrl = metadata && typeof metadata.image_url === "string" ? metadata.image_url : "";
    if (/^https:\/\//i.test(imageUrl)) {
      var image = document.createElement("img");
      image.className = "project-image";
      image.src = imageUrl;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.referrerPolicy = "no-referrer";
      image.addEventListener("error", function () {
        image.remove();
        var fallback = document.createElement("div");
        fallback.className = "project-image-placeholder";
        fallback.textContent = project.name;
        imageWrap.appendChild(fallback);
      }, { once: true });
      imageWrap.appendChild(image);
    } else {
      var placeholder = document.createElement("div");
      placeholder.className = "project-image-placeholder";
      placeholder.textContent = project.name;
      imageWrap.appendChild(placeholder);
    }
    card.appendChild(imageWrap);

    var body = document.createElement("div");
    body.className = "project-content";
    var number = document.createElement("span");
    number.className = "idx";
    number.textContent = String(index + 1).padStart(2, "0");
    body.appendChild(number);

    var heading = document.createElement("h3");
    heading.textContent = metadata && metadata.title ? metadata.title : project.name;
    body.appendChild(heading);

    var description = document.createElement("p");
    description.textContent = metadata && metadata.description ? metadata.description : project.tagline;
    body.appendChild(description);

    var tags = document.createElement("div");
    tags.className = "tag-row";
    (Array.isArray(project.tags) ? project.tags.slice(0, 4) : []).forEach(function (tag) {
      var item = document.createElement("span");
      item.className = "tag";
      item.textContent = tag;
      tags.appendChild(item);
    });
    body.appendChild(tags);

    var linkText = document.createElement("span");
    linkText.className = "card-link-arrow";
    linkText.textContent = "View case study →";
    body.appendChild(linkText);
    card.appendChild(body);
    return card;
  }

  function renderPreviews(previews) {
    var items = window.PROJECTS.filter(function (project) { return project.featured; });
    previewMount.replaceChildren();
    items.forEach(function (project, index) {
      previewMount.appendChild(createPreviewCard(project, index, previews[project.slug]));
    });
  }

  fetch("/data/project-previews.json", { cache: "no-cache" })
    .then(function (response) {
      if (!response.ok) throw new Error("Preview metadata unavailable");
      return response.json();
    })
    .then(function (previews) { renderPreviews(previews || {}); })
    .catch(function () { renderPreviews({}); });
})();
