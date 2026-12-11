/* i18n: language switch KZ / RU / EN */
(function () {
  "use strict";

  var DICTS = {
    kk: window.I18N_KK,
    ru: window.I18N_RU,
    en: window.I18N_EN
  };

  function detectLang() {
    var p = new URLSearchParams(window.location.search);
    var url = (p.get("lang") || "").toLowerCase();
    if (url === "kk" || url === "ru" || url === "en") return url;
    try {
      var saved = localStorage.getItem("site-lang");
      if (saved === "kk" || saved === "ru" || saved === "en") return saved;
    } catch (e) { /* private mode */ }
    return "en";
  }

  function t(dict, key) {
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function applyDict(dict) {
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-i18n");
      var val = t(dict, key);
      if (val !== null) els[i].textContent = val;
    }
    var alts = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < alts.length; j++) {
      var akey = alts[j].getAttribute("data-i18n-alt");
      var aval = t(dict, akey);
      if (aval !== null) alts[j].setAttribute("alt", aval);
    }
  }

  function applyPageMeta(dict, lang) {
    var page = document.body.getAttribute("data-page") || "home";
    var title = t(dict, "meta_title_" + page);
    var desc = t(dict, "meta_desc_" + page);
    if (title) document.title = title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && desc) meta.setAttribute("content", desc);
    document.documentElement.setAttribute("lang", lang);
  }

  function markActive(lang) {
    var btns = document.querySelectorAll(".lang-switch button");
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-lang") === lang;
      btns[i].classList.toggle("is-active", active);
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function updateUrl(lang) {
    try {
      var p = new URLSearchParams(window.location.search);
      p.set("lang", lang);
      window.history.replaceState(null, "", window.location.pathname + "?" + p.toString() + window.location.hash);
    } catch (e) { /* ignore */ }
  }

  function setLang(lang, updateUrlFlag) {
    var dict = DICTS[lang];
    if (!dict) return;
    applyDict(dict);
    applyPageMeta(dict, lang);
    markActive(lang);
    try { localStorage.setItem("site-lang", lang); } catch (e) { /* ignore */ }
    if (updateUrlFlag) updateUrl(lang);
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function updateLinks() {
    var lang = document.documentElement.getAttribute("lang") || "en";
    var links = document.querySelectorAll('a[href]:not([target="_blank"])');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (/^(https?:)?\/\//i.test(href) || href.charAt(0) === "#") continue;
      var base = href.split("#")[0].split("?")[0]; /* drop an old ?lang before rewriting */
      if (!/\.html?$/i.test(base)) continue;
      var hash = href.indexOf("#") > -1 ? href.slice(href.indexOf("#")) : "";
      links[i].setAttribute("href", base + "?lang=" + lang + hash);
    }
  }

  function init() {
    var lang = detectLang();
    setLang(lang, false);
    updateLinks();

    var btns = document.querySelectorAll(".lang-switch button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var l = this.getAttribute("data-lang");
        setLang(l, true);
        updateLinks();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
