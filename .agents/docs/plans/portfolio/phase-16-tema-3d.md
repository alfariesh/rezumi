# Phase 16: tiga tema 3D (Balok, Kristal, Kontur)

Permintaan pemilik (2026-12-20): tiga tema lagi dengan 3D dan animasi sungguhan. Ketiganya Plus.

| Tema        | Adegan                                                                                       | Untuk                                                 | Skrip adegan |
| ----------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------ |
| **Balok**   | Inisial pemilik dari ratusan kubus yang jatuh ke tempatnya dan bisa dirobohkan pengunjung    | Developer, data, desain produk, pembuat gim           | ±19 KB       |
| **Kristal** | Kristal yang berputar dan memecah cahaya menjadi warna di samping nama, di halaman gelap     | Desain, merek, produk                                 | ±16 KB       |
| **Kontur**  | Lanskap kertas berlapis yang bentuknya dibuat dari nama pemilik; bukit tumbuh ke arah kursor | Semua bidang: keuangan, konsultan, perencanaan, riset | ±13 KB       |

Isi halaman lain memakai 3D CSS (kartu berlapis, lembar yang bertumpuk saat digulir), tanpa skrip.

## Pengecualian dari aturan "satu skrip bersama"

Phase 15 menetapkan "tidak ada JavaScript baru". Ketiga tema ini memuat satu skrip tambahan, **hanya di halaman utama
dan hanya bila temanya dipakai**; dua belas tema lain dan halaman karya tidak berubah satu byte pun. Batasnya:

- Tanpa pustaka 3D dan tanpa permintaan jaringan: WebGL2 langsung, ditanam dalam `page.script`, sehingga hash CSP
  dihitung sama seperti skrip bersama. Adegan yang gagal tidak menghentikan skrip statistik dan form kontak.
- Halaman tetap utuh tanpa skrip: tiap tema punya gambar CSS sendiri di tempat adegan. Adegan hanya hiasan
  (`aria-hidden`, tidak menangkap klik) dan tidak pernah menggantikan nama atau teks.
- Hemat daya: berhenti saat tidak ada yang bergerak, saat adegan di luar layar, dan saat tab tersembunyi; ketajaman
  turun sendiri di perangkat lambat.
- `prefers-reduced-motion`, dan peramban yang menggambar WebGL tanpa kartu grafis, mendapat satu gambar akhir yang diam.
  Begitu juga perangkat yang ternyata jauh tertinggal saat adegan berjalan.

## Berkas

- `packages/portfolio/src/scenes/stage.ts`: panggung bersama (kanvas, ukuran, warna tema, kapan berhenti).
- `scenes/{balok,kristal,kontur}.ts`: adegan dan shader; `scenes/index.ts`: skrip untuk halaman; `scenes/css.ts`: kotak
  adegan; `scenes/editor.ts` (`@rezumi/portfolio/scenes`): dipakai aplikasi untuk menggambar adegan di pratinjau.
- `themes/{balok,kristal,kontur}/`: halaman, palet, CSS, dan tes tiap tema.

Fungsi adegan ditanam sebagai teks (`String(fn)`), jadi tidak boleh memakai apa pun dari luar dirinya selain argumennya
dan global peramban; `scenes/scenes.test.ts` memeriksanya.

## Pratinjau

Peramban tidak menampilkan `<canvas>` di iframe yang tidak mengizinkan skrip.

- **Editor**: sandbox tidak diubah (`02-teknis.md` 5.4). `scenePictures()` menggambar adegan jadi di kanvas yang tak
  terlihat, menyalinnya ke gambar, dan memakai gambar terakhir selama gambar berikutnya dibuat. Jadi di editor
  adegannya **diam**; geraknya terlihat di halaman terbit.
- **Dialog contoh di landing**: khusus sampel yang punya adegan, sandbox memakai `allow-scripts` dan dokumennya sendiri
  melarang skrip lewat `<meta http-equiv="Content-Security-Policy" content="script-src 'none'">`. Sampel adalah berkas
  kita sendiri dan tidak membawa skrip; adegannya dijalankan oleh halaman induk.

## Yang tersisa

- Halaman tinjauan admin menampilkan gambar CSS, bukan adegan.
- Terjemahan tier 2 untuk enam teks baru (deskripsi dan audiens tema) menyusul seperti teks Phase 15.
- `docs/images/guides/creating-a-portfolio/theme-gallery.webp` masih menampilkan delapan tema.
- Belum diuji di ponsel dan kartu grafis sungguhan: pemeriksaan memakai Chromium dengan WebGL perangkat lunak.
  Chromium seperti itu mendapat gambar diam; untuk memotret geraknya, buat `getParameter(UNMASKED_RENDERER_WEBGL)`
  menjawab nama kartu grafis lewat `addInitScript` Playwright.
