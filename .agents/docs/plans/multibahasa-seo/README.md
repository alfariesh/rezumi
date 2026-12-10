# Multibahasa dan SEO per negara — mulai di sini

Rencana membuat Rezumi benar-benar terasa lokal di tiap negara: **setiap bahasa punya alamat sendiri yang bisa ditemukan Google** (misalnya `rezumi.app/id`, `rezumi.app/de`), **semua teks sudah diterjemahkan** (sekarang 53 bahasa baru setengah), **judul dan deskripsi ditulis untuk kata kunci yang dicari orang di negara itu** ("buat CV ATS", "Lebenslauf erstellen", "CV maker"), dan **contoh di landing page serta contoh template CV memakai orang dari negara itu** (Indonesia pakai nama Indonesia, Jerman nama Jerman, Brasil nama Brasil). Satu phase dikerjakan dalam satu sesi Claude.

- Keputusan pemilik dan default usulan: [00-keputusan.md](00-keputusan.md)
- Apa yang dilihat pengunjung: [01-desain.md](01-desain.md)
- Rancangan teknis (untuk agent): [02-teknis.md](02-teknis.md)
- Ide setelah rilis: [backlog-lanjutan.md](backlog-lanjutan.md)

## Kondisi sekarang (hasil pemeriksaan 2026-12-01)

| Hal                       | Sekarang                                                                                   | Masalahnya                                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Alamat per bahasa         | Satu alamat (`/`), bahasa dipilih lewat cookie atau `?locale=de-DE`                        | Google jarang memakai cookie, jadi hampir selalu melihat versi Inggris. `?locale=` lemah dibanding `/de/`.    |
| Terjemahan                | 5.159 teks. Inggris lengkap, Indonesia kurang 136, **53 bahasa lain kurang 2.468 (48%)**   | Halaman Jerman, Spanyol, dll. bercampur Inggris. Di landing/daftar/onboarding saja ±260 teks belum ada.       |
| Judul & deskripsi Google  | Terjemahan harfiah dari Inggris                                                            | Orang Inggris/Eropa/Indonesia mencari "CV", bukan "resume"; Jerman "Lebenslauf". Kata kunci tidak dicocokkan. |
| Contoh di landing page    | Hero: "Alex Morgan · Jakarta" di semua bahasa. Testimoni: 7 nama Indonesia di semua bahasa | Pengunjung Jerman melihat orang Jakarta; testimoni masih karangan (lihat keputusan K5).                       |
| Contoh template CV        | 30+ persona, **semuanya orang Indonesia**, hanya versi Inggris dan Indonesia               | Pengunjung AS/Eropa melihat CV berisi nomor +62 dan kota Indonesia.                                           |
| Harga                     | Halaman Indonesia Rupiah, lainnya USD. Data terstruktur Google selalu USD                  | Data terstruktur halaman Indonesia tidak cocok dengan harga yang tampil.                                      |
| Bahasa pengunjung pertama | Selalu Inggris sampai pengunjung memilih sendiri                                           | Pengunjung Indonesia tidak ditawari Bahasa Indonesia.                                                         |
| Blog / docs               | Blog: `en` dan `/id/`. Docs: Inggris saja                                                  | Di luar rencana inti; lihat backlog.                                                                          |

## Cara memakai (untuk pemilik)

1. Keputusan sudah dijawab (2026-12-01). Bila ada ❓ baru di [00-keputusan.md](00-keputusan.md), jawab di chat; Claude yang mencatat.
2. Untuk setiap phase, buka **sesi Claude baru** lalu tempel prompt ini (ganti nomornya):

   ```text
   Kerjakan Phase 01 dari .agents/docs/plans/multibahasa-seo/README.md
   ```

3. Claude membaca dokumen, bertanya bila ada keputusan yang kurang. Jawab saja di chat.
4. Di akhir sesi Claude memberi laporan berbahasa awam lalu menawarkan commit dan Pull Request.
5. **Merge ke `main` = langsung tayang di produksi.**

Prompt lain:

| Kebutuhan                                          | Prompt                                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Melanjutkan phase yang terpotong                   | `Lanjutkan Phase 02 dari .agents/docs/plans/multibahasa-seo/README.md`                                       |
| Terjemahan satu bahasa terasa aneh                 | `Terjemahan <bahasa> di halaman <alamat> aneh: <contoh>. Perbaiki, ikuti .agents/docs/plans/multibahasa-seo` |
| Teks baru belum diterjemahkan                      | `Terjemahkan teks yang belum ada, ikuti Phase 02 dari .agents/docs/plans/multibahasa-seo`                    |
| Laporan SEO per bahasa ( 2–4 minggu setelah rilis) | `Buat laporan SEO per bahasa, ikuti Phase 07 langkah E dari .agents/docs/plans/multibahasa-seo/README.md`    |
| Menanyakan posisi rencana                          | `Apa status rencana multibahasa SEO? Baca .agents/docs/plans/multibahasa-seo/README.md`                      |

