# OLForge Studio — Website Statis

Website satu halaman OLForge Studio: jasa Excel, katalog, website, template, dan sosmed untuk usaha kecil.

## Struktur

- `index.html` — halaman utama
- `css/style.css` — gaya tampilan (tema hitam putih bergantian, aksen silver-emas)
- `js/main.js` — menu ponsel dan tahun footer
- `assets/logo/` — lembar sistem logo resmi dari Liam dan potongan variannya (utama, sekunder, OF, submark; hitam-putih dan silver-emas)

## Aturan

- Statis murni: tanpa backend, tanpa database, tanpa login, tanpa API key di kode.
- Harga jasa tidak ditulis sebelum dikunci pemilik.
- Contoh fiktif wajib berlabel "Contoh konsep".
- CTA: Instagram [@olforge.studio](https://www.instagram.com/olforge.studio).
- Hosting: Cloudflare Pages (alamat gratis). Domain dibeli belakangan atas persetujuan pemilik.

## Deploy

Repo ini terhubung ke Cloudflare Pages. Setiap push ke `main` menerbitkan ulang situs secara otomatis. Framework preset: None. Build command: kosong. Output directory: `/` (root).
