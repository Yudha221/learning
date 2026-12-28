# KDL-006 — Analisis Why Choose Us

- **Status:** Analysis Stage selesai; menunggu approval untuk tahap berikutnya.
- **Branch:** `KDL-006`
- **Sumber:** [AGENTS.md](../../../AGENTS.md), [PRODUCT.md](../../../PRODUCT.md), requirement tiket terdahulu, source aplikasi, dan permintaan pengguna.
- **Keterbatasan:** Requirement resmi KDL-006 belum tersedia di repository. Kebutuhan, konten, dan acceptance criteria berikut merupakan usulan untuk review.

## 1. Temuan repository

- `App.jsx` merender Navbar, Hero, Services, Portfolio, dan footer. Section keunggulan belum tersedia.
- `ServicesSection` dan `PortfolioSection` memakai daftar semantik, data lokal terpisah, serta komponen kartu yang dirender melalui `.map()` dengan ID stabil.
- `ServiceCard` menerima judul, deskripsi, dan variasi background. `PortfolioCard` memiliki tanggung jawab tambahan untuk gambar, fallback, dan tautan.
- `Navbar` menerima daftar item dari `App` dan mendukung menu mobile.
- Hero menggunakan inline SVG. Belum ada icon library dalam dependensi.
- Tailwind CSS v4 dan `src/index.css` menyediakan color token, glass panel, ambient background, serta fallback backdrop filter.
- `package.json` menyediakan script lint dan build. Test runner otomatis belum tersedia.

## 2. Kebutuhan section

Why Choose Us menjelaskan nilai yang ditawarkan Kodela Studio kepada calon klien bisnis. Usulan kebutuhan fungsional:

| ID | Kebutuhan |
| --- | --- |
| FR-01 | Section tampil setelah Portfolio di dalam `<main>`. |
| FR-02 | Heading dan konten berbahasa Indonesia. |
| FR-03 | Setiap keunggulan menggunakan `BenefitCard` yang reusable. |
| FR-04 | Data keunggulan disimpan dalam modul terpisah. |
| FR-05 | Setiap kartu menampilkan ikon yang relevan. |
| FR-06 | Layout responsif untuk mobile, tablet, dan desktop. |
| FR-07 | Styling mengikuti design system existing. |
| FR-08 | Struktur semantik dan aksesibilitas dasar terpenuhi. |

### Usulan konten

| Keunggulan | Fokus komunikasi | Konsep ikon |
| --- | --- | --- |
| Sesuai Kebutuhan Bisnis | Solusi mengikuti kebutuhan bisnis klien. | Sliders |
| Desain Modern | Tampilan profesional dan terstruktur. | Layout |
| Mudah Digunakan | Pengalaman penggunaan yang intuitif. | Mouse pointer |
| Responsif | Tampilan yang menyesuaikan berbagai perangkat. | Monitor dan smartphone |

Jumlah, judul, dan deskripsi final memerlukan persetujuan. Klaim jumlah klien, garansi, sertifikasi, dan statistik performa memerlukan dasar yang valid sesuai `PRODUCT.md`.

## 3. Struktur komponen dan data

`App` merender `WhyChooseUsSection` setelah `PortfolioSection`. Section mengimpor `benefitList`, mengatur heading, container, dan grid, kemudian merender setiap item melalui `BenefitCard` dalam daftar semantik.

`BenefitCard` merupakan komponen stateless dengan tanggung jawab menampilkan ikon, heading `h3`, dan deskripsi. Props yang diusulkan adalah `title`, `description`, dan `icon`.

Modul `src/data/benefit-list.js` mengekspor `benefitList`, mengikuti pola `serviceList` dan `projectList`.

| Field | Tipe | Keterangan |
| --- | --- | --- |
| `id` | string | Identifier unik dan React key. |
| `title` | string | Judul keunggulan. |
| `description` | string | Penjelasan keunggulan. |
| `icon` | string | Identifier ikon. |

Struktur ini mendukung DRY, KISS, SoC, dan YAGNI melalui data mapping, tanggung jawab yang jelas, serta implementasi statis sederhana.

## 4. Peluang component reuse

| Existing | Peluang reuse |
| --- | --- |
| `ServiceCard` | Struktur heading, deskripsi, padding, dan glass panel. |
| `PortfolioCard` | Pola tinggi kartu fleksibel dan konsistensi visual. |
| `ServicesSection` | Data mapping dan struktur daftar. |
| `PortfolioSection` | Container, heading, dan responsive grid. |
| `Navbar` | Props item navigasi jika anchor Keunggulan dibutuhkan. |
| Design system CSS | Token warna dan class glass panel. |

Rekomendasi adalah membuat `BenefitCard` khusus dengan memanfaatkan pola dan styling existing. Kebutuhan ikon membedakan tanggung jawabnya dari `ServiceCard`. Abstraksi `BaseCard` belum diperlukan.

## 5. Penggunaan ikon

| Pendekatan | Dependensi baru | Pertimbangan |
| --- | --- | --- |
| Inline SVG | Tidak | Mengikuti pola Hero dan sesuai untuk jumlah ikon terbatas. |
| Icon library | Ya | Dapat dipertimbangkan jika diwajibkan requirement. |
| Aset gambar lokal | Tidak | Memerlukan pengelolaan aset tambahan. |

Rekomendasi adalah inline SVG dengan ukuran dan ketebalan stroke konsisten, `currentColor`, warna dari design token, serta `aria-hidden="true"` untuk ikon dekoratif. Judul dan deskripsi menyampaikan informasi utama. Jika identifier ikon tidak dikenali, teks kartu tetap ditampilkan.

## 6. Konsistensi design system

