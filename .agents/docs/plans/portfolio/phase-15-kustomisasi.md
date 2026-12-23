# Phase 15: kustomisasi (4 tema baru, desain navigasi, sudut, nuansa warna)

Branch `feat/portfolio-kustomisasi`. Tujuan pemilik: portfolio builder lebih solid dan lebih bisa diatur.

## Yang ditambahkan

| Pilihan (`design.*`) | Nilai                               | Kosong berarti                                          |
| -------------------- | ----------------------------------- | ------------------------------------------------------- |
| `radius`             | bilangan bulat 0–32 (px)            | sudut bawaan tema (`PORTFOLIO_THEME_INFO[tema].radius`) |
| `navigation`         | `bar`, `floating`, `dock`           | header bawaan tema                                      |
| `menu`               | `dropdown`, `drawer`, `sheet`       | `dropdown`                                              |
| `tone`               | `neutral`, `warm`, `cool`, `accent` | netral bawaan tema                                      |
| `motion`             | `none`, `reveal`                    | `none`                                                  |

Empat tema baru (Plus): **Sisi** (layar terbelah), **Aurora** (kaca di atas gradasi), **Rancang** (cetak biru),
**Galeri** (galeri mewah). Semua pilihan di atas gratis untuk semua paket.

## Kontrak untuk setiap tema (lama dan baru)

Aturan ini yang membuat pilihan pengguna berlaku di semua tema. Tema yang melanggarnya merusak fitur.

### 1. Sudut: hanya lewat token

`shared/base-css.ts` memberi `--pf-radius` (kartu, gambar), `--pf-radius-xs` (label kecil), `--pf-radius-sm`
(kotak kecil, isian), `--pf-radius-lg` (panel besar), `--pf-radius-ctl` (tombol, chip, pil). Tema menyetel kelimanya
sesuai wataknya di `.pf[data-theme="x"]{…}`; `--pf-radius` harus sama dengan `PORTFOLIO_THEME_INFO[x].radius`.

- Setiap `border-radius` di CSS tema memakai token itu, atau `calc(var(--pf-radius) * k)` untuk nilai di antaranya.
- Kotak kecil boleh memberi batas atas, `min(var(--pf-radius-xs),4px)`, supaya sudut besar tidak menjadikannya lingkaran.
- Pengecualian: lingkaran sejati (`50%`), dan hiasan ≤ 2 px (garis, titik).
- Saat pengguna memilih sudut, `radiusCss` (`design.ts`) menimpa kelima token dengan
  `:root .pf[data-theme]{…}`. Tema tidak boleh menimpa token itu di selektor yang lebih kuat.

### 2. Warna: hanya lewat token

`--pf-bg`, `--pf-surface`, `--pf-text`, `--pf-muted`, `--pf-border`, `--pf-accent`, `--pf-accent-text`,
`--pf-on-accent`, `--pf-accent-hover`, `--pf-accent-edge`, `--pf-accent-soft`, `--pf-accent-text-soft`,
`--pf-positive`, `--pf-negative`. Warna turunan dibuat dengan `color-mix(in oklab, …)` dari token. Tidak ada warna
heksa di CSS tema selain hitam/putih transparan untuk bayangan. Aksen bisa warna apa saja pilihan pengguna, dan
`design.tone` menggeser semua netral, jadi tema tidak boleh mengandaikan rona tertentu.

### 3. Header: selalu `Navigation` di dalam `PageShell`

`Navigation` menggambar `<header class="pf-head …">`. Desain navigasi pilihan pengguna (`shared/navigation-css.ts`)
menata ulang `.pf-head` dengan `data-nav` / `data-menu` di akar `.pf`.

- Jangan beri header (atau leluhurnya) `backdrop-filter`, `filter`, `transform`, `contain` atau `will-change`:
  itu menjadikannya kotak acuan untuk laci menu yang `position:fixed`. Kabut kaca ditaruh di `::before`.
