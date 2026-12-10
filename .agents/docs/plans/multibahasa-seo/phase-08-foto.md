# Phase 08 — Foto potret contoh portfolio (buatan AI)

22 foto untuk orang contoh portfolio yang belum punya foto: 6 Inggris internasional, 6 Inggris UK, 6 Brasil, dan Warta (Aksara) di Jerman, Melayu, Spanyol, Prancis. Orang Jerman, Melayu, Spanyol, dan Prancis lainnya memakai foto Phase 05 ([phase-05-foto.md](phase-05-foto.md)). Prompt sengaja tidak memuat nama supaya wajah tidak meniru orang nyata.

## Prompt sesi Codex

Buka sesi Codex baru (yang bisa membuat gambar) di folder `/Users/salmanalfariesh/Documents/rezumi-i18n-05`, lalu tempel:

```text
Buat foto potret dari .agents/docs/plans/multibahasa-seo/phase-08-foto.md.

1. Baca berkas itu: bagian "Aturan gambar" dan semua prompt di bawahnya.
2. Mulai dari 2 foto saja: en-meridian dan pt-br-senja. Pakai prompt di bawah judul masing-masing apa adanya (bahasa Inggris, jangan ditambah nama orang). Tunjukkan dua foto itu, lalu tunggu saya bilang lanjut.
3. Setelah saya setuju, buat 20 foto sisanya, satu per prompt.
4. Simpan tiap foto sebagai WebP 1024 x 1024 di tooling/templates/photos/<judul>.webp (contoh: tooling/templates/photos/en-meridian.webp). Bila hasilnya PNG atau ukurannya lain, ubah dengan sharp dari folder tooling:
   node -e "require('sharp')(process.argv[1]).resize(1024,1024,{fit:'cover',position:'top'}).webp({quality:82}).toFile(process.argv[2])" <gambar asli> <tujuan .webp>
5. Periksa tiap foto sebelum disimpan dan buat ulang bila: mirip tokoh terkenal, mirip foto lain di tooling/templates/photos, kulit seperti plastik, mata atau kacamata aneh, ada tulisan, logo, atau tangan.
6. Jangan mengubah berkas lain, jangan commit, jangan pindah branch.
7. Di akhir, tulis daftar 22 berkas yang tersimpan, nama alat gambar yang dipakai, dan foto mana yang dibuat ulang beserta alasannya.
```

Setelah selesai, kembali ke Claude: "Foto Phase 08 sudah dibuat, lanjutkan Phase 08 dari .agents/docs/plans/multibahasa-seo/README.md".

## Aturan gambar

- Satu berkas WebP per orang di `tooling/templates/photos/`, dengan nama sesuai judul tiap prompt (`en-meridian.webp`, `pt-br-senja.webp`, `de-aksara.webp`, …). Persegi 1:1, minimal 1024 × 1024.
- Buat ulang bila: mirip tokoh terkenal, mirip orang lain di daftar ini atau di Phase 05, kulit seperti plastik, mata atau kacamata aneh, ada tulisan atau logo.
- Pakai alat yang sama dengan Phase 05 (OpenAI ImageGen di Codex), yang izinnya membolehkan pemakaian komersial. Claude mencatatnya di `.agents/docs/template-showcase-sources.json`.
- Coba 2 gambar dulu (`en-meridian`, `pt-br-senja`) sebelum membuat semuanya.
- Foto Inggris, UK, dan Brasil hanya dipakai di contoh portfolio; contoh CV bahasa itu tetap tanpa foto (01-desain §5).

## Inggris (internasional)

### `en-meridian`

Maya Thompson · Manajer produk pembayaran · Toronto · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 34-year-old Canadian woman with shoulder-length light brown hair, wearing a charcoal blazer over a soft white top. Natural, friendly half-smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain pale blue-grey backdrop, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-purnama`

Sophia Marchetti · Manajer relasi private banking · Boston · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 44-year-old Italian-American woman with dark hair in a low chignon and small gold earrings, wearing a tailored navy suit and ivory blouse. Composed, reassuring smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain mid-grey studio backdrop, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-senja`

Jonah Reyes · Direktur kreatif dan fotografer · Portland · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 39-year-old Mexican-American man with short black hair and a full trimmed beard, wearing a dark olive overshirt over a black T-shirt. Relaxed, confident expression, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm terracotta wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-kirana`

Chloe Nguyen · Desainer merek · Melbourne · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 30-year-old Vietnamese-Australian woman with a long straight black bob with a light fringe, wearing a loose rust-coloured linen shirt. Warm, relaxed smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain off-white wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-aksara`