## Urutan phase dan status

Status: ⬜ belum mulai · 🟡 berjalan/sebagian · ✅ selesai · ⛔ diblokir · ⏸️ ditunda.

| Phase | Judul                                                                            | Dikerjakan               | Perlu dari pemilik sebelum mulai                             | Bergantung pada | Status |
| ----- | -------------------------------------------------------------------------------- | ------------------------ | ------------------------------------------------------------ | --------------- | ------ |
| 01    | [Alamat per bahasa dan tawaran bahasa](phase-01-alamat-bahasa.md)                | Claude                   | — (K1–K3 sudah dijawab)                                      | —               | ✅     |
| 02    | [Mesin terjemahan dan melengkapi semua bahasa](phase-02-terjemahan.md)           | Claude + Codex + pemilik | Sesi Codex per kelompok bahasa ([prompt](phase-02-codex.md)) | —               | ✅     |
| 03    | [Kata kunci dan teks Google per pasar](phase-03-seo-per-pasar.md)                | Claude + review pemilik  | Izin biaya riset kata kunci (treg)                           | 01, 02          | ✅     |
| 04    | [Orang contoh per negara di landing page](phase-04-persona-landing.md)           | Claude + review pemilik  | — (K5 dijawab)                                               | 02              | ✅     |
| 05    | [Contoh template CV per bahasa](phase-05-sampel-template.md)                     | Claude + review pemilik  | Melihat contoh 2–3 template sebelum semua dibuat             | 04              | ✅     |
| 06    | [Uji, Search Console, dan rilis](phase-06-rilis.md)                              | Claude + pemilik         | Akses Search Console (sudah terhubung); izin merge           | 01–05           | 🟡     |
| 07    | [Google Analytics, Search Console, dan alat lain per bahasa](phase-07-google.md) | Claude + pemilik         | ±30 menit di Chrome, dipandu                                 | 06              | ⬜     |

Phase 01 dan 02 tidak saling bergantung dan **boleh dikerjakan bersamaan** di sesi terpisah (berkas yang disentuh berbeda: 01 server/routing, 02 `apps/web/locales` + `tooling/i18n`). Phase 03–07 berurutan. Phase 07 diulang 2–4 minggu setelah rilis untuk laporan pertama per bahasa.

## Aturan wajib untuk setiap sesi agent

Bagian ini untuk Claude. Pemilik tidak perlu menghafalnya.

1. **Baca dulu:** `CLAUDE.md` di root repo, README ini, `00-keputusan.md`, `01-desain.md`, `02-teknis.md`, lalu dokumen phase. Refresh graph (`index_repository`) di awal sesi; cari titik kode dengan graph + grep. Path di dokumen ini dari eksplorasi 2026-12-01: cek ulang sebelum mengandalkannya.
2. **Cek prasyarat.** Bila ada yang belum disiapkan pemilik, berhenti dan sebutkan persis apa yang dibutuhkan, langkah demi langkah. Jangan menebak keputusan bisnis.
3. **Keputusan bisnis tidak diubah diam-diam.** Bila keputusan di `00-keputusan.md` tidak bisa atau tidak sebaiknya dipakai, jelaskan pilihannya dan tanya pemilik. Catat jawabannya di sana.
4. **Biaya nyata hanya seizin pemilik.** Terjemahan AI dan riset kata kunci (treg) memakan biaya: sebutkan perkiraan dulu, jalankan satu bahasa sebagai uji, laporkan biaya sebenarnya. Tes otomatis tidak pernah memanggil jaringan.
5. **Git:** `git status --short` sebelum mengedit; stage hanya path milik sesi ini (checkout ini sering berisi perubahan lain milik pemilik). Branch `feat/i18n-seo-NN-<slug>` dari `main` terbaru. Conventional Commits, **tanpa atribusi AI** di commit dan PR. Jangan merge ke `main` tanpa persetujuan pemilik.
6. **Rahasia:** jangan pernah menulis token atau kunci di kode, dokumen, tes, log, atau chat. Pemilik mengetik kunci sendiri di `.env.local`.
7. **Jangan merusak alamat lama.** `?locale=xx-XX` dan `/` dengan cookie tetap bekerja (dialihkan 301 ke alamat baru). Tautan publik CV (`/<username>/<slug>`) dan portfolio (`/<username>`) tidak boleh bentrok dengan awalan bahasa (lihat `02-teknis.md` §3).
8. **Terjemahan bukan karangan.** Teks hukum (`docs/legal/*`) tidak diterjemahkan AI tanpa izin pemilik. Nama merek dan istilah di glosarium tidak diterjemahkan. Placeholder Lingui (`{0}`, `<0>…</0>`) harus utuh; skrip memeriksanya.
9. **Kualitas:** string baru lewat Lingui lalu `pnpm lingui:extract`; typecheck dan tes paket yang berubah; `pnpm exec vp lint --fix <path>` dan `pnpm exec vp fmt <path>`; akhiri dengan `pnpm lint:agent` dan `pnpm format:check`; `pnpm check:cloudflare` bila kode server berubah; `pnpm build` bila prerender berubah. Laporkan jumlah tes yang benar-benar berjalan.
10. **Tampilan dicek dengan mata** (Phase 01, 04, 05): desktop dan ponsel, terang dan gelap, minimal Inggris, Indonesia, satu bahasa Eropa, dan satu bahasa kanan-ke-kiri (Arab). Warna lewat token. Sertakan screenshot di laporan.
11. **Mobile:** app mobile sedang dibangun ulang. Rencana ini hanya untuk web; bila katalog terjemahan atau persona dipakai bersama, catat kebutuhan mobile di `.agents/docs/plans/mobile/README.md`.
12. **Dokumen ikut diperbarui:** rancangan berubah → perbarui `02-teknis.md` (dan `01-desain.md` untuk tampilan). Bagian baru ditambahkan di akhir.
13. **Akhir sesi:** perbarui kolom Status di tabel atas dan tambahkan satu baris di "Catatan sesi". Lalu beri laporan dengan format di bawah.
14. **Bila konteks hampir habis:** berhenti di titik aman, set status 🟡, tulis langkah lanjutan di "Catatan sesi", minta pemilik membuka sesi baru dengan "Lanjutkan Phase NN".

