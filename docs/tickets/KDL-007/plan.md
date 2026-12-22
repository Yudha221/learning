# KDL-007 — Rencana Implementasi Work Process

- **Status:** Draft Planning Stage untuk review. Implementasi menunggu approval.
- **Dasar:** [Requirement draft](./requirement.md) dan [analisis](./analysis.md).

## 1. Tujuan

Menambahkan section Work Process setelah Why Choose Us dengan komponen `ProcessStep` reusable, data proses lokal berurutan, layout responsif, dan aksesibilitas dasar sesuai desain landing page Kodela Studio.

## 2. File terdampak

| File | Rencana |
| --- | --- |
| `src/data/process-list.js` | Buat named export `processList` dengan `id`, `title`, dan `description` sesuai urutan yang disetujui. |
| `src/components/ProcessStep.jsx` | Buat komponen stateless dengan props `number`, `title`, dan `description`. |
| `src/sections/WorkProcessSection.jsx` | Buat section, heading, container, ordered list, timeline responsif, dan kondisi daftar kosong. |
| [src/App.jsx](../../../src/App.jsx) | Tambah section setelah Why Choose Us dan item Navbar Proses jika disetujui serta target tersedia. |

Gunakan API Navbar dan token existing. Penyesuaian Navbar atau CSS global dipertimbangkan hanya jika ada kebutuhan nyata dari hasil pemeriksaan visual. Dependensi existing mencukupi.

## 3. Langkah implementasi setelah approval

1. Finalisasi jumlah dan urutan tahapan, copy, business rules, heading, anchor, dan perilaku daftar kosong. Cocokkan requirement resmi jika tersedia.
2. Periksa `git status` dan source terkini.
3. Buat `process-list.js` dengan ID unik dan stabil dalam urutan bisnis yang disetujui.
4. Buat `ProcessStep` berisi nomor tahapan, heading `h3`, deskripsi, dan garis penghubung vertikal. Gunakan tipografi, warna, dan spacing existing. Pastikan teks dapat membungkus dan garis berhenti pada tahapan terakhir.
5. Buat `WorkProcessSection` dengan `id="proses"`, `aria-labelledby`, `h2`, container `max-w-7xl`, serta `<ol>` yang merender `<li>` dan `ProcessStep` melalui `.map()`. Gunakan key dari `id` dan nomor dari `index + 1`.
6. Terapkan timeline vertikal satu kolom pada seluruh ukuran layar sesuai referensi pengguna. Pertahankan urutan baca sesuai array.
7. Integrasikan section ke App setelah Why Choose Us. Jika `processList` kosong, gunakan kondisi yang konsisten untuk section dan item Navbar sesuai keputusan produk.
8. Jalankan pemeriksaan static, lint, build, browser, dan regression testing. Perbaiki temuan sesuai cakupan, hentikan server lokal, lalu review diff dan laporkan status setiap AC.

## 4. Mapping acceptance criteria

| AC | Implementasi dan bukti verifikasi |
| --- | --- |
| AC-01 | Inspeksi DOM untuk posisi section, ID unik, dan heading. |
| AC-02 | Bandingkan data dan UI dengan konten final yang disetujui. |
| AC-03 | Review `.map()` dan penggunaan satu `ProcessStep` berulang. |
| AC-04 | Periksa modul data, ID unik/stabil, urutan, dan nomor turunan dari indeks. |
| AC-05 | Periksa urutan pengujian internal, UAT, persetujuan, launch, dan handover serta deskripsi tindak lanjut temuan. |
| AC-06 | Browser testing pada lebar viewport berbeda, zoom 200%, teks panjang, dan jumlah tahapan berbeda. |
| AC-07 | Visual review warna, spacing, tipografi, container, dan timeline terhadap section existing. |
| AC-08 | Inspeksi heading, aksesibilitas ordered list, nomor, urutan baca, kontras, dan fokus. |
| AC-09 | Uji `#proses`, menu mobile, dan kondisi daftar kosong. |
| AC-10 | Uji Hero, Services, Portfolio, Why Choose Us, footer, dan navigasi existing. |
| AC-11 | Catat hasil lint, build, `git status`, dan review diff. |

Seluruh AC masih **Not Verified**.

## 5. Testing strategy

### Static checks

Jalankan setelah implementasi:

```powershell
npm.cmd run lint
npm.cmd run build
```

Review penamaan, data lokal, penggunaan props, semantik HTML, dan integrasi sesuai `AGENTS.md`.

### Responsive dan edge cases

| Kondisi | Hasil yang diharapkan |
| --- | --- |
| 320 dan 360 px | Satu kolom, teks terbaca, tidak ada horizontal overflow. |
| 768 px | Timeline tetap satu kolom. Navbar tetap cukup ruang. |
| 1024 px | Timeline desktop tetap terbaca. |
| 1280 dan 1440 px | Lebar teks dibatasi dan tahapan tetap urut. |
| Zoom 200% | Reflow tanpa clipping. |
| Satu atau jumlah tahapan ganjil | Nomor tetap konsisten dan garis berhenti pada tahapan terakhir. |
| Judul dan deskripsi panjang | Teks membungkus dan tinggi fleksibel. |
| Daftar kosong | Section dan navigasi mengikuti keputusan produk. |

Periksa variasi data melalui pengujian terisolasi dan pastikan data produksi kembali sesuai konten final. Test runner tambahan belum diperlukan untuk section statis ini.

### Accessibility, functional, dan regression testing

- Inspeksi `<section>`, `aria-labelledby`, hierarchy heading, `<ol>`, `<li>`, semantik daftar, dan urutan baca.
- Pastikan nomor dan dekorasi tidak menyebabkan pengumuman yang berulang atau fokus berlebih.
- Periksa kontras dan keterbacaan.
- Uji anchor Proses jika ditambahkan, seluruh anchor existing, menu mobile, `aria-expanded`, penutupan menu saat memilih item, serta navigasi keyboard.
- Uji CTA Hero, section existing, dan footer Kembali ke atas.
- Periksa konsol browser untuk error dan warning React.
- Hentikan server lokal dan review diff akhir.

## 6. Risiko dan approval

Risiko mencakup perbedaan requirement resmi dengan draft, data proses tidak sesuai urutan bisnis, keterbacaan timeline, dan navigasi ketika daftar kosong. Mitigasi melalui finalisasi konten, urutan array yang tervalidasi, layout fleksibel, dan kondisi rendering yang konsisten.

Setelah pengujian, laporkan Pass, Fail, atau Not Verified untuk masing-masing AC berdasarkan bukti yang tersedia. Implementasi, commit, push, dan deployment belum dimulai. Approval analisis dan plan diperlukan sebelum mengubah source aplikasi.
