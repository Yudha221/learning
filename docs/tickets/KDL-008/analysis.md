# KDL-008 — Analysis Stage FAQ Section

- **Status:** Analisis selesai untuk review; implementasi belum dimulai.
- **Branch:** `KDL-008`.
- **Mode:** Pemeriksaan repository read-only. Dokumen ini dibuat setelah pengguna meminta penyimpanan hasil analisis.
- **Dasar:** [PRODUCT.md](../../../PRODUCT.md), [AGENTS.md](../../../AGENTS.md), source existing, tiket sebelumnya, dan permintaan pengguna.

## 1. Temuan repository

- Requirement resmi KDL-008 belum tersedia di repository. [Requirement draft](./requirement.md) mengikuti permintaan pengguna dan konteks project.
- [App.jsx](../../../src/App.jsx) merender Navbar, Hero, Services, Portfolio, Why Choose Us, Work Process, dan footer. FAQ diusulkan setelah Work Process.
- [WorkProcessSection.jsx](../../../src/sections/WorkProcessSection.jsx) menerima data melalui props, merender komponen reusable, dan menyembunyikan section saat daftar kosong.
- [Navbar.jsx](../../../src/components/Navbar.jsx) menerima item navigasi melalui props dan sudah menggunakan `useState`, `useId`, `aria-expanded`, `aria-controls`, serta native button untuk menu mobile.
- [process-list.js](../../../src/data/process-list.js) mengikuti pola named export dengan ID stabil.
- [index.css](../../../src/index.css) menyediakan token warna dark theme, glass panel, dan pengaturan reduced motion. Section existing memakai container `max-w-7xl` dengan spacing responsif.
- [package.json](../../../package.json) menunjukkan stack React, Vite, JavaScript/JSX, Tailwind CSS v4, dan npm sudah mencukupi kebutuhan. Belum ada test runner khusus.
- Working tree bersih ketika analisis read-only dilakukan.

## 2. Kebutuhan dan business rules

FAQ membantu calon klien memahami layanan dan proses pengembangan. Konten dapat mengacu pada data Services, Why Choose Us, dan Work Process yang tersedia. Informasi harga, estimasi durasi, garansi, dan maintenance memerlukan dasar bisnis yang valid. Integrasi WhatsApp mengikuti KDL-009.

Usulan kondisi awal accordion adalah seluruh item tertutup. Pengguna dapat membuka satu item, berpindah ke item lain, atau menutup item aktif. Jumlah, urutan, copy final, navigasi, dan perilaku daftar kosong tersedia untuk review pada [requirement](./requirement.md).

## 3. Struktur komponen dan data

| File | Tanggung jawab |
| --- | --- |
| `src/sections/FAQSection.jsx` | Heading, layout, rendering daftar, dan pengelolaan state accordion. Menerima daftar `faqs`. |
| `src/components/FAQItem.jsx` | Reusable controlled item dengan props `question`, `answer`, `isOpen`, dan `onToggle`. Menampilkan tombol, panel jawaban, dan indikator visual. |
| `src/data/faq-list.js` | Named export `faqList` dengan record `id`, `question`, dan `answer`. |
| [src/App.jsx](../../../src/App.jsx) | Integrasi section setelah Work Process dan navigasi FAQ bersyarat. |

Urutan array menentukan urutan tampilan. ID unik dan stabil digunakan sebagai React key serta identifikasi state. `FAQItem` membuat ID tombol dan panel melalui `useId()` agar hubungan ARIA unik.

## 4. State management

Gunakan controlled accordion dengan `useState` lokal pada `FAQSection`. State `activeFaqId` menyimpan satu ID atau `null`. Status `isOpen` setiap item diturunkan dari perbandingan ID item dengan state.

| State awal | Interaksi | State akhir |
| --- | --- | --- |
| `null` | Aktifkan FAQ A | `A` |
| `A` | Aktifkan FAQ B | `B` |
| `B` | Aktifkan FAQ C | `C` |
| `C` | Aktifkan kembali FAQ C | `null` |

