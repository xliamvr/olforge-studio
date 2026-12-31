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