Format laporan akhir untuk pemilik (bahasa awam, singkat):

```text
Phase NN — <judul>: selesai / sebagian
Yang berubah: …
Gambar / cara mengecek sendiri: …
Tes yang dijalankan: … (jumlah lulus/gagal/dilewati)
Biaya AI / riset kata kunci yang terpakai di sesi ini: …
Belum dikerjakan / risiko: …
Tugasmu sebelum phase berikutnya: …
```

## Catatan sesi

| Tanggal    | Phase | Hasil                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sisa / tugas pemilik                                                                                                                  |
| ---------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-01 | —     | Rencana ditulis dari pemeriksaan kode (cookie/`?locale=`, 48% teks kosong, persona semua Indonesia).                                                                                                                                                                                                                                                                                                                                              | Jawab K1–K5, lalu Phase 01                                                                                                            |
| 2026-12-01 | —     | Pemilik "Setuju semua": K1–K3, K5 ✅, default K6–K12 diterima; K4 cara + biaya disetujui, kunci/model ditanya di Phase 02.                                                                                                                                                                                                                                                                                                                        | Mulai Phase 01 dan 02                                                                                                                 |
| 2026-12-02 | 01    | Alamat `/id`, `/de/…` lewat `rewrite` router; 301 `?locale=`, 302 cookie, noindex bahasa belum lengkap; sitemap/hreflang hanya `en`+`id`; JSON-LD Rupiah; pita tawaran; GA `site_language`; 10 teks publik `id-ID` diisi. Branch `feat/i18n-seo-01-alamat-bahasa`.                                                                                                                                                                                | Merge PR; query username (02-teknis §10) di Phase 06                                                                                  |
| 2026-12-02 | 02    | Skrip `tooling/i18n` (`i18n:check`, `i18n:export`/`i18n:apply` untuk sesi agent, `i18n:translate` lewat API), validasi §5, glosarium kelas 1, 17 tes. `id-ID` lengkap (125 + 4 teks pita, gratis). Teks pita bahasa kini dibuat dari katalog. Pemilik memilih terjemahan lewat sesi Codex, bukan API: biaya API 0. Branch `feat/i18n-seo-02-terjemahan`.                                                                                          | Jalankan sesi Codex ([prompt](phase-02-codex.md)), lalu "Lanjutkan Phase 02"                                                          |
| 2026-12-08 | 02    | 53 bahasa dari sesi Codex diperiksa: 0 kosong, 0 rusak. Teks publik lama diperiksa di `id`, `de`, `fr`, `es`, `pt-BR`, `ms`; salam surat dibetulkan di semua bahasa. Semua bahasa didaftarkan ke Google (`indexedLocales`). Tata letak diukur di semua bahasa. Biaya API 0. Rincian: 02-teknis §12.                                                                                                                                               | Merge PR; izin riset kata kunci ±US$0,72 untuk Phase 03; opsional: sesi "Memeriksa teks lama"                                         |
| 2026-12-08 | 03    | Riset kata kunci 8 negara (US$0,50). Judul, deskripsi, H1, FAQ ditulis ulang di 7 bahasa; 24 gambar tautan baru (yang lama masih bermerek Rx Resume). Phase 02 sudah di `main` (#132). Rincian: 02-teknis §13.                                                                                                                                                                                                                                    | Kata kunci, teks, dan gambar disetujui pemilik 2026-12-08. Merge PR                                                                   |
| 2026-12-08 | 04    | Satu orang contoh per bahasa (54) di hero, portfolio, dan fitur; perusahaan dan sekolah lokal di kelas 1. Testimoni karangan dan bintang 5 dihapus; angka nyata tampil bila ≥ 100. Teks yang berubah diterjemahkan di 53 bahasa, biaya API 0. Rincian: 02-teknis §14. Branch `feat/i18n-seo-04-orang-contoh`.                                                                                                                                     | Nama disetujui pemilik 2026-12-08. Merge PR                                                                                           |
| 2026-12-08 | 05    | Sesi 1 (sebagian): persona satu folder per bahasa, generator `--lang`, `templateSampleLocales`; PDF dan gambar lama identik. Contoh Inggris internasional baru 3 dari 36 (Meridian, Aksara, Kirana). Biaya 0. Rincian: 02-teknis §15. Branch `feat/i18n-seo-05-contoh-template`.                                                                                                                                                                  | Pemilik menyetujui 3 contoh; lalu 33 contoh Inggris, lalu 6 bahasa lain, 2–3 per sesi. Jangan merge sebelum 36 contoh Inggris selesai |
| 2026-12-08 | 05    | Sesi 2 (sebagian): pemilik menyetujui gaya 3 contoh; 36 dari 36 contoh Inggris kini orang internasional, semua satu halaman. Nama perusahaan yang mirip usaha nyata diganti. Tes contoh Inggris baru; gambar tautan dibuat ulang. Biaya 0. Rincian: 02-teknis §15.                                                                                                                                                                                | Merge PR; lalu 6 bahasa lain (en-GB, ms, es, pt-BR, de, fr), 2–3 per sesi                                                             |
| 2026-12-09 | 05    | Sesi 3 (sebagian): 36 contoh Jerman, semua satu halaman, 8 dengan foto AI dari pemilik; 32 foto AI masuk repo dan sumbernya dicatat. Telepon dari blok fiksi resmi Jerman. Biaya 0. Rincian: 02-teknis §16. Branch `feat/i18n-seo-05-jerman`.                                                                                                                                                                                                     | Merge PR #135 lalu PR Jerman; lalu ms, es, fr (dengan foto), en-GB, pt-BR                                                             |
| 2026-12-09 | 05    | Sesi 4 (sebagian): PR #135 dan #136 di-merge. 36 contoh Malaysia dalam bahasa Melayu Malaysia, semua satu halaman, 8 dengan foto AI. Nama perusahaan dicek di web, 9 diganti. Biaya 0. Rincian: 02-teknis §17. Branch `feat/i18n-seo-05-malaysia`.                                                                                                                                                                                                | Merge PR Malaysia; lalu es, fr (dengan foto), en-GB, pt-BR                                                                            |
| 2026-12-09 | 05    | Sesi 5 (selesai): PR #137 (Malaysia) di-merge. 144 contoh baru: Spanyol, Prancis, Brasil, Inggris (UK), semua satu halaman; foto AI untuk Spanyol dan Prancis. Nama organisasi dicek di web dan yang mirip nyata diganti. Semua bahasa kelas 1 kini punya contoh sendiri. Biaya 0. Rincian: 02-teknis §18. Branch `feat/i18n-seo-05-sisa`.                                                                                                        | Merge PR; lalu Phase 06                                                                                                               |
| 2026-12-10 | 06    | Produksi diperiksa: 162 halaman bahasa benar (canonical, hreflang timbal balik, `lang`, JSON-LD), pengalihan 301/302 benar, Rich Results valid di 3 bahasa, username bentrok 0. Tes Playwright bahasa baru (5 lulus). Ditemukan: `site_language` tidak terkirim dan page view ganda berisi alamat asli karena setelan tag GA; kode kini mengirim `site_language` di tiap event. Biaya 0. Rincian: 02-teknis §19. Branch `feat/i18n-seo-06-rilis`. | Merge PR; matikan 3 setelan GA (§19), lalu cek `site_language` di Realtime; lalu Phase 07                                             |
