# Phase 02 — prompt untuk sesi Codex (terjemahan tanpa API)

Pemilik memilih (2026-12-02) menerjemahkan lewat sesi Codex, bukan lewat API berbayar. Agent di sesi itu menerjemahkan sendiri; skrip hanya membagi pekerjaan ke berkas kecil dan memeriksa hasilnya.

Cara pakai: buka sesi Codex di repo ini, tempel salah satu prompt di bawah (ganti daftar bahasanya). **Satu sesi pada satu waktu** di branch yang sama. Bila ingin beberapa sesi bersamaan, beri tiap sesi worktree dan branch sendiri dari `feat/i18n-seo-02-terjemahan` (mis. `feat/i18n-seo-02-tier2-a`); berkas yang disentuh tiap bahasa berbeda, jadi penggabungannya mudah.

Urutan usulan (±2.630 teks per bahasa):

| Sesi | Bahasa                                                                                   |
| ---- | ---------------------------------------------------------------------------------------- |
| 1    | `de-DE`, `fr-FR`, `es-ES`, `pt-BR`                                                       |
| 2    | `ms-MY`, `en-GB` (en-GB pakai `--redo`: semua teks diperiksa, "resume" → "CV", ejaan UK) |
| 3    | `it-IT`, `nl-NL`, `pt-PT`, `pl-PL`, `sv-SE`, `da-DK`, `no-NO`, `fi-FI`                   |
| 4    | `ja-JP`, `ko-KR`, `zh-CN`, `zh-TW`, `vi-VN`, `th-TH`, `km-KH`                            |
| 5    | `ar-SA`, `fa-IR`, `he-IL`, `tr-TR`, `ru-RU`, `uk-UA`, `bg-BG`, `sr-SP`, `el-GR`          |
| 6    | `hi-IN`, `bn-BD`, `mr-IN`, `ne-NP`, `ta-IN`, `te-IN`, `kn-IN`, `ml-IN`, `or-IN`          |
| 7    | `cs-CZ`, `sk-SK`, `sl-SI`, `hu-HU`, `ro-RO`, `lt-LT`, `lv-LV`, `sq-AL`, `ca-ES`          |
| 8    | `af-ZA`, `am-ET`, `az-AZ`, `uz-UZ`                                                       |

Bila satu sesi kehabisan konteks, buka sesi baru dengan prompt yang sama: `i18n:export` hanya mengambil teks yang masih kosong, jadi pekerjaan berlanjut dari titik terakhir.

## Prompt

```text
Kerjakan terjemahan Phase 02 dari .agents/docs/plans/multibahasa-seo (baca phase-02-codex.md dan AGENTS.md dulu).

Bahasa sesi ini: <daftar locale, mis. de-DE, fr-FR, es-ES, pt-BR>

Persiapan:
- git fetch origin; bekerja di branch feat/i18n-seo-02-terjemahan (git switch feat/i18n-seo-02-terjemahan; git pull). Cek git status --short dulu; jangan sentuh perubahan lain.
- pnpm install --frozen-lockfile bila node_modules belum ada.

Untuk setiap bahasa, satu per satu:
1. pnpm --filter @rezumi/tooling i18n:export --locale <locale>
   (khusus en-GB: tambahkan --redo)
2. Baca tooling/i18n/work/<locale>/_brief.md sampai habis: aturan, glosarium, istilah tetap, gaya sapaan, contoh terjemahan lama.
3. Terjemahkan SENDIRI setiap berkas NNN.json di folder itu: isi field "translation" saja, jangan ubah id/en/field lain. Jangan memanggil API, layanan, atau skrip terjemahan apa pun, dan jangan menyalin teks Inggris untuk mengisi. Tulis bahasa yang alami untuk aplikasi modern; label tombol pendek.
   - Placeholder {0}, {name}, tag <0>…</0>, dan "#" dalam plural harus utuh.
   - Plural ICU: pakai kategori plural bahasa itu yang disebut di brief (mis. ru: one, few, many, other), terjemahkan isi setiap kasus, pertahankan kasus =0/=1 dari sumber.
   - Istilah di daftar "Never translate" tetap ditulis apa adanya.
4. Setiap beberapa berkas: pnpm --filter @rezumi/tooling i18n:apply --locale <locale>
   Teks yang lolos pindah ke apps/web/locales/<locale>.po; yang ditolak tetap di berkasnya dengan "problems". Perbaiki lalu apply lagi sampai folder hanya berisi _brief.md.
5. pnpm --filter @rezumi/tooling i18n:check --locale <locale> → kolom "empty" dan "broken" harus 0.
6. Commit hanya berkas bahasa itu:
   git add apps/web/locales/<locale>.po tooling/i18n/ai-translated/<locale>.json
   git commit -m "feat(i18n): translate <nama bahasa Inggris> (multilingual SEO Phase 02)"
   Tanpa atribusi AI, tanpa trailer Co-Authored-By.

Setelah semua bahasa sesi ini:
7. pnpm lingui:extract, lalu git diff --stat: hanya boleh berubah apps/web/locales/*.po dan apps/extension/locales/*.po karena urutan/format, bukan isi terjemahan. Bila ada msgid baru (kode berubah sejak export), ulangi langkah 1–6 untuk bahasa itu.
8. pnpm --filter @rezumi/tooling i18n:check (semua bahasa) dan pnpm --filter @rezumi/tooling test.
9. git push origin feat/i18n-seo-02-terjemahan. Jangan merge, jangan push ke main, jangan ubah indexedLocales (sesi Claude berikutnya yang mendaftarkan bahasa ke Google setelah memeriksa tampilan).
10. Laporan singkat dalam Bahasa Indonesia: bahasa yang selesai, jumlah teks per bahasa, teks yang sulit atau ragu (sebutkan id-nya), dan yang belum selesai.
```

