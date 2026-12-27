# Rancangan teknis (untuk agent)

Path dari eksplorasi 2026-12-01. Cek ulang dengan graph + grep sebelum mengandalkannya.

## 1. Kondisi sekarang

| Bagian            | Lokasi                                                                                                                               | Catatan                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Daftar bahasa     | `packages/utils/src/locale.ts` (`localeSchema`, 55 termasuk pseudo `zu-ZA`)                                                          | `localizedUrl()` membuat `?locale=`; `getLocaleAlternates()` membuat hreflang untuk semua bahasa tanpa melihat kelengkapan.                                     |
| Bahasa di app     | `apps/web/src/libs/locale.ts` `getLocale()`                                                                                          | Urutan: `?locale=` → cookie `locale` → `en-US`. Tidak membaca bahasa browser. `changeLocale()` set cookie + reload.                                             |
| Katalog           | `apps/web/locales/*.po`, `apps/web/lingui.config.ts`                                                                                 | 5.159 msgid. `id-ID` kosong 136; 52 bahasa lain kosong 2.468 masing-masing; `zu-ZA` pseudo.                                                                     |
| Prerender         | `apps/web/src/features/homepage/prerender.tsx`, `prerenderPages()` di `apps/web/vite.config.ts`                                      | Halaman `home`, `resume-templates`, `ats-checker` × semua locale → `dist-prerender/<page>/<locale>.html`. Router memory history memakai `page.path`.            |
| Server HTML + SEO | `apps/server/src/static/web.ts` (`getPageLocale`, `createPageSeoMarkup`, `handleWebApp`)                                             | Bahasa dari `?locale=` lalu cookie; canonical = alamat polos kecuali `?locale=`; `Vary: Cookie`. JSON-LD offers selalu `USD`.                                   |
| Sitemap/robots    | `apps/server/src/static/seo.ts` (`sitemapPaths`)                                                                                     | Tiga halaman pemasaran + hreflang semua bahasa.                                                                                                                 |
| Judul/deskripsi   | `apps/web/src/libs/seo.ts` (`getHomepageMeta`, `getAtsCheckerMeta`, `getTemplatesMeta`)                                              | Dipakai prerender dan route.                                                                                                                                    |
| Harga landing     | `apps/web/src/features/homepage/plans.ts` (`currencyForLocale`)                                                                      | `id` → IDR, lainnya USD.                                                                                                                                        |
| Negara pengunjung | Header `cf-ipcountry`, dipakai di `packages/api/src/features/billing/router.ts`                                                      | Bisa dipakai lagi; jangan membuat HTML halaman publik bervariasi per negara (cache).                                                                            |
| Mockup hero       | `apps/web/src/features/homepage/resume.tsx` (`HeroResume`, `HeroPortfolio`)                                                          | Nama "Alex Morgan", "AM", `rezumi.app/alex`, perusahaan "Lumen Labs", "Parcel & Co." tertulis langsung; kota di dalam teks Lingui "Product Designer · Jakarta". |
| Testimoni         | `apps/web/src/features/homepage/testimonials.tsx` (`getQuotes`), `hero.tsx` (`HeroTestimonial`)                                      | Karangan; lihat K5.                                                                                                                                             |
| Contoh template   | `tooling/templates/personas/*.ts` (`Persona`, `Text = string \| [en, id]`), output `apps/web/public/templates/{pdf,jpg,thumb}/[id/]` | `templateSample()` di `apps/web/src/dialogs/resume/template/data.ts` hanya mengenal folder `id/`. Satu set bahasa ±6,7 MB (pdf 2,5 + jpg 2 + thumb 2,2).        |
| Judul bagian PDF  | `packages/pdf/src/section-title-catalog.json` (per locale), `pnpm pdf:translations`                                                  | Ikut diperiksa kelengkapannya di Phase 02.                                                                                                                      |
| Blog              | `apps/blog/src/i18n/config.ts`                                                                                                       | `en` polos + `/id/`. Pola awalan yang sama dipakai di sini.                                                                                                     |

## 2. Konfigurasi bahasa (Phase 01)

Tambahkan di `packages/utils/src/locale.ts` (runtime-netral, dipakai server dan web):

```ts
/** URL prefix per locale: language only, region kept where one language has two catalogs. */
export function localeSlug(locale: Locale): string; // "id-ID" → "id", "pt-BR" → "pt-br", "en-GB" → "en-gb", "en-US" → ""
export function localeFromSlug(slug: string): Locale | null;
/** Kelas 1 (K2), urutan tampil di pemilih bahasa. */
export const primaryLocales: readonly Locale[];
/** Bahasa yang didaftarkan ke Google: hanya yang teks halaman publiknya lengkap (dijaga tes Phase 02). */
export const indexedLocales: readonly Locale[];
```

- Aturan slug: ambil kode bahasa; tambahkan wilayah bila kode bahasa dipakai lebih dari satu locale (`en`, `pt`, `zh`). `sr-SP` → `sr`. `en-US` → kosong (tanpa awalan).
- `indexedLocales` diisi tangan (mulai: `en-US`, `id-ID`; Phase 02 menambah setelah lengkap). Tes Phase 02 gagal bila ada locale di daftar ini yang teks publiknya belum lengkap.
- `getLocaleAlternates(path)` diubah: hanya `indexedLocales`, href berawalan slug, nilai `hreflang` = BCP 47 pendek (`id`, `de`, `pt-BR`, `en-GB`, `en` untuk `en-US`), plus `x-default` → alamat polos.
- `localizedUrl()` dipertahankan untuk kompatibilitas, tetapi membuat alamat berawalan.

## 3. Routing (Phase 01)

### Server (`apps/server/src/static/web.ts`)

- Kenali `/<slug>` dan `/<slug>/<page>` untuk halaman yang di-prerender (`/`, `/resume-templates`, `/ats-checker`). Kirim `dist-prerender/<page>/<locale>.html`.
- Canonical = alamat berawalan itu sendiri. `og:locale` + `og:locale:alternate` untuk `indexedLocales`.
- Alamat berawalan **tidak** bergantung cookie → hapus `Vary: Cookie` untuk alamat itu (lebih ramah cache). Alamat polos `/` tetap Inggris untuk tamu tanpa cookie; dengan cookie bahasa lain, server mengirim **302** ke alamat berawalan (bukan isi berbeda di alamat yang sama).
  - Bot (tanpa cookie) selalu mendapat Inggris di `/`. Ini disengaja.
- `?locale=xx-XX` → **301** ke alamat berawalan (parameter lain dipertahankan).
- Locale yang tidak ada di `indexedLocales` tetap dilayani di alamat berawalan, tetapi diberi `<meta name="robots" content="noindex, follow">` dan tidak masuk hreflang/sitemap.
- Set cookie `locale` saat melayani alamat berawalan (supaya daftar → dashboard ikut bahasa itu).

**Bentrok alamat:** CV publik `/$username/$slug` dan portfolio `/<username>`. Username minimal 3 karakter dan tanpa tanda hubung untuk akun biasa (`packages/utils/src/string.ts`), jadi slug 2 huruf (`id`, `de`) aman; slug berhubung (`pt-br`, `zh-cn`, `en-gb`) **harus dicek** terhadap pola nama tamu (guest) dan daftar username terlarang. Tambahkan semua slug ke daftar username yang tidak boleh dipakai. Sebelum rilis: query produksi (seizin pemilik, lewat `.agents/docs/database-vps.md`) apakah ada username yang sama dengan slug mana pun.

### Web (`apps/web`)

- `getLocale()` (`apps/web/src/libs/locale.ts`): urutan baru = slug di path → `?locale=` (lama) → cookie → **bahasa browser** (`navigator.languages`, cocokkan ke `localeSchema`, K3) → `en-US`.
- Route pemasaran di `apps/web/src/routes/_home/`: tambahkan segmen bahasa opsional. Cek dulu versi TanStack Router terpasang (`^1.170`) mendukung optional path param `{-$locale}` (baca docs paket terpasang); bila ya, pakai itu, bila tidak, route file terpisah `routes/_home/$locale/…` yang memakai komponen yang sama. Jangan edit `routeTree.gen.ts`.
- Semua `Link`/`href` di halaman pemasaran (header, footer, CTA, kartu template, FAQ) memakai helper `localizedPath(path, locale)`; tes memastikan halaman `/de` tidak punya tautan internal tanpa `/de` ke halaman pemasaran lain.
- Pemilih bahasa halaman publik → navigasi ke alamat berawalan; di dashboard tetap `changeLocale()`.
- Nama bahasa di pemilih: `new Intl.DisplayNames([locale], { type: "language" }).of(locale)` (nama dalam bahasanya sendiri) + nama dalam bahasa aktif sebagai teks kedua.
- Prerender: `renderPage()` memakai `initialEntries: [localizedPath(page.path, locale)]` supaya tautan yang dirender berawalan.

### Pita tawaran bahasa (K3)

- Sepenuhnya di klien setelah hydrate, **mengambang di bawah layar** (bukan mendorong header → tidak ada layout shift/CLS).
- Muncul bila: halaman polos (tanpa slug), tidak ada cookie `locale` dan cookie `locale-suggest=dismissed`, dan `navigator.languages` cocok dengan locale di `indexedLocales` selain `en-US`.
- Teks pita dalam bahasa tujuan: perlu katalog bahasa itu. Agar tidak memuat seluruh `.po` bahasa lain, buat berkas kecil `apps/web/src/features/locale-suggest/messages.ts` berisi 3 teks per `indexedLocale` (dihasilkan skrip Phase 02 dari `.po`).
- Tidak memakai negara (IP) untuk HTML; boleh tidak sama sekali. `navigator.languages` sudah cukup.

## 4. SEO per halaman (Phase 01 dasar, Phase 03 isi)

- `createPageSeoMarkup()` (server): canonical berawalan, hreflang dari `getLocaleAlternates`, `og:locale`, `og:locale:alternate`, `og:image` per locale bila ada (`/opengraph/<slug>/banner.jpg`, fallback ke yang sekarang).
- Sitemap (`apps/server/src/static/seo.ts`): `sitemapPaths` × `indexedLocales` sebagai `<url>` terpisah, masing-masing dengan `xhtml:link` alternates lengkap.
- JSON-LD (`homepageStructuredData`, `atsCheckerStructuredData`): `inLanguage` sesuai locale, `priceCurrency`/`price` dari `currencyForLocale` + `PLANS` (IDR untuk `id`), `url` berawalan. FAQ (`apps/web/src/features/homepage/faq.tsx`): bila belum ada `FAQPage` JSON-LD, tambahkan per locale.
- Judul/deskripsi (Phase 03): `apps/web/src/libs/seo.ts` tetap memakai `t`, tetapi isi Inggrisnya diberi komentar untuk penerjemah (`/* i18n: SEO title, max 60 chars; use the market's word for CV */`) dan terjemahan kelas 1 ditulis tangan per kata kunci (bukan dari skrip AI biasa). Tes panjang: judul ≤ 60 karakter, deskripsi ≤ 155 karakter untuk setiap `indexedLocale`.
- Gambar OG per locale (Phase 03): skrip di `tooling/` membuat `apps/web/public/opengraph/<slug>/banner.jpg` (1200×630) dari templat HTML + teks terjemahan, untuk kelas 1.

