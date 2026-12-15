# KDL-005 — Analisis Portfolio Section

- **Status:** Analysis Stage selesai; rencana implementasi disetujui
- **Sifat pekerjaan:** Analisis repository dan rekomendasi; source aplikasi belum diubah
- **Sumber:** `AGENTS.md`, source pada branch `KDL-005`, serta requirement KDL-002, KDL-003, dan draft KDL-004
- **Keterbatasan:** Requirement resmi KDL-005 belum tersedia di repository saat analisis. Semua kebutuhan dan acceptance criteria di bawah adalah usulan untuk dicocokkan dengan tiket resmi, bukan keputusan produk final. Lihat [requirement draft](./requirement.md) dan [rencana](./plan.md).

## 1. Temuan repository

- `git status --short --branch` menunjukkan branch `KDL-005` bersih sebelum dokumen ini dibuat.
- `src/App.jsx` merender `Navbar`, lalu `<main id="beranda">` berisi `Hero` dan `ServicesSection`. Navigasi saat ini hanya menuju `#beranda` dan `#layanan`.
- `ServicesSection` memakai `<section>` berlabel heading, daftar `<ul>`, komponen `ServiceCard`, dan data statis dari `src/data/service-list.js`. Pola ini dapat menjadi acuan struktur Portfolio tanpa mengikat desain kartu Portfolio pada kartu layanan.
- `Navbar` menerima daftar link dari `App`; menu mobile aktif saat ada sedikitnya dua item. Menambahkan target Portfolio perlu disertai pemeriksaan anchor dan regresi menu mobile.
- `src/index.css` hanya mengimpor Tailwind CSS v4. Belum ada `PortfolioSection`, `PortfolioCard`, data proyek, atau direktori `public/` untuk aset gambar.
- `package.json` menyediakan `lint` dan `build`, tanpa test runner otomatis. Stack saat ini cukup untuk section statis; belum terlihat kebutuhan dependensi baru.
- Dokumen di `docs/tickets/` hanya tersedia sampai KDL-004. Requirement KDL-003 menetapkan bahwa anchor harus mengarah ke target yang benar-benar dirender, tanpa link dummy atau CTA WhatsApp sebelum pekerjaan terkait. Draft KDL-004 belum menjadi requirement resmi KDL-005.

## 2. Struktur komponen dan data yang disarankan

Tempatkan `PortfolioSection` setelah `ServicesSection` dalam `<main>`, mengikuti alur landing page saat ini. Section dapat memiliki `id="portofolio"`, heading `h2`, pengantar singkat bila copy disetujui, dan daftar proyek. Setiap item daftar merender `PortfolioCard` dengan heading `h3`. `App` tetap menjadi tempat pengaturan urutan section dan item Navbar.

Pisahkan data proyek ke satu modul lokal, misalnya `src/data/project-list.js`. Struktur minimal yang perlu diputuskan adalah `id` stabil, `title`, `description`, sumber gambar opsional, teks alternatif bila gambar informatif, serta URL proyek opsional. Data tambahan seperti kategori atau teknologi hanya dimasukkan bila memang dituntut tiket dan memiliki konten final. Jangan mengarang nama klien, hasil kerja, gambar, atau URL untuk mengisi kartu.

`PortfolioCard` layak menjadi komponen terpisah karena struktur gambar, teks, dan tautan akan berulang. Hindari state atau lapisan konfigurasi tambahan selain yang diperlukan untuk menangani kegagalan gambar.

## 3. Gambar dan fallback

- Bila proyek tidak memiliki gambar, tampilkan fallback visual yang proporsinya sama dengan area gambar sehingga layout tetap stabil.
- Bila gambar gagal dimuat, ganti dengan fallback yang sama. Mekanisme kegagalan harus menghentikan percobaan memuat sumber yang rusak agar tidak menghasilkan loop.
- Gambar informatif membutuhkan `alt` yang menjelaskan isi visual dalam konteks proyek; gambar murni dekoratif memakai `alt=""`. Fallback dekoratif tidak perlu masuk urutan fokus atau diumumkan sebagai informasi proyek.
- Bila aset lokal final tersedia, simpan dengan nama yang jelas dan ukuran yang wajar. Gunakan ukuran/aspect ratio yang menjaga layout sebelum gambar selesai dimuat; periksa kualitas dan pemotongan gambar pada layar kecil. Belum ada aset yang dapat dipilih pada tahap ini.

## 4. Tautan proyek dan empty state

Tampilkan tautan proyek hanya untuk proyek yang memiliki URL nyata dan valid. Label tautan perlu menjelaskan tujuan, terutama bila beberapa kartu memakai teks visual yang sama. Jika URL eksternal dibuka pada tab baru, perilaku itu harus jelas bagi pengguna dan mengikuti atribut keamanan yang sesuai. Kartu tanpa URL tetap informatif dan tidak diberi `href="#"`, tombol tanpa aksi, atau gaya yang mengesankan seluruh kartu dapat diklik.

Saat daftar proyek kosong, section perlu menampilkan pesan empty state yang jujur dan tetap terbaca. Keputusan produk masih dibutuhkan: apakah Portfolio beserta item Navbar tetap ditampilkan dengan empty state, atau keduanya disembunyikan sampai ada proyek yang boleh dipublikasikan. Kedua pilihan harus menjaga agar Navbar tidak menunjuk ke section yang tidak dirender.

