# Phase 01 — Alamat per bahasa dan tawaran bahasa

**Tujuan:** setiap bahasa punya alamat sendiri yang bisa diindeks Google (`/id`, `/de/resume-templates`), alamat lama tetap jalan, dan pengunjung ditawari bahasanya.

**Perlu dari pemilik:** jawaban K1, K2, K3 di `00-keputusan.md`.

**Teknis:** `02-teknis.md` §2, §3, §4 (bagian dasar).

## Langkah

1. Baca docs TanStack Router dari paket terpasang (`apps/web/node_modules/@tanstack/react-router`) tentang optional path params; putuskan `{-$locale}` atau route terpisah. Catat pilihan di `02-teknis.md`.
2. `packages/utils/src/locale.ts`: `localeSlug`, `localeFromSlug`, `primaryLocales` (K2), `indexedLocales` (mulai `en-US`, `id-ID`; `id-ID` dilengkapi 136 teksnya di Phase 02 — bila Phase 02 belum selesai, `id-ID` tetap masuk karena kekurangannya bukan di halaman publik; buktikan dengan tes), `getLocaleAlternates` baru, `localizedUrl` berawalan. Tes unit.
3. Cek bentrok username (§3): slug berhubung vs pola nama tamu; tambahkan semua slug ke daftar username terlarang. Tulis query cek produksi untuk pemilik/Phase 06, jangan jalankan ke produksi tanpa izin.
4. Server `apps/server/src/static/web.ts`: layani alamat berawalan, canonical/hreflang/`og:locale:alternate`, 301 dari `?locale=`, 302 dari `/` + cookie, `noindex` untuk locale di luar `indexedLocales`, set cookie, hapus `Vary: Cookie` untuk alamat berawalan. Perbarui `web.test.ts`.
5. Sitemap `apps/server/src/static/seo.ts`: satu `<url>` per locale terindeks per halaman. Perbarui `seo.test.ts`.
6. JSON-LD: `inLanguage`, `url` berawalan, harga + mata uang dari `currencyForLocale`/`PLANS` (IDR untuk `id`).
7. Web: `getLocale()` urutan baru (slug → `?locale=` → cookie → bahasa browser → `en-US`); route pemasaran dengan segmen bahasa; helper `localizedPath` untuk semua tautan halaman publik; pemilih bahasa halaman publik pindah alamat, urutan kelas 1 dulu, nama bahasa dalam bahasanya sendiri.
8. Prerender: `initialEntries` berawalan; build lalu periksa `dist-prerender/home/de-DE.html` (tautan internal berawalan).
9. Pita tawaran bahasa (§3): komponen klien mengambang di bawah, cookie `locale-suggest`, teks dari berkas kecil per bahasa terindeks (sementara isi manual untuk `id-ID`; Phase 02 membuat skripnya). String UI baru lewat Lingui + `pnpm lingui:extract` + terjemahan `id-ID`.
10. Google Analytics (`02-teknis.md` §9): `page_location` memakai awalan bahasa yang sebenarnya (bukan pola route `{-$locale}`), parameter `site_language` di setiap event, sama di blog. Tes `apps/web/src/libs/analytics.test.ts`.
11. Periksa dengan mata: `/`, `/id`, `/de`, `/ar` (kanan-ke-kiri, `noindex`), `/id/resume-templates`, `/id/ats-checker`; desktop + ponsel, terang + gelap. Pita muncul dengan bahasa browser Indonesia, hilang setelah ×.
12. Cek: tes server + web + utils, `pnpm --filter web typecheck`, `pnpm build`, `pnpm check:cloudflare`, lint/format.

## Selesai bila

- `/id` dan `/id/resume-templates` menampilkan halaman Indonesia dengan canonical berawalan, tanpa cookie.
- `?locale=id-ID` → 301 ke `/id`. `/` + cookie `de-DE` → 302 ke `/de`.
- Sitemap memuat `/` dan `/id` (dan hanya locale terindeks).
- Tidak ada tautan internal tanpa awalan di halaman berawalan (tes).
- CV publik dan portfolio tetap bisa dibuka (tes route `/<username>` dan `/<username>/<slug>`).
