# Phase 04 — Orang contoh per negara di landing page

**Tujuan:** mockup CV ↔ portfolio di hero memakai orang, kota, dan perusahaan dari negara pengunjung; testimoni ditangani sesuai K5.

**Perlu dari pemilik:** jawaban K5 (testimoni).

**Teknis:** `02-teknis.md` §6. Bergantung pada Phase 02 (teks yang memuat kota diubah → perlu terjemahan ulang).

## Langkah

1. Buat `apps/web/src/features/homepage/sample-people.ts`: satu orang untuk tiap bahasa kelas 1, satu per wilayah untuk kelas 2, satu default. Nama umum di negara itu (bukan tokoh terkenal), kota lokal (ejaan lokal), dua perusahaan fiktif yang terdengar lokal (cek cepat tidak sama dengan merek besar).
2. `resume.tsx`: ganti nama, inisial, `rezumi.app/<handle>`, kota, perusahaan dengan data itu. Ubah teks Lingui "Product Designer · Jakarta" menjadi berparameter (`{city}`); jalankan `pnpm lingui:extract` dan terjemahkan ulang teks yang berubah di semua bahasa (skrip Phase 02 `--missing`).
3. Cek bagian lain di landing yang memuat orang/tempat: `portfolio.tsx`, `theme-preview.tsx`, `features.tsx`, `introduction.tsx`, `faq.tsx`, gambar di `apps/web/public/screenshots` dan `apps/web/public/portfolio-themes/sample`. Yang berupa data kecil → ikut `sample-people`; yang berupa gambar/HTML besar → catat di backlog.
4. Testimoni sesuai K5 (default: sembunyikan hero quote + bagian testimoni di balik satu konstanta; ganti dengan fakta nyata bila ada). Komentar "placeholder" di kode diperbarui.
5. Tes `sample-people` (§6). Tes halaman (`page.test.tsx`) tetap hijau.
6. Periksa dengan mata (build prerender + live): `en-US`, `id-ID`, `de-DE`, `pt-BR`, `ar-SA` (kanan-ke-kiri), ponsel + desktop, terang + gelap. Screenshot hero tiap bahasa ke laporan; tunggu persetujuan pemilik soal nama-nama.
7. Cek: tes web, typecheck, `pnpm build`, lint/format.

## Selesai bila

- Hero `/de` menampilkan orang Jerman, `/id` orang Indonesia, `/` orang default; tanpa teks Inggris tersisa.
- Testimoni sesuai keputusan K5.