Nora Gallagher · Editor fitur · Dublin · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 36-year-old Irish woman with wavy copper-red hair to the shoulders and light freckles, wearing an oatmeal knit sweater. Thoughtful, warm smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm beige wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-horizon`

David Okonkwo · Kepala analitik data · Chicago · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 40-year-old Nigerian-American man with close-cropped black hair and a neat short beard, wearing a navy blazer over a light blue shirt. Natural, friendly half-smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain light grey wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

## Inggris (UK)

### `en-gb-meridian`

Priya Chauhan · Manajer produk pembayaran · Leeds · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 33-year-old British Indian woman with long dark hair tied in a low ponytail, wearing a deep teal blazer over a cream top. Natural, friendly half-smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain pale grey backdrop, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-gb-purnama`

Harriet Kaur-Bains · Manajer relasi private banking · Birmingham · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 45-year-old British Punjabi woman with shoulder-length black hair with a few grey strands and small stud earrings, wearing a tailored charcoal suit and white blouse. Composed, reassuring smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain mid-grey studio backdrop, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-gb-senja`

Jake Thornbury · Direktur kreatif dan fotografer · Brighton · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 37-year-old English man with messy sandy-blond hair and stubble, wearing a faded navy chore jacket over a grey T-shirt. Relaxed, confident expression, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm sand-coloured wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-gb-kirana`

Holly Ainsworth · Desainer merek · Sheffield · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 29-year-old English woman with a short dark brown pixie cut and small silver hoops, wearing a mustard cotton shirt. Warm, relaxed smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain off-white wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-gb-aksara`

Kirsty McAllister · Editor fitur · Glasgow · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 38-year-old Scottish woman with straight auburn hair to the chin and round tortoiseshell glasses, wearing a forest-green cardigan over a white top. Thoughtful, warm smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm beige wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `en-gb-horizon`

Vikram Bhandari · Kepala analitik data · London · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 41-year-old British Indian man with short greying black hair and thin metal glasses, clean-shaven, wearing a dark navy crew-neck sweater over a white collared shirt. Natural, friendly half-smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain light grey wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

## Brasil

### `pt-br-meridian`

Juliana Castro Menezes · Manajer produk pembayaran · São Paulo · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 33-year-old Brazilian woman with long dark curly hair and warm light-brown skin, wearing a dusty pink blazer over a white top. Natural, friendly half-smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain pale blue-grey backdrop, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `pt-br-purnama`

Beatriz Guimarães Prates · Manajer relasi private banking · São Paulo · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 46-year-old Brazilian woman with sleek shoulder-length honey-brown hair and small pearl earrings, wearing a tailored black suit jacket and ivory silk blouse. Composed, reassuring smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain mid-grey studio backdrop, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `pt-br-senja`

Lucas Nascimento Brito · Direktur kreatif dan fotografer · Salvador · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 36-year-old Afro-Brazilian man with short twists and a thin moustache, wearing a white linen shirt with an open collar. Relaxed, confident expression, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm ochre wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `pt-br-kirana`

Isadora Pantoja Melo · Desainer merek · Belém · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 30-year-old Brazilian woman from the Amazon region with long straight black hair and light brown skin, wearing a loose terracotta cotton blouse. Warm, relaxed smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm white wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `pt-br-aksara`

Luana Ferraz Tavares · Editor fitur · São Paulo · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 35-year-old Brazilian woman with voluminous natural curly hair and medium brown skin, wearing a mustard knit top. Thoughtful, warm smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm beige wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `pt-br-horizon`

Felipe Andrade Coutinho · Kepala analitik data · São Paulo · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 39-year-old Brazilian man with short dark hair, slightly receding, and a neat beard, wearing a navy blazer over a light grey polo. Natural, friendly half-smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain light grey wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

## Warta (Aksara) di bahasa yang sudah punya foto lain

### `de-aksara`

Johanna Wiedemann · Redakteurin Reportage · Berlin · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 37-year-old German woman with straight light brown hair to the shoulders and thin black-framed glasses, wearing a dark grey turtleneck sweater. Thoughtful, warm smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm beige wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `ms-aksara`

Aina Sofea Mokhtar · Editor rencana · Kuala Lumpur · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 33-year-old Malay woman wearing a neatly draped dusty-rose hijab, wearing a loose cream long-sleeved blouse. Thoughtful, warm smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm white wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `es-aksara`

Irene Castaño Ruiz · Jefa de reportajes · Madrid · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 40-year-old Spanish woman with wavy dark brown hair to the shoulders, wearing a burgundy knit sweater. Thoughtful, warm smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain warm beige wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```

### `fr-aksara`

Camille Rouvier · Cheffe de rubrique · Paris · 1:1

```text
Realistic professional headshot photo for a portfolio website: a 36-year-old French woman with a messy light brown bun and a few loose strands, wearing a navy-and-white striped top under a black blazer. Thoughtful, warm smile, looking at the camera. Head and shoulders, face centered, some space above the head. A plain off-white wall, soft natural window light, 85mm lens. Real skin texture with small imperfections, no beauty retouching. A fictional person who does not resemble any celebrity. No text, no logo, no hands. Square 1:1 image.
```