## 5. Mesin terjemahan (Phase 02)

Paket `tooling/` (`@rezumi/tooling`), folder `tooling/i18n/`:

```text
tooling/i18n/
  translate.ts      # isi msgstr kosong
  check.ts          # laporan kelengkapan + validasi
  glossary/
    _shared.json    # tidak diterjemahkan: Rezumi, ATS, Plus, Pro AI, PDF, DOCX, Markdown, LinkedIn, QRIS, ...
    de-DE.json      # { "resume": "Lebenslauf", "cover letter": "Anschreiben", "tone": "du|Sie", "notes": "..." }
    ...
```

- Perintah: `pnpm --filter @rezumi/tooling i18n:translate --locale de-DE [--missing] [--model <id>] [--dry-run]`, `--locale all`, `--tier 1|2`; `pnpm --filter @rezumi/tooling i18n:check`.
- Baca/tulis `.po` dengan parser yang sama dengan Lingui (`@lingui/format-po` / `pofile`); pertahankan urutan dan komentar. Setelah menulis, jalankan `pnpm lingui:extract` lalu pastikan diff hanya di `msgstr`.
- Batch 40–80 teks per panggilan dengan konteks: path sumber (`#:`), komentar pengembang (`#.`), teks Inggris, glosarium bahasa itu, contoh 10 terjemahan yang sudah ada di bahasa itu (supaya gaya konsisten dengan terjemahan lama dari upstream).
- API: OpenAI-compatible, env khusus tooling (bukan env server, tidak masuk `packages/env`): `I18N_TRANSLATE_BASE_URL`, `I18N_TRANSLATE_API_KEY`, `I18N_TRANSLATE_MODEL`, dibaca dari `.env.local` lewat dotenvx. Tambahkan contoh kosong ke `.env.example` dengan komentar.
- Validasi wajib sebelum menulis (gagal → teks dilewati dan dilaporkan, tidak ditulis):
  1. Placeholder sama persis: `{0}`, `{name}`, `<0>…</0>`, `#` dalam plural.
  2. Sintaks ICU plural/select valid dan kategori plural sesuai bahasa (`Intl.PluralRules(locale).resolvedOptions().pluralCategories`).
  3. Tidak identik dengan Inggris kecuali ada di allowlist glosarium atau hanya berisi merek/angka.
  4. Panjang ≤ 2,5× teks Inggris (kecuali teks < 10 karakter).
  5. Skrip tulisan sesuai (mis. `ja-JP` mengandung kana/kanji, `ar-SA` huruf Arab).
- Tanda asal: simpan daftar msgid yang diterjemahkan AI dan belum direview di `tooling/i18n/ai-translated/<locale>.json` (Lingui bisa membuang komentar penerjemah saat extract; cek dulu, pakai berkas samping bila perlu). Review manusia menghapus entri dari daftar.
- Tes kelengkapan: `apps/web/src/libs/locale-coverage.test.ts` membaca `.po`:
  - setiap locale di `indexedLocales`: semua msgid yang dirujuk dari halaman publik (`src/features/homepage`, `src/features/templates`, `src/features/ats-checker`, `src/routes/_home`, `src/libs/seo.ts`, `src/features/auth`, `src/features/onboarding`, pemilih bahasa, pita tawaran) tidak kosong;
  - setiap `primaryLocales`: 100% semua msgid.
- Perbarui `CLAUDE.md` (bagian Development workflow, kalimat Lingui) menjadi: setelah `pnpm lingui:extract`, jalankan `i18n:translate --missing --tier 1` (dan tier 2 bila kunci tersedia); tes kelengkapan menjaga kelas 1.
- Juga periksa: `packages/pdf/src/section-title-catalog.json` (judul bagian CV per locale) dan templat email di `packages/email/src/templates` (bahasa apa yang didukung, dari mana locale-nya). Isi yang kosong untuk kelas 1.
- App mobile punya katalog sendiri? Cek `apps/mobile`; bila memakai katalog berbeda, catat di rencana mobile, jangan diubah di sini.

## 6. Orang contoh per negara (Phase 04)

Berkas baru `apps/web/src/features/homepage/sample-people.ts`:

```ts
type SamplePerson = {
  name: string; // "Lena Hoffmann"
  initials: string; // "LH"
  handle: string; // "lena" → rezumi.app/lena
  city: string; // "München" (nama lokal)
  companies: [current: string, previous: string];
};
export function samplePersonFor(locale: Locale): SamplePerson; // locale → negara → wilayah → default
```

- Data, bukan terjemahan: nama/kota/perusahaan tidak lewat Lingui (penerjemah tidak boleh mengganti nama). Kalimat yang memuat kota diubah jadi teks Lingui berparameter "Product Designer · {city}".
- Peta wilayah untuk kelas 2: Eropa Barat, Eropa Timur, Nordik, Timur Tengah, Asia Selatan, Asia Tenggara, Asia Timur, Afrika, Amerika Latin, default (internasional). Bahasa kelas 1 punya orangnya sendiri.
- Tes: setiap locale mendapat orang; tidak ada nama kosong; inisial cocok dengan nama; `handle` huruf kecil ASCII.
- Prerender otomatis benar karena `i18n.locale` sudah aktif saat render.
- Testimoni sesuai K5. Bila disembunyikan: hapus bagian dari `page.tsx` dan `HeroTestimonial` di balik satu konstanta, sisakan kode supaya mudah dinyalakan saat ada testimoni nyata (`testimonials` sebagai data `{ name, role, quote, locale, consent: true }`).
- Mockup portfolio (`apps/web/src/features/homepage/portfolio.tsx`, `theme-preview.tsx`, `apps/web/public/portfolio-themes/sample`): cek isinya; bila ada nama orang tertulis, ikutkan ke data yang sama atau catat di backlog bila isinya HTML statis besar.

## 7. Contoh template per bahasa (Phase 05)

- `tooling/templates/personas/persona.ts`: tipe `Text = string | [en, id]` diganti per bahasa, dan **orangnya berbeda per bahasa** (bukan terjemahan orang yang sama). Struktur usulan:

  ```text
  tooling/templates/personas/
    persona.ts            # tipe: teks satu bahasa
    id/<template>.ts      # orang Indonesia (isi bahasa Indonesia dari persona sekarang)
    en/<template>.ts      # orang internasional (baru)
    de/<template>.ts      # orang Jerman (baru)
    ...
    index.ts              # personasFor(lang)
  ```

  Pertahankan bidang/karier tiap template (Aksara tetap editor majalah) supaya galeri tetap beragam; ganti nama, kota, perusahaan, sekolah, telepon (format negara), tanggal, angka, mata uang di prestasi.

- Generator: `pnpm --filter @rezumi/tooling templates:previews <name>` (lihat `apps/web/DESIGN.md` → Template previews) diperluas dengan `--lang <slug>`; output `apps/web/public/templates/{pdf,jpg,thumb}/<slug>/`. Inggris tetap di folder akar (alamat lama tidak berubah).
- `templateSample(id, locale)`: pilih folder dari daftar `templateSampleLanguages` (ekspor dari data yang sama), fallback akar (Inggris).
- Font: bahasa dengan aksara non-Latin (bila kelas 1 nanti menambah `ja`, `ar`) harus dirender dengan fallback font yang benar (`getLocaleScript`).
- Foto: persona baru boleh tanpa foto, atau foto Unsplash dengan sumber dicatat di `.agents/docs/template-showcase-sources.json` (aturan sekarang).
- Ukuran: ±6,7 MB per bahasa; 8 bahasa kelas 1 ≈ +40 MB di `apps/web/public`. Cek batas Cloudflare Static Assets (jumlah berkas dan 25 MB per berkas) di `wrangler.jsonc` / docs Wrangler.
- `docs/images/templates` tetap Inggris.

## 8. Uji dan rilis (Phase 06)

- Tes unit: slug ↔ locale, alternates, sitemap, redirect `?locale=` 301, redirect `/` + cookie 302, `noindex` untuk locale belum lengkap, kelengkapan katalog, orang contoh.
- `pnpm build` lalu periksa `dist-prerender/home/de-DE.html`: `lang="de-DE"`, judul Jerman, tautan internal berawalan `/de`.
- `pnpm check:cloudflare`; `tooling/cloudflare/smoke.mjs` bila menyentuh routing Worker.
- Playwright (`tests/e2e/specs`): buka `/de`, pindah bahasa lewat pemilih, daftar → dashboard dalam bahasa itu; pita tawaran muncul dengan `Accept-Language: id` dan hilang setelah ×.
- Setelah deploy: setup Google dan alat lain di Phase 07 (§9).

## 9. Google Analytics dan alat Google (Phase 01 kode, Phase 07 setup)

Setup yang sudah ada: memori/catatan PR alfariesh/rezumi#105 (GA4 `G-MWSWTR7JB1` lewat env `GOOGLE_ANALYTICS_ID` di `wrangler.jsonc`, tag disisipkan `analyticsTag()` di `apps/server/src/static/web.ts`; blog memasang ID sendiri di `apps/blog/src/lib/site.ts` + `apps/blog/src/layouts/BaseLayout.astro`; Search Console properti domain; Bing; OpenSEO).

### Masalah yang muncul karena alamat baru

`analyticsLocation()` di `apps/web/src/libs/analytics.ts` mengirim **pola route** (bukan path asli) supaya id CV/username tidak bocor. Dengan segmen bahasa opsional, pola menjadi `/{-$locale}/resume-templates` → bahasa hilang dari laporan, dan semua bahasa tercampur.

### Perubahan kode (Phase 01)

- `analyticsLocation()`: ganti parameter bahasa di pola dengan **slug sebenarnya** (`/de/resume-templates`; Inggris tanpa awalan). Slug bahasa bukan data pribadi; parameter lain tetap disembunyikan. Tes di `analytics.test.ts`.
- Parameter event `site_language` (locale aktif, mis. `de-DE`) di semua event: set sekali lewat `gtag("set", { site_language })` setelah locale diketahui dan setiap kali berubah, sehingga `page_view`, `sign_up`, `begin_checkout`, `purchase` membawanya. Untuk halaman prerender, server boleh menambahkannya di `config` tag (`analyticsTag(id, locale)`).
- Blog: `site_language` = `en`/`id` dengan cara yang sama di `BaseLayout.astro`.
- Persetujuan (consent) tetap seperti sekarang: tanpa iklan, analitik tanpa cookie di EEA/UK/CH (K11).
- Tidak ada GA di portfolio/domain kustom (aturan lama).

