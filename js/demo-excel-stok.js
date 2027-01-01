// Demo Excel Stok Toko Kecil — data contoh, tidak tersimpan, tanpa backend.
(function () {
  "use strict";
  var AWAL = [
    { kode: "BRG001", nama: "Kopi Bubuk 200g", awal: 20, masuk: 10, keluar: 3, minimum: 5, hargaBeli: 12000 },
    { kode: "BRG002", nama: "Gula Pasir 1kg", awal: 15, masuk: 0, keluar: 0, minimum: 5, hargaBeli: 14000 },
    { kode: "BRG003", nama: "Mie Instan Goreng", awal: 48, masuk: 24, keluar: 9, minimum: 12, hargaBeli: 2800 },
    { kode: "BRG004", nama: "Air Mineral 600ml", awal: 36, masuk: 0, keluar: 0, minimum: 12, hargaBeli: 2500 },
    { kode: "BRG005", nama: "Sabun Mandi Batang", awal: 24, masuk: 0, keluar: 0, minimum: 6, hargaBeli: 3500 },
    { kode: "BRG006", nama: "Tisu Wajah 250 sheet", awal: 10, masuk: 0, keluar: 7, minimum: 4, hargaBeli: 8000 },
    { kode: "BRG007", nama: "Beras Premium 5kg", awal: 8, masuk: 2, keluar: 6, minimum: 3, hargaBeli: 68000 },
    { kode: "BRG008", nama: "Minyak Goreng 1L", awal: 18, masuk: 0, keluar: 0, minimum: 6, hargaBeli: 16500 }
  ];
  var data = JSON.parse(JSON.stringify(AWAL));
  var select = document.getElementById("demo-barang");
  var jenis = document.getElementById("demo-jenis");
  var jumlah = document.getElementById("demo-jumlah");
  var pesan = document.getElementById("demo-pesan");
  var body = document.getElementById("demo-body");
  if (!select || !body) return;

  data.forEach(function (b) {
    var opt = document.createElement("option");
    opt.value = b.kode;
    opt.textContent = b.kode + " — " + b.nama;
    select.appendChild(opt);
  });

  function rupiah(n) { return "Rp" + n.toLocaleString("id-ID"); }
  function sisa(b) { return b.awal + b.masuk - b.keluar; }
  function status(b) {
    var s = sisa(b);
    if (s <= 0) return "Habis";
    if (s <= b.minimum) return "Perlu Restock";
    return "Aman";
  }
  function render() {
    body.innerHTML = "";
    var unit = 0, nilai = 0, restock = 0;
    data.forEach(function (b) {
      var s = sisa(b), st = status(b);
      unit += s;
      nilai += Math.max(s, 0) * b.hargaBeli;
      if (st === "Perlu Restock") restock += 1;
      var tr = document.createElement("tr");
      [b.kode, b.nama, b.awal, b.masuk, b.keluar, s].forEach(function (v) {
        var td = document.createElement("td");
        td.textContent = v;
        tr.appendChild(td);
      });
      var tdStatus = document.createElement("td");
      var badge = document.createElement("span");
      badge.className = "status-badge status-" + st.toLowerCase().replace(" ", "-");
      badge.textContent = st;
      tdStatus.appendChild(badge);
      tr.appendChild(tdStatus);
      body.appendChild(tr);
    });
    document.getElementById("ringkas-jenis").textContent = data.length;
    document.getElementById("ringkas-unit").textContent = unit;
    document.getElementById("ringkas-nilai").textContent = rupiah(nilai);
    document.getElementById("ringkas-restock").textContent = restock;
  }

  document.getElementById("demo-catat").addEventListener("click", function () {
    var n = parseInt(jumlah.value, 10);
    if (!n || n <= 0) {
      pesan.textContent = "Jumlah harus lebih dari 0.";
      return;
    }
    var barang = data.filter(function (b) { return b.kode === select.value; })[0];
    if (jenis.value === "masuk") barang.masuk += n; else barang.keluar += n;
    render();
    pesan.textContent = "Tercatat: " + barang.nama + " " + (jenis.value === "masuk" ? "masuk" : "keluar") + " " + n +
      ". Sisa sekarang " + sisa(barang) + " — status " + status(barang) + ".";
  });

  document.getElementById("demo-reset").addEventListener("click", function () {
    data = JSON.parse(JSON.stringify(AWAL));
    render();
    pesan.textContent = "Demo diulangi ke data contoh awal: 8 barang, sisa 190 unit, nilai stok Rp1.477.400, 1 barang perlu restock.";
  });

  render();
})();
