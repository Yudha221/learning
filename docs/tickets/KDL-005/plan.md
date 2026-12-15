# KDL-005 — Rencana Portfolio Section

- **Status:** Implementasi disetujui pengguna; hasil verifikasi dilaporkan setelah perubahan source
- **Dasar:** [Analisis KDL-005](./analysis.md) dan [requirement draft](./requirement.md)
- **Batas:** Requirement resmi serta konten proyek final belum tersedia di repository

## 1. Tujuan

Menambahkan section Portfolio setelah Services untuk menampilkan proyek yang disetujui. Kartu proyek menggunakan data lokal, fallback gambar, dan tautan bersyarat. Saat daftar proyek kosong, tampilkan keadaan yang sesuai keputusan produk sambil menjaga semua anchor Navbar tetap valid.

## 2. Cakupan dan file

| File | Rencana perubahan setelah disetujui |
| --- | --- |
| `src/sections/PortfolioSection.jsx` | Buat section dengan `id="portofolio"`, heading `h2`, pengantar yang disetujui, daftar kartu, dan empty state. |
| `src/components/PortfolioCard.jsx` | Buat kartu berulang untuk gambar/fallback, judul, deskripsi, dan tautan proyek bersyarat. |
| `src/data/project-list.js` | Simpan hanya proyek final yang boleh dipublikasikan, dengan ID stabil dan field yang benar-benar diperlukan. |
| `src/App.jsx` | Render Portfolio setelah Services dan selaraskan item Navbar Portfolio dengan keputusan tampil/sembunyi section. |
| `public/` | Tambahkan aset gambar lokal hanya bila aset final tersedia dan hak penggunaannya jelas. |

Perubahan pada `src/index.css` hanya bila utility Tailwind yang ada tidak mencukupi kebutuhan nyata. Tidak direncanakan perubahan pada `Navbar.jsx`, `package.json`, lockfile, konfigurasi Vite/lint, atau komponen section lain. Jangan membuat data proyek, gambar, URL, atau klaim dummy.

## 3. Langkah implementasi setelah approval

1. Cocokkan requirement resmi dengan draft; tetapkan konten proyek, copy section dan empty state, kebijakan gambar, URL, perilaku tab, serta aturan tampilan section saat daftar kosong. Perbarui mapping AC jika ada perbedaan.
2. Periksa ulang `git status` dan source untuk menjaga perubahan lokal, urutan section, serta ID anchor yang tersedia.
3. Tambahkan data proyek final dalam modul lokal. Gunakan ID stabil untuk `key`; sertakan field opsional hanya bila benar-benar dipakai. Jangan menambahkan placeholder sebagai konten produksi.
4. Buat `PortfolioCard` dengan teks proyek sebagai informasi utama. Tampilkan gambar bila sumber tersedia, fallback bila tidak ada atau gagal, dan tautan hanya untuk URL valid. Pastikan kegagalan gambar tidak memicu loop.
5. Buat `PortfolioSection` dengan heading semantik, daftar kartu, dan empty state. Gunakan satu kolom pada mobile lalu grid yang sesuai pada layar lebih lebar; hindari tinggi tetap yang memotong konten.
6. Integrasikan section serta item Navbar pada `App.jsx` sesuai keputusan empty state. Cocokkan `href="#portofolio"` dengan ID DOM yang benar-benar dirender; pertahankan Beranda, Layanan, dan satu `h1` Hero.
7. Jalankan pemeriksaan pada bagian 5, perbaiki temuan dalam cakupan, review diff, dan catat hasil tiap AC berdasarkan bukti. Hentikan server lokal setelah uji browser.

## 4. Mapping acceptance criteria sementara

Mapping ini memakai AC usulan pada [requirement draft](./requirement.md). Semuanya **Not Verified**. Revisi bila requirement resmi KDL-005 berbeda.

| AC | Bukti yang diperlukan |
| --- | --- |
| AC-01 | Urutan Navbar → Hero → Services → Portfolio dalam DOM; `#portofolio` unik, `h2` section, `h3` kartu. |
| AC-02 | Data dan UI sama dengan daftar proyek final; tidak ada konten contoh. |
| AC-03 | Review source menunjukkan satu `PortfolioCard` digunakan berulang dan data terpisah. |
| AC-04 | Uji gambar valid, tanpa sumber, dan gagal dimuat; fallback stabil serta tidak ada percobaan memuat berulang. |
| AC-05 | Uji proyek dengan/tanpa URL; setiap link memiliki tujuan dan nama jelas, sementara kartu tanpa URL tidak terlihat interaktif. |
| AC-06 | Uji daftar kosong; pesan sesuai copy final dan item Navbar hanya menuju section yang ter-render. |
| AC-07 | Pemeriksaan visual 360/768/1280 px dan zoom 200%; tidak ada clipping, overlap, atau overflow. |
| AC-08 | Pemeriksaan heading, `alt`, urutan baca, kontras, Tab/Enter/Space, dan indikator fokus. |
| AC-09 | Uji link Beranda/Layanan/Portfolio, menu mobile, fokus, dan `aria-expanded`. |
| AC-10 | Lint/build berhasil; review diff dan dependensi menunjukkan perubahan terkait KDL-005 saja. |

## 5. Strategi testing

- Jalankan `npm.cmd run lint` dan `npm.cmd run build` setelah perubahan aplikasi.
- Jalankan server lokal dan periksa browser pada lebar 360, 768, dan 1280 px serta zoom 200%. Periksa satu proyek, beberapa proyek, jumlah ganjil, teks panjang, dan rasio gambar berbeda.
- Uji gambar valid, tanpa sumber, serta sumber rusak. Periksa fallback, stabilitas ruang, teks alternatif, dan konsol browser.
- Uji proyek dengan URL valid dan tanpa URL. Periksa nama link, tujuan, perilaku tab yang disetujui, fokus keyboard, serta ketiadaan `href="#"`.
- Uji daftar kosong secara terisolasi; pastikan hasil section dan Navbar sesuai keputusan produk tanpa mengirim fixture ke produksi.
- Periksa anchor `#beranda`, `#layanan`, dan `#portofolio`, menu mobile, heading, kontras, dan urutan baca.
- Review `git status` serta diff akhir. Catat hanya tes yang benar-benar dilakukan; status lainnya **Not Verified**.

## 6. Risiko, dependensi, dan approval gate

Konten proyek dan requirement resmi belum tersedia. Keduanya menentukan apakah section berisi kartu atau empty state pada produksi, aset apa yang boleh dipakai, dan AC mana yang dapat dibuktikan. Keputusan tentang tampilan saat daftar kosong dan perilaku link eksternal juga memengaruhi implementasi. Perbarui dokumen ini setelah keputusan tersedia.

**Gerbang:** Pengguna menyetujui rencana dan meminta implementasi. Keputusan yang disetujui: section serta item Navbar tetap tampil saat daftar proyek kosong, dan tautan proyek memakai tab yang sama. Sampai ada konten proyek final, data produksi kosong dan section menampilkan empty state yang jujur. Commit, push, dan deployment tidak diminta.