### Setup di luar kode (Phase 07, dikerjakan pemilik dengan panduan)

- GA4: custom dimension event-scoped "Site language" (`site_language`); laporan Explore "Per bahasa"; `sign_up` key event.
- Search Console: kirim ulang sitemap; Request indexing halaman utama tiap bahasa kelas 1; properti awalan URL per bahasa kelas 1 (opsional, K12). Laporan International Targeting sudah dihapus Google, jadi hreflang dicek lewat crawl OpenSEO.
- Bing: kirim ulang sitemap; Crawler Hints/IndexNow di Cloudflare.
- OpenSEO: token Google kedaluwarsa 7 hari (OAuth mode Testing) → pastikan login ulang sebelum audit/laporan.

## 10. Hasil Phase 01 (2026-12-02)

Yang dipakai dan bedanya dari rancangan §2–§4, §9:

- **Routing web: `rewrite` router, bukan `{-$locale}`.** TanStack Router terpasang (react-router 1.170, router-core 1.171) mendukung optional path param dan `rewrite` (input/output). Dipilih `rewrite` (`localeRewrite()` di `apps/web/src/libs/locale.ts`, dipasang di `router.tsx` dan di router prerender): input membuang awalan bahasa sebelum route dicocokkan, output menambah awalan bahasa halaman ke setiap tautan/navigasi ke `/`, `/resume-templates`, `/ats-checker`. Hasilnya tidak ada route yang dipindah, `routeTree.gen.ts` tetap, dan semua `<Link to="/resume-templates">` (header, footer, CTA, FAQ, galeri) otomatis berawalan tanpa diubah satu per satu. `localizedPath()` tetap ada untuk `href` mentah (daftar bahasa di footer).
- **Helper di `packages/utils/src/locale.ts`:** `localeSlug`, `localeFromSlug`, `localeSlugs`, `hreflangFor`, `primaryLocales`, `indexedLocales` (`en-US`, `id-ID`), `isIndexedLocale`, `localizedPagePaths`, `isLocalizedPagePath`, `localizedPath`, `splitLocalePath`, `matchLocale` (bahasa browser → locale; bahasa sama → locale kelas 1 dulu), `localizedUrl` (sekarang berawalan, membuang `?locale=`), `getLocaleAlternates` (hanya `indexedLocales`).
- **Slug terlarang jadi username:** `localeSlugs` masuk `RESERVED_SEGMENTS` (`packages/utils/src/app-paths.ts`, diimpor lewat `@rezumi/utils/locale` karena `vite.config.ts` memuat berkas ini lewat Node tanpa bundler). Otomatis ikut `RESERVED_PROFILE_SEGMENTS`, `isAppPathUsername` (daftar/ganti username ditolak), `isPublicResumePath`/`isProfilePath`, dan proxy dev. Username akun biasa minimal 3 huruf; nama tamu `guest-<12>` tidak bisa sama dengan slug mana pun.
- **Server (`apps/server/src/static/web.ts`):** `marketingRedirect()` → 301 untuk `?locale=` (semua halaman pemasaran, polos atau berawalan; parameter lain tetap) dan `/id/` → `/id`; 302 + `Vary: Cookie` + `no-store` dari alamat polos (ketiga halaman, bukan hanya `/`) bila cookie berisi bahasa lain. Alamat berawalan: tanpa `Vary`, canonical = alamat itu sendiri, hreflang + `og:locale:alternate` hanya untuk `indexedLocales`. Bahasa di luar `indexedLocales`: meta `noindex, follow` **dan** header `X-Robots-Tag` (skrip app menghapus meta robots saat start, `apps/web/src/main.tsx`). `/de/dashboard`, `/en`, `/zu` → 404. JSON-LD: `inLanguage`, `url` berawalan, harga dari `PLANS` + `currencyForLocale` (dipindah ke `@rezumi/schema/billing`; IDR: Plus `29000`, Pro AI `59000`, "30-day pass paid by QRIS, final price").
- **Cookie diset di klien, bukan server.** `getLocale()` menyimpan cookie `locale` (1 tahun, `SameSite=Lax`) saat halaman berawalan dimuat. `Set-Cookie` dari server membuat Cloudflare tidak menyimpan halaman di cache, padahal alamat berawalan sengaja dibuat bebas cookie.
- **`getLocale()`**: slug → `?locale=` → cookie → bahasa browser (kecuali di halaman pemasaran polos, yang tetap Inggris seperti yang dikirim server) → `en-US`. `changeLocale()` di halaman pemasaran pindah ke alamat berawalan; di tempat lain tetap reload.
- **Pemilih bahasa** (`features/locale/locale-options.tsx`, dipakai header publik dan pengaturan): kelas 1 dulu, garis, lalu lainnya urut nama asli; nama asli (`Intl.DisplayNames`, dengan pengganti "English", "English (UK)", "Bahasa Indonesia", "Bahasa Melayu") + nama dalam bahasa aktif. `Combobox` mendapat `separatorAfter` dan `popoverClassName`.
- **Pita tawaran** (`features/locale-suggest/`): dipasang di layout `_home`; dihitung saat render di klien (`useIsClient`), jadi tidak ada beda hydrate. Bahasa dipilih dengan `matchLocale(navigator.languages)` atas semua bahasa, lalu ditawarkan hanya bila locale itu ada di `indexedLocales` (pengguna yang lebih suka Inggris tidak ditawari). Teks di `messages.ts`, ditulis tangan untuk `id-ID`; Phase 02 membuat skripnya.
- **GA:** `analyticsLocation(origin, routeId, search, pathname)` memakai awalan bahasa dari alamat asli; `gtag("set", { site_language })` sekali per muat halaman; tag server menaruh `site_language` di `config` untuk halaman prerender. Blog: `site_language` = `en`/`id` di `BaseLayout.astro`.
- **`id-ID` di `indexedLocales`:** ternyata 10 teks publik masih kosong (galeri template, login/daftar/lupa sandi, ATS checker, footer). Diisi tangan di Phase 01. `apps/web/src/libs/locale-coverage.test.ts` sekarang memeriksa setiap locale di `indexedLocales` (Phase 02 menambah aturan 100% untuk kelas 1).
- **Belum diubah:** tautan blog ke app masih `?locale=id-ID` (`apps/blog/src/lib/app-links.ts`, ada perubahan pemilik yang belum di-commit di berkas itu); server mengalihkannya 301 ke `/id`, ganti saat berkas itu bebas. `og:image` per locale (§4) menunggu Phase 03.

### Cek username sebelum rilis (Phase 06, seizin pemilik)

Jalankan lewat tunnel di `.agents/docs/database-vps.md`, hanya baca:

```sql
SELECT id, username, created_at FROM "user"
WHERE lower(username) = ANY (ARRAY['af','am','ar','az','bg','bn','ca','cs','da','de','el','en-gb','es','fa','fi','fr','he','hi','hu','id','it','ja','km','kn','ko','lt','lv','ml','mr','ms','ne','nl','no','or','pl','pt-br','pt-pt','ro','ru','sk','sl','sq','sr','sv','ta','te','th','tr','uk','uz','vi','zh-cn','zh-tw']);
```

Hasil kosong = aman. Bila ada, CV/portfolio akun itu di `/<slug>` tertutup oleh halaman bahasa: hubungi pemiliknya untuk ganti username sebelum rilis.

## 11. Hasil Phase 02 sesi 1 (2026-12-02)

- **Folder `tooling/i18n/`:** `po.ts` (baca/tulis `.po` dengan `@lingui/format-po`, opsi sama dengan `lingui.config.ts`; parse → serialize identik byte per byte, jadi diff hanya di `msgstr`), `validate.ts` (§5: placeholder dan tag, ICU lewat `@messageformat/parser`, kasus plural, `#`, teks Inggris tertinggal, panjang, aksara), `glossary/` (`_shared.json` + 7 bahasa kelas 1), `engine.ts` (prompt + jalur API), `handoff.ts` (jalur sesi agent), `check.ts`, `translate.ts`, `work.ts`, `ai-translated/<locale>.json` (id → teks Inggris, belum direview). `work/` dan `reports/` di-gitignore.
- **Perintah:** `i18n:check [--locale] [--details] [--strict]`; `i18n:export --locale X [--size 100] [--redo]` → `tooling/i18n/work/X/_brief.md` + `NNN.json`; `i18n:apply --locale X`; `i18n:translate --locale X|all [--tier 1|2] [--dry-run] [--limit] [--redo] [--model]`.
- **Beda dari rancangan:**
  - Pemilik memilih sesi Codex, bukan API (K4). Jalur API tetap dibuat dan dites (klien OpenAI-compatible, `I18N_TRANSLATE_*`, cadangan ke `AI_PROVIDER`/`AI_API_KEY` bila provider `openai`/`anthropic`/`openrouter` dan tanpa `AI_BASE_URL`), tapi belum pernah memanggil jaringan.
  - Kategori plural yang tidak dipakai bahasa itu (mis. `one` di Indonesia) **tidak** dianggap rusak: Lingui tidak memilihnya. Untuk terjemahan baru, kategori yang dibutuhkan bahasa itu wajib ada (`strictPlurals`). Hasilnya 0 terjemahan lama yang rusak di 54 bahasa.
  - "Identik dengan Inggris" ditolak hanya bila teksnya lebih dari 3 kata (label pendek seperti "Status", "Design" sering sama di bahasa lain); `en-GB` dikecualikan.
  - Batas panjang = 2,5 × median rasio panjang terjemahan lama bahasa itu (minimal 2,5×), supaya bahasa yang memang panjang (Tamil, Malayalam) tidak ditolak terus.
  - Istilah tetap di brief: glosarium bahasa + kata yang sudah dipakai katalog untuk "Resume", "Cover letter", "Application", dst. Glosarium menang bila bentrok (tanpa beda huruf besar).
