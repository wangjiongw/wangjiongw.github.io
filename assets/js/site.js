(function () {
  "use strict";

  // 1. Light / Dark theme toggle
  var root = document.documentElement;
  var themeToggle = document.querySelector("[data-theme-toggle]");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("er-theme", next);
      } catch (e) {
        // Ignore storage errors in private browsing
      }
    });
  }

  // 2. Mobile navigation drawer
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });
  }

  // 3. Homepage interactive topic highlight (Focus pills -> Selected Works)
  var topicButtons = document.querySelectorAll("[data-highlight-topic]");
  var workItems = document.querySelectorAll("[data-work-category]");
  if (topicButtons.length && workItems.length) {
    var activeTopic = null;
    topicButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var topic = btn.getAttribute("data-highlight-topic");
        activeTopic = activeTopic === topic ? null : topic;

        topicButtons.forEach(function (b) {
          var isOn = b.getAttribute("data-highlight-topic") === activeTopic;
          b.classList.toggle("is-active", isOn);
          b.setAttribute("aria-pressed", String(isOn));
        });

        workItems.forEach(function (item) {
          var cat = item.getAttribute("data-work-category");
          if (!activeTopic) {
            item.classList.remove("is-dimmed", "is-highlighted");
          } else {
            var match = cat === activeTopic;
            item.classList.toggle("is-dimmed", !match);
            item.classList.toggle("is-highlighted", match);
          }
        });

        if (activeTopic) {
          var worksSec = document.getElementById("selected-works");
          if (worksSec) {
            worksSec.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
      });
    });
  }

  // 4. Filter bars (Research archive)
  document.querySelectorAll("[data-filter-group]").forEach(function (toolbar) {
    var group = toolbar.getAttribute("data-filter-group");
    var target = document.querySelector('[data-filter-target="' + group + '"]');
    if (!target) return;

    var buttons = toolbar.querySelectorAll("[data-filter]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        buttons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });

        var items = target.querySelectorAll("[data-category]");
        items.forEach(function (item) {
          var category = item.getAttribute("data-category");
          var isCore = item.getAttribute("data-core") === "true";
          var show =
            filter === "all" ||
            (filter === "core" && isCore) ||
            category === filter;
          item.classList.toggle("is-hidden", !show);
        });

        target.querySelectorAll("[data-year-group]").forEach(function (sec) {
          var visible = sec.querySelectorAll("[data-category]:not(.is-hidden)").length;
          sec.classList.toggle("is-hidden", visible === 0);
        });
      });
    });
  });

  // 5. BibTeX expandable drawers
  document.querySelectorAll("[data-bibtex-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-bibtex-toggle");
      var drawer = document.getElementById(id);
      if (!drawer) return;
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      drawer.hidden = expanded;
    });
  });

  // 6. One-click BibTeX clipboard copy
  document.querySelectorAll("[data-copy-bibtex]").forEach(function (btn) {
    var defaultText = btn.textContent.trim();
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy-bibtex") || "";
      var markCopied = function () {
        btn.textContent = "Copied ✓";
        btn.classList.add("is-copied");
        setTimeout(function () {
          btn.textContent = defaultText;
          btn.classList.remove("is-copied");
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () {
          fallbackCopy(text);
          markCopied();
        });
      } else {
        fallbackCopy(text);
        markCopied();
      }
    });
  });

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (e) {
      // No-op
    }
    document.body.removeChild(area);
  }
})();
