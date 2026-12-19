
(function () {
  "use strict";

  
  // Site theme preference
  var themeButtons = document.querySelectorAll("[data-theme-toggle]");
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("john-chege-theme");
  } catch (error) {}

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  function renderThemeButtons() {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.innerHTML = isDark
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg><span class="theme-label">Light mode</span>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"></path></svg><span class="theme-label">Dark mode</span>';
    });
  }

  renderThemeButtons();
  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") !== "dark";
      if (isDark) {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("john-chege-theme", isDark ? "dark" : "light");
      } catch (error) {}
      renderThemeButtons();
    });
  });

  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav-primary]");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  
  if (window.SITE_CONFIG) {
    var cfg = window.SITE_CONFIG;
    document.querySelectorAll("[data-social]").forEach(function (el) {
      var key = el.getAttribute("data-social");
      if (cfg.social && cfg.social[key]) {
        el.setAttribute("href", cfg.social[key]);
      }
    });
    document.querySelectorAll("[data-email]").forEach(function (el) {
      el.setAttribute("href", "mailto:" + cfg.email);
    });
    document.querySelectorAll("[data-phone]").forEach(function (el) {
      el.setAttribute("href", "tel:" + cfg.phoneIntl);
    });
  }

  
  var previewMount = document.querySelector("[data-project-preview]");
  if (previewMount && window.PROJECTS) {
    var items = window.PROJECTS.filter(function (p) { return p.featured; });
    var html = items.map(function (p, i) {
      var num = String(i + 1).padStart(2, "0");
      var tags = p.tags.map(function (t) {
        var iconName = p.techIcons && p.techIcons[t] ? p.techIcons[t] : "";
        var color = p.techColors && p.techColors[t] ? p.techColors[t].replace("#", "") : "D62828";
        var icon = "";
        if (iconName && iconName.indexOf("devicon:") === 0) {
          icon = '<img class="tech-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/' + iconName.slice(8) + '.svg" alt="" width="16" height="16" loading="lazy" decoding="async">';
        } else if (iconName && iconName.indexOf("brand:") === 0) {
          icon = '<i class="fa-brands fa-' + iconName.slice(6) + '" aria-hidden="true" style="color:#' + color + ';"></i>';
        } else if (iconName && iconName.indexOf("fa-") === 0) {
          icon = '<i class="fa-solid ' + iconName + '" aria-hidden="true" style="color:#' + color + ';"></i>';
          icon = '<i class="fa-solid ' + iconName + '" aria-hidden="true"></i>';
        } else if (iconName) {
          icon = '<img src="https://cdn.simpleicons.org/' + iconName + '/' + color + '" alt="" width="14" height="14" loading="lazy">';
        }
        return '<span class="tag">' + icon + '<span>' + t + '</span></span>';
      }).join("");
      var image = p.image ? '<div class="project-image-wrapper"><img class="project-image" src="' + p.image + '" alt="' + p.name + '" loading="lazy" decoding="async"></div>' : "";
      var links = p.portfolioLinks ? '<div class="project-portfolio-links">' + p.portfolioLinks.map(function (link) { return '<a href="' + link.url + '" target="_blank" rel="noopener noreferrer">' + link.label + ' ↗</a>'; }).join("") + '</div>' : '<span class="card-link-arrow">View case study &rarr;</span>';
      var cardClass = p.slug === "esther-ntinyari-portfolios" ? "project-preview-card project-preview-card--esther" : "project-preview-card";
      var opening = p.portfolioLinks ? '<article class="' + cardClass + '">' : '<a class="' + cardClass + '" href="' + p.caseStudyUrl + '">';
      var closing = p.portfolioLinks ? '</article>' : '</a>';
      return opening + image + '<div class="project-content"><span class="idx">' + num + "</span><h3>" + p.name + "</h3><p>" + p.tagline + '</p><div class="tag-row">' + tags + '</div>' + links + '</div>' + closing;
    }).join("");
    previewMount.innerHTML = html;
  }
})();
