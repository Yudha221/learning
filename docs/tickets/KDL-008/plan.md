# KDL-008 — Rencana Implementasi FAQ Section

- **Status:** Draft Planning Stage untuk review. Implementasi menunggu approval.
- **Dasar:** [Requirement draft](./requirement.md) dan [analisis](./analysis.md).

## 1. Tujuan

Menambahkan FAQ Section setelah Work Process dengan reusable controlled accordion, data lokal, state maksimal satu item terbuka, interaksi keyboard native, layout responsif, dan aksesibilitas dasar sesuai design system Kodela Studio.

## 2. File terdampak

| File | Rencana |
| --- | --- |
| `src/data/faq-list.js` | Buat named export `faqList` dengan `id`, `question`, dan `answer` sesuai konten yang disetujui. |
| `src/components/FAQItem.jsx` | Buat reusable controlled item dengan props `question`, `answer`, `isOpen`, dan `onToggle`. |
| `src/sections/FAQSection.jsx` | Buat section, heading, layout, state `activeFaqId`, rendering daftar, dan kondisi daftar kosong. |
| [src/App.jsx](../../../src/App.jsx) | Integrasikan FAQ setelah Work Process dan navigasi `#faq` jika disetujui serta target tersedia. |

Gunakan API Navbar, token warna, tipografi, container, dan spacing existing. Penyesuaian Navbar atau CSS global dipertimbangkan jika pemeriksaan visual menunjukkan kebutuhan nyata. Dependensi existing mencukupi.

## 3. Langkah implementasi setelah approval

1. Finalisasi heading, daftar pertanyaan dan jawaban, business rules, kondisi awal accordion, navigasi, serta perilaku daftar kosong. Cocokkan requirement resmi jika tersedia.
2. Periksa `git status` dan source terkini.
3. Buat `faq-list.js` dengan ID unik dan stabil serta konten sesuai urutan yang disetujui.
4. Buat `FAQItem` dengan `h3`, native button, indikator plus/minus dekoratif, `useId()`, atribut `aria-expanded`, `aria-controls`, dan panel jawaban dengan `hidden` saat tertutup. Terapkan focus-visible, target sentuh minimal 44 px, dan pembungkusan teks.
5. Buat `FAQSection` dengan `id="faq"`, `aria-labelledby`, `h2`, container `max-w-7xl`, dan layout satu kolom. Gunakan `useState(null)` sesuai usulan kondisi awal; panggil hook sebelum early return. Render item dengan `.map()`, React key dari ID, serta `isOpen` dan callback berdasarkan ID.
6. Terapkan toggle menggunakan functional state updater. ID yang sama dengan state aktif menghasilkan `null`; ID berbeda menjadi state aktif baru.
7. Integrasikan section setelah Work Process dan item Navbar bersyarat pada App sesuai keputusan produk.
8. Jalankan static checks, lint, build, browser, accessibility, functional, dan regression testing. Perbaiki temuan sesuai cakupan, hentikan server lokal, review diff akhir, dan laporkan status setiap AC.

## 4. Mapping acceptance criteria

| AC | Implementasi dan bukti verifikasi |
| --- | --- |
| AC-01 | Inspeksi posisi section, heading, dan ID unik. |
| AC-02 | Review penggunaan satu `FAQItem` melalui `.map()`. |
| AC-03 | Periksa data lokal, ID unik/stabil, dan React key. |
| AC-04 | Uji initial state, perpindahan FAQ aktif, dan aktivasi berulang. |
| AC-05 | Aktifkan kembali item terbuka dan periksa seluruh panel tertutup. |
| AC-06 | Uji mouse, touch, Tab, Shift + Tab, Enter, dan Space. |
| AC-07 | Periksa heading, atribut ARIA, ID panel, fokus, visibilitas jawaban, target sentuh, dan kontras. |
| AC-08 | Uji layout pada viewport berbeda, zoom 200%, teks panjang, dan design system. |
| AC-09 | Uji anchor FAQ, menu mobile, dan kondisi daftar kosong. |
| AC-10 | Bandingkan data dan UI dengan pertanyaan, jawaban, serta business rules yang disetujui. |
| AC-11 | Catat hasil lint, build, regression check, status Git, dan review diff. |

