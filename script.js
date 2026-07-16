/*
  Rohan Choudhary — Portfolio
  Vanilla JS: theme toggle, scroll progress, reveal-on-scroll,
  project filtering, mobile nav. Shared by index.html and resume.html;
  each block guards for the elements it needs.
*/

(function () {
  "use strict";

  var STORAGE_KEY = "theme";

  /* Theme toggle -------------------------------------------------------- */
  function initTheme() {
    var toggle = document.getElementById("themeToggle");
    if (!toggle) return;

    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      document.documentElement.setAttribute("data-theme", stored);
    }

    toggle.addEventListener("click", function () {
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var current = document.documentElement.getAttribute("data-theme") || (prefersDark ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  }

  /* Scroll progress bar -------------------------------------------------- */
  function initProgressBar() {
    var bar = document.getElementById("progressBar");
    if (!bar) return;

    var ticking = false;

    function update() {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + "%";
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    update();
  }

  /* Reveal-on-scroll (timeline items, experience entries) ---------------- */
  function initReveal() {
    var targets = document.querySelectorAll(".timeline-item, .experience-entry");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("in-view"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (el) { observer.observe(el); });
  }

  /* Project filtering ------------------------------------------------------ */
  function initProjectFilter() {
    var bar = document.getElementById("filterBar");
    var grid = document.getElementById("projectGrid");
    if (!bar || !grid) return;

    var chips = bar.querySelectorAll(".filter-chip");
    var cards = grid.querySelectorAll(".project-card");

    bar.addEventListener("click", function (event) {
      var chip = event.target.closest(".filter-chip");
      if (!chip) return;

      chips.forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");

      var filter = chip.getAttribute("data-filter");
      cards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
      });
    });
  }

  /* Mobile nav ------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Resume print button ----------------------------------------------------- */
  function initPrintButton() {
    var btn = document.getElementById("printBtn");
    if (!btn) return;
    btn.addEventListener("click", function () { window.print(); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initProgressBar();
    initReveal();
    initProjectFilter();
    initMobileNav();
    initPrintButton();
  });
})();
