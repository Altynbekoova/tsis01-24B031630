/* main.js — behaviour: language switching, mobile menu, scroll-spy, reveal animations. */
"use strict";

(function () {
  var LANGS = ["kk", "ru", "en"];
  var STORAGE_KEY = "site-lang";

  function detectInitialLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) { /* storage unavailable (private mode etc.) — fall through */ }
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) !== -1 ? nav : "en";
  }

  function applyLanguage(lang) {
    var dict = window.I18N && window.I18N[lang];
    if (!dict) return;
    // Keep the current section at the same viewport offset as translated text reflows.
    var anchor = Array.from(document.querySelectorAll('main section')).reverse().find(function (el) {
      return el.getBoundingClientRect().top <= 160;
    });
    var anchorOffset = anchor ? anchor.getBoundingClientRect().top : 0;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (typeof dict[key] !== "string") continue;
      if (key === "hero.line2") {
        // The sole formatted translation contains one trusted emphasis span.
        var parts = /^(.*)<em>([^<]*)<\/em>$/.exec(dict[key]);
        if (parts) {
          var em = document.createElement("em");
          em.textContent = parts[2];
          nodes[i].replaceChildren(document.createTextNode(parts[1]), em);
        } else {
          nodes[i].textContent = dict[key];
        }
      } else {
        nodes[i].textContent = dict[key];
      }
    }

    var meta = document.querySelector('meta[name="description"]');
    if (meta && dict["meta.description"]) meta.setAttribute("content", dict["meta.description"]);

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (dict[k] !== undefined) el.setAttribute("aria-label", dict[k]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.alt = dict[el.getAttribute('data-i18n-alt')] || '';
    });
    var caption = document.getElementById('image-caption');
    var fullImage = document.getElementById('image-full');
    if (caption && caption.dataset.key) {
      caption.textContent = dict[caption.dataset.key];
      fullImage.alt = caption.textContent;
    }

    document.documentElement.lang = lang;
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - anchorOffset, behavior: 'instant' });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* graceful: preference simply not persisted */ }
  }

  // ————— language buttons —————
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      if (LANGS.indexOf(lang) !== -1) applyLanguage(lang);
    });
  });

  // Native dialog provides focus containment and Escape-to-close. No external media requests.
  var imageDialog = document.getElementById('image-dialog');
  var imageTrigger = null;
  document.querySelectorAll('.image-open').forEach(function (button) {
    button.addEventListener('click', function () {
      if (!imageDialog || typeof imageDialog.showModal !== 'function') {
        window.location.href = button.dataset.full;
        return;
      }
      imageTrigger = button;
      var image = document.getElementById('image-full');
      var caption = document.getElementById('image-caption');
      caption.dataset.key = button.dataset.caption;
      caption.textContent = window.I18N[document.documentElement.lang][button.dataset.caption];
      image.src = button.dataset.full;
      image.alt = caption.textContent;
      imageDialog.showModal();
      document.body.classList.add('image-viewing');
    });
  });
  if (imageDialog) {
    document.getElementById('image-close').addEventListener('click', function () { imageDialog.close(); });
    imageDialog.addEventListener('click', function (event) { if (event.target === imageDialog) imageDialog.close(); });
    imageDialog.addEventListener('close', function () {
      document.body.classList.remove('image-viewing');
      if (imageTrigger) imageTrigger.focus({ preventScroll: true });
    });
  }

  // ————— mobile menu —————
  var menuBtn = document.getElementById("menu-btn");
  var siteNav = document.querySelector(".site-nav");
  // Must match the max-width of the collapsed-navigation media query in styles.css.
  var NAV_BREAKPOINT = "(max-width: 1080px)";
  if (menuBtn && siteNav) {
    var collapsed = window.matchMedia(NAV_BREAKPOINT);

    var setMenu = function (open) {
      siteNav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };

    menuBtn.addEventListener("click", function () {
      var open = !siteNav.classList.contains("open");
      setMenu(open);
      if (open) {
        var first = siteNav.querySelector(".nav-link");
        if (first) first.focus();
      }
    });
    siteNav.addEventListener("click", function (e) {
      if (e.target.closest(".nav-link")) setMenu(false);
    });
    document.addEventListener("click", function (e) {
      if (siteNav.classList.contains("open") && !siteNav.contains(e.target) && !menuBtn.contains(e.target)) {
        setMenu(false);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && siteNav.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });
    // Leaving the collapsed layout (e.g. rotating a tablet) must not keep a stale open state.
    var onLayoutChange = function () { if (!collapsed.matches) setMenu(false); };
    if (collapsed.addEventListener) collapsed.addEventListener("change", onLayoutChange);
    else if (collapsed.addListener) collapsed.addListener(onLayoutChange);
  }

  // ————— scroll-spy —————
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("main section[data-section]");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute("id");
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  // ————— reveal on scroll —————
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealer.observe(el); });
    document.documentElement.classList.add("reveal-ready");
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ————— init —————
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  applyLanguage(detectInitialLanguage());
  document.documentElement.classList.add("js-ready");
})();
