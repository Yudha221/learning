# KDL-006 — Why Choose Us

- **Status:** Draft untuk review; requirement resmi belum tersedia di repository.
- **Jenis:** Frontend feature.
- **Dependensi:** Fondasi KDL-001, Navbar KDL-002, Hero KDL-003, Services KDL-004, dan Portfolio KDL-005.
- **Dasar:** [Analisis KDL-006](./analysis.md), [PRODUCT.md](../../../PRODUCT.md), dan permintaan pengguna.

**Revisi UI dari pengguna:** BenefitCard menggunakan judul dan deskripsi tanpa ikon dekoratif. FR-03 dan FR-04 mengikuti struktur `id`, `title`, dan `description`; FR-05 dan AC-05 yang mengatur ikon tidak berlaku. Pemeriksaan visual AC-07 mencakup kontras permukaan, batas kartu, dan bayangan yang lebih jelas. Revisi ini juga menjadi acuan untuk analisis dan rencana sebelumnya.

## 1. Tujuan

Sebagai calon klien Kodela Studio, saya ingin memahami keunggulan layanan pengembangan web agar dapat mempertimbangkan kesesuaiannya dengan kebutuhan bisnis saya.

## 2. Cakupan

- Section Why Choose Us setelah Portfolio di dalam landing page.
- Komponen `BenefitCard` reusable untuk ikon, judul, dan deskripsi.
- Data keunggulan lokal terpisah dari tampilan.
- Layout responsif, design system existing, dan aksesibilitas dasar.
- Integrasi anchor Navbar jika disetujui.

Backend, CMS, routing, animasi tambahan, CTA WhatsApp, testimoni, dan statistik bisnis berada di luar cakupan draft ini. Stack React, Vite, JavaScript/JSX, Tailwind CSS v4, dan npm mencukupi kebutuhan.

## 3. Functional requirements

| ID | Kebutuhan |
| --- | --- |
| FR-01 | Section tampil setelah Portfolio di dalam `<main>`, dengan heading semantik dan ID unik jika digunakan untuk navigasi. |
| FR-02 | Heading dan konten berbahasa Indonesia, profesional, ramah, serta sesuai copy yang disetujui. |
| FR-03 | Setiap keunggulan dirender menggunakan satu komponen `BenefitCard` reusable dengan judul dan deskripsi. |
| FR-04 | Data keunggulan diletakkan dalam modul lokal dengan field `id`, `title`, `description`, dan `icon`; ID unik dan stabil menjadi React key. |
| FR-05 | Setiap benefit memiliki ikon relevan, konsisten, dan dekoratif. Teks tetap tersedia jika ikon tidak dikenali. |
| FR-06 | Layout menyesuaikan mobile, tablet, desktop, jumlah kartu, serta panjang konten tanpa overflow maupun clipping. |
| FR-07 | Warna, tipografi, container, spacing, dan card surface mengikuti design system existing. |
| FR-08 | Gunakan hierarchy heading, daftar semantik, kontras yang memadai, dan `aria-hidden` pada ikon dekoratif. Navigasi existing tetap berfungsi; setiap item Navbar menuju section yang benar-benar dirender. |

## 4. Usulan konten

Heading usulan **Mengapa Memilih Kodela Studio?**

| ID | Judul | Deskripsi usulan | Ikon |
| --- | --- | --- | --- |
| `business-needs` | Sesuai Kebutuhan Bisnis | Website dan aplikasi web dirancang mengikuti kebutuhan serta alur kerja bisnis Anda. | Sliders |
| `modern-design` | Desain Modern | Tampilan yang profesional dan terstruktur untuk membantu menyampaikan informasi bisnis dengan jelas. | Layout |
| `ease-of-use` | Mudah Digunakan | Struktur dan antarmuka dirancang agar pengguna dapat menemukan informasi dan menjalankan aktivitas dengan mudah. | Mouse pointer |
| `responsive` | Responsif | Tampilan website menyesuaikan berbagai ukuran layar agar informasi tetap mudah diakses. | Monitor dan smartphone |

Copy, jumlah, dan urutan di atas merupakan draft. Klaim layanan mengikuti konteks produk yang disetujui dan memerlukan dasar yang valid. Untuk daftar kosong, usulan awal adalah menyembunyikan section serta item Navbar jika ada; keputusan ini masih terbuka.

## 5. Acceptance criteria usulan

Seluruh AC berstatus **Not Verified** sampai implementasi dan pengujian dilakukan.

| ID | Acceptance criteria | Requirement | Verifikasi |
| --- | --- | --- | --- |
| AC-01 | Section tampil setelah Portfolio dengan `h2`, heading kartu `h3`, dan ID unik jika digunakan sebagai anchor. | FR-01, FR-08 | Inspeksi DOM. |
| AC-02 | Jumlah, urutan, judul, dan deskripsi benefit sesuai konten yang disetujui. | FR-02, FR-04 | Bandingkan data dan UI dengan copy final. |
| AC-03 | Setiap kartu menggunakan satu `BenefitCard` reusable. | FR-03 | Code review. |
| AC-04 | Data lokal terpisah dan setiap item memiliki ID unik serta stabil. | FR-04 | Code review. |
| AC-05 | Setiap benefit memiliki ikon relevan dan konsisten; teks tetap terbaca saat ikon tidak dikenali. | FR-05 | Visual review dan uji fallback. |
| AC-06 | Layout terbaca pada 320, 360, 768, 1024, dan 1280 px serta zoom 200%; jumlah dan panjang konten berbeda tetap rapi. | FR-06 | Browser testing. |
| AC-07 | Warna, tipografi, spacing, dan kartu konsisten dengan design system. | FR-07 | Visual review. |
| AC-08 | Heading, daftar, ikon dekoratif, urutan baca, dan kontras memenuhi aksesibilitas dasar. | FR-08 | DOM inspection dan pemeriksaan visual. |
| AC-09 | Hero, Services, Portfolio, footer, dan navigasi tetap berfungsi. Anchor baru jika ada menuju ID valid; perilaku daftar kosong sesuai keputusan produk. | FR-01, FR-08 | Regression testing dan uji data kosong. |
| AC-10 | Lint dan build berhasil serta diff sesuai cakupan KDL-006. | FR-01–FR-08 | CLI dan diff review. |

## 6. Keputusan terbuka

1. Requirement resmi KDL-006 jika tersedia di luar repository.
2. Heading, jumlah, urutan, judul, dan deskripsi final benefit.
3. Persetujuan penggunaan inline SVG.
4. Apakah Navbar memerlukan item Keunggulan dan bagaimana section tampil ketika daftar kosong.

Lihat [rencana implementasi](./plan.md) untuk urutan pekerjaan dan mapping verifikasi. Implementasi menunggu approval pengguna.
