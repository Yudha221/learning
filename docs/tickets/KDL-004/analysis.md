# KDL-004 — Analisis Services Section

**Status:** Analisis awal read-only; implementasi diminta pengguna setelah dokumen dibuat  
**Sumber:** [Requirement draft](./requirement.md), [KDL-002](../KDL-002/requirement.md), [KDL-003](../KDL-003/requirement.md), dan source saat 15 Desember 2026  
**Batas:** Requirement KDL-004 yang disetujui belum tersedia di repository

## 1. Temuan repository

- `git status --short --branch` bersih pada awal analisis dan sebelum penulisan dokumen ini.
- `src/App.jsx` merender `Navbar`, lalu `<main id="beranda">` yang berisi `Hero`. Daftar navigasi hanya memuat Beranda (`#beranda`).
- `src/sections/Hero.jsx` memiliki satu `h1`, subheadline, serta visual dekoratif. Tidak ada CTA Hero saat ini.
- `src/components/Navbar.jsx` menerima array `items`. Pada dua target atau lebih, tombol menu mobile dan daftar link mobile aktif. Memilih link menutup menu. Navbar berada dalam alur dokumen biasa.
- `src/index.css` hanya mengimpor Tailwind CSS v4. Tidak ada direktori `public/`, modul data layanan, `ServiceCard`, atau section Layanan.
- `package.json` menyediakan skrip `lint` dan `build`, tetapi tidak ada test runner otomatis. Stack React, Vite, JavaScript/JSX, Tailwind CSS v4, dan npm sudah mencukupi.
- `docs/tickets/` semula hanya berisi KDL-001 sampai KDL-003. Karena requirement KDL-004 asli tidak ditemukan, ID AC pada [requirement draft](./requirement.md) adalah usulan, bukan coverage terhadap tiket final.

## 2. Bentuk komponen dan data

`App` tetap mengatur urutan halaman dan daftar navigasi. `ServicesSection` dapat ditempatkan setelah `Hero` dalam `<main>` dengan `id="layanan"` dan heading `h2`; judul tiap kartu memakai `h3`. `ServiceCard` layak dipisah karena beberapa layanan akan berbagi struktur dan gaya. Data nama/deskripsi sebaiknya berada dalam satu modul lokal, misalnya `src/data/service-list.js`, selama daftar final memang berisi beberapa entri. Ini memisahkan copy dari markup tanpa menambah lapisan konfigurasi atau state.

Jangan menebak layanan, harga, manfaat terukur, atau jumlah kartu. Data final harus mengikuti requirement/copy yang disetujui. Gunakan identifier stabil sebagai `key` bila tersedia; jangan memakai label yang mungkin berubah sebagai identitas jangka panjang tanpa alasan.

## 3. Layout dan integrasi

Section sebaiknya mengikuti batas lebar dan ritme ruang Hero (`max-w-7xl`, padding mobile dan breakpoint yang sudah dipakai). Grid dapat dimulai dari satu kolom, lalu melebar bila ukuran layar dan jumlah kartu mendukung. Hindari tinggi kartu tetap yang memotong deskripsi panjang. Kartu harus tetap masuk akal bila jumlah layanan satu atau ganjil.

Setelah `ServicesSection` dirender, `App` dapat menambahkan `{ label: 'Layanan', href: '#layanan' }` ke array Navbar. Target ini membuat menu mobile muncul sesuai perilaku Navbar yang telah ada; tidak perlu mengubah logika Navbar bila uji interaksi lulus. `#beranda` tetap pada `<main>`, dan Navbar tetap static.

## 4. Aturan CTA

KDL-002 dan KDL-003 hanya mengizinkan anchor internal yang targetnya benar-benar tersedia; WhatsApp/inquiry menunggu KDL-009. Keberadaan section Layanan membuat `#layanan` menjadi target navigasi yang nyata, tetapi tidak otomatis mengesahkan CTA Hero atau CTA tiap kartu. Jika requirement KDL-004 menyetujui CTA, label harus menjelaskan aksi aktual dan `href` harus cocok dengan ID ter-render. Bila tujuan belum ada, kartu tetap informatif tanpa tombol.

## 5. Risiko dan edge cases

| Kondisi | Risiko dan respons |
| --- | --- |
| Copy atau jumlah layanan belum final | Tidak dapat membuktikan kesesuaian konten; tunggu daftar yang disetujui sebelum source ditulis. |
| Nama/deskripsi panjang | Periksa wrapping, tinggi kartu, zoom 200%, dan overflow di viewport kecil. |
| Satu atau jumlah kartu ganjil | Grid tidak boleh bergantung pada tepat tiga kartu. |
| ID section berubah atau section dilepas | Perbarui/hapus item Navbar dan CTA bersamaan; jangan kirim anchor rusak. |
| Target kedua mengaktifkan menu mobile | Uji buka/tutup, pilihan link, hash, fokus, dan `aria-expanded`. |
| Ikon/dekorasi ditambahkan | Informasi utama harus tetap tersedia sebagai teks; dekorasi tidak mendapat fokus. |
| CTA belum diputuskan | Jangan memakai tautan dummy, WhatsApp, atau tombol yang tidak memiliki aksi. |

## 6. Cakupan AC dan strategi verifikasi

AC-01 sampai AC-08 pada [requirement draft](./requirement.md) memberi kerangka verifikasi: struktur dan anchor, ketepatan copy, pemakaian komponen/data, responsivitas, regresi Navbar, CTA, aksesibilitas, lint/build, dan diff. **Coverage terhadap tiket KDL-004 asli belum dapat dinilai** sampai dokumen itu tersedia. Semua AC masih **Not Verified** pada tahap ini.

Setelah plan dan implementasi disetujui: jalankan `npm.cmd run lint` dan `npm.cmd run build`; periksa browser di 360/768/1280 px dan zoom 200%; uji Tab, Enter/Space, menu mobile, link Beranda dan Layanan; cocokkan setiap `href` dengan ID DOM; periksa tidak ada overflow, link dummy, atau CTA WhatsApp; lalu review `git status` dan diff. Catat pengujian yang tidak dapat dilakukan sebagai **Not Verified**, bukan Pass. Hentikan server lokal setelah pemeriksaan.

## 7. Rekomendasi dan gerbang keputusan

Pendekatan paling sederhana adalah satu `ServicesSection`, satu `ServiceCard` yang dirender berulang, data statis lokal, serta integrasi minimal di `App`. Tidak ada kebutuhan state section, API, routing, dependensi, atau CSS global baru yang terlihat. Setelah analisis, pengguna meminta implementasi plan. Karena requirement KDL-004 asli belum tersedia, konten dua layanan mengikuti pesan Hero dan tidak ada CTA tambahan. Copy serta AC final tetap perlu review; perubahan source ini tidak mengesahkan klaim bisnis di luar konten yang dipasang.
