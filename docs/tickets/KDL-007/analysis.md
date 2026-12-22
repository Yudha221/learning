# KDL-007 — Analysis Stage Work Process

- **Status:** Analisis selesai untuk review, implementasi belum dimulai.
- **Branch:** `KDL-007`.
- **Mode:** Pemeriksaan repository read-only. Dokumen ini dibuat setelah pengguna meminta penyimpanan hasil analisis.
- **Dasar:** [PRODUCT.md](../../../PRODUCT.md), [AGENTS.md](../../../AGENTS.md), source existing, tiket sebelumnya, dan permintaan pengguna.

## 1. Temuan repository

- Requirement resmi KDL-007 belum tersedia pada saat pemeriksaan. [Requirement draft](./requirement.md) disusun dari kebutuhan pengguna dan konteks project.
- Stack React, Vite, JavaScript/JSX, Tailwind CSS v4, dan npm mencukupi kebutuhan.
- [App.jsx](../../../src/App.jsx) merender Navbar, Hero, Services, Portfolio, Why Choose Us, dan footer. Work Process diusulkan setelah Why Choose Us.
- [WhyChooseUsSection.jsx](../../../src/sections/WhyChooseUsSection.jsx) menerima data dari App, menggunakan komponen kartu reusable dengan `.map()`, dan menyembunyikan section saat daftar kosong.
- [Navbar.jsx](../../../src/components/Navbar.jsx) menerima item melalui props, mendukung desktop dan menu mobile. Daftar item harus cocok dengan target yang benar-benar dirender.
- [index.css](../../../src/index.css) menyediakan dark theme, token warna, glass panel, dan reduced motion. Section existing memakai container `max-w-7xl` dengan ruang vertikal responsif.
- Bahasa dokumen HTML adalah Indonesia. CTA Hero sudah menuju `#layanan`.
- Working tree bersih saat analysis read-only dilakukan.

## 2. Analisis kebutuhan dan alur bisnis

Work Process membantu calon klien memahami tahapan kerja, keterlibatan klien, validasi hasil, dan serah terima. Usulan delapan tahapan dan copy tersedia pada [requirement](./requirement.md). Tahapan UAT harus menggambarkan validasi oleh klien terhadap kebutuhan yang disepakati, dengan tindak lanjut temuan sebelum launch. Handover mencakup hasil pekerjaan, akses, dan dokumentasi sesuai kesepakatan.

```mermaid
flowchart TD
    A[Konsultasi] --> B[Analisis dan Perencanaan]
    B --> C[Desain]
    C --> D[Pengembangan]
    D --> E[Pengujian Internal]
    E --> F[UAT]
    F --> G{Disetujui klien?}
    G -->|Ya| H[Launch]
    G -->|Perlu perbaikan| D
    H --> I[Handover]
```

Diagram menggambarkan usulan proses bisnis. Section publik direncanakan sebagai daftar tahapan informatif.

## 3. Struktur komponen dan data

| File | Tanggung jawab |
| --- | --- |
| `src/sections/WorkProcessSection.jsx` | Heading, section, container, ordered list, dan layout responsif. Menerima daftar `processes` dan merender `ProcessStep` berulang. |
| `src/components/ProcessStep.jsx` | Komponen presentasi stateless dengan props `number`, `title`, `description`. |
| `src/data/process-list.js` | Named export `processList`, berisi record dengan ID unik/stabil, judul, dan deskripsi. |
| [src/App.jsx](../../../src/App.jsx) | Mengintegrasikan section dan kondisi item Navbar Proses. |

Urutan array menjadi sumber urutan data dan tampilan. Nomor dihitung dari `index + 1`, sedangkan React key memakai ID stabil. Pemisahan ini sesuai pola existing dan prinsip DRY, KISS, SoC, serta YAGNI. State, abstraksi kartu umum, dan dependensi tambahan belum diperlukan.

## 4. Responsive layout

Sesuai revisi UI pengguna, gunakan timeline vertikal satu kolom pada seluruh ukuran layar. Nomor tahapan sejajar dengan judul, garis penghubung berada di bawah nomor kecuali pada tahapan terakhir, dan deskripsi berada di bawah judul. Urutan DOM dan visual sama dari atas ke bawah. Lebar teks dibatasi agar tetap nyaman dibaca, dengan spacing dan warna mengikuti design system existing.

## 5. Accessibility

- Section berlabel heading `h2` melalui `aria-labelledby`; setiap tahapan berjudul `h3`.
- Gunakan `<ol>` dan `<li>` agar urutan bermakna secara semantik. Jaga semantik daftar jika marker disembunyikan secara visual.
- Nomor visual yang menduplikasi pengumuman urutan dapat disembunyikan dari assistive technology. Dekorasi bersifat `aria-hidden` dan tidak masuk urutan fokus.
- Pastikan kontras, keterbacaan, reflow, zoom 200%, urutan baca, serta akses keyboard pada navigasi.
- Gunakan anchor `#proses` jika target section benar-benar dirender.

## 6. Edge cases dan risiko

| Kondisi | Penanganan usulan |
| --- | --- |
| Data kosong | Sembunyikan section dan item Navbar dengan kondisi yang konsisten. |
| Satu atau jumlah tahapan ganjil | Timeline tetap fleksibel dan garis penghubung berhenti pada tahapan terakhir. |
| ID duplikat atau field kosong | Validasi data lokal saat review sebelum implementasi selesai. |
| Urutan data salah | Cocokkan array dengan business rules yang disetujui. |
| Teks panjang atau viewport 320 px | Teks membungkus, `min-w-0` jika diperlukan, tinggi fleksibel. |
| Navbar bertambah panjang | Periksa ruang pada breakpoint desktop dan perilaku menu mobile. |
| UAT memerlukan revisi | Copy menjelaskan tindak lanjut sebelum launch. |
| Requirement resmi berbeda | Sinkronkan requirement dan plan dengan dokumen resmi serta keputusan pengguna. |

## 7. Acceptance criteria dan testing

AC-01–AC-11 pada [requirement](./requirement.md) mencakup integrasi section, konten, reusable component, ordered data, business rules, layout, design system, aksesibilitas, navigasi, regression check, lint, dan build. Mapping verifikasi rinci ada di [plan](./plan.md).

Pemeriksaan tahap ini hanya berupa inspeksi source, dokumen, dan status Git. Lint, build, dan browser testing belum dilakukan. Semua AC berstatus **Not Verified**.

## 8. Kesimpulan

Kebutuhan dapat dipenuhi dengan struktur komponen dan stack existing. Jumlah tahapan, copy, business rules, navigasi Proses, dan perilaku data kosong adalah usulan yang menunggu review. Implementasi menunggu persetujuan atas analisis dan plan.
