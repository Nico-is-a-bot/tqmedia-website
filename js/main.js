/*
  CONTACT FORM SETUP
  Right now the form turns the enquiry into an email for the visitor to send.
  To have enquiries land straight in your inbox instead:
    1. Make a free account at https://formspree.io with tqmedia.nz@gmail.com
    2. Create a form and copy its endpoint (looks like https://formspree.io/f/abcdwxyz)
    3. Paste it between the quotes below.
*/
var FORM_ENDPOINT = "";
var EMAIL = "tqmedia.nz@gmail.com";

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

  /* contact form */
  var form = document.getElementById("enquiry");
  if (form) {
    var pkg = document.getElementById("f-package");
    var h = (location.hash || "").replace("#", "").toLowerCase();
    if (pkg && h) {
      for (var k = 0; k < pkg.options.length; k++) {
        if (pkg.options[k].value.toLowerCase().indexOf(h) === 0) pkg.selectedIndex = k;
      }
    }
    var status = document.getElementById("form-status");
    var err = document.getElementById("form-error");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      err.textContent = "";
      if (!form.checkValidity()) {
        var bad = form.querySelector(":invalid");
        err.textContent = "Please fill in the fields marked with *.";
        if (bad) bad.focus();
        return;
      }
      var data = new FormData(form);
      var lines = [];
      data.forEach(function (v, key) { if (key !== "consent" && key !== "_gotcha" && String(v).trim()) lines.push(key + ": " + v); });
      var body = lines.join("\n");
      var btn = form.querySelector("button[type=submit]");

      if (FORM_ENDPOINT) {
        btn.disabled = true; btn.textContent = "Sending...";
        fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error("fail");
            form.reset();
            status.className = "status ok show";
            status.innerHTML = "<strong>Thanks, we've got your enquiry.</strong><span>We'll get back to you as soon as we can. If it's urgent, call or text 027 900 2108.</span>";
            status.focus();
          })
          .catch(function () {
            err.textContent = "Sorry, that didn't send. Please email " + EMAIL + " or call 027 900 2108.";
          })
          .then(function () { btn.disabled = false; btn.textContent = "Send enquiry"; });
        return;
      }

      var subject = "Shoot enquiry from " + (data.get("Name") || "website");
      var mail = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.className = "status manual show";
      status.innerHTML = "<strong>Almost done: send this to us by email.</strong>" +
        "<span>Your email app should open with this message ready. If it doesn't, copy it and send it to " + esc(EMAIL) + ".</span>" +
        "<pre>" + esc(body) + "</pre>" +
        '<div class="btns"><a class="btn btn-blue" href="' + esc(mail) + '">Open email</a><button class="btn btn-line" type="button" id="copy-enq">Copy message</button></div>';
      var cp = document.getElementById("copy-enq");
      cp.addEventListener("click", function () {
        try {
          navigator.clipboard.writeText(body).then(function () { cp.textContent = "Copied"; }, function () { cp.textContent = "Select and copy above"; });
        } catch (x) { cp.textContent = "Select and copy above"; }
      });
      status.focus();
      try { window.location.href = mail; } catch (x) {}
    });
  }
}
