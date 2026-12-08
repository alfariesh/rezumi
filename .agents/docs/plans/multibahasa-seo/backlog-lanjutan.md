# Ide setelah rilis

Tidak dikerjakan dalam Phase 01–06. Masing-masing butuh keputusan pemilik.

- **Halaman kata kunci per pasar:** halaman khusus seperti `/id/contoh-cv`, `/de/lebenslauf-vorlagen`, `/en-gb/cv-examples/<profesi>` berisi contoh nyata per profesi. Potensi trafik besar, tetapi harus berkualitas (bukan ribuan halaman tipis).
- **Mata uang lokal:** EUR, MYR, BRL, GBP di halaman harga dan checkout (Dodo + pajak).
- **Docs dalam bahasa lain:** `/docs` sekarang Inggris saja; mulai dari Bahasa Indonesia untuk halaman yang paling sering dibuka.
- **Blog bahasa lain:** `apps/blog` sekarang `en` + `id`; tambah bahasa kelas 1 bila ada rencana konten.
- **Dokumen hukum** dalam bahasa kelas 1 oleh penerjemah (bukan AI).
- **Review penutur asli** untuk daftar `tooling/i18n/ai-translated/<locale>.json`, mulai dari teks landing.
- **Contoh CV di dalam editor** (`@rezumi/schema/resume/sample`, data contoh saat pengguna mencoba template) per bahasa.
- **App mobile:** pakai katalog dan orang contoh yang sama (catat di `.agents/docs/plans/mobile/README.md`).
- **Testimoni nyata:** kumpulkan dari pengguna (dengan izin tertulis), tampilkan dalam bahasa aslinya.
- **Pemantauan:** laporan bulanan Search Console per bahasa (klik, tayangan, posisi) lewat treg/OpenSEO.
- **Pop-up persetujuan cookie** (Consent Mode v2) bila angka analitik Eropa perlu akurat (K11).
- **Mesin pencari lokal**: Naver (Korea), Yandex, Seznam (Ceko) bila bahasanya naik ke kelas 1. Baidu tidak disarankan (butuh izin ICP Tiongkok).
- **Google Ads per negara** memakai halaman berawalan bahasa sebagai tujuan iklan (konversi `sign_up`/`purchase` sudah ada di GA4).
- **Email per bahasa** (dari Phase 02, 2026-12-02): `packages/email` hanya Inggris (`<Html lang="en">`). Verifikasi akun, reset sandi, dan email tagihan bisa ikut bahasa akun (cookie/locale tersimpan) dengan katalog kecil seperti pita bahasa.
- **Periksa teks lama** (dari Phase 02, 2026-12-08): terjemahan mesin lama di dalam aplikasi (semua bahasa) dan halaman publik kelas 2. Prompt siap pakai di [phase-02-codex.md](phase-02-codex.md).
- **Pemeriksa ATS untuk CV non-Inggris** (dari Phase 02): kenali judul bagian dan kata "sekarang" dalam bahasa kelas 1 (`packages/resume/src/ats-pdf/analyze`).
- **Teks Inggris salah ganti** (dari Phase 02): "Import this file into a free Rezumi", "Link a Rezumi to use AI match scoring" (seharusnya "resume"). Mengubahnya mengosongkan terjemahan di semua bahasa, jadi lakukan bersama perubahan teks lain.
- **Contoh tema portfolio per bahasa** (dari Phase 04, 2026-12-08): `apps/web/public/portfolio-themes/sample` adalah HTML statis, hanya Inggris dan Indonesia, dan karyanya memakai nama Indonesia. Bahasa lain melihat versi Inggris.
- **Kartu CV di hero terpotong** (dari Phase 04): bagian bawahnya terpotong di lebar 640 px (semua bahasa) dan 1024 px (sebagian). Sudah begitu sebelum Phase 04.
