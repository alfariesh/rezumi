# Keputusan pemilik dan default usulan

❓ = perlu jawaban pemilik sebelum phase terkait. ✅ = sudah diputuskan. 💡 = default usulan Claude, dipakai kecuali pemilik menolak.

**2026-12-01:** pemilik menjawab "Setuju semua": K1, K2, K3, K5 diputuskan sesuai usulan (K5 = pilihan 1, sembunyikan testimoni karangan); semua default 💡 (K6–K12) diterima.

Saat pemilik menjawab, ganti ❓ menjadi ✅, tulis jawabannya dan tanggalnya.

## K1 — Alamat per bahasa ✅ (sebelum Phase 01)

✅ 2026-12-01: setuju, awalan path, Inggris tanpa awalan.

**Usulan:** setiap bahasa punya alamat sendiri dengan awalan, bahasa Inggris tanpa awalan.

| Halaman         | Inggris (default)             | Indonesia                        | Jerman                           | Portugis Brasil                     |
| --------------- | ----------------------------- | -------------------------------- | -------------------------------- | ----------------------------------- |
| Landing         | `rezumi.app/`                 | `rezumi.app/id`                  | `rezumi.app/de`                  | `rezumi.app/pt-br`                  |
| Galeri template | `rezumi.app/resume-templates` | `rezumi.app/id/resume-templates` | `rezumi.app/de/resume-templates` | `rezumi.app/pt-br/resume-templates` |
| ATS checker     | `rezumi.app/ats-checker`      | `rezumi.app/id/ats-checker`      | `rezumi.app/de/ats-checker`      | `rezumi.app/pt-br/ats-checker`      |

- Awalan = kode bahasa huruf kecil (`id`, `de`, `fr`); kode wilayah hanya bila satu bahasa punya dua versi (`pt-br`/`pt-pt`, `zh-cn`/`zh-tw`, `en-gb`). Sama dengan pola blog (`blog.rezumi.app/id/...`).
- Alamat lama `?locale=de-DE` dialihkan permanen (301) ke `/de`. Cookie bahasa tetap dipakai untuk dashboard/editor (halaman yang tidak diindeks Google).
- Alasan: Google menyarankan alamat terpisah per bahasa; versi cookie hampir tidak pernah dilihat Google.
- Halaman yang dapat awalan hanya halaman publik pemasaran (landing, galeri template, ATS checker, nanti halaman baru). Dashboard, editor, CV publik, dan portfolio tidak berubah alamat.

Alternatif: subdomain (`id.rezumi.app`) — tidak disarankan: perlu DNS/sertifikat tambahan dan otoritas domain terpecah.

## K2 — Bahasa prioritas ✅ (sebelum Phase 01–02)

Ada 54 bahasa di aplikasi. Usulan dibagi dua kelas:

- **Kelas 1 (dirawat penuh):** terjemahan diperiksa, judul Google ditulis per kata kunci, orang contoh per negara, contoh template CV per bahasa.
  Usulan: **Inggris AS (`en-US`), Inggris UK (`en-GB`), Indonesia (`id-ID`), Melayu (`ms-MY`), Spanyol (`es-ES`), Portugis Brasil (`pt-BR`), Jerman (`de-DE`), Prancis (`fr-FR`)**.
  Alasan: pasar utama (Indonesia), tetangga dengan bahasa mirip (Malaysia), bahasa dengan pencarian "CV/resume builder" terbesar dunia (Inggris, Spanyol, Portugis, Jerman, Prancis). `en-GB` penting karena UK/Eropa/India mencari "CV", bukan "resume".
- **Kelas 2 (otomatis):** 46 bahasa lainnya diterjemahkan AI dengan pemeriksaan otomatis, memakai orang contoh regional umum dan contoh template Inggris.

💡 Sebuah bahasa baru **didaftarkan ke Google** (hreflang + sitemap) hanya bila semua teks halaman publiknya sudah terjemah (dicek tes). Bahasa yang belum lengkap tetap bisa dipilih pengguna, tetapi tidak diiklankan ke Google, supaya Google tidak melihat halaman campur Inggris.

✅ 2026-12-01: pemilik setuju 8 bahasa kelas 1 di atas, tanpa tambahan.

## K3 — Pengunjung pertama kali ✅ (sebelum Phase 01)

✅ 2026-12-01: setuju, pita tawaran bahasa, tanpa pindah otomatis.

**Usulan:** tidak memindahkan pengunjung otomatis. Bila bahasa browser atau negara pengunjung cocok dengan bahasa lain dari halaman yang dibuka, tampil pita kecil mengambang di bawah layar: "Lihat halaman ini dalam Bahasa Indonesia? [Ganti] [×]". Pilihan disimpan.

- Alasan: Google merayapi dari AS; pemindahan otomatis berdasarkan IP membuat Google hanya melihat satu versi dan sering membuat pengguna kesal (misalnya ekspat di Jakarta yang ingin Inggris).
- Untuk dashboard/editor (bukan halaman Google): bila belum ada cookie, bahasa awal diambil dari bahasa browser. Saat ini selalu Inggris.