- **Gaya per bahasa (dari katalog lama):** `de-DE` Sie, `fr-FR` vous, `es-ES` tú, `pt-BR` você, `ms-MY` anda + "resume", `id-ID` kamu (teks Rezumi yang baru; teks lama upstream masih campur "Anda", ±780), `en-GB` ejaan UK + "CV".
- **`id-ID`:** 125 teks kosong + 4 teks pita diisi di sesi ini (dicatat di `ai-translated/id-ID.json`). `id-ID` kini 100% dan dijaga tes.
- **Pita tawaran bahasa:** sumber teks di `apps/web/src/features/locale-suggest/source-text.ts` (`msg`, diekstrak Lingui); `tooling/locales/suggest.ts` (dipanggil `pnpm pdf:translations`) menulis `suggest-catalog.json` untuk tiap `indexedLocales` yang kelima teksnya terisi, `{language}` diganti nama asli bahasa. `nativeLocaleName` dipindah ke `@rezumi/utils/locale` (dipakai generator dan web).
- **Tes kelengkapan:** `locale-coverage.test.ts` kini juga memeriksa 100% untuk bahasa kelas 1 yang ada di `indexedLocales`, dan bahwa setiap `indexedLocales` punya teks pita.
- **Judul bagian PDF, "Present", halaman web CV, portfolio:** dibuat otomatis dari `.po` oleh `pnpm pdf:translations`; ikut lengkap begitu `.po` lengkap. Tidak perlu kerja terpisah.
- **Email (`packages/email`):** hanya Inggris (`<Html lang="en">`, tidak ada locale di template). Tidak diubah; masuk backlog.
- **Mobile:** `apps/mobile/scripts/seed-locales.mjs` menyalin terjemahan web ke katalog app saat `pnpm --filter mobile lingui:extract`. Tidak ada kerja terpisah; jalankan setelah terjemahan web selesai.
- **Sisa Phase 02:** terjemahan 53 bahasa lewat sesi Codex ([phase-02-codex.md](phase-02-codex.md)); lalu tambahkan bahasa lengkap ke `indexedLocales` + `pnpm pdf:translations`, cek tampilan `de-DE`/`ja-JP`/`ar-SA` (landing, daftar, onboarding), `pnpm build`.

## 12. Hasil Phase 02 sesi akhir (2026-12-08)

- **Hasil sesi Codex:** 53 bahasa, 0 kosong, 0 rusak (`i18n:check`). 2.631 teks baru per bahasa terbaca alami. Yang lemah justru **teks lama** (terjemahan mesin dari proyek asal, ±2.690 per bahasa): arti salah, sapaan campur, istilah campur.
- **Teks lama diperiksa:** perintah baru `i18n:export --locale X --legacy [--public]` mengekspor teks yang tidak ada di `ai-translated/X.json`, dengan field `current` untuk diperiksa; `i18n:apply` seperti biasa. Semua teks publik lama sudah diperiksa di `de-DE`, `fr-FR`, `es-ES`, `pt-BR`, `ms-MY` (417 teks per bahasa) dan `id-ID` (678). **Belum diperiksa:** teks publik lama bahasa kelas 2, dan teks lama di dalam aplikasi untuk semua bahasa (`es-ES` masih campur usted/tú, `id-ID` masih ±630 "Anda"). Prompt: [phase-02-codex.md](phase-02-codex.md) → "Memeriksa teks lama".
- **Diperbaiki di semua bahasa:** salam dan penutup surat lamaran (`features/letters/compose.ts`; masuk ke surat pengguna, beberapa artinya salah total), "# bagian" yang tertulis "Bagian #", "resume" yang diterjemahkan sebagai kata kerja, contoh username yang tidak diterima formulir (dijaga `locale-coverage.test.ts`), istilah CV/surat/template yang campur, `nl-NL` kini "je".
- **`indexedLocales` = `publishedLocales`** (semua bahasa kecuali pseudo). Bahasa baru yang belum lengkap: kecualikan di `packages/utils/src/locale.ts`, tes kelengkapan akan gagal bila lupa.
- **Bug:** `localeFromAcceptLanguage` (`packages/pdf/src/html/messages.ts`) memberi pengunjung `en-US` katalog `en-GB`; kini memakai `matchLocale`.
- **Tata letak:** diukur dengan Chrome di 53 bahasa × 4 halaman (landing, galeri, ATS checker, daftar) × 4 lebar, dan judul hero di 7 lebar dengan keempat kata berputar. Judul hero tidak boleh lebih panjang dari ±"Make your / achievements stand out." (`sm:whitespace-nowrap`): bila menulis ulang di Phase 03, ukur lagi. `<2/>` hanya ganti baris di ponsel; letakkan setelah tanda titik supaya titik tidak sendirian.
- **Pemeriksa ATS hanya mengenal Inggris:** judul bagian dan kata "Present" (`packages/resume/src/ats-pdf/analyze/dates.ts`). CV berbahasa lain dengan "heute"/"sekarang" bisa mendapat saran yang keliru. Masuk backlog.

## 13. Hasil Phase 03 (2026-12-08): kata kunci dan teks per pasar

Sumber: Google Ads lewat treg (`dataforseo.google.keywords.volume`), rata-rata pencarian per bulan selama 12 bulan sampai Oktober 2026, 8 negara, 379 kata kunci. Biaya US$0,50 (8 × US$0,063). Negara: AS, Inggris, Indonesia, Malaysia, Spanyol (bukan Amerika Latin), Brasil, Jerman, Prancis.

| Bahasa                 | Landing                                                                                      | Galeri template                                                                                     | ATS checker                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `en-US` (tidak diubah) | **resume builder** 368.000; free resume builder 90.500; ai resume builder 27.100             | **resume templates** 368.000; resume examples 165.000; free resume templates 74.000                 | **ats resume checker** 12.100; resume checker 5.400; ats checker 4.400 |
| `en-GB`                | **cv maker** 33.100; free cv maker 12.100; cv builder 9.900                                  | **cv templates** 90.500; cv examples 33.100; free cv templates 22.200                               | **ats checker** 2.900; cv checker 2.900; ats cv checker 2.400          |
| `id-ID`                | **buat cv** 27.100; cv ats 110.000; buat cv gratis 9.900                                     | **template cv** 18.100; contoh cv 165.000; template cv gratis 18.100                                | **cek cv ats** 1.900; cek cv 1.600; ats checker 1.300                  |
| `ms-MY`                | **resume maker** 5.400; ats friendly resume 8.100; buat resume 720                           | **template resume** 27.100; contoh resume 18.100; free resume template 3.600                        | **ats resume checker** 3.600; ats checker 2.400; resume checker 1.300  |
| `es-ES`                | **hacer curriculum** 4.400; hacer curriculum gratis 5.400; crear curriculum gratis 3.600     | **plantillas curriculum** 9.900; plantillas cv 8.100; plantillas curriculum gratis 5.400            | **cv ats** 1.300; curriculum ats 880; ats checker 390                  |
| `pt-BR`                | **fazer curriculo** 33.100; curriculo gratis 49.500; curriculo online 40.500                 | **modelo de curriculo** 74.000; exemplo de curriculo 14.800; modelo de curriculo word 12.100        | **curriculo ats** 2.400; analise de curriculo 880; ats checker 590     |
| `de-DE`                | **lebenslauf erstellen** 49.500; lebenslauf kostenlos erstellen 27.100; ats lebenslauf 2.900 | **lebenslauf vorlage** 201.000; lebenslauf vorlage kostenlos 27.100; lebenslauf vorlage word 22.200 | **ats check** 2.400; ats checker 2.400; lebenslauf ats check 170       |
| `fr-FR`                | **cv gratuit** 60.500; cv en ligne gratuit 18.100; cv ats 18.100                             | **modèle cv** 27.100; exemple cv 27.100; modèle cv gratuit 8.100                                    | **test cv ats** 1.600; ats checker 1.600; ats cv checker 880           |

- **Teks:** judul, deskripsi, H1 ketiga halaman, subjudul hero, dan 3 pertanyaan FAQ di 7 bahasa, hanya lewat msgstr. H1 hero kini menyebut CV/resume. `es` dan `fr`: kata yang berputar membawa kata miliknya sendiri ("tu experiencia", "votre expérience"), karena "tus experiencia" dan "vos expérience" salah tata bahasa.
- **`ms-MY`:** judul dan deskripsi galeri memakai "template resume" (kata yang dicari), isi halaman tetap "templat".
- **Beda dari rencana:** teks ini **tetap** ada di `ai-translated/*.json`. Bila dihapus, `i18n:export --legacy` mengekspornya lagi dan kata kuncinya bisa hilang. Penjaganya `apps/web/src/libs/seo.test.ts`: kata kunci di judul kelas 1, judul ≤ 60 dan deskripsi ≤ 155 karakter di semua `indexedLocales`, gambar ada.
- **`FAQPage` JSON-LD** sudah ada sejak sebelumnya (`faq.tsx`) dan ikut berubah. Deskripsi di JSON-LD server kini dalam bahasa halamannya (dulu selalu Inggris).
- **Gambar tautan:** `pnpm --filter @rezumi/tooling opengraph:banners` membuat 3 gambar × 8 bahasa dari katalog. Yang lama (`banner.jpg`, `ats-checker.png`) masih bermerek "Rx Resume / rxresu.me"; diganti, `ats-checker.png` dihapus. Bahasa lain memakai gambar Inggris. Jalankan ulang setelah mengubah judul.
- **Ide lanjutan:** volume terbesar ada di "contoh CV" (Indonesia 165.000), "surat lamaran kerja" (450.000) dan "lettre de motivation" (165.000). Belum ada halaman untuk itu; cocok untuk artikel blog atau halaman contoh.

## 14. Hasil Phase 04 (2026-12-08): orang contoh di landing page

- **Data:** `apps/web/src/features/homepage/sample-people.ts`. `people` wajib berisi semua bahasa (TypeScript gagal bila ada yang lupa); `localPlaces` berisi perusahaan, sekolah, dan calon pemberi kerja untuk 7 bahasa kelas 1; `internationalPlaces` untuk `en-US` dan sisanya. Komponen memakai `useSamplePerson()`. Beda dari §6: tidak ada peta wilayah (K6).
- **Orang kelas 1:** Alex Bennett · Austin (`en-US`), Olivia Hughes · Manchester, Rani Pratiwi · Bandung, Aisyah Rahman · Kuala Lumpur, Álvaro Serrano · Valencia, Camila Souza · São Paulo, Lena Hoffmann · München, Élodie Marchand · Lyon. "Alex Morgan" diganti karena nama pesepak bola terkenal; nama itu masih ada di data contoh editor dan docs.
- **Jenis kelamin orang harus cocok dengan terjemahan.** Di bahasa yang membedakannya, jabatan dan kalimat pengalaman di katalog berbentuk maskulin, kecuali `de-DE` (feminin). Komentar di berkas itu mendaftar bahasanya; periksa sebelum mengganti nama.
- **Teks Lingui berparameter:** `Product Designer · {city}`, `Case study · {company}`, `BA, Visual Communication Design · {school}`. Baris bahasa di CV contoh: tiap katalog menyebut bahasanya sendiri sebagai bahasa ibu, lalu Inggris (`en-GB`: Prancis).
- **Kanan-ke-kiri:** email, telepon, dan perusahaan di CV contoh dibungkus `<bdi>`; tanpa itu titik "Parcel & Co." pindah sisi.
- **Testimoni:** `testimonial-list.ts` kosong = kutipan hero, bagian testimoni, dan tautan menu hilang. Menambah satu isi (`consent: true`, izin tertulis) menyalakan bagian dan menunya; hero hanya memakai kutipan yang bahasanya sama dengan halaman. Angka nyata pindah ke `totals.tsx`.
- **Cek merek:** satu pencarian web per pasangan perusahaan kelas 1 (`en-GB`: hanya Hartwell Digital), tidak ada merek besar yang sama. Sekolah, calon pemberi kerja, Swiftmoor Couriers, dan nama internasional belum dicari.
- **Tata letak:** landing diukur di 54 bahasa × 5 lebar, tidak ada halaman yang lebih lebar dari layar. Bagian bawah kartu CV terpotong di lebar 640 px (semua bahasa) dan 1024 px (sebagian); halaman produksi yang disampel juga begitu. Masuk backlog.

