# Phase 03 — Kata kunci dan teks Google per pasar

**Tujuan:** judul, deskripsi, judul utama (H1), dan FAQ halaman publik di tiap bahasa kelas 1 ditulis untuk kata kunci yang benar-benar dicari di negara itu, bukan terjemahan harfiah. Ditambah gambar pratinjau (OG) per bahasa.

**Perlu dari pemilik:** izin biaya riset kata kunci lewat treg (perkiraan disebut dulu; biasanya beberapa dolar per bahasa).

**Teknis:** `02-teknis.md` §4. Bergantung pada Phase 01 (alamat) dan Phase 02 (katalog lengkap).

## Langkah

1. Untuk setiap bahasa kelas 1 dan 3 halaman (landing, galeri template, ATS checker): cari volume kata kunci di negara utamanya lewat treg (`catalog_search` "keyword search volume by country"; sebut harga dulu). Contoh kandidat:
   - `id-ID` (Indonesia): "buat CV", "CV ATS", "template CV", "contoh CV", "cek CV ATS".
   - `de-DE` (Jerman): "Lebenslauf erstellen", "Lebenslauf Vorlage", "Lebenslauf kostenlos", "ATS Lebenslauf".
   - `en-GB` (UK): "CV builder", "CV template", "free CV maker".
   - `es-ES`/`pt-BR`/`fr-FR`/`ms-MY`: setara "crear currículum", "currículo", "CV gratuit", "buat resume".
2. Tulis tabel hasil di `02-teknis.md` (bagian baru di akhir): bahasa → halaman → kata kunci utama + volume + 2 pendamping.
3. Tulis ulang terjemahan kelas 1 untuk teks SEO di `apps/web/src/libs/seo.ts` (judul ≤ 60, deskripsi ≤ 155 karakter), H1/subjudul hero (`hero.tsx`), judul galeri template, dan 3–5 pertanyaan FAQ yang memuat kata kunci. Tetap lewat Lingui (msgstr ditulis tangan, hapus dari daftar `ai-translated`). Inggris AS tidak diubah tanpa izin pemilik.
4. Tes panjang judul/deskripsi untuk semua `indexedLocales`.
5. `FAQPage` JSON-LD per bahasa bila belum ada (isi sama dengan FAQ yang tampil).
6. Gambar OG per bahasa kelas 1: skrip di `tooling/` membuat `apps/web/public/opengraph/<slug>/banner.jpg`; server memakainya bila ada.
7. Tunjukkan ke pemilik: tabel kata kunci + judul/deskripsi baru per bahasa + gambar OG (screenshot). Tunggu persetujuan sebelum PR.
8. Cek: tes server/web, `pnpm build`, lint/format.

## Selesai bila

- Setiap bahasa kelas 1 punya kata kunci terpilih tercatat, dan judul/deskripsi/H1/FAQ memuatnya secara wajar (tidak dijejali).
- JSON-LD lulus Rich Results Test (cek manual di Phase 06).
- Biaya riset tercatat.
