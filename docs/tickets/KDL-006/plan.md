# KDL-006 — Rencana Why Choose Us

- **Status:** Draft Planning Stage untuk review; implementasi menunggu approval.
- **Dasar:** [Analisis KDL-006](./analysis.md) dan [requirement draft](./requirement.md).
- **Keterbatasan:** Requirement resmi dan konten keunggulan final belum tersedia di repository.

## 1. Tujuan

Menambahkan section keunggulan setelah Portfolio dengan satu komponen `BenefitCard` yang reusable, data lokal terpisah, ikon dekoratif, dan layout responsif yang konsisten dengan landing page Kodela Studio.

## 2. Cakupan file

| File | Rencana perubahan |
| --- | --- |
| `src/data/benefit-list.js` | Ekspor `benefitList` berisi ID stabil, judul, deskripsi, dan identifier ikon. |
| `src/components/BenefitCard.jsx` | Komponen stateless untuk ikon, heading `h3`, dan deskripsi. |
| `src/sections/WhyChooseUsSection.jsx` | Heading, container, daftar kartu, responsive grid, serta perilaku daftar kosong yang disetujui. |
| [src/App.jsx](../../../src/App.jsx) | Integrasi section setelah Portfolio dan penyesuaian item Navbar jika disetujui. |
| [src/index.css](../../../src/index.css) | Opsional jika diperlukan variasi ambient background. |

Gunakan token dan class existing, serta API props Navbar yang tersedia. Stack dan dependensi saat ini mencukupi rencana ini.

## 3. Langkah implementasi setelah approval

1. Cocokkan draft dengan requirement resmi jika tersedia. Finalisasi copy, jumlah dan urutan benefit, ikon, navigasi, serta perilaku daftar kosong berdasarkan keputusan pengguna. Sinkronkan mapping AC jika kebutuhan berubah.
2. Periksa `git status` dan source terkini untuk menjaga perubahan lokal dan memastikan urutan section serta ID anchor.
3. Buat `benefit-list.js` dengan named export `benefitList`. Gunakan ID yang unik dan stabil, serta konten yang disetujui.
4. Buat `BenefitCard` dengan props `title`, `description`, dan `icon`. Gunakan pola `glass-panel`, tinggi fleksibel, heading `h3`, dan teks muted. Render inline SVG sesuai identifier yang dikenal dengan ukuran dan stroke konsisten, `currentColor`, serta `aria-hidden="true"`. Jika identifier tidak dikenali, tampilkan teks kartu secara normal.
5. Buat `WhyChooseUsSection` dengan `<section>` berlabel heading `h2`, container `max-w-7xl`, dan daftar `<ul>` berisi `<li>` dengan key dari ID data. Gunakan `.map()` untuk merender `BenefitCard`.
6. Terapkan grid mobile-first. Untuk empat benefit, mulai dengan satu kolom, dua kolom pada tablet, dan empat kolom pada desktop jika panjang teks memungkinkan. Sesuaikan breakpoint berdasarkan pemeriksaan visual.
7. Integrasikan section setelah Portfolio di `App.jsx`. Jika daftar kosong disepakati untuk disembunyikan, gunakan kondisi yang sama untuk section dan item Navbar. Jika anchor disetujui, gunakan ID unik `keunggulan` dan label Keunggulan pada daftar navigasi.
8. Jalankan lint, build, dan pemeriksaan browser sesuai strategi testing. Perbaiki temuan dalam cakupan, tinjau diff, dan catat hasil verifikasi per AC. Hentikan server lokal setelah pemeriksaan.

## 4. Mapping acceptance criteria

Mapping mengikuti [requirement draft](./requirement.md). Semua AC berstatus **Not Verified**.

| AC | Implementasi dan bukti yang diperlukan |
| --- | --- |
| AC-01 | `App` merender section setelah Portfolio; inspeksi `h2`, `h3`, dan keunikan ID anchor jika dipakai. |
| AC-02 | Cocokkan `benefitList` dan UI dengan jumlah, urutan, dan copy final. |
| AC-03 | Review `.map()` dan penggunaan satu `BenefitCard` berulang. |
| AC-04 | Review modul data, field yang digunakan, dan key unik serta stabil. |
| AC-05 | Periksa seluruh ikon, warna, ukuran, stroke, dan tampilan kartu saat identifier tidak dikenal. |
| AC-06 | Periksa viewport 320/360/768/1024/1280 px, zoom 200%, teks panjang, dan variasi jumlah kartu. |
| AC-07 | Cocokkan visual dengan token, tipografi, padding, container, card surface, dan section existing. |
| AC-08 | Inspeksi hierarchy heading, daftar, `aria-hidden`, kontras, dan urutan baca. |
| AC-09 | Uji data kosong sesuai keputusan produk, CTA Layanan, anchor yang tersedia, menu mobile, dan footer. |
| AC-10 | Bukti lint dan build berhasil, serta `git status` dan diff sesuai cakupan. |

## 5. Strategi testing

### Static checks

Jalankan setelah perubahan source:

```powershell
npm.cmd run lint
npm.cmd run build
```

Review props, pemisahan data, ID, semantic markup, penggunaan design token, dan penamaan file sesuai `AGENTS.md`.

### Responsive dan visual testing

| Kondisi | Hasil yang diharapkan |
| --- | --- |
| 320 dan 360 px | Satu kolom, teks terbaca, tanpa horizontal overflow. |
| 768 px | Grid memanfaatkan ruang tablet dengan lebar baca yang cukup. |
| 1024 dan 1280 px | Grid desktop seimbang dan tidak memotong judul/deskripsi. |
| Zoom 200% | Konten tetap utuh dan dapat dibaca. |
| Satu benefit atau jumlah ganjil | Grid tetap rapi. |
| Judul dan deskripsi panjang | Teks membungkus, tinggi kartu fleksibel. |
| Identifier ikon tidak dikenal | Judul dan deskripsi tetap tampil. |
| Daftar kosong | Section dan navigasi mengikuti keputusan produk. |
| Backdrop filter tidak didukung | Fallback glass panel dapat digunakan. |

Periksa kondisi data alternatif dalam pemeriksaan terisolasi, lalu pastikan data produksi kembali ke konten yang disetujui. Test runner tambahan belum diperlukan untuk section statis ini.

### Regression dan aksesibilitas

- Periksa Hero, Services, Portfolio, dan footer.
- Uji anchor Beranda, Layanan, Portfolio, dan Keunggulan jika ditambahkan.
- Periksa menu mobile, `aria-expanded`, penutupan saat memilih item, fokus keyboard, dan aktivasi Tab/Enter/Space sesuai kontrol.
- Periksa heading, daftar, kontras, urutan baca, serta ikon dekoratif yang tidak masuk urutan fokus.
- Periksa konsol browser untuk error atau peringatan React yang relevan.
- Hentikan server lokal setelah pemeriksaan dan review diff akhir.

## 6. Risiko dan approval

Risiko utama adalah perbedaan requirement resmi dengan draft, copy yang terlalu panjang untuk grid desktop, serta ketidaksesuaian navigasi saat daftar kosong. Mitigasi dilakukan melalui validasi konten, grid fleksibel, dan kondisi rendering yang konsisten.

Dokumen ini disiapkan untuk review. Implementasi menunggu approval pengguna. Setelah verifikasi, catat status Pass, Fail, atau Not Verified berdasarkan pemeriksaan yang benar-benar dijalankan. Commit, push, dan deployment belum diminta.