## 15. Phase 05 (2026-12-08): struktur contoh template dan 36 contoh Inggris

- **Daftar bahasa:** `templateSampleLocales` di `packages/resume/src/template-sample.ts`. Folder = `localeSlug` (`de/`, `pt-br/`, `en-gb/`), Inggris di akar, bahasa lain tanpa contoh memakai Inggris. `personas` di `tooling/templates/personas/index.ts` bertipe daftar itu, jadi TypeScript gagal bila satu bahasa atau satu template lupa.
- **Menambah bahasa:** buat `personas/<slug>/` (36 berkas + `index.ts`), daftarkan di `personas/index.ts` dan `templateSampleLocales`, jalankan `pnpm --filter @rezumi/tooling templates:previews --lang <slug>`, lalu `opengraph:banners` (gambar tautan memakai contoh bahasa itu). `personas.test.ts` memeriksa berkas, orang ganda, dan kredit foto.
- **Pemisahan:** persona dwibahasa dipecah otomatis; 72 PDF dan semua gambar identik dengan hasil generator sebelum dipecah, dan 72 PDF itu identik dengan yang ada di repo.
- **Portfolio:** contoh tema portfolio tetap memakai orang Indonesia. Versi Inggris enam CV mereka dipindah ke `tooling/portfolio/resumes/`, karena contoh Inggris di galeri kini orang lain. Data portfolio identik (48 varian).
- **Aturan contoh Inggris:** ejaan AS, tanpa foto dan tanggal lahir (01-desain §5), bidang karier tiap template dipertahankan, orang dari berbagai negara berbahasa Inggris. Email `@example.com`, situs `.example`, semua tautan ke `https://example.com`. Telepon dari nomor yang disediakan untuk fiksi: AS/Kanada `555-01xx`, Irlandia `020 91x xxxx`, Australia `0491 570 xxx` (hanya nomor di daftar ACMA), Inggris `020 7946 0xxx`, `0131 496 0xxx`, `029 2018 0xxx`, `07700 900xxx`. ORCID sengaja gagal checksum. Wibawa dan Teras memakai data netral (kewarganegaraan, lisensi, masa pemberitahuan) sebagai ganti tanggal lahir. Sekolah boleh nyata seperti contoh Indonesia; perusahaan dikarang.
- **Orang Inggris (36 selesai, sesi 2):** Meridian Maya Thompson · Toronto, Aksara Nora Gallagher · Dublin, Kirana Chloe Nguyen · Melbourne, Sterling Daniel Whitaker · New York, Atlas Tessa Marlowe · Vancouver, Tunas Ethan Brooks · Columbus, Summit Catherine Halvorsen · Houston, Cendekia Leilani Kahale · Honolulu, Wibawa Marcus Bell · Richmond, Tenun Grace Adeyemi · Alder Bay (kota karangan), Vector Arjun Nair · Seattle, Linen Callum Fraser · Edinburgh, Horizon David Okonkwo · Chicago, Jejak Rachel Lindqvist · Minneapolis, Purnama Sophia Marchetti · Boston, Senja Jonah Reyes · Portland, Anggrek Amelia Rose Hartley · Byron Bay, Ivory Naomi Park · San Francisco, Pilar Samuel Dawson · Omaha, Bingkai Amara Diallo · Washington DC, Cerah Zoe Ramirez · Albuquerque, Mozaik Felix Moreau · Montreal, Nusa Kayla Robinson · Atlanta, Selaras Nikhil Kapoor · London, Teras Hannah Doyle · Cork, Cobalt Angela Morrison · Calgary, Kontras Dante Rossi · Los Angeles, Lintasan Emily Zhao · Sydney, Graphite Omar Haddad · Denver, Awan Poppy Sinclair · Brighton, Menara Andrew MacLeod · Brisbane, Tepi Rhys Morgan · Cardiff, Sekar Willa Hayes · Asheville, Marquee Theo Blackwood · Nashville, Fajar Lily Andersen · Madison, Cahaya Michael Osei · Hartford.
- **Nama perusahaan:** karangan. Yang paling rawan (bank, energi, asuransi, perusahaan teknologi, dan semua nama pengganti) dicari di web; 18 nama yang sama atau mirip dengan usaha nyata, atau terlalu umum, diganti. Pencarian web bukan pemeriksaan merek; studio dan usaha kecil di riwayat kerja lama sebagian besar belum dicari. Untuk bahasa berikutnya: pakai gabungan kata yang tidak lazim dan cari dulu sebelum render.
- **Tes:** `personas.test.ts` menolak contoh Inggris yang memuat `+62`, Rupiah, kota Indonesia, nama yang sama dengan contoh Indonesia, foto, email selain `@example.com`, atau tautan selain `https://example.com`.
- **Gambar tautan** dibuat ulang untuk semua bahasa kecuali Indonesia. `opengraph/id/ats-checker.jpg` selalu berubah sedikit karena derau JPEG: kembalikan dengan `git checkout`.
- **Belum dijalankan:** `pnpm build` penuh setelah 36 contoh selesai (disk Mac penuh); CI PR yang memeriksanya.
- **Ukuran:** ±6,4 MB (Inggris) dan ±6,8 MB (Indonesia). Enam bahasa baru ≈ +41 MB, di bawah batas 60 MB (K7).

## 16. Phase 05 (2026-12-09): contoh Jerman dan foto buatan AI

- **36 contoh Jerman** di `tooling/templates/personas/de/`, `de-DE` ada di `templateSampleLocales`. Ditulis langsung dalam bahasa Jerman: tanggal `03/2022 – heute`, nilai `Note 1,6`, tingkat bahasa `Fließend (C1)`, jabatan dan sekolah Jerman nyata. Wibawa memuat tanggal lahir, kewarganegaraan, masa pemberitahuan, dan SIM (kebiasaan CV Jerman); Teras memuat ketersediaan dan lokasi kerja. Semua satu halaman.
- **Telepon:** hanya blok fiksi resmi Bundesnetzagentur ("Drama Numbers"): `030 23125`, `069 90009`, `040 66969`, `0221 4710`, `089 99998` (000–999), dan ponsel `0171 39200` (00–99).
- **Nama:** perusahaan dicari di web. Tujuh diganti karena dekat dengan yang ada: Zahlwerk (ZahlungsWERK) → Groschenlauf, Kassenwerk → Talerfluss, Geestland Regionalbank (Geestland kota nyata) → Torfkamp, Hinterhof Magazin → Kellerlicht, Hotel Altes Zollamt (dekat Landhotel Altes Zollhaus Dresden) → Fliederwehr, Kornfeld & Söhne → Dinkelmoor, Nordlicht Designpreis (Nordlicht dipakai di homepage) → Strandgut. Satu ORCID ternyata berdigit cek valid, diganti. Nama orang tidak bisa dicari (alat pencarian menolak nama orang); semuanya nama umum.
- **Foto:** 32 foto dibuat pemilik dengan OpenAI ImageGen di Codex dari [phase-05-foto.md](phase-05-foto.md), WebP 1024 px (Tenun dan Wibawa 3:4), dicatat di `aiGeneratedPhotos` dalam `template-showcase-sources.json`. 8 foto Jerman dipakai. `templates:previews` mengecilkan WebP ke JPEG 480 px saat menyematkan, jadi JPEG lama (Indonesia) tetap byte-identik. 24 foto Prancis, Spanyol, dan Malaysia ikut di PR ini dan sudah dilihat: wajar, tanpa tulisan atau keanehan; belum dipasang ke contoh.
- **Ukuran:** contoh Jerman ±6,5 MB (pdf 2,5 + jpg 1,9 + thumb 2,1); 8 foto Jerman 316 KB, 32 foto ±1,2 MB. Total contoh Inggris + Indonesia + Jerman ±19,7 MB, masih di bawah K7.
- **Catatan:** aplikasi mencetak tanggal berjalan sebagai "Heute" (`present-labels.json`, dari katalog `de-DE.po` "Present"); kebiasaan Jerman huruf kecil "heute". Tidak diubah di sini karena memengaruhi semua CV Jerman pengguna; masuk backlog.
- **Cek:** tes tooling 107, resume, web, server static; typecheck resume/web/tooling; `lint:agent`, `format:check`, `turbo boundaries`, `pnpm build` lulus.

## 17. Phase 05 (2026-12-09): contoh Malaysia

- **36 contoh Malaysia** di `tooling/templates/personas/ms/`, `ms-MY` ada di `templateSampleLocales`. Ditulis langsung dalam bahasa Melayu Malaysia (bukan bahasa Indonesia: syarikat, kakitangan, pengurus, reka bentuk), angka gaya Malaysia (`1,200`, `97.5%`, `RM4.5 bilion`), tanggal `03/2022 – Kini` (sama dengan label "Kini" aplikasi), nilai `PNGK 3.68`, gelar `Ijazah Sarjana Muda`, `Sarjana`, `Doktor Falsafah (PhD)`. Orang dari berbagai kelompok: Melayu, Tionghoa, India, Iban, Kadazandusun; bahasa di CV mengikuti itu (Bahasa Melayu, Inggeris, Mandarin, Kantonis, Hokkien, Tamil, Iban, dll.). Wibawa memuat tarikh lahir, warganegara, tempoh notis, dan lesen memandu; Teras memuat tarikh boleh mula dan lokasi kerja. Semua satu halaman.
- **Telepon:** Malaysia tidak punya blok nomor fiksi resmi (dicari; tidak ada setara Ofcom atau Bundesnetzagentur). Dipakai pola `+60 1X-555 XXXX` seperti contoh Indonesia; nomor itu bisa saja aktif. Risiko diterima sama seperti `id/`.
- **Nama:** universitas nyata (UM, UKM, USM, UPM, UTM, UiTM, UMS, UNIMAS, Curtin Malaysia, dll.), perusahaan dikarang. 157 nama organisasi dicek di web; diganti: Kumpulan Tenaga Jentayu (Jentayu Sustainables Berhad nyata) → Lembayung, Bank Niaga Selat (CIMB Niaga) → Bank Dagang Pesisir, Pos Rentak Laju (dekat Pos Laju) → Kurier Rentak Pantas, Perunding Cendana (CENDANA badan kerajaan) → Meranti, Galeri Muara Senyap (Muara Arts Gallery) → Galeri Lantai Kayu, Borneo Marine Ecology Letters → Sulu Sea Ecology Letters, Bank Simpanan Kemboja (pola BSN) → Bank Teras Kemboja, Akademi/Anugerah Kraf Pantai Timur (Festival Kraf Pantai Timur) → Kolej Kraf Seberang Laut dan Anugerah Kraf Tenun Senja ("Anugerah Tangan Emas" ternyata nyata, tidak dipakai). Seri Lebam (kota Tenun) tidak ada di Sarawak. Nama orang tidak bisa dicari.
- **Foto:** 8 foto `ms-*.webp` dari PR #136 dipakai (Horizon, Kirana, Meridian, Purnama, Senja, Tenun, Tunas, Wibawa). Kota Tenun diganti dari Kuching (rencana foto) ke kota karangan seperti contoh Jerman; Azlan di George Town.
- **Ukuran:** contoh Malaysia ±6,4 MB (pdf 2,4 + jpg 1,9 + thumb 2,1). Total folder contoh (en, id, de, ms) ±26 MB.
- **Cek:** tes tooling 110, resume, web (templates, homepage), server static; typecheck resume/web/tooling; `lint:agent`, `format:check`, `turbo boundaries`, `pnpm build` lulus. Galeri `/ms/resume-templates` belum dibuka di browser.

