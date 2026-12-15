# KDL-004 — Rencana Services Section

**Status:** Implementasi diminta pengguna pada 15 Desember 2026; copy layanan masih perlu review  
**Dasar:** [Analisis KDL-004](./analysis.md) dan [requirement draft](./requirement.md)  
**Dasar konten implementasi:** Dua kategori yang sudah tercakup dalam pesan Hero: website bisnis dan aplikasi web kustom. Tidak ada CTA tambahan.

## 1. Tujuan

Menambahkan section Layanan setelah Hero agar pengunjung memahami penawaran Kodela Studio. Daftar layanan menggunakan kartu yang konsisten, data terpisah dari tampilan, dan layout yang terbaca dari mobile hingga desktop. Integrasi Navbar hanya menunjuk ke section yang benar-benar dirender.

## 2. Cakupan dan file

| File | Rencana perubahan setelah disetujui |
| --- | --- |
| `src/sections/ServicesSection.jsx` | Buat section dengan `id="layanan"`, heading `h2`, pengantar bila disetujui, dan grid kartu. |
| `src/components/ServiceCard.jsx` | Buat komponen presentasi kartu untuk nama dan deskripsi layanan; CTA hanya bila aksi final disetujui. |
| `src/data/service-list.js` | Simpan daftar layanan final sebagai data lokal jika ada beberapa entri. |
| `src/App.jsx` | Render ServicesSection setelah Hero dan tambahkan item Navbar Layanan yang menuju `#layanan`. |
| `src/sections/Hero.jsx` | Ubah hanya bila CTA Hero ke Layanan disetujui dalam cakupan KDL-004. |
| `src/index.css` | Ubah hanya jika utility Tailwind yang ada tidak cukup untuk kebutuhan nyata. |

Tidak direncanakan perubahan `Navbar.jsx`, `package.json`, lockfile, Vite, atau konfigurasi lint. Jangan membuat placeholder untuk section lain, URL kontak, harga, atau klaim bisnis.

## 3. Langkah implementasi setelah approval

1. Cocokkan requirement KDL-004 yang final dengan draft, lalu tetapkan nama, deskripsi, urutan layanan, judul section, visual yang diizinkan, serta aturan CTA. Revisi mapping AC bila diperlukan.
2. Periksa ulang `git status` dan source untuk menjaga perubahan lokal serta memastikan ID target yang ada.
3. Buat data layanan final dan `ServiceCard` dengan struktur semantik yang sederhana. Gunakan teks sebagai sumber informasi utama; jangan membuat state atau abstraksi untuk variasi yang belum dibutuhkan.
4. Buat `ServicesSection` setelah Hero dengan ID unik, `h2`, serta kartu berjudul `h3`. Gunakan layout satu kolom pada mobile dan grid yang melebar sesuai ruang dan jumlah konten.
5. Integrasikan section dan item Navbar Layanan di `App.jsx` pada perubahan yang sama. Pertahankan `#beranda`, satu `h1` Hero, serta Navbar dalam alur dokumen biasa.
6. Tambahkan CTA hanya jika keputusan produk sudah menetapkan label dan tujuan nyata. Cocokkan setiap `href` dengan ID DOM. Tanpa keputusan tersebut, jangan render CTA.
7. Jalankan pemeriksaan pada bagian 5, perbaiki temuan dalam cakupan, review diff, dan catat status AC berdasarkan bukti. Hentikan server lokal yang dijalankan.

## 4. Mapping acceptance criteria sementara

Mapping ini memakai AC usulan di [requirement draft](./requirement.md). Semuanya **Not Verified**. Ganti atau revisi tabel ini bila requirement KDL-004 final berbeda.

| AC | Bukti yang diperlukan |
| --- | --- |
| AC-01 | Urutan Navbar → Hero → Services dalam DOM; satu `#layanan`, `h2` section, `h3` kartu, satu `h1` halaman. |
| AC-02 | Nama, deskripsi, urutan, dan jumlah layanan sama dengan copy final; tidak ada konten contoh. |
| AC-03 | Review source menunjukkan satu `ServiceCard` dipakai berulang dengan data lokal terpisah. |
| AC-04 | Pemeriksaan visual 360/768/1280 px dan zoom 200%; tidak ada clipping, overlap, atau horizontal overflow. |
| AC-05 | Link Beranda/Layanan sesuai ID; menu mobile dua target buka/tutup, navigasi, fokus, dan `aria-expanded` bekerja. |
| AC-06 | Semua CTA yang disetujui menuju target valid; tidak ada `href="#"`, link mati, atau WhatsApp CTA. |
| AC-07 | Pemeriksaan heading, kontras, urutan baca, Tab/Enter/Space, dan indikator fokus. |
| AC-08 | Lint/build berhasil; review diff dan dependensi hanya menunjukkan perubahan terkait KDL-004. |

## 5. Strategi testing

- Jalankan `npm.cmd run lint` dan `npm.cmd run build` setelah perubahan aplikasi.
- Jalankan server lokal dan periksa browser pada 360, 768, dan 1280 px serta zoom 200%; uji deskripsi terpanjang dan jumlah kartu aktual.
- Periksa anchor `#beranda` dan `#layanan`, perilaku hamburger saat ada dua item, navigasi keyboard, fokus, dan konsol browser.
- Inspeksi DOM/source untuk heading, ID unik, seluruh tujuan link, CTA, serta ketiadaan placeholder dan WhatsApp CTA sebelum KDL-009.
- Review `git status` dan diff akhir. Catat hasil yang benar-benar diuji; yang tidak dijalankan diberi status **Not Verified**.

## 6. Risiko, dependensi, dan approval gate

Konten dan aturan CTA yang belum final adalah penghambat implementasi karena keduanya menentukan data, tampilan, serta AC yang bisa dibuktikan. Pengujian visual juga diperlukan karena panjang teks nyata belum diketahui. Ketika requirement final tersedia, perbarui dokumen ini sebelum source aplikasi diubah.

**Gerbang:** Pengguna meminta implementasi plan pada 15 Desember 2026. Copy dua layanan dipilih secara konservatif dari pesan Hero karena tidak ada requirement KDL-004 final. Review konten dan pemeriksaan visual oleh pengguna masih diperlukan. Commit, push, dan deployment tidak diminta.
