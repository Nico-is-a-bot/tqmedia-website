/* TQ Media site script. Bookings are sent by FormSubmit (see contact.html). */
{
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* mobile menu */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* label table cells for the phone layout */
  document.querySelectorAll("table.stack").forEach(function (t) {
    var heads = Array.prototype.map.call(t.querySelectorAll("thead th"), function (th) { return th.textContent; });
    t.querySelectorAll("tbody tr").forEach(function (tr) {
      Array.prototype.forEach.call(tr.children, function (td, i) { td.setAttribute("data-l", heads[i] || ""); });
    });
  });

  /* optional hero video (set TQ_HERO_VIDEO in js/work-data.js) */
  var heroImg = document.querySelector(".hero>img");
  if (heroImg && window.TQ_HERO_VIDEO && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var v = document.createElement("video");
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    v.poster = heroImg.getAttribute("src");
    v.src = window.TQ_HERO_VIDEO;
    heroImg.insertAdjacentElement("afterend", v);
  }

  /* copy-link button on the preparation page */
  var copyBtn = document.getElementById("copy-link");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    var url = "https://tqmedia.co.nz/prepare";
    try {
      navigator.clipboard.writeText(url).then(function () { copyBtn.textContent = "Link copied"; }, function () { copyBtn.textContent = url; });
    } catch (x) { copyBtn.textContent = url; }
  });

  /* footer year */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* work tiles + lightbox */
  var work = window.TQ_WORK || [];
  var playIcon = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="#0A2540"><path d="M6 4l14 8-14 8z"/></svg></span>';
  var tileHTML = function (w, i) {
    return '<button class="tile" type="button" data-i="' + i + '" aria-label="Open: ' + esc(w.title) + '">' +
      '<img src="' + esc(w.thumb || w.image) + '" alt="' + esc(w.title + (w.place ? ", " + w.place : "")) + '" loading="lazy">' +
      (w.video ? playIcon : "") +
      '<span class="cap">' + esc(w.title) + (w.place ? " · " + esc(w.place) : "") + "</span></button>";
  };

  var current = [];
  var idx = 0;
  var lb = document.getElementById("lightbox");
  var lbFig = lb ? lb.querySelector("figure") : null;
  var lastFocus = null;

  var show = function () {
    var w = current[idx];
    if (!w || !lbFig) return;
    var cap = '<figcaption>' + esc(w.title) + (w.place ? " · " + esc(w.place) : "") + " (" + (idx + 1) + " of " + current.length + ")</figcaption>";
    if (w.video) {
      lbFig.innerHTML = '<iframe src="' + esc(w.video) + '" title="' + esc(w.title) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>' + cap;
    } else {
      lbFig.innerHTML = '<img src="' + esc(w.image) + '" alt="' + esc(w.title) + '">' + cap;
    }
  };
  var openLb = function (list, i) {
    if (!lb) return;
    current = list; idx = i; lastFocus = document.activeElement;
    show(); lb.classList.add("open"); document.body.style.overflow = "hidden";
    lb.querySelector(".x").focus();
  };
  var closeLb = function () {
    if (!lb) return;
    lb.classList.remove("open"); lbFig.innerHTML = ""; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  var step = function (d) { idx = (idx + d + current.length) % current.length; show(); };
  if (lb) {
    lb.querySelector(".x").addEventListener("click", closeLb);
    lb.querySelector(".prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }
  var bindTiles = function (box, list) {
    box.addEventListener("click", function (e) {
      var t = e.target.closest(".tile");
      if (t) openLb(list, +t.dataset.i);
    });
  };

  /* home: featured */
  var feat = document.getElementById("featured");
  if (feat) {
    var f = work.filter(function (w) { return w.featured; }).slice(0, 5);
    if (f.length < 5) f = work.slice(0, 5);
    feat.innerHTML = f.map(tileHTML).join("");
    bindTiles(feat, f);
  }

  /* work page: gallery with filters */
  var gal = document.getElementById("gallery");
  var filt = document.getElementById("filters");
  if (gal) {
    var types = ["All"];
    work.forEach(function (w) { if (w.type && types.indexOf(w.type) < 0) types.push(w.type); });
    var active = "All";
    var shown = work;
    var render = function () {
      shown = active === "All" ? work : work.filter(function (w) { return w.type === active; });
      gal.innerHTML = shown.length ? shown.map(tileHTML).join("") : '<p class="empty">Nothing here yet. Check back soon.</p>';
      if (filt) filt.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.t === active ? "true" : "false"); });
    };
    if (filt) {
      filt.innerHTML = types.map(function (t) { return '<button type="button" data-t="' + esc(t) + '" aria-pressed="false">' + esc(t) + "</button>"; }).join("");
      filt.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        active = b.dataset.t; render();
      });
    }
    render();
    gal.addEventListener("click", function (e) {
      var t = e.target.closest(".tile");
      if (t) openLb(shown, +t.dataset.i);
    });
  }

  /* contact form: check required fields, then let it submit to FormSubmit */
  var form = document.getElementById("enquiry");
  if (form) {
    var pkg = document.getElementById("f-package");
    var h = (location.hash || "").replace("#", "").toLowerCase();
    if (pkg && h) {
      for (var k = 0; k < pkg.options.length; k++) {
        if (pkg.options[k].value.toLowerCase().indexOf(h) === 0) pkg.selectedIndex = k;
      }
    }
    var err = document.getElementById("form-error");
    form.addEventListener("submit", function (e) {
      err.textContent = "";
      if (!form.checkValidity()) {
        e.preventDefault();
        var bad = form.querySelector(":invalid");
        err.textContent = bad && bad.type === "email" && bad.value ? "Please check your email address." : "Please fill in the fields marked with *.";
        if (bad) bad.focus();
        return;
      }
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; btn.textContent = "Sending...";
    });
  }

  /* ---------- motion ---------- */
  var root = document.documentElement;
  var header = document.querySelector(".site-header");
  var onScrollHeader = function () { if (header) header.classList.toggle("scrolled", window.scrollY > 12); };
  onScrollHeader();

  if (root.classList.contains("anim")) {
    /* tag things to reveal; siblings get a small stagger */
    var groups = [
      [".head", "rv"], [".cards > *", "rv"], [".steps > *", "rv"], [".packs > *", "rv"],
      [".mini > *", "rv"], [".team > *", "rv"], [".faq", "rv"], [".scroll", "rv"],
      [".split .txt", "rv"], [".split .pic", "rv-pic"], [".feature-grid > *", "rv"],
      [".gallery > *", "rv"], [".offer > *", "rv"], [".cta .wrap > *", "rv"],
      [".info > *", "rv"], ["form.enquiry", "rv"], [".legal > *", "rv"], [".facts li", ""],
      [".note", "rv"], [".filters", "rv"], [".site-footer .top > *", "rv"]
    ];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    var tag = function () {
      groups.forEach(function (g) {
        document.querySelectorAll(g[0]).forEach(function (el) {
          if (el.dataset.rv) return;
          el.dataset.rv = "1";
          if (g[1]) el.classList.add(g[1]);
          var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          el.style.setProperty("--d", Math.min(sib, 6) * 0.08 + "s");
          io.observe(el);
        });
      });
    };
    tag();
    /* gallery tiles are re-drawn when filters change: reveal them again */
    var galBox = document.getElementById("gallery");
    if (galBox) new MutationObserver(function () { tag(); }).observe(galBox, { childList: true });

    /* parallax on big photos */
    var px = Array.prototype.slice.call(document.querySelectorAll(".hero>img, .page-hero img, .cta img"));
    var ticking = false;
    var parallax = function () {
      ticking = false;
      var vh = window.innerHeight;
      px.forEach(function (img) {
        var box = img.parentElement.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) return;
        var p = (box.top + box.height / 2 - vh / 2) / (vh + box.height); /* -0.5 .. 0.5 */
        var amt = img.closest(".hero") ? 0.16 : 0.2; /* stays inside the extra 10-12% of image height */
        img.style.transform = "translate3d(0," + (-p * box.height * amt).toFixed(1) + "px,0)";
      });
    };
    window.addEventListener("scroll", function () {
      onScrollHeader();
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
    window.addEventListener("resize", parallax);
    /* let the hero settle animation finish before parallax takes over its transform */
    setTimeout(function () { var h = document.querySelector(".hero>img"); if (h) h.style.animation = "none"; parallax(); }, 2400);
    parallax();
  } else {
    window.addEventListener("scroll", onScrollHeader, { passive: true });
  }
  window.tqReady = true;
}
