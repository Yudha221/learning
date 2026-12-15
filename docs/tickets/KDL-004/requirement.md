# KDL-004 — Services Section

**Status:** Draft untuk review; belum ada requirement KDL-004 yang disetujui di repository  
**Jenis:** Frontend feature  
**Dependensi:** KDL-001 (fondasi), KDL-002 (Navbar), KDL-003 (Hero)  
**Sumber:** Permintaan analisis KDL-004 dari pengguna dan kondisi repository saat 15 Desember 2026

Dokumen ini merumuskan kebutuhan sementara agar analisis dan rencana dapat direview. Isi di bawah **bukan** pengganti keputusan produk yang belum diberikan. Bila ada tiket requirement KDL-004 di luar repository, cocokkan dan revisi dokumen ini sebelum implementasi.

## 1. Tujuan dan cakupan sementara

Tampilkan layanan Kodela Studio dalam satu section yang mudah dipindai setelah Hero pada landing page. Setiap layanan memakai kartu dengan struktur visual konsisten. Konten layanan disimpan terpisah dari markup kartu agar perubahan teks tidak perlu mengubah komponen tampilan.

Dalam cakupan sementara: `ServicesSection`, `ServiceCard` yang dipakai berulang, data layanan lokal, layout responsif, semantik dan aksesibilitas dasar, serta integrasi anchor Layanan pada Navbar setelah section benar-benar dirender.

Di luar cakupan sementara: harga, paket, klaim hasil bisnis, portofolio, form, WhatsApp/inquiry KDL-009, backend/API/CMS, routing, dan dependensi baru. CTA tambahan pada Hero atau kartu menunggu keputusan label dan tujuan yang jelas.

## 2. Kebutuhan fungsional yang diusulkan

| ID | Kebutuhan | Status sumber |
| --- | --- | --- |
| FR-01 | Section Layanan tampil setelah Hero di dalam `<main>` dan memiliki ID anchor yang unik. | Usulan dari konteks single-page dan navigasi yang ada. |
| FR-02 | Section memiliki judul dan pengantar yang menjelaskan layanan tanpa klaim yang belum disetujui. | Copy final menunggu keputusan. |
| FR-03 | Setiap layanan menampilkan nama dan deskripsi melalui `ServiceCard` yang reusable. | Berdasarkan permintaan pengguna. |
| FR-04 | Data layanan dipisahkan dari komponen tampilan. | Berdasarkan permintaan pengguna. |
| FR-05 | Kartu tersusun dan terbaca pada mobile, tablet, serta desktop tanpa overflow atau overlap. | Berdasarkan permintaan pengguna. |
| FR-06 | Navbar hanya menampilkan tautan Layanan bila `#layanan` benar-benar dirender. | Mengikuti requirement KDL-002. |
| FR-07 | CTA hanya ditampilkan bila aksi, label, dan tujuan valid serta disetujui; anchor internal harus cocok dengan ID yang dirender. | Mengikuti aturan CTA KDL-002/KDL-003; aturan khusus KDL-004 menunggu konfirmasi. |
| FR-08 | Tidak ada CTA WhatsApp, nomor dummy, atau tautan kosong sebelum KDL-009. | Mengikuti requirement KDL-002/KDL-003. |

## 3. Acceptance criteria usulan

Nomor AC berikut adalah **usulan**, bukan kutipan dari tiket KDL-004 yang disetujui. Status semuanya **Not Verified** sampai implementasi dan pengujian dilakukan.

| ID | Acceptance criteria | Cara verifikasi |
| --- | --- | --- |
| AC-01 | Services Section tampil setelah Hero dengan heading semantik dan anchor `#layanan` yang unik. | Inspeksi urutan DOM, heading, dan ID. |
| AC-02 | Semua layanan yang disetujui tampil dengan nama dan deskripsi yang benar; tidak ada konten contoh yang terkirim. | Bandingkan data dan UI dengan copy final. |
| AC-03 | Kartu layanan memakai satu komponen `ServiceCard`; konten berasal dari modul data lokal. | Review source dan diff. |
| AC-04 | Layout terbaca pada 360, 768, dan 1280 px serta zoom 200%, tanpa clipping, overlap, atau horizontal overflow. | Pemeriksaan browser. |
| AC-05 | Navbar Layanan menuju section yang tepat; menu mobile berfungsi saat Beranda dan Layanan tersedia. | Klik anchor, uji keyboard dan `aria-expanded`. |
| AC-06 | CTA yang ada memiliki tujuan nyata dan label yang sesuai; tidak ada `href="#"`, link rusak, atau WhatsApp CTA sebelum KDL-009. | Inspeksi DOM, source, dan aktivasi link. |
| AC-07 | Heading, kontras, fokus, dan urutan baca memenuhi pemeriksaan aksesibilitas dasar. | Pemeriksaan DOM dan keyboard. |
| AC-08 | Lint dan build berhasil; diff terbatas pada KDL-004 dan tidak menambah dependensi tanpa kebutuhan. | `npm.cmd run lint`, `npm.cmd run build`, dan review diff. |

## 4. Keputusan yang dibutuhkan sebelum implementasi

1. Daftar layanan final: nama, deskripsi, urutan, dan jumlah kartu.
2. Judul dan pengantar section; apakah ada ikon atau visual khusus yang disetujui.
3. Apakah Services Section atau tiap kartu memerlukan CTA. Jika ya, tetapkan label, aksi, dan target nyata. Apakah CTA Hero ke `#layanan` termasuk cakupan KDL-004?
4. Apakah ada acceptance criteria atau aturan bisnis dari tiket KDL-004 asli yang belum tersedia di repository.

Persetujuan dokumen draft ini saja tidak berarti copy yang belum diisi sudah disetujui. Plan perlu diperbarui jika keputusan di atas mengubah cakupan atau cara verifikasi.