Seluruh AC masih **Not Verified**.

## 5. Functional testing

| ID | Skenario | Hasil yang diharapkan | AC |
| --- | --- | --- | --- |
| FT-01 | Buka halaman atau muat ulang. | Seluruh FAQ tertutup sesuai usulan kondisi awal. | AC-04 |
| FT-02 | Klik FAQ pertama. | Jawaban pertama tampil dan item lain tertutup. | AC-04, AC-06 |
| FT-03 | Klik FAQ kedua. | Jawaban kedua tampil dan jawaban pertama tertutup otomatis. | AC-04 |
| FT-04 | Klik FAQ kedua kembali. | Seluruh FAQ tertutup. | AC-05 |
| FT-05 | Aktifkan beberapa FAQ secara cepat dan bergantian. | Maksimal satu jawaban terbuka pada setiap render. | AC-04 |
| FT-06 | Gunakan Tab dan Shift + Tab. | Urutan fokus logis, fokus terlihat, dan panel tertutup tidak menambah target fokus. | AC-06, AC-07 |
| FT-07 | Gunakan Enter dan Space pada tombol FAQ; uji juga tap pada viewport mobile. | Accordion terbuka dan tertutup sesuai aturan, fokus keyboard tetap pada tombol yang diaktifkan. | AC-04, AC-05, AC-06 |
| FT-08 | Inspeksi DOM dan accessibility tree saat membuka serta menutup FAQ. | `aria-expanded` sesuai state, `aria-controls` menuju ID unik, panel tersembunyi saat tertutup, dan dekorasi tidak menambah pengumuman. | AC-07 |
| FT-09 | Uji daftar kosong dan daftar satu item secara terisolasi. | Section dan navigasi mengikuti keputusan data kosong; satu item tetap dapat dibuka dan ditutup. | AC-04, AC-05, AC-09 |
| FT-10 | Uji viewport 320, 360, 768, 1024, dan 1280 px dengan pertanyaan serta jawaban panjang. | Layout terbaca, tidak ada overflow atau clipping; navigasi cukup ruang. | AC-08, AC-09 |
| FT-11 | Uji zoom 200% dan preferensi reduced motion. | Reflow tetap terbaca, interaksi tersedia, dan transisi bila digunakan mengikuti preferensi. | AC-07, AC-08 |
| FT-12 | Klik navigasi FAQ pada desktop dan menu mobile. | Menu menuju target `#faq` yang valid; menu mobile tertutup saat item dipilih. | AC-09 |
| FT-13 | Uji seluruh section, anchor existing, CTA Hero, dan footer. | Perilaku existing tetap berfungsi dan konsol bebas error atau warning baru. | AC-11 |
| FT-14 | Jalankan lint dan build. | Kedua pemeriksaan berhasil. | AC-11 |

Periksa variasi data melalui pengujian terisolasi dan pastikan data produksi sesuai konten final setelah pemeriksaan. Test runner tambahan belum diperlukan untuk cakupan ini.

## 6. Static checks dan content review

Jalankan setelah implementasi:

```powershell
npm.cmd run lint
npm.cmd run build
```

- Periksa penamaan, props, penggunaan hook, ID unik, field wajib, dan state sesuai `AGENTS.md`.
- Bandingkan copy dengan konten serta business rules yang disetujui.
- Review diff untuk memastikan perubahan sesuai cakupan KDL-008 dan hentikan server lokal setelah browser testing.

## 7. Risiko dan approval

Risiko mencakup perbedaan requirement resmi dengan draft, konten bisnis yang belum disepakati, panel tersembunyi yang masih dapat diakses, state yang tidak sinkron dengan atribut ARIA, overflow pada teks panjang, dan ruang navigasi pada breakpoint desktop. Mitigasi melalui finalisasi copy, state tunggal, native button, pemeriksaan DOM dan keyboard, serta layout fleksibel.

Setelah pengujian, laporkan Pass, Fail, atau Not Verified untuk setiap AC berdasarkan bukti yang tersedia. Implementasi source, commit, push, dan deployment belum dimulai. Approval analisis dan plan diperlukan sebelum implementasi.
