# Phase 07 — Google Analytics, Search Console, dan alat lain per bahasa

**Tujuan:** pemilik bisa melihat **per bahasa/negara**: berapa orang datang dari Google, kata kunci apa, berapa yang daftar dan membayar. Semua alat (Google Analytics 4, Search Console, Bing, OpenSEO) tahu tentang alamat bahasa baru.

**Perlu dari pemilik:** ±30 menit di Chrome (Google dan Cloudflare sudah login), dipandu Claude langkah demi langkah. Tidak ada biaya.

**Teknis:** `02-teknis.md` §9. Kode pelacakan bahasa sudah masuk di Phase 01; phase ini menyetel dashboard dan alat. Dikerjakan **setelah Phase 06 (rilis)**, lalu sekali lagi 2–4 minggu kemudian untuk laporan pertama.

## Yang sudah ada (jangan dibuat ulang)

- Search Console: properti domain `rezumi.app` (mencakup blog), terverifikasi lewat DNS Cloudflare, terhubung ke GA4.
- GA4: properti **Rezumi**, stream "Rezumi web + blog", ID `G-MWSWTR7JB1`. Event `sign_up`, `begin_checkout`, `purchase`.
- Bing Webmaster Tools: `rezumi.app` (impor dari Search Console) dan `blog.rezumi.app`.
- OpenSEO (Every App) membaca Search Console + GA4. Token Google di sana kedaluwarsa tiap 7 hari (mode Testing): bila OpenSEO gagal membaca, pemilik perlu login ulang.

## Langkah

### A. Google Analytics 4 (pemilik klik, Claude memandu)

1. Pastikan event dari Phase 01 sudah masuk: GA4 → Reports → Realtime, buka `rezumi.app/id` dan `/de` di tab lain, lihat parameter `site_language` muncul.
2. Admin → Custom definitions → **Create custom dimension**: nama "Site language", cakupan Event, parameter `site_language`. (Dimensi bawaan "Language" adalah bahasa browser, bukan bahasa halaman. Keduanya berguna.)
3. Admin → Events: pastikan `sign_up` sudah ditandai **key event** (catatan lama: bintangi setelah event pertama masuk).
4. Buat laporan tersimpan (Explore → Free form) "Per bahasa": baris = Site language, Country; kolom = Sessions, Key events (`sign_up`, `purchase`), Total revenue. Filter: halaman pemasaran.
5. Buat Audience/Comparison "Pengunjung Indonesia" dan "Pengunjung Eropa" bila pemilik ingin memantau pasar tertentu.
6. Opsional: Looker Studio dashboard satu halaman (GA4 + Search Console) per bahasa, dibagikan ke email pemilik.

### B. Google Search Console

1. Sitemaps → kirim ulang `https://rezumi.app/sitemap.xml` (sekarang memuat semua alamat bahasa).
2. URL Inspection → "Request indexing" untuk halaman utama tiap bahasa kelas 1 (`/id`, `/de`, `/es`, `/pt-br`, `/fr`, `/ms`, `/en-gb`) dan galeri template-nya.
3. 💡 Tambah **properti awalan URL** untuk tiap bahasa kelas 1 (`https://rezumi.app/id/`, `https://rezumi.app/de/`, …). Verifikasi otomatis karena properti domain sudah terverifikasi. Gunanya: laporan dan email peringatan terpisah per bahasa, lebih mudah dibaca. (Properti domain tetap yang utama.)
4. Performance → filter Page "berisi `/de/`" → simpan sebagai perbandingan; lakukan untuk tiap bahasa kelas 1.
5. Catatan: laporan "International Targeting" sudah dihapus Google (2022). Kesalahan hreflang diperiksa dengan crawl OpenSEO atau validator luar (langkah D), bukan di Search Console.

### C. Bing dan mesin pencari lain

1. Bing Webmaster Tools: kirim ulang sitemap `rezumi.app`; aktifkan IndexNow bila tersedia di Cloudflare (Cloudflare → Caching → Crawler Hints) supaya Bing/Yandex cepat tahu halaman baru.
2. Mesin pencari lokal hanya bila bahasanya masuk kelas 1 (lihat backlog): Naver (Korea), Yandex (Rusia/Asia Tengah), Baidu (Tiongkok, butuh ICP — tidak disarankan), Seznam (Ceko).

### D. OpenSEO dan pemeriksaan teknis (Claude)

1. Cek token OpenSEO masih berlaku; bila tidak, minta pemilik login ulang.
2. Jalankan audit/crawl OpenSEO untuk `rezumi.app`: hreflang timbal-balik, canonical, judul duplikat antar bahasa (dulu ada 49 judul duplikat), halaman `noindex` yang tidak sengaja.
3. Rich Results Test untuk landing 3 bahasa (JSON-LD `SoftwareApplication`, `FAQPage`).
4. PageSpeed Insights untuk `/id` dan `/de` di ponsel (alamat baru tidak boleh lebih lambat).

### E. Laporan pertama (sesi 2–4 minggu setelah rilis)

Prompt pemilik: `Buat laporan SEO per bahasa, ikuti Phase 07 langkah E dari .agents/docs/plans/multibahasa-seo/README.md`.

1. Lewat OpenSEO/treg: klik, tayangan, posisi rata-rata, kata kunci teratas per bahasa (Search Console); sesi, `sign_up`, `purchase` per Site language (GA4).
2. Bandingkan dengan kata kunci target Phase 03.
3. Tulis ringkasan berbahasa awam + 3 saran perbaikan di "Catatan sesi" README, dan sarankan bahasa kelas 2 mana yang layak naik ke kelas 1.

## Selesai bila

- GA4 menampilkan data per "Site language"; `sign_up` dan `purchase` terhitung per bahasa.
- Sitemap baru diterima Search Console dan Bing tanpa error; halaman utama tiap bahasa kelas 1 sudah diminta diindeks.
- Audit hreflang/canonical bersih.
- Laporan pertama terjadwal (pemilik tahu prompt-nya).
