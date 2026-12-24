# Phase 18: tema Semilir dan Kilat

Permintaan pemilik (2026-12-24): dua tema portfolio bergaya anime. Yang dipinjam hanya suasananya; nama, adegan, dan
warna dibuat sendiri. Jangan menyebut studio, judul, atau tokoh mana pun di teks, kode, atau prompt gambar, sebab kedua
tema dijual di Plus.

| Tema        | Pembuka halaman                                                                       | Untuk                                            | Bawaan                                                  |
| ----------- | ------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------- |
| **Semilir** | Lukisan bukit di tepi laut: awan besar di siang hari, kunang-kunang di malam hari     | Ilustrator, penulis, guru                        | Terang, merah bata, Averia Serif Libre + Figtree (baru) |
| **Kilat**   | Kota hujan di bawah petir, nama seperti judul film; mode terang memakai pagi berkabut | Animator, pembuat game, editor video, fotografer | Gelap, merah, Barlow Condensed + Barlow                 |

## Cara kerja

- Keduanya memakai kerangka tema berilustrasi (`themes/illustrated.tsx`, `illustrated-css.ts`). `Scenery` memilih
  lukisan sesuai mode; mode otomatis memakai `<picture>`, jadi pengunjung hanya mengunduh satu lukisan.
- Tidak ada skrip atau WebGL. Gerakan (daun, kunang-kunang, hujan, cahaya petir) hanya CSS dan mati untuk pengunjung yang
  meminta sedikit gerakan. Cahaya petir naik turun perlahan sekali per 11 detik, tidak berkedip.
- Semilir: foto dan sampul dibingkai seperti lembar animasi berlubang, tepi lukisan tidak rata seperti sapuan kuas
  (masker SVG sebaris), rumput di Tentang, langit di Testimoni, senja di Kontak.
- Kilat: karya disusun sebagai panel komik dengan celah miring (`Panels`), karya tanpa sampul mendapat garis kecepatan.
  Ukuran huruf besar mengikuti lebar pasangan font (`--kl-k`), sebab beberapa pasangan jauh lebih lebar dari Barlow.
- Bayangan di belakang teks diukur terhadap lukisannya, bukan dikira-kira: 4,5:1 untuk teks biasa dan 3:1 untuk teks
  besar. Ukur lagi kalau lukisan atau gradiennya berubah.

## Gambar

Sembilan gambar dibuat dengan Dreamina Seedream 5.5 dan tujuh dipakai (`apps/web/public/portfolio-themes/semilir*.webp`,
`kilat*.webp`, 105–306 KB). Dimuat dari alamat aplikasi, jadi jangan dipakai lewat `mask-image` CSS: domain sendiri akan
menolaknya tanpa CORS.

## Alat

`portfolio:shoot` mendapat opsi `--fonts <pasangan>`.

## Terjemahan

Empat teks baru diterjemahkan ke 53 bahasa, sebab halaman publik `/portfolio` menampilkan deskripsi tema dan
`locale-coverage.test.ts` mewajibkannya. Ditulis di sesi ini, belum dibaca penutur asli.

## Yang tersisa

- Paket Plus untuk kedua tema mengikuti tema sebelumnya; belum dikonfirmasi pemilik.
- Belum diuji di Safari dan ponsel sungguhan.
- Sudut membulat yang dipilih pengguna tidak mengubah potongan miring di Kilat.
- `docs/images/guides/creating-a-portfolio/theme-gallery.webp` masih menampilkan delapan tema.
