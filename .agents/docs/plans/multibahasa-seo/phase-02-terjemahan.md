# Phase 02 — Mesin terjemahan dan melengkapi semua bahasa

**Tujuan:** semua teks aplikasi web terisi di semua bahasa, dengan pemeriksaan otomatis, dan cara mudah menerjemahkan teks baru di masa depan.

**Perlu dari pemilik:** jawaban K4 (anggaran, model); kunci API diketik sendiri di `.env.local` (Claude memandu langkahnya); izin biaya setelah uji satu bahasa.

**Teknis:** `02-teknis.md` §5. Boleh berjalan bersamaan dengan Phase 01 (berkas berbeda). Bila Phase 01 sudah selesai, tambahkan bahasa ke `indexedLocales` setelah lengkap; bila belum, catat daftar bahasa yang siap di "Catatan sesi".

Phase ini kemungkinan butuh **2–3 sesi** (sesi 1: skrip + `id-ID` + uji satu bahasa; sesi 2: kelas 1; sesi 3: kelas 2). Set status 🟡 di antaranya.

## Langkah

1. **`id-ID` dulu, tanpa API:** isi 136 teks Indonesia yang kosong langsung di sesi ini (Claude menerjemahkan sendiri, gaya mengikuti terjemahan yang ada). Tidak ada biaya.
2. Glosarium: `tooling/i18n/glossary/_shared.json` dan satu berkas per bahasa kelas 1 (kata CV/resume per K9, sapaan formal/informal mengikuti terjemahan lama di `.po` bahasa itu, istilah produk). Kelas 2 cukup `_shared` + kata CV.
3. Skrip `tooling/i18n/translate.ts` dan `check.ts` dengan validasi §5 + tes unit memakai AI tiruan (tidak memanggil jaringan).
4. Pandu pemilik menambahkan `I18N_TRANSLATE_*` ke `.env.local` (langkah demi langkah, tidak di chat). Tambahkan baris kosong ke `.env.example`.
5. **Uji satu bahasa kelas 1** (usulan `de-DE`) dengan `--dry-run` dulu (hitung token dan perkiraan biaya), lalu jalankan. Laporkan biaya sebenarnya dan 20 contoh terjemahan acak (terutama landing) ke pemilik. Lanjut hanya setelah pemilik setuju.
6. Kelas 1 sisanya → lalu kelas 2 (model murah, sesuai K4). Setelah tiap bahasa: `i18n:check` bersih, `pnpm lingui:extract` tidak mengubah apa pun selain yang diharapkan.
7. Periksa `packages/pdf/src/section-title-catalog.json` dan email (`packages/email`) untuk kelas 1; isi yang kosong.
8. Skrip kecil yang membuat teks pita tawaran bahasa (Phase 01 §3) dari `.po` untuk setiap `indexedLocale`.
9. Tes kelengkapan `apps/web/src/libs/locale-coverage.test.ts`; tambahkan bahasa yang lengkap ke `indexedLocales` (bila Phase 01 sudah ada).
10. Perbarui `CLAUDE.md` kalimat Lingui (§5) dan `.agents/docs/plans/*/README.md` aturan "terjemahkan id-ID" tidak perlu diubah satu per satu: cukup CLAUDE.md.
11. Periksa dengan mata halaman landing, daftar, onboarding di `de-DE`, `ja-JP`, `ar-SA`: tidak ada teks Inggris, tidak ada teks terpotong/meluap di tombol.
12. Cek: tes tooling + web, `pnpm --filter web typecheck`, `pnpm build` (katalog dikompilasi), lint/format.

## Selesai bila

- `i18n:check` melaporkan 0 kosong untuk semua bahasa (kecuali pseudo `zu-ZA`), 0 placeholder rusak.
- Tes kelengkapan hijau; `indexedLocales` berisi semua bahasa yang lengkap.
- Biaya total tercatat di "Catatan sesi".
- Daftar `tooling/i18n/ai-translated/<locale>.json` ada untuk review manusia nanti.
