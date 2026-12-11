/* Menu, work cards rendering, banner scroll, image fallback, body[data-page] for i18n titles */
(function () {
  "use strict";

  /* body data-page for per-page <title>/meta description */
  (function setPage() {
    var file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    var page = file.indexOf("works") === 0 ? "works" : file.indexOf("services") === 0 ? "services" : "home";
    document.body.setAttribute("data-page", page);
  })();

  /* mobile menu */
  (function menu() {
    var toggle = document.getElementById("menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    function close() {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
    function open() {
      nav.classList.add("is-open");
      toggle.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    }
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.contains("is-open");
      if (isOpen) close(); else open();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) close();
    });
    nav.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") close();
    });
  })();

  /* dictionary lookup helper */
  function dict() {
    var lang = document.documentElement.getAttribute("lang") || "en";
    return lang === "kk" ? window.I18N_KK : lang === "ru" ? window.I18N_RU : window.I18N_EN;
  }
  function tr(key) {
    var d = dict();
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : key;
  }

  /* image fallback: neutral block with alt text instead of a broken icon */
  function fallbackImage(img) {
    var box = document.createElement("div");
    box.className = "img-fallback";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", img.getAttribute("alt") || "");
    box.textContent = img.getAttribute("alt") || "";
    if (img.parentNode) img.parentNode.replaceChild(box, img);
  }
  window.__fallbackImage = fallbackImage;

  /* mark the current page in the menu (review finding 2) */
  function markCurrentPage() {
    var file = location.pathname.split("/").pop() || "index.html";
    var page = file.replace(".html", "") === "index" ? "home" : file.replace(".html", "");
    var links = document.querySelectorAll(".site-nav a[data-nav]");
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute("data-nav") === page) links[i].setAttribute("aria-current", "page");
      else links[i].removeAttribute("aria-current");
    }
  }
  document.addEventListener("DOMContentLoaded", markCurrentPage);

  /* cover for a work card: the image, or a text cover when there is none */
  function workCover(w) {
    if (!w.img) {
      var box = document.createElement("div");
      box.className = "img-fallback work-cover";
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", tr(w.alt_key));
      box.textContent = "\u25B6 " + tr("v_cover");
      return box;
    }
    var img = document.createElement("img");
    img.src = w.img;
    img.alt = tr(w.alt_key);
    img.loading = "lazy";
    img.width = 640;
    img.height = 400;
    img.addEventListener("error", function () { fallbackImage(img); });
    return img;
  }

  /* render cards */
  function renderVideoCards() {
    var host = document.getElementById("work-banner");
    var grid = document.getElementById("video-works");
    var data = window.SITE_DATA && window.SITE_DATA.videoWorks;
    if (!data) return;
    var d = dict();
    if (host) {
      host.innerHTML = "";
      data.forEach(function (w) {
        var a = document.createElement("a");
        a.className = "work-card";
        a.href = w.link;
        a.target = "_blank";
        a.rel = "noopener";
        var img = workCover(w);
        var span = document.createElement("span");
        span.className = "work-title";
        span.setAttribute("data-i18n", w.key);
        span.textContent = tr(w.key);
        a.appendChild(img);
        a.appendChild(span);
        host.appendChild(a);
      });
    }
    if (grid) {
      grid.innerHTML = "";
      data.forEach(function (w) {
        var art = document.createElement("article");
        art.className = "card work-grid-card";
        var img = workCover(w);
        var body = document.createElement("div");
        body.className = "card-body";
        var h3 = document.createElement("h3");
        h3.setAttribute("data-i18n", w.key);
        h3.textContent = tr(w.key);
        var a = document.createElement("a");
        a.className = "link-arrow";
        a.href = w.link;
        a.target = "_blank";
        a.rel = "noopener";
        a.setAttribute("data-i18n", "v_watch");
        a.textContent = tr("v_watch");
        body.appendChild(h3);
        body.appendChild(a);
        art.appendChild(img);
        art.appendChild(body);
        grid.appendChild(art);
      });
    }
  }

  function renderItProjects() {
    var host = document.getElementById("it-projects");
    var data = window.SITE_DATA && window.SITE_DATA.itProjects;
    if (!host || !data) return;
    host.innerHTML = "";
    data.forEach(function (p) {
      var art = document.createElement("article");
      art.className = "card";
      var h3 = document.createElement("h3");
      h3.setAttribute("data-i18n", p.key + "_t");
      h3.textContent = tr(p.key + "_t");
      var pd = document.createElement("p");
      pd.setAttribute("data-i18n", p.key + "_d");
      pd.textContent = tr(p.key + "_d");
      var sk = document.createElement("p");
      sk.className = "card-skills";
      var b = document.createElement("strong");
      b.setAttribute("data-i18n", "it_skills");
      b.textContent = tr("it_skills");
      sk.appendChild(b);
      sk.appendChild(document.createTextNode(" " + p.skills));
      art.appendChild(h3);
      art.appendChild(pd);
      art.appendChild(sk);
      host.appendChild(art);
    });
  }

  function renderServices() {
    var host = document.getElementById("services-list");
    var data = window.SITE_DATA && window.SITE_DATA.services;
    if (!host || !data) return;
    host.innerHTML = "";
    data.forEach(function (s) {
      var art = document.createElement("article");
      art.className = "card";
      var h3 = document.createElement("h3");
      h3.setAttribute("data-i18n", s.key + "_t");
      h3.textContent = tr(s.key + "_t");
      var pd = document.createElement("p");
      pd.setAttribute("data-i18n", s.key + "_d");
      pd.textContent = tr(s.key + "_d");
      art.appendChild(h3);
      art.appendChild(pd);
      host.appendChild(art);
    });
  }

  renderVideoCards();
  renderItProjects();
  renderServices();

  /* re-render translated text of dynamic cards after a language switch */
  document.addEventListener("langchange", function () {
    renderVideoCards();
    renderItProjects();
    renderServices();
  });

  /* banner: drag to scroll */
  var scroller = document.getElementById("work-banner");
  if (scroller) {
    var isDown = false, startX = 0, startLeft = 0;
    scroller.addEventListener("pointerdown", function (e) {
      isDown = true;
      startX = e.clientX;
      startLeft = scroller.scrollLeft;
      scroller.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", function (e) {
      if (!isDown) return;
      scroller.scrollLeft = startLeft - (e.clientX - startX);
    });
    window.addEventListener("pointerup", function () {
      isDown = false;
      if (scroller) scroller.classList.remove("is-dragging");
    });
  }
})();
