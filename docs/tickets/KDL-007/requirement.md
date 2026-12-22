# KDL-007 — Work Process

- **Status:** Draft untuk review. Requirement resmi belum tersedia di repository.
- **Jenis:** Frontend feature.
- **Dependensi:** KDL-001 sampai KDL-006.
- **Dasar:** Permintaan pengguna, [PRODUCT.md](../../../PRODUCT.md), dan [AGENTS.md](../../../AGENTS.md).

**Revisi UI pengguna:** Tampilan Work Process menggunakan timeline vertikal satu kolom dengan nomor, garis penghubung, judul, dan deskripsi. Layout berlaku untuk seluruh ukuran layar.

## 1. Tujuan

Sebagai calon klien Kodela Studio, saya ingin memahami tahapan pengembangan website atau aplikasi web, termasuk keterlibatan saya dalam proses validasi hingga serah terima.

## 2. Cakupan

- Work Process setelah Why Choose Us di dalam `<main>`.
- Komponen `ProcessStep` reusable dan data proses lokal berurutan.
- Layout responsif, design system existing, dan aksesibilitas dasar.
- Usulan navigasi Proses menuju `#proses`.

Di luar cakupan draft ini adalah backend, CMS, routing, workflow interaktif, pelaksanaan UAT atau deployment proyek klien, integrasi WhatsApp KDL-009, dan klaim harga, durasi, garansi, atau maintenance yang belum disepakati.

## 3. Functional requirements

| ID | Kebutuhan |
| --- | --- |
| FR-01 | Work Process tampil setelah Why Choose Us dengan heading semantik dan ID section unik. |
| FR-02 | Konten berbahasa Indonesia, profesional, ramah, dan mengikuti alur bisnis yang disetujui. |
| FR-03 | Setiap tahapan dirender melalui komponen `ProcessStep` reusable dengan nomor, judul, dan deskripsi. |
| FR-04 | Data berada pada modul lokal dengan `id`, `title`, dan `description`; urutan array menentukan nomor dan urutan tampilan. |
| FR-05 | Tahapan mencakup konsultasi, analisis, desain, pengembangan, pengujian internal, UAT, launch, dan handover sesuai persetujuan. |
| FR-06 | Layout responsif pada mobile, tablet, desktop, zoom 200%, dan variasi panjang konten. |
| FR-07 | Tampilan mengikuti warna, tipografi, container, dan spacing existing. |
| FR-08 | Gunakan ordered list, hierarchy heading, urutan baca yang tepat, dan kontras memadai. |
| FR-09 | Navigasi Proses jika disetujui menuju target nyata. Daftar kosong menyembunyikan section dan item navigasi sesuai usulan. |

## 4. Business rules usulan

1. Kebutuhan dan ruang lingkup disepakati sebelum pengembangan.
2. Desain dan pengembangan mengikuti kebutuhan bisnis klien.
3. Pengujian internal mendahului User Acceptance Testing (UAT).
4. Temuan UAT ditindaklanjuti dan divalidasi kembali sebelum persetujuan.
5. Launch dilakukan setelah persetujuan UAT.
6. Handover mengikuti ruang lingkup pekerjaan yang disepakati.
7. Copy publik mengikuti fakta dan kesepakatan bisnis yang tersedia.

## 5. Usulan konten

Heading: **Proses Kerja Kami**.

| No. | ID | Judul | Deskripsi usulan |
| --- | --- | --- | --- |
| 01 | `consultation` | Konsultasi | Memahami kebutuhan awal, tujuan, dan permasalahan bisnis klien. |
| 02 | `planning` | Analisis & Perencanaan | Menentukan kebutuhan fitur, ruang lingkup, dan pendekatan pengembangan. |
| 03 | `design` | Desain | Merancang tampilan dan pengalaman pengguna sesuai kebutuhan bisnis. |
| 04 | `development` | Pengembangan | Mengimplementasikan desain dan fitur yang telah disepakati. |
| 05 | `internal-testing` | Pengujian Internal | Memeriksa fungsi, responsivitas, dan kualitas aplikasi. |
| 06 | `uat` | User Acceptance Testing (UAT) | Melibatkan klien untuk memvalidasi hasil sesuai kebutuhan yang disepakati. Temuan ditindaklanjuti sebelum persetujuan. |
| 07 | `launch` | Launch | Mempublikasikan website atau aplikasi setelah memperoleh persetujuan UAT. |
| 08 | `handover` | Handover | Menyerahkan hasil pekerjaan, akses, dan dokumentasi sesuai kesepakatan. |

Heading, jumlah, urutan, judul, deskripsi, dan business rules masih berupa usulan untuk review pengguna.

## 6. Acceptance criteria usulan

| ID | Acceptance criteria | Requirement | Verifikasi |
| --- | --- | --- | --- |
| AC-01 | Section tampil setelah Why Choose Us. | FR-01 | Inspeksi DOM. |
| AC-02 | Tahapan mengikuti alur bisnis yang disetujui. | FR-02, FR-05 | Content review. |
| AC-03 | Setiap tahapan menggunakan `ProcessStep` reusable. | FR-03 | Code review. |
| AC-04 | Data terpisah dengan ID unik, stabil, dan urutan konsisten. | FR-04 | Code review. |
| AC-05 | UAT mendahului launch dan handover, dengan tindak lanjut temuan. | FR-05 | Business rules review. |
| AC-06 | Layout responsif tanpa overflow atau clipping. | FR-06 | Browser testing. |
| AC-07 | Tampilan konsisten dengan design system. | FR-07 | Visual testing. |
| AC-08 | Heading, ordered list, urutan baca, dan kontras memenuhi aksesibilitas dasar. | FR-08 | Accessibility review. |
| AC-09 | Navbar menuju section valid; data kosong mengikuti keputusan produk. | FR-09 | Functional testing. |
| AC-10 | Section existing tetap berfungsi. | FR-01, FR-09 | Regression testing. |
| AC-11 | Lint dan build berhasil serta diff sesuai cakupan. | FR-01–FR-09 | CLI dan diff review. |

Seluruh AC berstatus **Not Verified** hingga implementasi dan pengujian.

## 7. Approval

Review requirement resmi jika tersedia, finalisasi konten dan business rules, heading, navigasi, serta perilaku data kosong. Lihat [analisis](./analysis.md) dan [rencana implementasi](./plan.md). Implementasi menunggu persetujuan pengguna atas analisis dan plan.
