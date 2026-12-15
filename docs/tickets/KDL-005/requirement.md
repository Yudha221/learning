# KDL-005 — Portfolio Section

- **Status:** Draft untuk review; requirement resmi KDL-005 belum tersedia di repository
- **Jenis:** Frontend feature
- **Dependensi:** KDL-001 (fondasi), KDL-002 (Navbar), KDL-003 (Hero), KDL-004 (Services)
- **Sumber:** Permintaan pengguna tentang Portfolio Section dan kondisi repository pada 15 Desember 2026

Dokumen ini merumuskan kebutuhan sementara untuk direview bersama [analisis](./analysis.md) dan [rencana](./plan.md). Isinya **bukan** pengganti tiket resmi atau persetujuan atas konten proyek yang belum diberikan. Cocokkan dengan requirement KDL-005 asli bila tersedia sebelum implementasi.

## 1. Tujuan dan cakupan sementara

Tampilkan karya Kodela Studio dalam section Portfolio pada landing page satu halaman. Setiap proyek ditampilkan dengan struktur kartu yang konsisten, data terpisah dari tampilan, gambar yang memiliki fallback, dan tautan hanya bila tujuan nyata tersedia. Section tetap memiliki keadaan yang jelas ketika belum ada proyek.

Dalam cakupan sementara: `PortfolioSection`, `PortfolioCard` yang dipakai berulang, data proyek lokal, fallback gambar, tautan proyek bersyarat, empty state, layout responsif, aksesibilitas dasar, dan anchor Navbar yang sesuai section ter-render.

Di luar cakupan sementara: pembuatan konten proyek fiktif, klaim hasil kerja tanpa sumber, case study detail, galeri, filter, carousel, backend/API/CMS, routing, form, CTA WhatsApp/inquiry KDL-009, dan dependensi baru tanpa kebutuhan nyata.

## 2. Kebutuhan fungsional yang diusulkan

| ID | Kebutuhan | Status sumber |
| --- | --- | --- |
| FR-01 | Portfolio ditempatkan setelah Services dalam `<main>` dengan heading dan ID anchor unik bila section ditampilkan. | Usulan dari urutan halaman saat ini. |
| FR-02 | Section memiliki judul, pengantar bila diperlukan, dan copy berbahasa Indonesia yang disetujui. | Copy final belum tersedia. |
| FR-03 | Setiap proyek menampilkan judul dan deskripsi melalui satu `PortfolioCard` yang reusable. | Berdasarkan permintaan pengguna. |
| FR-04 | Data proyek disimpan terpisah dari markup kartu dan memakai ID stabil. | Berdasarkan pola repository dan kebutuhan reusable. |
| FR-05 | Gambar proyek yang tidak ada atau gagal dimuat diganti fallback visual yang menjaga layout. | Berdasarkan permintaan pengguna. |
| FR-06 | Tautan proyek hanya dirender bila URL nyata dan valid tersedia; kartu tanpa URL tetap informatif. | Berdasarkan permintaan pengguna dan aturan link pada tiket sebelumnya. |
| FR-07 | Ketika daftar proyek kosong, tampilkan empty state yang jujur; aturan tampilnya section dan item Navbar perlu diputuskan. | Berdasarkan permintaan pengguna; keputusan produk terbuka. |
| FR-08 | Layout dapat dibaca dan digunakan pada mobile, tablet, desktop, serta zoom browser tanpa overflow atau konten terpotong. | Mengikuti `AGENTS.md` dan pola tiket UI sebelumnya. |
| FR-09 | Heading, daftar, teks alternatif gambar, nama tautan, kontras, dan fokus keyboard memenuhi aksesibilitas dasar. | Mengikuti `AGENTS.md` dan pola tiket UI sebelumnya. |
| FR-10 | Navbar hanya menampilkan link Portfolio bila `#portofolio` benar-benar dirender; tidak ada link dummy atau CTA WhatsApp sebelum KDL-009. | Mengikuti KDL-002/KDL-003. |

## 3. Acceptance criteria usulan

AC berikut adalah **usulan**, bukan kutipan tiket KDL-005 yang disetujui. Status semuanya **Not Verified** sampai implementasi dan pemeriksaan dilakukan.

| ID | Acceptance criteria | Cara verifikasi |
| --- | --- | --- |
| AC-01 | Portfolio tampil setelah Services dengan `h2`, ID `portofolio` yang unik, dan kartu dengan heading semantik. | Inspeksi urutan DOM, heading, dan ID. |
| AC-02 | Semua proyek yang disetujui tampil sesuai judul, deskripsi, urutan, gambar, dan URL final; tidak ada proyek contoh yang terkirim. | Bandingkan data dan UI dengan konten final. |
| AC-03 | Kartu memakai satu `PortfolioCard` yang dipakai berulang; data proyek berada dalam modul lokal. | Review source dan diff. |
| AC-04 | Gambar yang tersedia tampil; gambar tanpa sumber atau yang gagal dimuat menampilkan fallback stabil tanpa loop. | Uji tiap kondisi di browser dan inspeksi DOM. |
| AC-05 | Tautan hanya ada pada proyek dengan URL valid, memiliki nama yang jelas, dan menuju tujuan yang benar; proyek tanpa URL tidak tampak seperti link. | Inspeksi DOM, keyboard, dan aktivasi link. |
| AC-06 | Daftar kosong menghasilkan empty state yang disetujui; link Navbar selalu cocok dengan section yang benar-benar dirender. | Uji data kosong pada pemeriksaan terisolasi. |
| AC-07 | Layout terbaca pada 360, 768, dan 1280 px serta zoom 200%, tanpa clipping, overlap, atau horizontal overflow. | Pemeriksaan browser dengan konten terpanjang dan jumlah kartu berbeda. |
| AC-08 | Struktur heading, teks alternatif, kontras, urutan baca, dan fokus keyboard memenuhi pemeriksaan aksesibilitas dasar. | Inspeksi DOM dan uji keyboard. |
| AC-09 | Anchor Portfolio dan menu mobile bekerja tanpa merusak navigasi Beranda/Layanan. | Klik anchor, Tab/Enter/Space, dan periksa `aria-expanded`. |
| AC-10 | Lint dan build berhasil; diff terkait KDL-005 saja, tanpa dependensi atau CTA di luar cakupan. | `npm.cmd run lint`, `npm.cmd run build`, dan review diff. |

## 4. Keputusan yang dibutuhkan sebelum implementasi

1. Requirement dan acceptance criteria resmi KDL-005, bila tersimpan di luar repository.
2. Daftar proyek yang boleh dipublikasikan: judul, deskripsi, urutan, gambar dan hak pakainya, teks alternatif, serta URL yang benar.
3. Judul, pengantar, dan copy empty state final.
4. Apakah section dan item Navbar tetap tampil saat daftar proyek kosong, atau keduanya disembunyikan.
5. Apakah tautan eksternal dibuka pada tab yang sama atau tab baru; bila tab baru, label perlu menyampaikan perilakunya.

Persetujuan draft ini tidak mengesahkan konten proyek yang belum diberikan. Rencana dan mapping AC harus diperbarui bila keputusan di atas atau tiket resmi mengubah cakupan.
