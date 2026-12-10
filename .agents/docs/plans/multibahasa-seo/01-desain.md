# Apa yang dilihat pengunjung

## 1. Pengunjung dari Google

1. Orang di Jerman mencari "Lebenslauf erstellen kostenlos". Google menampilkan `rezumi.app/de` dengan judul dan deskripsi Jerman yang ditulis untuk kata kunci itu (Phase 03).
2. Halaman terbuka langsung dalam bahasa Jerman, tanpa kilasan Inggris (halaman sudah dirender saat build, seperti sekarang).
3. Mockup CV di hero berisi "Lena Hoffmann · München", perusahaan Jerman fiktif, tanggal format Jerman (Phase 04).
4. Galeri template menampilkan contoh CV berbahasa Jerman dengan orang Jerman (Phase 05).
5. Harga dalam USD (seperti sekarang); halaman Indonesia dalam Rupiah.
6. Tombol "Mulai" → daftar → onboarding → dashboard, semuanya dalam bahasa Jerman (cookie bahasa di-set saat membuka `/de`).

## 2. Pengunjung yang membuka `rezumi.app` langsung

- Halaman Inggris tampil (tidak dipindahkan otomatis, K3).
- Bila bahasa browser cocok dengan bahasa yang tersedia dan **lengkap**, muncul pita kecil mengambang di bagian bawah layar (tidak mendorong isi halaman, jadi tidak ada lompatan tata letak):

  ```text
  🌐 Lihat halaman ini dalam Bahasa Indonesia?   [Ganti ke Bahasa Indonesia]   [×]
  ```

  - Teks pita ditulis dalam **bahasa tujuan** (supaya terbaca orang itu).
  - "Ganti" membuka alamat berawalan (`/id`), menyimpan cookie.
  - "×" menyimpan penolakan; pita tidak muncul lagi (cookie 1 tahun).
  - Pita tidak muncul di halaman yang sudah berawalan bahasa, dan tidak untuk robot.
  - Di ponsel pita satu baris, tombol "Ganti" saja + ×.

## 3. Pemilih bahasa

- Pemilih bahasa di header/footer halaman publik sekarang **pindah alamat** (`/` → `/fr`), bukan reload dengan cookie.
- Urutan daftar: bahasa kelas 1 di atas (dengan nama asli: "Deutsch", "Bahasa Indonesia", "Português (Brasil)"), lalu garis, lalu bahasa lain urut abjad. Nama bahasa ditulis dalam bahasanya sendiri, bukan diterjemahkan (orang Jepang mencari "日本語", bukan "Japanese").
- Di dashboard/editor, pemilih tetap memakai cookie seperti sekarang.

## 4. Orang contoh per negara (mockup hero)

Bagian yang berubah per bahasa (semua fiktif):

| Bagian           | Inggris AS (contoh)       | Indonesia (contoh)           | Jerman (contoh)            |
| ---------------- | ------------------------- | ---------------------------- | -------------------------- |
| Nama + inisial   | Alex Bennett · AB         | Rani Pratiwi · RP            | Lena Hoffmann · LH         |
| Kota             | Austin                    | Bandung                      | München                    |
| Perusahaan 1 / 2 | Lumen Labs / Parcel & Co. | Kirana Digital / Kurir Kilat | Nordlicht GmbH / Paketwerk |
| Alamat portfolio | rezumi.app/alex           | rezumi.app/rani              | rezumi.app/lena            |
| Angka            | 40,000 drivers            | 40.000 kurir                 | 40.000 Fahrer              |

Peran, kalimat pengalaman, dan keterampilan tetap lewat terjemahan biasa. Angka dan tanggal diformat oleh browser sesuai bahasa.

Setiap bahasa punya orangnya sendiri (K6, 2026-12-08). Daftar lengkap: `apps/web/src/features/homepage/sample-people.ts`.

Testimoni (K5): kutipan hero, bintang 5, bagian testimoni, dan tautan menunya tidak tampil sampai ada testimoni nyata. Jumlah pengguna dan CV nyata muncul di hero, di bawah catatan "Paket gratis…", hanya bila angkanya ≥ 100. Pada 2026-12-08 angkanya masih di bawah itu, jadi belum tampil.

## 5. Contoh template CV

- Kartu galeri dan pratinjau PDF memakai contoh berbahasa sama dengan halaman. Bahasa tanpa contoh sendiri → contoh Inggris.
- Isi contoh mengikuti kebiasaan CV di negara itu, contohnya:
  - Jerman: foto opsional umum, tanggal lahir kadang dicantumkan (hanya di template yang memang punya kolom data pribadi), format tanggal `03/2022 – heute`.
  - AS: tanpa foto, tanpa tanggal lahir.
  - Indonesia: seperti sekarang.
  - Prancis: "Expériences professionnelles", format `mars 2022 – aujourd'hui`.

## 5b. Contoh tema portfolio (Phase 08)

- Kartu tema di bagian Portfolio landing page, pratinjau halaman penuh ("Lihat tema"), dan galeri tema di dialog buat portfolio dan panel Desain memakai contoh berbahasa sama dengan halaman, dengan orang dari negara itu. Bahasa tanpa contoh sendiri → contoh Inggris (orang internasional).
- Orangnya sama dengan contoh CV template padanannya di bahasa itu, jadi CV dan portfolio contoh bercerita tentang orang yang sama.

## 6. Yang tidak berubah

- Alamat dashboard, editor, CV publik (`/<username>/<slug>`), portfolio (`/<username>`), docs, blog.
- Bahasa isi CV pengguna (pengguna memilih sendiri di editor).
- Harga dan cara bayar.
