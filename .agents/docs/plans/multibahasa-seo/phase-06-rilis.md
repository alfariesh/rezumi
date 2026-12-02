# Phase 06 — Uji, Search Console, dan rilis

**Tujuan:** memastikan semuanya benar di produksi dan Google mulai mengindeks setiap bahasa.

**Perlu dari pemilik:** izin merge; izin menjalankan query cek username di produksi.

**Teknis:** `02-teknis.md` §8.

## Langkah

1. Cek bentrok username di produksi (query dari Phase 01, seizin pemilik, lewat `.agents/docs/database-vps.md`). Bila ada username sama dengan slug bahasa, berhenti dan tanya pemilik.
2. Jalankan semua tes, `pnpm build`, `pnpm check:cloudflare`, smoke test Cloudflare, Playwright spesifikasi bahasa (§8).
3. Setelah merge dan deploy: buka di produksi `/`, `/id`, `/de`, `/?locale=fr-FR` (harus 301), `/sitemap.xml`, `/sitemaps/pages.xml`; cek header dan HTML (canonical, hreflang, `lang`).
4. Rich Results Test dan validator hreflang untuk 3 bahasa.
5. Setup Google (Search Console, GA4, Bing, OpenSEO) dikerjakan di Phase 07 setelah phase ini; cukup cek di GA4 Realtime bahwa `site_language` masuk.
6. Catat di "Catatan sesi" tanggal rilis dan minta pemilik lanjut ke Phase 07.
7. Perbarui memori/dokumen: status semua phase.

## Selesai bila

- Produksi melayani semua alamat berawalan dengan benar; alamat lama dialihkan.
- Event GA4 membawa `site_language`.
