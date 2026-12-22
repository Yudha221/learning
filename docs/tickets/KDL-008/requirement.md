# KDL-008 — FAQ Section

- **Status:** Draft untuk review. Requirement resmi KDL-008 belum tersedia di repository.
- **Jenis:** Frontend feature.
- **Dependensi:** KDL-001 sampai KDL-007.
- **Dasar:** Permintaan pengguna, [PRODUCT.md](../../../PRODUCT.md), [AGENTS.md](../../../AGENTS.md), dan source existing.

## 1. Tujuan

Sebagai calon klien Kodela Studio, saya ingin membaca jawaban atas pertanyaan umum tentang layanan dan proses kerja agar dapat memahami kesesuaian layanan dengan kebutuhan bisnis saya.

## 2. Cakupan

- FAQ Section setelah Work Process di dalam `<main>`.
- Reusable accordion item, data FAQ lokal, dan state maksimal satu item terbuka.
- Interaksi mouse, touch, keyboard, layout responsif, dan aksesibilitas dasar.
- Usulan navigasi FAQ menuju `#faq`.

Backend, CMS, routing, pencarian FAQ, integrasi WhatsApp KDL-009, dan dependensi tambahan berada di luar cakupan draft ini.

## 3. Functional requirements

| ID | Kebutuhan |
| --- | --- |
| FR-01 | FAQ Section tampil setelah Work Process dengan heading semantik dan ID unik. |
| FR-02 | Setiap FAQ menggunakan komponen accordion reusable. |
| FR-03 | Data pertanyaan dan jawaban dipisahkan dari komponen UI menggunakan ID unik dan stabil. |
| FR-04 | Maksimal satu FAQ terbuka pada satu waktu; membuka item baru menutup item sebelumnya. |
| FR-05 | FAQ yang terbuka dapat ditutup kembali. Kondisi awal diusulkan seluruh item tertutup. |
| FR-06 | Accordion dapat dioperasikan menggunakan mouse, touch, Tab, Shift + Tab, Enter, dan Space. |
| FR-07 | Accordion memiliki heading, tombol semantik, atribut ARIA yang sesuai, indikator fokus, serta panel yang mengikuti state. |
| FR-08 | Layout responsif dan konsisten dengan design system existing. |
| FR-09 | Navbar menuju `#faq` jika section tersedia. Daftar kosong diusulkan menyembunyikan section dan item navigasinya. |

## 4. Business rules usulan

1. Seluruh FAQ tertutup saat halaman pertama kali dimuat.
2. Membuka FAQ baru otomatis menutup FAQ sebelumnya; menekan item aktif kembali akan menutupnya.
3. Copy menggunakan bahasa Indonesia yang profesional, ramah, dan mudah dipahami.
4. Informasi layanan dan proses kerja mengikuti konten serta kesepakatan bisnis yang tersedia.
5. Harga, estimasi durasi, garansi, dan kebijakan maintenance memerlukan dasar informasi yang valid.
6. Jalur inquiry WhatsApp mengikuti cakupan KDL-009.
7. Jika daftar FAQ kosong, sembunyikan section dan item navigasi terkait.

## 5. Usulan konten

Heading usulan: **Pertanyaan yang Sering Diajukan**.

| ID | Topik pertanyaan | Dasar informasi |
| --- | --- | --- |
| `services` | Layanan apa saja yang tersedia? | Services Section. |
| `custom-development` | Apakah website dan aplikasi dapat disesuaikan dengan kebutuhan bisnis? | Why Choose Us. |
| `work-process` | Bagaimana proses pengerjaan proyek? | Work Process. |
| `client-involvement` | Bagaimana keterlibatan klien selama pengerjaan? | Konsultasi dan UAT. |
| `handover` | Bagaimana serah terima hasil pekerjaan? | Handover sesuai kesepakatan. |

Heading, jumlah, urutan, pertanyaan, dan jawaban final menunggu persetujuan pengguna.

## 6. Acceptance criteria usulan

| ID | Acceptance criteria | Requirement | Verifikasi |
| --- | --- | --- | --- |
| AC-01 | FAQ tampil setelah Work Process dengan heading dan ID section unik. | FR-01 | Inspeksi DOM. |
| AC-02 | Setiap item menggunakan satu komponen `FAQItem` reusable. | FR-02 | Code review. |
| AC-03 | Data lokal terpisah dengan ID unik dan stabil. | FR-03 | Code review. |
| AC-04 | Maksimal satu FAQ terbuka, termasuk kondisi awal sesuai keputusan produk. | FR-04, FR-05 | Functional testing. |
| AC-05 | FAQ aktif dapat ditutup kembali. | FR-05 | Functional testing. |
| AC-06 | Accordion mendukung mouse, touch, dan keyboard. | FR-06 | Browser testing. |
| AC-07 | Heading, ARIA, fokus, kontras, dan visibilitas panel sesuai state. | FR-07 | Accessibility review. |
| AC-08 | Layout responsif tanpa overflow atau clipping dan konsisten dengan design system. | FR-08 | Visual testing. |
| AC-09 | Navigasi FAQ menuju target valid; daftar kosong sesuai keputusan produk. | FR-09 | Functional testing. |
| AC-10 | Konten sesuai business rules dan copy yang disetujui. | FR-03 | Content review. |
| AC-11 | Lint, build, dan regression check berhasil; diff sesuai cakupan. | FR-01–FR-09 | CLI, browser, dan diff review. |

Seluruh AC berstatus **Not Verified** sampai implementasi dan pengujian dilakukan.

## 7. Approval

Review requirement resmi jika tersedia, business rules, heading, copy final, kondisi awal accordion, navigasi FAQ, dan perilaku daftar kosong. Lihat [analisis](./analysis.md) dan [rencana implementasi](./plan.md). Implementasi menunggu approval pengguna.