Gunakan arah visual Clean Professional, dark theme, dan glass effect existing.

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `canvas` | `#0b1220` | Background halaman. |
| `surface` | `#14243d` | Background section atau kartu. |
| `accent` | `#3b82f6` | Aksen. |
| `highlight` | `#93c5fd` | Ikon dan penekanan. |
| `ink` | `#f8fafc` | Heading. |
| `muted` | `#94a3b8` | Deskripsi. |

| Elemen | Pola usulan |
| --- | --- |
| Container | `max-w-7xl` |
| Horizontal padding | `px-6 sm:px-10` |
| Section spacing | `py-20 sm:py-24 lg:py-32` |
| Section heading | `text-4xl sm:text-5xl` |
| Card title | `text-2xl font-semibold` |
| Card description | `text-muted leading-relaxed` |
| Card surface | `glass-panel` |
| Border radius | `rounded-xl` atau `rounded-2xl` |

Dengan asumsi empat benefit, layout yang diusulkan adalah satu kolom pada mobile, dua kolom pada tablet, dan empat kolom pada desktop. Jumlah kolom desktop perlu divalidasi dengan panjang konten aktual. Gunakan tinggi fleksibel agar teks dapat membungkus tanpa clipping.

## 7. File terdampak yang diperkirakan

| File | Tindakan |
| --- | --- |
| [src/App.jsx](../../../src/App.jsx) | Integrasi section dan item navigasi jika diperlukan. |
| `src/sections/WhyChooseUsSection.jsx` | Komponen section baru. |
| `src/components/BenefitCard.jsx` | Komponen kartu reusable baru. |
| `src/data/benefit-list.js` | Modul data baru. |
| [src/index.css](../../../src/index.css) | Opsional jika diperlukan variasi ambient background. |

Stack dan dependensi existing mencukupi. Penambahan item Navbar mengikuti requirement navigasi dan harus mengarah ke ID section yang benar-benar dirender.

## 8. Edge cases

| Kondisi | Penanganan usulan |
| --- | --- |
| Judul panjang | Teks membungkus secara natural. |
| Deskripsi berbeda panjang | Tinggi kartu fleksibel. |
| Jumlah benefit ganjil atau hanya satu | Grid menyesuaikan jumlah item. |
| Daftar kosong | Sembunyikan section beserta item navigasinya jika ada; menunggu keputusan produk. |
| Ikon tidak dikenali | Judul dan deskripsi tetap tampil. |
| ID duplikat | Pastikan setiap data memiliki ID unik. |
| Viewport 320 px | Cegah horizontal overflow. |
| Zoom 200% | Konten tetap terbaca tanpa terpotong. |
| Backdrop filter tidak didukung | Gunakan fallback CSS existing. |

## 9. Acceptance criteria coverage

Coverage terhadap acceptance criteria resmi belum dapat dinilai karena tiket resmi belum tersedia. Seluruh pemeriksaan usulan berikut berstatus **Not Verified**.

| ID | Acceptance criteria usulan | Verifikasi |
| --- | --- | --- |
| AC-01 | Section tampil setelah Portfolio dengan heading semantik. | Inspeksi DOM. |
| AC-02 | Semua keunggulan yang disetujui tampil. | Bandingkan data dan UI dengan konten final. |
| AC-03 | Setiap kartu menggunakan `BenefitCard` reusable. | Code review. |
| AC-04 | Data disimpan dalam modul terpisah dengan ID stabil. | Code review. |
| AC-05 | Setiap kartu memiliki ikon relevan. | Visual review. |
| AC-06 | Layout responsif tanpa overflow atau clipping. | Browser testing. |
| AC-07 | Tampilan konsisten dengan design system. | Visual review. |
| AC-08 | Heading, ikon dekoratif, urutan baca, dan kontras memenuhi aksesibilitas dasar. | DOM inspection dan pemeriksaan visual. |
| AC-09 | Section dan navigasi existing tetap berfungsi. | Regression testing. |
| AC-10 | Lint dan build berhasil serta diff sesuai cakupan. | CLI dan diff review. |

## 10. Strategi testing

- Static review untuk pemisahan tanggung jawab, props, React key, penamaan, dan diff.
- Jalankan `npm.cmd run lint` dan `npm.cmd run build` setelah implementasi.
- Periksa viewport 320, 360, 768, 1024, dan 1280 px serta zoom 200%.
- Periksa konten panjang, jumlah benefit berbeda, ikon tidak tersedia, dan kondisi daftar kosong sesuai keputusan produk.
- Uji regresi Hero dan CTA Layanan, Services, Portfolio, Navbar desktop/mobile, anchor navigation, serta footer.
- Periksa heading, kontras, urutan baca, dan pengoperasian navigasi dengan keyboard.
- Hentikan server lokal setelah pemeriksaan browser. Test runner tambahan belum diperlukan untuk section statis ini.

## 11. Kesimpulan dan keputusan terbuka

Kesiapan teknis baik, kompleksitas rendah, dan peluang reuse tinggi. Risiko utama berkaitan dengan konten final dan navigasi.

Keputusan yang perlu dikonfirmasi sebelum implementasi:

1. Requirement dan acceptance criteria resmi KDL-006 apabila tersedia di luar repository.
2. Jumlah dan konten final keunggulan.
3. Penggunaan inline SVG untuk ikon.
4. Penambahan item Keunggulan pada Navbar, termasuk perilaku ketika daftar kosong.

Analisis selesai. Dokumen ini mencatat hasil Analysis Stage; lint, build, dan browser testing belum dijalankan karena source aplikasi belum berubah. Planning dan implementasi menunggu approval pengguna.