## 18. Phase 05 (2026-12-09): Spanyol, Prancis, Brasil, Inggris (UK)

- **144 contoh** di `tooling/templates/personas/{es,fr,pt-br,en-gb}/`; `es-ES`, `fr-FR`, `pt-BR`, `en-GB` masuk `templateSampleLocales`. Ditulis paralel oleh empat subagen dari brief yang sama (salin bentuk `ms/`: bagian, jumlah item dan butir, tata letak; isi baru, panjang teks setara). Semua satu halaman setelah tujuh contoh dipangkas (marquee es/fr/pt-br, menara pt-br, purnama es, summit pt-br, wibawa pt-br).
- **Kebiasaan per negara:**
  - **Spanyol:** `03/2022 – Actualidad`, `1.200`, `97,5 %`, `3.200 M€`, `Nota media: 8,4`, Grado/Máster/Doctorado, level Nativo/C1, bahasa daerah (catalán, euskera, gallego, valenciano). Wibawa: Fecha de nacimiento, Nacionalidad, Disponibilidad, Permiso de conducir.
  - **Prancis:** `02/2022 – aujourd’hui`, spasi tak putus U+00A0 sebelum `: ; ! ? %` dan sebagai pemisah ribuan (`1 200`), `M€`, Master/Licence/Diplôme d’ingénieur, mention. Wibawa: Date de naissance, Nationalité, Permis B, Préavis.
  - **Brasil:** `03/2022 – Atual`, `1.200`, `97,5%`, `R$ 4,5 milhões`, Bacharelado/MBA/Mestrado/Doutorado, nilai `CR 8,7`. Tanpa foto, tanggal lahir, atau CPF. Wibawa: Registro CRC (karangan), Disponibilidade, CNH, Nacionalidade.
  - **Inggris (UK):** ejaan Inggris, `Mar 2022 – Present`, `£`, BA (Hons) / First-class honours / 2:1. Tanpa foto dan tanggal lahir. Wibawa: Right to work, Notice period, Driving licence, Professional body.