## K4 — Cara menerjemahkan dan anggaran ✅ (sebelum Phase 02)

**Usulan:** skrip terjemahan AI di `tooling/` mengisi teks yang kosong, dengan glosarium per bahasa (istilah yang tidak diterjemahkan, "CV" vs "resume", gaya sapaan formal/informal) dan pemeriksaan otomatis (placeholder utuh, panjang wajar, tidak ada teks Inggris tertinggal).

- Perkiraan biaya: ±2.500 teks × 53 bahasa. Dengan model menengah (kelas Claude Sonnet / GPT-5 mini) sekitar **US$3 per bahasa, ±US$100–150 total**; dengan model murah sekitar **US$20–40 total**. Usulan: kelas 1 dengan model lebih bagus, kelas 2 dengan model murah. Uji satu bahasa dulu dan laporkan biaya sebenarnya.
- Kunci API: pemilik mengetik sendiri di `.env.local` (Claude memandu; tidak pernah di chat). Pakai penyedia yang sudah ada (AI Gateway / OpenRouter) bila memungkinkan.
- Review manusia: 💡 untuk kelas 1, pemilik boleh minta teman/penutur asli membaca halaman landing saja (±300 teks). Tidak wajib untuk rilis.

✅ 2026-12-01: pemilik setuju cara di atas dan kisaran biaya US$20–150 (kelas 1 model lebih bagus, kelas 2 model murah). Ditanyakan di awal Phase 02: penyedia/model mana yang kuncinya dimiliki pemilik. Tetap uji satu bahasa dulu dan laporkan biaya sebelum lanjut.

✅ 2026-12-02: pemilik memilih **tanpa API**: terjemahan dikerjakan agent di sesi Codex (langganan pemilik), memakai berkas kerja `i18n:export` → isi → `i18n:apply` (validasi sama). Prompt: [phase-02-codex.md](phase-02-codex.md). Skrip API (`i18n:translate`) tetap ada untuk teks baru nanti bila pemilik mau. Uji biaya satu bahasa tidak diperlukan.

Catatan K9 (💡, 2026-12-02): `ms-MY` tetap memakai "resume" di aplikasi karena terjemahan lama (±2.700 teks) sudah memakai "resume" dan kata itu umum di Malaysia. Kata kunci judul Google ("CV" atau "resume") diputuskan di Phase 03 dari data pencarian.

## K5 — Testimoni di landing page ✅ (sebelum Phase 04)

✅ 2026-12-01: pilihan 1, sembunyikan kutipan hero dan bagian testimoni sampai ada testimoni nyata.

Saat ini hero ("Rina Wulandari, ★★★★★") dan bagian testimoni (Sari, Dimas, Ayu, Bayu, Nadia, Fajar) adalah **kutipan karangan** (komentar di kode: "replace with real, attributed quotes before launch"). Membuat versi karangan per negara akan menambah masalah:

- AS (aturan FTC 2024) dan Uni Eropa melarang ulasan/testimoni palsu; dendanya besar dan bisa merusak kepercayaan bila ketahuan.
- Rating "5 dari 5" tanpa ulasan nyata juga termasuk.

Pilihan:

1. 💡 **Sembunyikan** kutipan hero dan bagian testimoni sampai ada testimoni nyata (dengan izin orangnya). Tempatnya diganti hal yang benar, misalnya jumlah pengguna/CV nyata (sudah ada datanya) atau "Dibuat di Indonesia, dipakai di N negara".
2. Tampilkan testimoni nyata saja, dalam bahasa aslinya, dengan terjemahan di bawahnya.
3. Biarkan seperti sekarang (tidak disarankan).

Orang contoh di **mockup CV/portfolio** (hero "Alex Morgan") boleh tetap fiktif karena jelas sebuah contoh, dan memang akan dibuat per negara (K6).

## K6 — Orang contoh per negara ✅

✅ 2026-12-08: pemilik memilih **satu orang per bahasa** (bukan satu per wilayah) untuk bahasa kelas 2. Nama, kota, dan nomor telepon lokal di semua 54 bahasa; perusahaan dan sekolah lokal hanya untuk bahasa kelas 1, bahasa lain memakai nama internasional. Butir kedua di bawah tidak berlaku lagi.

- Setiap bahasa kelas 1 punya **satu orang contoh** untuk mockup hero (CV ↔ portfolio): nama, kota, nama perusahaan, nomor telepon, tanggal, angka — semua fiktif dan khas negara itu (Indonesia: "Rani Pratiwi · Bandung"; Jerman: "Lena Hoffmann · München"; Brasil: "Camila Souza · São Paulo").
- Bahasa kelas 2 memakai orang contoh **regional** (Eropa Timur, Timur Tengah, Asia Selatan, Asia Timur, Afrika, Amerika Latin) atau orang contoh default bila tidak ada.
- Nama dipilih umum dan tidak milik tokoh terkenal; perusahaan dikarang dan dicek tidak bentrok dengan merek besar.
- Bahasa Arab/Ibrani/Persia: mockup ikut kanan-ke-kiri.

