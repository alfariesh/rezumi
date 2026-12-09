# Phase 05 — Contoh template CV per bahasa

**Tujuan:** galeri template dan pratinjau PDF memakai contoh berbahasa sama dengan halaman, dengan orang dari negara itu, untuk semua bahasa kelas 1. Versi Inggris diganti orang internasional.

**Perlu dari pemilik:** melihat contoh 2–3 template di satu bahasa sebelum semua dibuat.

**Teknis:** `02-teknis.md` §7. Kemungkinan **beberapa sesi** (±36 template × 7 bahasa baru): sesi 1 struktur + generator + bahasa Inggris; sesi berikutnya 2–3 bahasa per sesi. Set status 🟡 di antaranya.

## Langkah

1. Ubah struktur persona (`tooling/templates/personas/`) ke satu bahasa per berkas dan satu folder per bahasa. Pindahkan isi Indonesia sekarang ke `id/` tanpa mengubah hasil (bandingkan PDF lama vs baru: harus identik atau hanya beda metadata).
2. Perluas generator `templates:previews` dengan `--lang`; output ke `apps/web/public/templates/{pdf,jpg,thumb}/<slug>/`; Inggris tetap di folder akar.
3. `templateSample()` memilih folder dari daftar bahasa yang punya contoh; fallback Inggris. Tes.
4. **Inggris (internasional):** tulis persona baru per template (nama dan tempat dari berbagai negara berbahasa Inggris, telepon/format netral), render, tunjukkan 3 contoh ke pemilik.
5. Setelah pemilik setuju: bahasa kelas 1 lain, 2–3 per sesi. Ikuti kebiasaan CV negara itu (`01-desain.md` §5). Tunjukkan 2 contoh per bahasa di laporan.
6. Foto: Jerman, Prancis, Spanyol, dan Malaysia memakai foto buatan AI dari pemilik ([daftar orang dan prompt](phase-05-foto.md)); AS, Inggris, dan Brasil tanpa foto. Sumber dicatat di `.agents/docs/template-showcase-sources.json`. Semua selesai 2026-12-09: Jerman, Malaysia, Spanyol, dan Prancis masing-masing 8 foto; Inggris (UK) dan Brasil tanpa foto.
7. Ukur ukuran folder baru; laporkan total dan pastikan di bawah batas K7.
8. Cek: tes web + tooling, `pnpm build`, lint/format. Periksa galeri `/de/resume-templates` dengan mata.

## Selesai bila

- Setiap bahasa kelas 1 punya contoh untuk semua template; bahasa lain jatuh ke Inggris.
- Tidak ada contoh Inggris yang berisi nomor/kota Indonesia.
- Ukuran total tercatat.