## Setelah semua sesi Codex selesai

Buka sesi Claude: `Lanjutkan Phase 02 dari .agents/docs/plans/multibahasa-seo/README.md`. Claude memeriksa hasil, menambahkan bahasa lengkap ke `indexedLocales`, membuat ulang teks pita bahasa, mengecek tampilan `de-DE`, `ja-JP`, `ar-SA`, menjalankan build, lalu menawarkan PR.

## Memeriksa teks lama (boleh setelah rilis)

Sesi Codex di atas mengisi teks yang kosong. Separuh katalog lainnya adalah terjemahan mesin lama yang belum pernah diperiksa di bahasa kelas 2, dan di dalam aplikasi untuk semua bahasa. Urutan usulan: `id-ID` (dalam aplikasi), kelas 1 lain (dalam aplikasi), lalu kelas 2 (halaman publik saja, tambahkan `--public`).

```text
Periksa terjemahan lama dari .agents/docs/plans/multibahasa-seo (baca phase-02-codex.md, 02-teknis.md §12 dan AGENTS.md dulu).

Bahasa sesi ini: <locale>   Cakupan: <semua | --public>

- git fetch origin; buat branch i18n/teks-lama-<locale> dari origin/main terbaru. Cek git status --short dulu; jangan sentuh perubahan lain.
1. pnpm --filter @rezumi/tooling i18n:export --locale <locale> --legacy   (tambahkan --public bila cakupannya halaman publik)
2. Baca tooling/i18n/work/<locale>/_brief.md sampai habis.
3. Di setiap NNN.json, bandingkan "en" dengan "current" lalu isi "translation": salin "current" bila sudah benar dan alami, tulis ulang bila artinya salah, kaku, sapaannya berbeda dari brief, atau istilahnya berbeda. Terjemahkan SENDIRI, tanpa API atau layanan terjemahan.
   Kesalahan yang sering: "issue" = masalah (bukan edisi majalah), "match" = kecocokan (bukan pertandingan), "posting" = lowongan, "Check" = nama panel, "# sections" = jumlah (bukan "Bagian nomor #"), "application" = lamaran (bukan formulir atau aplikasi).
4. pnpm --filter @rezumi/tooling i18n:apply --locale <locale> setiap beberapa berkas, sampai folder hanya berisi _brief.md.
5. pnpm lingui:extract, pnpm --filter @rezumi/tooling i18n:check --locale <locale> (empty dan broken 0), pnpm --filter web test.
6. Commit "fix(i18n): correct older <bahasa Inggris> translations", tanpa atribusi AI. Push branch, buka PR, jangan merge.
7. Laporan singkat dalam Bahasa Indonesia: jumlah yang diubah, 5 kesalahan terparah, teks yang ragu.
```