## K7 — Contoh template CV per bahasa 💡

- Bahasa kelas 1 mendapat contoh PDF + gambar untuk **semua template** dengan orang dari negara itu (sekarang hanya Inggris dan Indonesia, keduanya orang Indonesia).
- Versi Inggris (`en-US`) diganti orang yang netral/internasional, karena dilihat seluruh dunia; versi Indonesia tetap orang Indonesia.
- Bahasa kelas 2 memakai contoh Inggris.
- Batas ukuran: total gambar contoh tambahan tidak lebih dari ±60 MB (diperiksa di Phase 05; Cloudflare Static Assets membatasi 25 MB per berkas, bukan total).

## K8 — Mata uang 💡

Tidak menambah mata uang baru dalam rencana ini. Halaman Indonesia tetap Rupiah, lainnya USD. Yang diperbaiki: data terstruktur Google di halaman Indonesia ikut Rupiah. Mata uang lain (EUR, MYR, BRL) masuk backlog karena menyangkut Dodo dan pajak.

## K9 — "CV" atau "resume" 💡

Kata yang dipakai mengikuti pasar: `en-US` "resume"; `en-GB`, Indonesia, Melayu, dan bahasa Eropa memakai kata lokal untuk CV ("CV", "Lebenslauf", "currículo", "curriculum vitae"). Ditetapkan di glosarium tiap bahasa (Phase 02) dan dipakai di judul Google (Phase 03).

## K10 — Yang tidak diterjemahkan AI 💡

- Dokumen hukum (`docs/legal/*`, kebijakan privasi dan syarat): tetap Inggris + Indonesia. Terjemahan bahasa lain hanya dengan penerjemah/izin pemilik.
- Docs (`/docs`) dan blog: di luar rencana inti (lihat backlog).
- Isi CV milik pengguna tidak pernah disentuh.

## K11 — Analitik untuk pengunjung Eropa 💡 (Phase 01, 07)

Sekarang GA4 di Eropa/UK/Swiss berjalan **tanpa cookie** (Google memperkirakan angkanya), karena tidak ada pop-up persetujuan cookie. Dengan bahasa Eropa masuk kelas 1, pengunjung Eropa akan bertambah.

- 💡 Tetap seperti sekarang: tanpa pop-up, angka Eropa berupa perkiraan. Lebih ramah pengunjung dan aman secara hukum.
- Alternatif: pasang pop-up persetujuan (Consent Mode v2, mis. Cloudflare Zaraz atau CMP gratis) supaya angka Eropa lebih akurat. Menambah gangguan di halaman dan pekerjaan teks hukum. Masuk backlog bila pemilik mau.

## K12 — Properti Search Console per bahasa 💡 (Phase 07)

Properti domain `rezumi.app` tetap utama. 💡 Tambahkan properti awalan URL untuk tiap bahasa kelas 1 (`https://rezumi.app/id/`, `/de/`, …) supaya laporan dan email peringatan terpisah per bahasa. Gratis, verifikasi otomatis.

## K13 — Contoh tema portfolio per bahasa ✅ (Phase 08)

Ditambahkan 2026-12-10 atas permintaan pemilik: kartu tema portfolio di landing masih contoh Inggris/Indonesia dengan orang Indonesia di semua bahasa.

- 💡 Sama dengan K7: bahasa kelas 1 mendapat contoh 8 tema dengan orang dari negara itu; Inggris diganti orang internasional; bahasa kelas 2 memakai Inggris.
- 💡 Orangnya = orang contoh CV template yang sama di bahasa itu (sudah disetujui di Phase 05), jadi nama, kota, dan karier tidak dikarang ulang.
- ❓ **Foto potret.** Tema portfolio menampilkan foto. Orang CV Jerman, Melayu, Spanyol, dan Prancis sudah punya foto AI kecuali Aksara (Laras/Warta). Inggris, Inggris UK, dan Brasil tidak punya foto sama sekali (aturan CV Inggris: tanpa foto). Pilihan: (a) pemilik membuat foto AI seperti Phase 05 (22 foto, prompt di [phase-08-foto.md](phase-08-foto.md)), atau (b) tema tanpa foto untuk orang yang tidak punya foto. 💡 Usulan: (a), karena kartu tanpa foto terlihat kosong di tema Prima, Kanvas, dan Warta.
- 💡 Gambar karya dipakai ulang di semua bahasa; peta kota dibuat baru per kota (OpenFreeMap, gratis).

✅ 2026-12-10: pemilik memilih (a) dan membuat 22 foto lewat sesi Codex. Gambar karya yang khas Indonesia diganti kembaran internasional untuk bahasa lain (Claude mengusulkan, pemilik membuat lewat Codex).