## 5. File terdampak yang diperkirakan

| File | Peran yang diperkirakan |
| --- | --- |
| `src/App.jsx` | Menempatkan Portfolio setelah Services dan menyelaraskan item navigasi dengan section yang dirender. |
| `src/sections/PortfolioSection.jsx` | Heading, pengantar, daftar proyek, dan empty state. |
| `src/components/PortfolioCard.jsx` | Tampilan kartu berulang, gambar/fallback, teks, dan tautan bersyarat. |
| `src/data/project-list.js` | Data proyek statis yang disetujui. |
| `public/` | Aset gambar lokal hanya bila gambar final diberikan dan diperlukan. |

Perubahan pada `src/index.css`, dependensi, atau konfigurasi belum terlihat perlu. Penamaan file baru mengikuti `AGENTS.md`.

## 6. Responsive dan aksesibilitas

- Mulai dari satu kolom pada mobile; tambah kolom sesuai ruang dan jumlah proyek pada tablet/desktop. Jangan memakai tinggi kartu tetap yang memotong judul atau deskripsi. Periksa satu proyek serta jumlah kartu ganjil.
- Selaraskan lebar konten dan padding dengan Hero/Services (`max-w-7xl`, padding responsif), tanpa horizontal overflow pada lebar 360, 768, dan 1280 px serta zoom 200%.
- Gunakan urutan heading `h1` halaman → `h2` section → `h3` kartu, daftar semantik untuk kumpulan proyek, kontras teks yang cukup, dan fokus keyboard yang terlihat pada tautan.
- Pastikan informasi proyek tetap tersedia saat gambar gagal, dimatikan, atau belum dimuat. Jangan mengandalkan hover untuk menampilkan satu-satunya informasi atau aksi.
- Periksa nama tautan ketika beberapa proyek memiliki aksi yang sama, serta perilaku keyboard dan pembaca layar pada kartu tanpa tautan.

## 7. Edge cases

| Kondisi | Hasil yang perlu dijaga |
| --- | --- |
| Daftar kosong | Empty state benar; keputusan tampil/sembunyi section dan Navbar konsisten. |
| Satu proyek atau jumlah ganjil | Grid tetap rapi tanpa ruang kosong yang menyesatkan. |
| Judul/deskripsi panjang | Teks membungkus tanpa clipping atau overflow. |
| Gambar tidak ada, rusak, atau lambat | Fallback stabil; teks proyek tetap terbaca; tidak ada loop pemuatan. |
| Gambar beragam rasio | Area kartu konsisten tanpa pemotongan informasi penting. |
| URL tidak ada atau tidak valid | Tidak ada link dummy atau kartu yang tampak interaktif tanpa aksi. |
| URL eksternal | Tujuan dan perilaku tab jelas; aktivasi keyboard bekerja. |
| Section disembunyikan atau ID berubah | Item Navbar ikut diperbarui agar tidak ada anchor rusak. |

## 8. Coverage acceptance criteria dan strategi testing

Requirement resmi KDL-005 belum tersedia, sehingga **coverage terhadap acceptance criteria tiket belum dapat dinilai**. Matriks berikut adalah usulan pemeriksaan, dan semuanya berstatus **Not Verified** pada Analysis Stage.

| Area pemeriksaan usulan | Cara verifikasi setelah implementasi | Status |
| --- | --- | --- |
| Urutan section, heading, dan anchor Portfolio | Inspeksi DOM dan aktivasi link Navbar | Not Verified |
| Data proyek dan `PortfolioCard` reusable | Bandingkan source/UI dengan konten yang disetujui; review komponen dan key | Not Verified |
| Gambar tersedia, tidak ada, dan gagal dimuat | Uji tiga kondisi pada browser; periksa layout dan teks alternatif | Not Verified |
| Tautan proyek bersyarat | Uji proyek dengan/tanpa URL; periksa `href`, label, fokus, dan tujuan | Not Verified |
| Daftar kosong | Render data kosong pada pemeriksaan terisolasi; periksa pesan dan navigasi | Not Verified |
| Responsive dan aksesibilitas dasar | Periksa 360/768/1280 px, zoom 200%, keyboard, heading, kontras, dan overflow | Not Verified |
| Kualitas build dan batas diff | Jalankan `npm.cmd run lint`, `npm.cmd run build`, dan review `git diff` | Not Verified |

Pengujian browser dapat memakai server lokal sementara; hentikan setelah pemeriksaan. Tidak perlu menambah test runner hanya untuk section statis. Jika suatu kondisi tidak dapat diuji, laporkan **Not Verified**, bukan Pass.

## 9. Keputusan yang diperlukan sebelum implementasi

1. Requirement resmi KDL-005 beserta acceptance criteria dan batas cakupannya, bila ada di luar repository.
2. Daftar proyek yang boleh dipublikasikan: judul, deskripsi, urutan, gambar dan hak pakainya, teks alternatif, serta URL yang benar.
3. Copy judul/pengantar Portfolio dan pesan empty state.
4. Keputusan apakah section dan item Navbar tetap tampil ketika daftar proyek kosong.
5. Aturan tujuan tautan proyek, termasuk apakah URL eksternal dibuka pada tab yang sama atau tab baru.

Draft rencana implementasi tersedia di [plan.md](./plan.md). Cocokkan dengan acceptance criteria resmi dan keputusan di atas sebelum implementasi. Source aplikasi belum diubah.
