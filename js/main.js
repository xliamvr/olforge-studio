// OLForge Studio — static site, no backend, no tracking, no API keys.
(function () {
  "use strict";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu-mobile");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    });
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Buka menu");
      }
    });
  }

  // Footer year
  var year = document.getElementById("tahun");
  if (year) year.textContent = String(new Date().getFullYear());
})();

// Filter katalog portofolio
(function () {
  "use strict";
  var buttons = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".produk");
  var status = document.getElementById("filter-status");
  var empty = document.getElementById("katalog-kosong");
  if (!buttons.length || !items.length) return;
  function terapkan(btn) {
    buttons.forEach(function (b) { b.classList.remove("is-active"); });
    btn.classList.add("is-active");
    var filter = btn.getAttribute("data-filter");
    var shown = 0;
    items.forEach(function (item) {
      var match = filter === "semua" || item.getAttribute("data-kategori") === filter;
      item.hidden = !match;
      if (match) shown += 1;
    });
    if (status) status.textContent = "Menampilkan " + shown + " contoh konsep" + (filter === "semua" ? "." : " kategori " + btn.textContent + ".");
    if (empty) empty.hidden = shown !== 0;
  }
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () { terapkan(btn); });
  });
  var awal = new URLSearchParams(window.location.search).get("kategori");
  if (awal) {
    buttons.forEach(function (b) {
      if (b.getAttribute("data-filter") === awal) terapkan(b);
    });
  }
})();

// Splash singkat: sekali per sesi, klik untuk lewati
(function () {
  var splash = document.getElementById("splash");
  if (!splash) return;
  var seen = false;
  try { seen = sessionStorage.getItem("olf-splash") === "1"; } catch (e) {}
  if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { splash.remove(); return; }
  try { sessionStorage.setItem("olf-splash", "1"); } catch (e) {}
  var done = function () { splash.classList.add("done"); setTimeout(function () { splash.remove(); }, 600); };
  splash.addEventListener("click", done);
  setTimeout(done, 1450);
})();

// Hero liquid-metal: aliran cahaya perak-emas di canvas, tanpa file video
(function () {
  var canvas = document.getElementById("hero-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var ctx = canvas.getContext("2d");
  var blobs = [], w = 0, h = 0, raf = null;
  var colors = ["227,197,101", "199,199,207", "201,162,39", "240,230,200", "138,109,31"];
  function resize() {
    var r = canvas.parentElement.getBoundingClientRect();
    w = canvas.width = Math.max(320, Math.floor(r.width));
    h = canvas.height = Math.max(320, Math.floor(r.height));
  }
  function seed() {
    blobs = [];
    for (var i = 0; i < 7; i++) {
      blobs.push({
        x: Math.random() * w, y: Math.random() * h,
        r: 120 + Math.random() * 240,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .25,
        c: colors[i % colors.length], a: .10 + Math.random() * .16
      });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    blobs.forEach(function (b) {
      b.x += b.vx; b.y += b.vy;
      if (b.x < -b.r) b.x = w + b.r; if (b.x > w + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = h + b.r; if (b.y > h + b.r) b.y = -b.r;
      var g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, "rgba(" + b.c + "," + b.a + ")");
      g.addColorStop(1, "rgba(" + b.c + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  }
  resize(); seed(); draw();
  window.addEventListener("resize", function () { resize(); seed(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
    else if (!raf) draw();
  });
})();