Gunakan functional state updater yang membandingkan ID aktif sebelumnya dengan ID yang dipilih. State tunggal menjaga maksimal satu item terbuka pada setiap render, termasuk interaksi berulang dengan cepat. Pendekatan ini mengikuti DRY, KISS, SoC, dan YAGNI serta mencukupi kebutuhan tanpa Context, Redux, custom hook, atau dependency baru.

## 5. Keyboard interaction dan accessibility

| Input | Perilaku |
| --- | --- |
| Tab | Fokus ke elemen interaktif berikutnya. |
| Shift + Tab | Fokus ke elemen interaktif sebelumnya. |
| Enter | Membuka atau menutup FAQ. |
| Space | Membuka atau menutup FAQ. |

Gunakan native `<button type="button">` dan `onClick` untuk mendapatkan aktivasi mouse, touch, dan keyboard. Arrow Up, Arrow Down, Home, dan End bersifat opsional; kebutuhan saat ini dapat dipenuhi dengan navigasi keyboard native.

- Gunakan `<section id="faq" aria-labelledby="faq-heading">`, heading `h2`, serta heading `h3` yang membungkus tombol pertanyaan.
- Pasang `aria-expanded={isOpen}` dan `aria-controls` pada tombol, dengan ID target panel yang valid.
- Pertahankan panel di DOM dengan atribut `hidden` saat tertutup agar hubungan ID valid dan konten tidak terbaca atau terfokus. Pastikan style panel tidak mengesampingkan atribut `hidden`.
- Fokus tetap pada tombol yang diaktifkan saat panel dibuka atau ditutup.
- Gunakan indikator plus/minus dekoratif dengan `aria-hidden`, focus-visible yang jelas, kontras memadai, dan target sentuh minimal 44 px.
- Gunakan layout satu kolom yang fleksibel, pembungkusan teks, tinggi panel sesuai isi, dan spacing existing. Periksa zoom 200% serta pengaturan reduced motion jika terdapat transisi.

## 6. Edge cases dan risiko

| Kondisi | Penanganan usulan |
| --- | --- |
| Data kosong | Sembunyikan section dan item Navbar dengan kondisi konsisten. Panggil hook sebelum early return. |
| Satu FAQ | Tetap dapat dibuka dan ditutup. |
| Klik item aktif dua kali dari kondisi tertutup | Kembali tertutup. |
| Membuka item lain | Item sebelumnya otomatis tertutup. |
| Interaksi cepat | Functional state updater menjaga state konsisten. |
| ID duplikat atau pertanyaan/jawaban kosong | Periksa integritas data lokal saat review. |
| Pertanyaan atau jawaban panjang | Teks membungkus, `min-w-0` jika dibutuhkan, tanpa tinggi panel tetap. |
| Viewport 320 px atau zoom 200% | Periksa reflow, target tombol, dan horizontal overflow. |
| Panel tertutup | Jawaban tersembunyi dari tampilan, accessibility tree, dan urutan fokus. |
| Navbar bertambah panjang | Periksa ruang desktop terutama pada breakpoint `md`, serta menu mobile. Sesuaikan breakpoint jika pemeriksaan menunjukkan kebutuhan. |
| Requirement resmi berbeda | Sinkronkan requirement dan plan dengan dokumen resmi serta keputusan pengguna. |

## 7. Acceptance criteria dan testing

AC-01–AC-11 pada [requirement](./requirement.md) mencakup integrasi section, reusable component, data lokal, state accordion, interaksi keyboard, aksesibilitas, responsivitas, navigasi, konten, dan regression check. Mapping verifikasi dan functional test cases tersedia pada [plan](./plan.md).

Pemeriksaan tahap ini hanya berupa inspeksi source, dokumen, dan status Git. Lint, build, dan browser testing belum dilakukan. Seluruh AC berstatus **Not Verified**.

## 8. Kesimpulan

Controlled accordion menggunakan React `useState`, reusable `FAQItem`, data lokal, dan native HTML button mencukupi kebutuhan KDL-008. Implementasi menunggu approval pengguna atas requirement, analisis, dan plan.
