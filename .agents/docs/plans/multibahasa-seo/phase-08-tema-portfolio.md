# Phase 08 — Contoh tema portfolio per bahasa

**Tujuan:** kartu tema portfolio di landing page (bagian Portfolio, 8 tema: Lugas, Prima, Kanvas, Mozaik, Paper, Brutal, Sintaks, Warta), pratinjau halaman penuhnya, dan galeri tema di dialog buat portfolio dan panel Desain memakai contoh berbahasa sama dengan halaman, dengan orang dari negara itu, untuk semua bahasa kelas 1. Versi Inggris diganti orang internasional. Sama seperti Phase 05 untuk CV.

**Kenapa:** sampai sekarang hanya ada contoh Inggris dan Indonesia, keduanya berisi orang Indonesia (Nadia Rahmawati, Anindya Dewi, "Rp 4,6T", Jakarta). Halaman Jerman (`/de`) menampilkan kartu "Kostenlos" dan "Portfolio in Aktion ansehen" tetapi gambarnya berbahasa Inggris dengan orang dan Rupiah Indonesia. Phase 05 sengaja menunda ini (02-teknis §15, poin "Portfolio"). Dicatat pemilik 2026-12-10.

**Perlu dari pemilik:** foto potret (✅ 22 foto dibuat lewat Codex 2026-12-10), 11 gambar karya internasional lewat Codex, dan melihat contoh Inggris pertama (Lugas, Paper, Prima) sebelum semua dibuat.

**Teknis:** `02-teknis.md` §21. Kemungkinan **4–5 sesi**: sesi 1 struktur + generator (tanpa perubahan tampilan); sesi 2 contoh Inggris internasional + peta kota; sesi berikutnya 2–3 bahasa per sesi. Set status 🟡 di antaranya.

## Langkah

1. **Struktur (sesi 1).** Pecah persona portfolio dwibahasa (`tooling/portfolio/personas/*.ts`, teks `[en, id]`) menjadi satu folder per bahasa (`personas/en/`, `personas/id/`). Daftar bahasa yang punya contoh: `portfolioSampleLocales` di `@rezumi/portfolio/theme-sample`, dipakai web (`themePicture`, `themeSample`) dan tooling. Generator `portfolio:samples` dan `portfolio:previews` menerima `--lang <slug>`, keluaran ke `apps/web/public/portfolio-themes/{sample,thumb,webp}/<slug>/`, Inggris di akar. Hasil Inggris dan Indonesia harus identik dengan sebelum dipecah.
2. **Orang per bahasa = orang CV template yang sama.** Tiap persona portfolio memakai karier persona CV galeri dari template yang sama (Nadia → Meridian, Anindya → Purnama, Bayu → Senja, Citra → Kirana, Raka → Horizon, Laras → Aksara). Untuk bahasa lain, ambil orang CV bahasa itu (nama, kota, karier, foto), lalu tulis isi portfolionya: intro, tentang, 6 karya dengan blok dan angka, testimoni, layanan, lokasi. Mata uang, kota, perusahaan, dan klien mengikuti negara itu.
3. **Inggris (internasional, sesi 2):** 6 orang dari CV Inggris (Maya Thompson · Toronto, Sophia Marchetti · Boston, Jonah Reyes · Portland, Chloe Nguyen · Melbourne, Nora Gallagher · Dublin, David Okonkwo · Chicago). Render, tunjukkan 2 tema ke pemilik. ✅ Sesi 2 (Maya, Sophia) dan sesi 3 (empat sisanya); sampul PDF ditulis kode per bahasa (02-teknis §23).
4. **Peta kota:** semua bahasa selain Indonesia kini memakai peta kota asli dari renderer editor (`portfolio:maps`, sesi 4). Contoh Indonesia tetap memakai peta ilustrasi.
5. **Gambar karya:** Lugas, Prima, Paper, Brutal, Sintaks netral dan dipakai ulang. 12 gambar yang khas Indonesia (batik, petani bercaping, koran berjudul bahasa Indonesia, bendera, candi) punya kembaran internasional di `tooling/portfolio/images/intl/` untuk semua bahasa selain Indonesia: 1 dibuat lewat kode (`warta-g2`; sampul PDF kini ditulis kode per bahasa), 11 dibuat pemilik lewat Codex ([phase-08-foto.md](phase-08-foto.md), bagian "Gambar karya").
6. ✅ Bahasa kelas 1 lain (de, ms, es, fr, pt-br, en-gb), dibuat sekaligus lewat `personas/localized.ts` (versi lebih ringkas, pilihan pemilik 2026-12-10; 02-teknis §24). Nama perusahaan/klien dicari di web dulu (aturan §15). Telepon dan email mengikuti aturan contoh CV bahasa itu.
7. Ukur ukuran folder baru (±4 MB HTML per bahasa; gambar dipakai bersama di `sample/img/`). Laporkan total.
8. Cek: tes tooling + web, `pnpm build`, lint/format. Periksa `/de` dan `/de` → kartu → pratinjau dengan mata, desktop dan ponsel.

## Selesai bila

- Setiap bahasa kelas 1 punya gambar kartu dan halaman pratinjau untuk 8 tema; bahasa lain jatuh ke Inggris.
- Tidak ada contoh selain Indonesia yang berisi nama, kota, nomor, atau Rupiah Indonesia (dites).
- Ukuran total tercatat.
