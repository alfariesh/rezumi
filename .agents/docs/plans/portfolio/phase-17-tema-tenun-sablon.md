# Phase 17: tema Tenun dan Sablon

Permintaan pemilik (2026-12-22): dua tema portfolio lagi dengan desain yang mengesankan. Keduanya Plus. Konsepnya
dipilih Claude; belum dikonfirmasi pemilik.

| Tema       | Pembuka halaman                                                                                           | Untuk                                                | Bawaan                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------- |
| **Tenun**  | Kain tenun 3D yang tergantung di batang alat tenun, ditenun benang demi benang; motifnya dibuat dari nama | Budaya, kriya, mode, perhotelan, penulis, fotografer | Gelap, merah mengkudu, Fraunces + Inter                          |
| **Sablon** | Poster cetak sablon: foto pemilik jadi titik-titik raster dua tinta, nama sebesar halaman                 | Desainer, ilustrator, musisi, pemasar                | Terang, merah muda, Sofia Sans Extra Condensed + Instrument Sans |

## Tenun

- `themes/tenun/motif.ts` menurunkan kain dari nama: pita nama (tiap huruf satu kolom lima silang), satu dari lima figur
  besar (berlian berkait, bintang delapan, berlian bertaut, berlian berundak, pohon hayat), pita tumpal, dan pita kecil.
  Nama yang sama selalu memberi kain yang sama. Pita nama dan figur besar berada di bagian bawah kain supaya selalu
  terlihat, juga di layar pendek.
- Motif yang sama dipakai adegan (`data-motif`), gambar SVG tanpa adegan, pita di samping judul, label di kartu karya,
  dan bidang kain di Testimoni dan Kontak.
- Warna benang ditulis langsung di bentuk SVG (`style`), sebab aturan CSS berlingkup tidak sampai ke salinan `<use>`.

## Sablon

- Dua tinta: aksen, dan `--sb-key` yang diturunkan dari aksen (biru untuk merah muda, hijau untuk biru). Bidang tinta
  mengganti token warna halaman di dalamnya, jadi teks tetap terbaca dengan aksen apa pun.
- `scenes/sablon.ts` membaca foto ke tekstur kecil, lalu mencetaknya dengan dua pelat raster (75° dan 15°). Tanpa foto,
  yang dicetak adalah inisial. Tanpa adegan, raster dibuat dengan filter dan blend CSS.
- `posterLine()` di `theme.tsx` menghitung baris terpanjang nama supaya hurufnya sebesar mungkin tanpa terpotong.
- Pasangan font baru `sofia-instrument` di `PORTFOLIO_FONT_PAIRS`.

Aturan adegan (satu skrip tambahan hanya di halaman utama, tanpa pustaka, berhenti saat diam, hiasan saja) sama dengan
[Phase 16](phase-16-tema-3d.md). `stage.ts` mendapat satu tambahan: `again()`, untuk menggambar ulang saat foto baru
selesai dimuat.

## Pemeriksaan

- Chrome dengan kartu grafis sungguhan (Apple M4): 60 gambar per detik saat bergerak. Sablon berhenti beberapa detik
  setelah pointer diam; kain Tenun mengayun lalu berhenti sendiri sekitar 13 detik setelah halaman dibuka.
- Foto 1440 dan 390 px: terang, gelap, nama panjang, isi minimal, tanpa foto, Arab, halaman karya, latar gambar, sudut
  dan navigasi lain, tanpa JavaScript.
- `tooling/portfolio/browser.ts`: gambar malas (`loading="lazy"`) di dalam strip samping kini dimuat paksa; sebelumnya
  pemotretan halaman karya di 390 px menunggu tanpa akhir. Chrome dibuka dengan `--allow-file-access-from-files` supaya
  adegan boleh membaca foto dari berkas lokal.

## Yang tersisa

- **Sablon di domain sendiri**: foto dilayani dari alamat Rezumi, jadi peramban melarang adegan membacanya dan poster
  memakai raster CSS yang diam. Agar bergerak juga di sana, file portfolio publik perlu header
  `Access-Control-Allow-Origin: *` (`apps/server/src/static/uploads.ts`) dan adegan memuat salinannya dengan
  `crossOrigin`.
- Belum diuji di ponsel sungguhan dan Safari.
- Terjemahan tier 2 untuk empat teks baru (deskripsi dan audiens tema) menyusul seperti Phase 15 dan 16.
- `docs/images/guides/creating-a-portfolio/theme-gallery.webp` masih menampilkan delapan tema.