- **Telepon:** Prancis memakai nomor fiksi resmi ARCEP (01 99 00, 02 61 91, 03 53 01, 04 65 71, 05 36 49, 06 39 98; ditulis format nasional, [lampiran ARCEP 2025](https://www.arcep.fr/uploads/tx_gspublication/consultation-plan-de-numerotation-2025_Annexe-1-modifiee-diff-officiel.pdf)). Inggris memakai blok drama Ofcom (020 7946 0xxx, 01x1 496 0xxx, 029 2018 0xxx, 028 9649 6xxx, 01632 960xxx, 07700 900xxx; dicek lewat Wikipedia "Fictitious telephone number" karena halaman Ofcom menolak robot). Spanyol dan Brasil tidak punya blok fiksi resmi: pola `555` seperti `id/` dan `ms/` (risiko sama).
- **Foto:** 8 foto `es-*` dan 8 `fr-*` (sudah di repo sejak #136) dipakai; nama, kota, dan usia sesuai [phase-05-foto.md](phase-05-foto.md).
- **ORCID:** semua (cendekia, bingkai, tepi per bahasa) gagal checksum, sengaja.
- **Nama:** universitas dan lembaga sertifikasi nyata; perusahaan, penghargaan, dana, jurnal, galeri dikarang dan dicek di web oleh subagen. Contoh yang diganti: es Banco del Litoral Sur → Banco de la Marisma Sur, Llibreria Núvol → Llibreria Garrofer, Estudio Barraca → Estudio Mocadoret; fr Montclair Partners → Delaune Bréhat Partners, Films Bobine → Films Rotative, Cabinet Merlin → Cabinet Ostrel; pt-br Banco Mercantil Litorâneo → Banco Maresia, Filmes Carretel → Filmes Claquete Torta; en-gb Forthlight Power → Lammerlaw Power, The Clydeside Quarterly → The Drumloch Quarterly, Penny Lane Payments → Quayfold Payments (daftar lengkap ada di laporan sesi). Batas 200 pencarian per giliran membuat pengecekan dibagi beberapa putaran.
- **Ukuran:** contoh baru ±25 MB (es 6,3 + fr 6,2 + pt-br 6,2 + en-gb 5,8). Semua folder bahasa tambahan (id, de, ms, es, fr, pt-br, en-gb) ±44 MB, di bawah batas K7 60 MB; `apps/web/public/templates` total 50 MB. Banner tautan es, fr, pt-br, en-gb dibuat ulang.
- **Cek:** tes tooling 122, resume, web (templates, homepage), server static; typecheck resume/web/tooling; `lint:agent`, `format:check`, `turbo boundaries`, `pnpm build` lulus. Lembar kontak 144 contoh diperiksa dengan mata. Galeri live belum dibuka di browser.

## 19. Phase 06 (2026-12-10): uji produksi dan rilis

Phase 01–05 sudah di `main` dan tayang sebelum sesi ini (deploy terakhir f918b5df, CI, Cloudflare compatibility dan deploy lulus), jadi Phase 06 memeriksa produksi, bukan merilis kode baru.

- **Bentrok username:** query §10 dijalankan seizin pemilik, di transaksi `READ ONLY` lewat tunnel `rezumi-db` sebagai `rezumi_app` (ditambah `en`). Hasil 0 baris dari 4 akun. Aman.
- **Alamat produksi** (curl): `/`, `/id`, `/de`, `/pt-br` 200; `/en`, `/zu` 404; `/?locale=fr-FR` → 301 `/fr`; `/resume-templates?locale=de-DE&x=1` → 301 `/de/resume-templates?x=1`; `/id/` → 301 `/id`; `/` dengan cookie `locale=de-DE` → 302 `/de` + `Vary: Cookie` + `no-store`.
- **Semua 162 halaman bahasa di sitemap** (54 bahasa × 3 halaman) diambil: 200, canonical = alamat di sitemap, tanpa `noindex`, JSON-LD terbaca, ada judul. Sitemap 252 URL; hreflang timbal balik lengkap (tiap alternate menunjuk balik, ada diri sendiri dan `x-default`, semua alternate ada di sitemap). Halaman: `lang`/`dir` benar (`ar-SA` `rtl`), 55 hreflang, `og:locale` sesuai. JSON-LD `/id` IDR 0/29000/59000, `/de` USD.
- **Rich Results Test** (`/`, `/id`, `/de`): Organization dan Software App valid. Satu catatan opsional `aggregateRating` hilang: disengaja, rating karangan dihapus di Phase 04. `FAQPage` tidak tampil sebagai rich result (Google membatasinya untuk situs pemerintah/kesehatan sejak 2023), tetap sah.
- **Playwright** `tests/e2e/specs/locale.spec.ts` (baru, 5 tes, lulus lokal di build produksi dengan Chrome sistem): `/de` Jerman dan tautan berawalan, 301 `?locale=`, daftar bahasa di footer → `/id`, daftar dari `/de` → dashboard Jerman, pita `id-ID` muncul, × menutupnya setelah reload, tombol pita → `/id`. Catatan: pemilih bahasa beranda ada di footer (`<details>`), combobox header hanya di halaman `_home` lain. Daftar harus menunggu cookie `locale` (diset klien setelah start), bukan hanya `lang` dari HTML server.
- **GA4 `site_language` tidak sampai ke Google.** Hit produksi tidak membawa `ep.site_language`, dan tiap muat halaman ada dua `page_view`: satu dari app (pola route) dan satu otomatis dengan alamat asli. Probe lokal dengan tag asli (hit dicegat, tidak dikirim) menunjukkan kontainer Google tag `G-MWSWTR7JB1` (kontainer internal `GTM-TD2KC5T5`) memakai `ignoreDupeGtagConfigCalls=true` (setelan "Ignore duplicate instances of on-page configuration"): `config` dari halaman diabaikan, termasuk `site_language` dan `send_page_view: false`. Enhanced measurement juga menyalakan `enableHistoryEvents` (page view dari perubahan riwayat browser), dan kontainer memuat pengumpulan data pengguna otomatis (`__ogt_1p_data_v2`, deteksi email/telepon/alamat). Tag ada di dashboard dan builder, jadi page view otomatis membawa ID CV dan username ke Google, bertentangan dengan janji di kebijakan privasi.
  - **Kode:** `trackEvent()` kini menaruh `site_language` di setiap event (page_view app, `sign_up`, `begin_checkout`, `purchase`); `gtag("set")` dan parameter `config` dibiarkan. Tes di `analytics.test.ts`.
  - **Setelan GA (pemilik, Phase 07 atau lebih cepat):** matikan "Ignore duplicate instances of on-page configuration" (Admin → Data streams → web → Configure tag settings → Show all); matikan "Page changes based on browser history events" (Enhanced measurement → Page views → Show advanced settings); matikan deteksi otomatis data yang diberikan pengguna (Admin → Data collection → User-provided data collection), kecuali pemilik memang mau dan kebijakan privasi diubah. Setelah itu cek ulang: satu `page_view` per halaman, `dl` berpola route, `ep.site_language` ada.
- **Lain-lain:** di peramban pane Claude (Chromium tanpa data ICU lengkap) nama asli beberapa bahasa di combobox header berubah ke Inggris setelah hydrate ("shqip" → "Albanian", juga Khmer, Nepali, Odia). Chrome biasa tidak terlihat bermasalah di tes; belum diperbaiki.

## 20. Phase 07 (2026-12-10, sesi 1, sebagian)

- **Kontainer Google tag `GTM-TD2KC5T5`** (tag sudah diupgrade ke penampung Tag Manager; setelan ada di GA → Aliran data → Konfigurasi setelan tag; perubahan baru berlaku setelah **Kirim/Publikasikan**). Versi 2: matikan "Abaikan duplikat dari konfigurasi di halaman" (di tag GA), "Tayangan halaman saat histori browser berubah" (Kelola deteksi peristiwa otomatis), "Izinkan penyertaan data yang disediakan pengguna"; ikut terbit "IP saya" (traffic internal, perubahan lama pemilik). Versi 3: tag GA parameter konfigurasi `send_page_view=false` (kontainer sendiri mengirim page_view saat inisialisasi sebelum `config` halaman terbaca).
- **2026-12-23 (atas persetujuan pemilik):** "Penelusuran situs" di Pengukuran yang ditingkatkan dimatikan. Peristiwa `view_search_results` membaca `q`, `s`, `search`, `query` dan `keyword` dari alamat asli, jadi teks pencarian ikut terkirim ke Google meski `page_location` sudah dibersihkan. Tag publik sudah dicek: peristiwa itu hilang, setelan lain tetap.
- **Dicek di produksi:** satu `page_view` per halaman, `dl`/`dt` berpola route, `ep.site_language` ada. Event otomatis (scroll, dst.) tetap tanpa `site_language` (Google tidak menyalin parameter kustom dari `gtag("set")`) dan masih memakai alamat/judul asli → kode: `trackPageViews` kini `gtag("set", { page_location, page_title })` berpola sebelum page view (tes di `analytics.test.ts`). Branch `feat/i18n-seo-07-google`, belum di-merge.
- **GA4:** dimensi kustom "Site language" (Event, `site_language`) dibuat; `sign_up` ditandai key event (`purchase` sudah; `begin_checkout` belum muncul 28 hari terakhir, bintangi setelah ada). Explore "Per bahasa" belum bisa dibuat: dimensi kustom baru tampil abu-abu di Explore sampai datanya diproses (24–48 jam). Draf eksplorasi tanpa nama tertinggal di GA (boleh dihapus).
- **Audit teknis (skrip, 2026-12-10):** 252 URL dari sitemap (indeks `sitemap.xml` → `sitemaps/pages.xml`): semua 200, canonical = alamat, tanpa `noindex`, semua punya judul, deskripsi, H1; **0 judul duplikat** (dulu 49) dan 0 deskripsi duplikat; judul ≤ 65 karakter. `robots.txt` menunjuk sitemap. Hreflang timbal balik sudah dicek di Phase 06. PageSpeed API tanpa kunci kena kuota harian bersama, jadi PageSpeed dicek lewat pagespeed.web.dev di Chrome.
- **Search Console (sesi 2):** sitemap dikirim ulang, dibaca hari itu juga (Sukses, 252). Laporan Halaman: 251 terindeks, 265 tidak; **115 "Dikecualikan oleh tag noindex" = halaman bahasa dari crawl lama** (sebelum Phase 02 menghapus `noindex`, crawl terakhir 4–7 Des), termasuk `/de`, `/es`, `/pt-br`, `/fr`, `/ms`. "Validasi perbaikan" dimulai 10/12/26. Request indexing: `/id`, `/de`, `/es`, `/pt-br`, `/fr`, `/ms`, `/en-gb`, `/de/resume-templates`, `/es/resume-templates` (`/id`, `/en-gb` sudah terindeks). Lainnya belum ditelusuri: 404 (37), duplikat tanpa kanonis (20), Google memilih kanonis lain (35), 401 (5). Properti awalan URL per bahasa (opsional) belum dibuat.
- **PageSpeed (ponsel, pagespeed.web.dev):** `/` 98, `/id` 90, `/de` 72 lalu 98 pada uji ulang (uji pertama LCP 8,0 dtk karena cache edge masih dingin); SEO 100 di ketiganya, Aksesibilitas 96. Alamat bahasa tidak lebih lambat.
- **Bing (2026-12-10, setelah pemilik login):** sitemap `rezumi.app` dikirim ulang (bacaan terakhir sebelumnya 5 Des, 96 URL; status Processing). 24 URL dikirim lewat URL Submission (halaman utama, galeri template, dan ATS checker untuk `/` dan 7 bahasa kelas 1; kuota 100/hari). Halaman IndexNow belum menampilkan kiriman dari Crawler Hints: cek lagi beberapa hari kemudian, karena Crawler Hints memantau perubahan cache dan HTML dari Worker mungkin tidak terpantau. **Cloudflare Crawler Hints** (Caching → Configuration, mengirim IndexNow ke Bing/Yandex) dinyalakan 2026-12-10 setelah pemilik menyetujui Supplemental Terms Cloudflare.
- **OpenSEO** tidak dipakai di sesi ini; audit judul/canonical/noindex dijalankan dengan skrip (atas).

## 21. Rekomendasi Bing: IndexNow dan kapasitas crawl (2026-12-10)

Bing Webmaster Tools menampilkan tiga rekomendasi: "Set up IndexNow", "limited crawl capacity" dan "not enough inbound links".

- **Crawler Hints tidak berguna untuk rezumi.app.** Fitur itu hanya memantau perubahan di cache Cloudflare, sedangkan halaman pemasaran dikirim Worker tanpa lewat cache (tidak ada `cf-cache-status`). Jadi Bing tidak pernah diberi tahu.
- **Perbaikan (PR alfariesh/rezumi#141):** build web menulis sidik isi tiap halaman (`dist-prerender/seo/content.json`). Deploy membandingkannya dengan catatan deploy sukses sebelumnya (cache Actions, `tooling/seo/page-dates.ts`), menulis tanggal perubahan untuk `<lastmod>` di `/sitemaps/pages.xml`, lalu mengirim halaman yang berubah dan ada di sitemap ke IndexNow (`tooling/seo/indexnow.ts`, kunci publik di `apps/web/public/<kunci>.txt`). Deploy pertama mengirim semua halaman sekali.
- **Crawl Control Bing:** kecepatan crawl rezumi.app diubah dari Default ke Custom, maksimum untuk 24 jam (2026-12-10).
- **Inbound links:** bukan masalah teknis, butuh tautan dari situs lain (README GitHub, direktori tools, Product Hunt, artikel tamu).
- **Cek setelah #141 di-merge:** langkah "Tell IndexNow what changed" di run deploy berhasil, halaman IndexNow di Bing Webmaster Tools mulai menampilkan URL, dan `/sitemaps/pages.xml` punya `<lastmod>`.

## 22. Phase 08 (2026-12-10, sesi 1): struktur contoh tema portfolio per bahasa

- **Daftar bahasa:** `portfolioSampleLocales` di `packages/portfolio/src/theme-sample.ts` (ekspor `@rezumi/portfolio/theme-sample`), sekarang `en-US` dan `id-ID`. `portfolioThemePicture` (web dan app mobile, lewat `@rezumi/portfolio/sharing` yang tetap mengekspornya) dan `portfolioThemeSample` memilih folder `<slug>/` bila bahasa halaman punya contoh, selain itu Inggris di akar. Dulu semua bahasa berawalan `id` memakai `id/`; kini cocok persis seperti `templateSample`.
- **Persona:** `tooling/portfolio/personas/<lang>/` (`en`, `id`, nama folder = awalan alamat), satu bahasa per berkas, `index.ts` per bahasa. 571 teks `[en, id]` dipecah otomatis dengan TypeScript API (hanya larik yang tipe kontekstualnya tuple `Text`, jadi `roles`, `workModes`, dan `tags` tidak tersentuh). `PERSONA_LOCALES` di `persona.ts` memetakan folder ke locale; teks bawaan kit (alt sampul, judul varian panjang) di `KIT_TEXT` per bahasa.
- **CV di balik portfolio:** `id` mengambil persona galeri CV template yang sama (`tooling/templates/personas`); `en` sementara masih `tooling/portfolio/resumes/` (karier orang Indonesia dalam bahasa Inggris) sampai orang Inggris internasional dibuat. Bahasa baru otomatis memakai persona CV bahasa itu.
- **Bukti identik:** data `buildPersona` untuk 6 persona × 2 bahasa × 4 varian × 8 tema × 2 mode (768 kombinasi) sama persis sebelum dan sesudah dipecah. `portfolio:samples` menghasilkan berkas yang sama byte demi byte dengan generator `main`.
- **Contoh yang usang:** generator `main` sudah mengganti label tombol "Send a message"/"Kirim pesan" menjadi "Contact"/"Kontak" di Lugas, Mozaik, Paper, Prima, tetapi berkasnya belum dibuat ulang. Sesi ini membuat ulang 44 halaman contoh dan 16 gambar keempat tema itu; versi alamat naik (`thumb ?v=3`, `sample ?v=6`).
- **Menambah bahasa:** buat `personas/<slug>/` (6 berkas + `index.ts`), daftarkan di `DEFINITIONS`, `KIT_TEXT`, `PERSONA_LOCALES`, dan `portfolioSampleLocales`, lalu `pnpm --filter @rezumi/tooling portfolio:samples --lang <slug>` dan `portfolio:previews --lang <slug>`. `persona.test.ts` memeriksa bahwa daftar tooling sama dengan daftar web, tiap persona memakai locale bahasanya, dan gambar + halaman tiap tema ada.
- **Belum:** isi orang baru (Inggris internasional, lalu 6 bahasa), peta kota baru, foto potret (K13).

## 23. Phase 08 (2026-12-10, sesi 2): foto, gambar internasional, Inggris pertama

- **Worktree sendiri:** sesi Phase 07 memakai worktree `rezumi-i18n-05` yang sama, pindah ke branch `feat/i18n-seo-07-selesai`, dan ikut meng-commit dokumen Phase 08 (7d767cfc, sudah di-push). Branch `feat/i18n-seo-08-tema-portfolio` kini ditumpuk di atas commit itu, di worktree `rezumi-i18n-08`.
- **Foto:** 22 foto AI (`tooling/templates/photos/{en,en-gb,pt-br}-*.webp`, `{de,ms,es,fr}-aksara.webp`), dicatat di `aiGeneratedPortfolioPhotos` dalam `template-showcase-sources.json`. Contoh CV bahasa itu tetap tanpa foto. `PersonaDefinition.photo` membaca `images/` dulu, lalu foto galeri yang dikecilkan ke 560 px. Potret khusus Paper/Brutal kini bidang `portraits` (hanya orang Indonesia).
- **Gambar internasional:** `tooling/portfolio/images/intl/<nama>.webp` menggantikan gambar bernama sama untuk semua bahasa selain `id`, disalin sebagai `intl-<nama>.webp`. Sudah ada: `kanvas-pdf` (label "HIGH GROUND COFFEE") dan `warta-g2` (label "HARBOUR GAUGE"), digambar ulang dengan Pillow dari aslinya. Menunggu Codex: 11 gambar Kanvas, Warta, Mozaik.
- **Peta:** gambar peta contoh adalah ilustrasi abstrak, bukan peta kota; dipakai ulang, hanya alt-nya diganti.
- **Inggris:** Lugas/Paper = Maya Thompson · Toronto (Coppertill, CA$), Prima = Sophia Marchetti · Boston (Beacon & Thorne Private Bank, USD). Cerita sama dengan CV galeri Inggris padanannya. Alamat karya berbahasa Inggris (`split-bills`, `family-succession`), tautan `https://example.com`, tanpa WhatsApp, testimoni dengan nama dan perusahaan karangan. `resumes/nadia.ts` dan `resumes/anindya.ts` dihapus; `ENGLISH_RESUMES` berisi yang belum dipindah. Berkas PDF contoh kini bernama `<username>-…` (dulu id persona), jadi contoh Indonesia tidak berubah.
- **Bukti:** data 640 dari 768 kombinasi identik dengan sebelum Phase 08; yang berubah hanya Nadia dan Anindya versi Inggris. Tes baru: contoh Inggris yang sudah dipindah tidak memuat kota/uang/nomor Indonesia, tautan hanya `https://example.com`; foto galeri yang dipakai portfolio harus tercatat.
- **Sisa:** Inggris untuk Kanvas (Jonah Reyes), Mozaik/Brutal (Chloe Nguyen), Sintaks (David Okonkwo), Warta (Nora Gallagher) setelah pemilik menyetujui contoh dan gambar Codex selesai; lalu 6 bahasa lain dengan cerita yang sama.

## 24. Phase 08 (2026-12-10, sesi 3): semua contoh Inggris internasional

- **Pemilik menyetujui** contoh Lugas, Paper dan Prima Inggris.
- **Empat persona Inggris lagi**, cerita sama dengan CV galeri Inggris padanannya: Kanvas = Jonah Reyes · Portland (High Ground Coffee dari Guatemala, Larkspur Woolen, pameran di Alder Room Gallery, USD), Mozaik/Brutal = Chloe Nguyen · Melbourne (Loom & Field, Brineleaf, Early Tram Coffee, A$; potret Brutal Citra tidak dipakai lagi), Sintaks = David Okonkwo · Chicago (Wickerly, $31 juta GMV), Warta = Nora Gallagher · Dublin (Lantern Quay, liputan jalan pesisir yang banjir dua kali setahun, podcast The Waiting Room, €). Semua tanpa WhatsApp, tautan `https://example.com`.
- **`ENGLISH_RESUMES` dan folder `tooling/portfolio/resumes/` dihapus:** setiap bahasa kini mengambil karier dari CV galeri bahasa itu. Id persona (`nadia`, `bayu`, …) hanya nama slot tema.
- **Sampul PDF per bahasa:** `kit.cover(file, { label, title, subtitle })` menggambar ulang pita teks di atas ilustrasi sampul (`images/<tema>-pdf.webp`) dengan huruf sistem (Helvetica Neue, Georgia, Menlo) lewat SVG + sharp; judul panjang mengecil sampai tidak menabrak gambar. Dipakai persona Inggris Lugas/Paper ("Coppertill"), Kanvas ("High Ground Coffee"), Mozaik/Brutal ("Loom & Field") dan Warta (nama Nora). Gambar `intl/kanvas-pdf.webp` buatan Pillow dihapus. Contoh Indonesia tetap memakai sampul lama. Bahasa berikutnya cukup memanggil `cover` dengan kata-katanya sendiri.
- **Tes:** keenam persona Inggris harus bernama sama dengan orang CV galeri Inggris template-nya dan bebas kota, uang, nomor Indonesia; tautan dan email hanya contoh. Tooling 134 tes lulus.
- **Halaman usang:** 25 halaman karya Inggris dengan alamat lama (bahasa Indonesia) dihapus; generator tidak menghapus sendiri.
- **Sisa:** 11 gambar karya lewat Codex (Kanvas, Warta, Mozaik), lalu render ulang Inggris; lalu 6 bahasa lain.

## 25. Phase 08 (2026-12-10, sesi 4): gambar Codex, peta kota asli, 6 bahasa

- **Gambar karya:** sesi Codex pemilik menyimpan ke-11 gambar di `tooling/portfolio/images/intl/` (960 × 720) dan mencatatnya di `aiGeneratedPortfolioWorkImages` dalam `template-showcase-sources.json`.
- **Codex melampaui tugasnya** (lalu kehabisan token sebelum render): peta kota asli dan 6 bahasa. Pemilik memilih memperbaiki versi Codex, bukan menulis ulang selengkap Inggris.
- **Peta kota asli:** `portfolio:maps <url dev server>` (`tooling/portfolio/maps.ts`) memotret peta tiap kota dengan renderer editor (`map-snapshot.ts`, OpenFreeMap) lewat Playwright; satu pasang terang/gelap per kota, nama `map-city-<lat>_<lng>-<skema>.webp` (`city-map.ts`). 33 kota, 66 berkas, 1,6 MB, semuanya dipakai. Persona Inggris ikut memakainya; contoh Indonesia tetap memakai peta ilustrasi. Teks sumber peta di semua portfolio kini "OpenFreeMap © OpenMapTiles © OpenStreetMap contributors" (sesuai syarat OpenFreeMap).
- **6 bahasa (de, ms, es, fr, pt-br, en-gb)** memakai satu pembangun bersama, `personas/localized.ts`: per orang hanya teks (salam, 6 karya dengan angka, 3 layanan, 3 testimoni, kota, zona waktu); nama, kota, karier, dan foto dari CV galeri bahasa itu. Urutan karya mengikuti gambar tema (karya ke-n = gambar `<tema>-n`), jadi cerita selaras dengan gambar internasional. Lebih tipis daripada Inggris: satu paragraf per karya; hanya karya pertama yang punya galeri dan PDF.
- **Perbaikan sesi ini:** deskripsi layanan dulu disalin dari ringkasan karya, sekarang punya kalimat sendiri plus harga lokal (€, RM, R$, £). Testimoni sekarang 3 per orang: rekan kerja sekarang, bekas kantor dari CV, dan klien karangan. Judul menu "karya" kembali ke bawaan tema, karena "Ausgewählte Arbeiten" mendesak nama di header Lugas. Teks ditulis subagen per bahasa. Nama organisasi karangan dicek di web: "Domaine de Larrieu" mirip kebun anggur asli dan diganti.
- **Tes baru:** layanan tiap orang punya deskripsi sendiri (bukan ringkasan karya) dan harga; tepat 3 testimoni; tanpa `TODO`. Codex menambah tes bahwa setiap bahasa selain Indonesia memakai orang CV galeri bahasanya, 6 karya, dan peta kota 800 × 480.
- **Ukuran:** ±3,8 MB HTML per bahasa; gambar bersama di `sample/img/`.

## 26. Penyesuaian core update Januari 2027 (2026-12-24)

Google mengumumkan lebih dulu (16 Des) core update Januari 2027 yang menilai kesegaran konten dan pertanyaan panjang. Sumber: status.search.google.com, developers.google.com/search/updates. Core update Desember selesai 18 Des; bandingkan data Search Console mulai 25 Des.

- **Halaman template hanya diindeks di 8 bahasa yang punya contoh sendiri** (`indexedLocalesFor(path)` di `@rezumi/utils/locale`): sitemap template 1.944 → 288 URL. Bahasa lain tetap bisa dibuka, dengan `noindex, follow`, tanpa hreflang. Halaman lain tetap di semua bahasa terindeks. Tambah bahasa contoh = halaman templatenya otomatis ikut terindeks (tes di `template-sample.test.ts`).
- **Patokan sebelum rilis (Search Console, dibaca 24 Des, data s.d. 22 Des):** 28 hari 21 klik, 4,4 rb tayangan; 7 hari 7 klik, 2,3 rb tayangan. Terindeks 2.170 (18 Des: 824), "di-crawl, tidak diindeks" 19, tanpa tindakan manual. Jadi Google menerima halaman template; alasan `noindex` adalah risiko konten massal, bukan penolakan. Halaman template di 46 bahasa lain: 28 hari 168 tayangan dan 3 klik (posisi ±34), 7 hari 152 tayangan dan 3 klik; di 8 bahasa: 74 tayangan, 0 klik (posisi 8,3). Fitur AI: 404 tayangan, 6 klik, 7 tayangan di antaranya dari 46 bahasa itu. Setelah rilis, jumlah terindeks memang akan turun ke ±600 (306 halaman umum + 288 halaman template) dan "Dikecualikan oleh noindex" naik.
- **Isi halaman template:** teks contoh CV dan hasil uji baca PDF contohnya, dari `templates:examples`. Menurut urutan berkas, semua kalimat di 288 PDF keluar utuh. Dibaca lurus melintang (cara pemeriksa ATS kita), kalimat yang tetap utuh: satu kolom 1.284 dari 1.284, dua kolom 606 dari 1.097. Jangan menulis "dua kolom tercampur" tanpa syarat: itu hanya terjadi saat dibaca melintang. PDF contoh kini berkanonis ke halaman templatenya (`public/_headers`), bukan galeri.
- **`<lastmod>` jujur:** sidik halaman dulu mencakup header dan footer, jadi satu tautan baru di header mengubah tanggal 2.180 dari 2.235 halaman. Kini hanya judul, deskripsi, dan isi `<main>` (`page-fingerprint.ts`, awalan `main:`). Ganti skema sidik tidak mengubah tanggal. Bila cache Actions hilang, deploy memakai catatan yang terbit di `/seo/page-dates.json` (`--live`).
- **Tidak ada teks tersembunyi:** kutipan Context7 di `<body>` dihapus; header `Link`, meta verifikasi, dan `llms.txt` tetap.
- **Dokumentasi:** `dateModified` di JSON-LD dari catatan yang sama.
- **Kecepatan:** `<select>` tersembunyi menu bahasa memicu unduhan 15 berkas Google Sans (±790 KB); kini memakai huruf sistem, dan huruf Latin di-preload. Di browser nyata, halaman template dan ATS turun dari 15 ke 1 berkas huruf.
- **Alamat pendek:** `/pricing`, `/templates`, `/blog` dialihkan (301); `pricing` dan `blog` jadi nama pengguna terlarang. Di domain pribadi pengguna keduanya tetap alamat biasa (`FORWARDED_SEGMENTS`), supaya `/blog/...` dari situs lama mereka tidak dialihkan ke Rezumi.
- **IndexNow untuk halaman template (2026-12-25):** halaman template pindah ke `/sitemaps/templates.xml`, tetapi `tooling/seo/indexnow.ts` hanya membaca `pages.xml`, jadi perubahannya tidak pernah dikabarkan ke Bing. Kini skrip mengikuti semua sitemap di `/sitemap.xml`, kecuali CV dan portfolio pengguna. Rilis PR alfariesh/rezumi#165 tidak mengirim apa pun karena pergantian skema sidik.