- Jangan beri `.pf` `overflow:hidden` (mematikan `position:sticky`); pakai `overflow-x:clip` bila perlu.
- Tautan bagian yang sedang tampil mendapat `aria-current="location"` dari skrip halaman; tema boleh menatanya.
- Skrip menandai bagian yang sedang dibaca (puncaknya sudah melewati sepertiga atas layar), bukan yang ada di tengah
  layar; di bagian tanpa tautan tidak ada yang ditandai.
- `bar` dan `floating` memberi semua sasaran tautan `scroll-margin-top:112px`. Elemen `sticky` milik tema di bawah
  keduanya mulai dari 104px.
- Gulir halus baru aktif setelah halaman selesai dimuat (`html[data-loaded]`, dari skrip).
- Tema harus tetap rapi dengan `data-nav="bar|floating|dock"` dan `data-menu="drawer|sheet"`.

### 4. Lain-lain

- Properti logis (`margin-inline`, `inset-inline`, `text-align:start`) supaya kanan-ke-kiri benar.
- Tidak ada gulir menyamping pada 390 px. Nama dan judul sangat panjang harus tetap muat.
- `@media (prefers-reduced-motion:reduce)` mematikan gerak; `@media print` tetap terbaca.
- Semua varian yang didaftarkan tema di `PORTFOLIO_THEME_INFO[x].variants` benar-benar digambar berbeda.
- Tidak ada JavaScript baru: halaman hanya memuat satu skrip bersama (`script.ts`). Satu-satunya pengecualian adalah
  adegan 3D di halaman utama Balok, Kristal, dan Kontur (`phase-16-tema-3d.md`), serta Tenun dan Sablon (`phase-17-tema-tenun-sablon.md`).

## Alat cek tampilan

```sh
pnpm --filter @rezumi/tooling portfolio:shoot --theme <tema> --out <folder> \
  [--scheme light|dark] [--width 1440,390] [--variant full|minimal|long|rtl] [--set work=grid-2] \
  [--design radius=0] [--design navigation=dock] [--design menu=drawer] [--design tone=warm] \
  [--accent "#e11d48"] [--work] [--menu] [--scroll 900] [--name label]
```

Menulis `<label>-<lebar>.jpg` (satu halaman penuh) dan `<label>-<lebar>-<n>.jpg` (potongan 1.600 px, lebih mudah
dibaca). `--menu` dan `--scroll` memotret layar seperti yang dilihat pengunjung. Gulir menyamping dilaporkan.

## Yang perlu dikerjakan aplikasi mobile nanti

Layar desain portfolio di `apps/mobile` belum punya kontrol untuk `radius`, `navigation`, `menu`, `tone`, `motion`,
dan galeri temanya perlu memuat empat tema baru (gambar contoh ada di `apps/web/public/portfolio-themes`). Nilai yang
disimpan dari web tetap aman: aplikasi lama mengabaikan kolom yang tidak dikenalnya dan tidak menghapusnya selama ia
mengirim tambalan, bukan seluruh `design`.

## Status (2026-12-10)

Built and checked in the worktree, not committed: the five design choices, the editor controls, the radius tokens in
all twelve themes, and the four themes with their gallery pictures and landing samples (eight languages).

Left for later:

- Other locales' strings (29) go through the Codex translation route; only `id-ID` is filled.
- The landing samples of the eight older themes were not regenerated after the radius refactor (their look is unchanged).
- `docs/images/guides/creating-a-portfolio/theme-gallery.webp` still shows eight themes.
- Dark client logos: each dark theme inverts them itself (Sintaks, Sisi, Aurora); one shared rule would replace the copies.
- `portfolio:shoot` whole-page pictures draw `position:fixed` layers on the first screen only (Aurora's glow); use `--scroll` for the true look.
- The mobile app's Design screen needs the new controls (`.agents/docs/plans/mobile/README.md`).
