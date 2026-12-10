import type { PersonaDefinition } from "../../persona";

/** Kanvas: Bayu Saputra, a creative director and photographer in Bandung (`mockups/kanvas.html`). */
export const bayu: PersonaDefinition = {
	id: "bayu",
	theme: "kanvas",
	resume: "senja",
	username: "bayu",
	accent: "rgba(214, 96, 63, 1)",
	photo: "bayu.webp",
	profiles: [
		{
			network: "Instagram",
			username: "bayu.saputra.studio",
			url: "https://instagram.com/bayu.saputra.studio",
			icon: "instagram",
		},
		{ network: "Behance", username: "bayusaputra", url: "https://www.behance.net/bayusaputra", icon: "behance-01" },
	],
	minimal: "Creative director dan fotografer di Bandung.",
	long: {
		name: "Bayu Satriawibisanaputra Saputra Mangkunegoro",
		headline: "Creative Director & Fotografer untuk kampanye merek, identitas visual, kemasan, dan potret editorial",
	},
	arabic: {
		headline: "مدير إبداعي ومصوّر",
		greeting: "أبني العلامات التجارية من أول لوحة إلهام حتى آخر تعديل، وما زلت أصوّر حملاتها بنفسي.",
		availability: "أقبل مشاريع حملات 2026",
	},
	portfolio: ({ t, picture, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"Saya membangun merek dari moodboard pertama sampai retouch terakhir, dan masih memotret sendiri kampanyenya.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Menerima proyek kampanye 2026"),
				roles: ["Creative Director", "Campaign Photographer"],
				types: ["freelance", "contract"],
			},
			highlights: [
				metric("hl-1", "pitch dimenangkan", "21/36"),
				metric("hl-2", "sampul majalah", 14),
				metric("hl-3", "klien foto", 60, { suffix: "+" }),
			],
			buttons: [
				{ kind: "contact", label: t("Ajak kerja sama") },
				{ kind: "resume", label: t("Lihat CV") },
			],
			effect: {
				phrases: [t("Art director"), t("Fotografer komersial")],
			},
		},
		about: {
			content: t(
				"<p><strong>Creative director dan fotografer yang masih memotret sendiri kampanyenya.</strong> Selama delapan tahun saya membangun merek untuk roastery kopi, rumah batik, dan label outdoor di Jawa Barat.</p><p>Saya menyukai tim kecil, cahaya yang jujur, dan ide yang sama kuatnya di baliho maupun layar ponsel.</p>",
			),
		},
		works: {
			items: [
				work({
					id: "w-slopes",
					slug: "dari-lereng",
					title: "Kopi Tanah Tinggi · “Dari Lereng”",
					summary: "Kampanye yang dipotret di tiga kebun di Pangalengan; 12 juta tayangan video.",
					role: "Creative director & fotografer",
					date: "2025",
					tags: ["Kampanye", "Fotografi", "Video"],
					cover: "kanvas-1.webp",
					featured: true,
					metrics: [
						metric("m-sales", "Penjualan daring", 40, {
							format: "percent",
							prefix: "+",
							change: { direction: "up", text: "+40%", good: true },
							context: "satu kuartal",
						}),
						metric("m-views", "Tayangan video", 12_000_000, {
							format: "compact",
							change: { direction: "up", text: "8 minggu", good: true },
							before: 400_000,
							series: [0.4, 1.8, 4.1, 6.6, 8.2, 9.9, 11.2, 12],
							context: "8 minggu pertama",
						}),
						metric("m-cost", "Biaya produksi", 60_000_000, {
							format: "currency",
							currency: "IDR",
							change: { direction: "down", text: "−35%", good: true },
							before: 92_000_000,
							context: "studio internal",
						}),
					],
					blocks: [
						text(
							"w-slopes-t",
							"<h3>Masalah</h3><p>Roastery kecil dari Pangalengan ingin dikenal di luar Bandung tanpa terlihat seperti merek kopi kota. Briefnya satu kalimat: tunjukkan lerengnya.</p><h3>Peran saya</h3><ul><li>Mengarahkan konsep, naskah, dan visual kampanye.</li><li>Memotret 3 kebun selama 6 pagi, dari subuh hingga panen.</li><li>Mengawasi suntingan video dan materi toko.</li></ul>",
						),
						{
							id: "w-slopes-g",
							type: "images",
							layout: "full",
							images: [
								{
									...picture("kanvas-g1.webp", "Kebun pertama, 05.40"),
									caption: t("Kebun pertama, 05.40"),
								},
								{
									...picture("kanvas-g2.webp", "Pemetik di petak atas"),
									caption: t("Pemetik di petak atas"),
								},
								{
									...picture("kanvas-g3.webp", "Kabut turun setelah panen"),
									caption: t("Kabut turun setelah panen"),
								},
							],
						},
						text(
							"w-slopes-p",
							"<h3>Proses</h3><p>Kami tinggal tiga hari di Pangalengan dan memotret sebelum pukul tujuh, saat kabut masih turun dan cahaya masih biru.</p><p>Tidak ada model: semua wajah di kampanye adalah pemetik dan pemilik kebun, dengan izin tertulis.</p><blockquote><p>Cahaya pukul enam pagi melakukan separuh pekerjaan kami.</p></blockquote>",
						),
						{
							id: "w-slopes-v",
							type: "video",
							provider: "vimeo",
							videoId: "918273645",
							title: t("Di balik layar: tiga kebun, satu pagi"),
							thumbnail: picture("kanvas-g1.webp", "Video: di balik layar"),
						},
						{
							id: "w-kopi-spotify",
							type: "embed",
							provider: "spotify",
							ref: "episode/3Vt8KmQ2xRb7Lp4Nw9Zc1H",
							title: t("Podcast: memotret kopi saat subuh"),
							thumbnail: picture("kanvas-g1.webp", "Sampul podcast"),
						},
						{
							id: "w-kopi-soundcloud",
							type: "embed",
							provider: "soundcloud",
							ref: "bayu-saputra/sets/kopi-tanah-tinggi-sound",
							title: t("Musik kampanye, tiga versi"),
						},
						{
							id: "w-slopes-pdf",
							type: "pdf",
							file: pdf("lookbook", "From the Slopes lookbook", 24),
							title: t("Lookbook kampanye “Dari Lereng”"),
							pages: 24,
							bytes: 8_600_000,
							preview: picture("kanvas-pdf.webp", "Sampul lookbook", {
								width: 640,
								height: 905,
							}),
						},
						{
							id: "w-slopes-l",
							type: "link",
							url: "https://www.behance.net/gallery/kopi-tanah-tinggi-dari-lereng",
							title: t("Kopi Tanah Tinggi — Dari Lereng"),
							description: t("Proyek lengkap dengan 40 foto dan kredit tim."),
							siteName: "behance.net",
							brandIcon: "behance-01",
							image: picture("kanvas-g2.webp", "Pemetik di petak atas"),
						},
						text(
							"w-slopes-r",
							"<h3>Hasil</h3><p>Video kampanye ditonton 12 juta kali dalam delapan minggu. Penjualan daring naik 40% dalam satu kuartal, dan biaya produksi turun 35% berkat studio internal.</p>",
						),
					],
				}),
				work({
					id: "w-batik",
					slug: "batik-lembayung",
					title: "Rebranding Batik Lembayung",
					summary: "Identitas, lookbook, dan grafis toko untuk rumah batik berusia 40 tahun.",
					role: "Creative director",
					date: "2024",
					tags: ["Identitas", "Lookbook"],
					cover: "kanvas-2.webp",
					metrics: [metric("m-batik", "Koleksi habis", "9 hari")],
					blocks: [
						text(
							"w-batik-t",
							"<p>Kami mempertahankan cap lama rumah batik itu, lalu memberinya huruf baru, tas kertas, dan lookbook yang dipotret di bengkel.</p>",
						),
					],
				}),
				work({
					id: "w-rain",
					slug: "kota-setelah-hujan",
					title: "Pameran “Kota Setelah Hujan”",
					summary: "28 foto malam Bandung, dipamerkan sebulan di Ruang Seni Dago.",
					role: "Fotografer",
					date: "2022",
					tags: ["Pameran", "Street"],
					cover: "kanvas-3.webp",
					metrics: [metric("m-rain", "Pengunjung", 3100)],
					blocks: [
						text("w-rain-t", "<p>Dipotret selama dua musim hujan, selalu dalam satu jam setelah hujan berhenti.</p>"),
					],
				}),
				work({
					id: "w-renyah",
					slug: "kemasan-renyah",
					title: "Kemasan camilan Renyah",
					summary: "Satu lini kemasan yang kini dijual di 1.400 minimarket.",
					role: "Desainer kemasan",
					date: "2019",
					tags: ["Kemasan"],
					cover: "kanvas-4.webp",
					metrics: [metric("m-renyah", "Minimarket", 1400)],
					blocks: [
						text("w-renyah-t", "<p>Nama rasa yang besar dan satu warna per rasa, terbaca dari ujung lorong.</p>"),
					],
				}),
				work({
					id: "w-north",
					slug: "jalur-utara",
					title: "Jalur Utara · musim dingin",
					summary: "Kampanye label outdoor yang dipotret di punggung gunung pukul empat pagi.",
					role: "Art director & fotografer",
					date: "2023",
					tags: ["Kampanye", "Outdoor"],
					cover: "kanvas-5.webp",
					metrics: [
						metric("m-north", "Engagement", 2.4, {
							format: "multiplier",
							change: { direction: "up", text: "2,4×", good: true },
						}),
					],
					blocks: [
						text(
							"w-north-t",
							"<p>Tiga pendaki, satu pemandu, dan satu senter sebagai cahaya sampai matahari terbit.</p>",
						),
					],
				}),
				work({
					id: "w-covers",
					slug: "sampul-editorial",
					title: "Potret untuk 14 sampul majalah",
					summary: "Potret editorial musisi, koki, dan perajin Jawa Barat.",
					role: "Fotografer",
					date: "2017–2025",
					tags: ["Editorial", "Potret"],
					cover: "kanvas-6.webp",
					metrics: [metric("m-covers", "Sampul", 14)],
					blocks: [
						text(
							"w-covers-t",
							"<p>Setiap potret dibuat di tempat orangnya bekerja, dengan cahaya yang ada di sana.</p>",
						),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Creative direction kampanye"),
					description: t("Dari ide dan moodboard sampai produksi foto, video, dan materi toko."),
					price: t("Mulai Rp35 jt"),
					cta: { kind: "contact", label: t("Pesan lewat form") },
				},
				{
					id: "sv-2",
					title: t("Foto produk & kuliner"),
					description: t("Sehari pemotretan di studio atau lokasi, termasuk 25 foto final yang sudah diretouch."),
					price: t("Mulai Rp4,5 jt / hari"),
					cta: { kind: "whatsapp", label: t("Tanya lewat WhatsApp") },
				},
				{
					id: "sv-3",
					title: t("Kelas tata cahaya"),
					description: t("Kelas bulanan tiga jam untuk 15 peserta, membawa kamera sendiri."),
					price: t("Rp450 rb / orang"),
					cta: { kind: "link", label: t("Lihat detail"), url: "https://bayusaputra.photo/kelas" },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"Bayu memotret kebun kami seperti orang yang tumbuh di sana. Kampanyenya terasa jujur, dan penjualan ikut naik.",
					),
					name: "Maya Lestari",
					role: t("Pendiri, Kopi Tanah Tinggi"),
					consent: true,
				},
				{
					id: "ts-2",
					quote: t(
						"Dari brief satu halaman, tim Bayu memberi identitas yang membuat rumah batik kami terasa muda lagi.",
					),
					name: "Ratih Sumarni",
					role: t("Pemilik, Batik Lembayung"),
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Ia tahu kapan harus menunggu cahaya. Sampul kami tak pernah sebagus ini."),
					name: "Arya Gunawan",
					role: t("Redaktur foto, Majalah Rupa"),
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "exhibition",
				title: t("Pameran berikutnya"),
				content: t(
					"<p>“Pasar Subuh”: 20 foto pasar tradisional Bandung sebelum matahari terbit. Maret 2026, Ruang Seni Dago.</p>",
				),
				image: picture("kanvas-g3.webp", "Pasar sebelum matahari terbit"),
				button: {
					kind: "link",
					label: t("Minta undangan"),
					url: "https://bayusaputra.photo/pasar-subuh",
				},
				hidden: false,
			},
		],
		location: {
			label: "Bandung, Indonesia",
			point: { lat: -6.92, lng: 107.61, precision: "city" },
			showMap: true,
			map: {
				light: picture("map-kanvas-light.webp", "Peta sekitar Bandung", {
					width: 800,
					height: 480,
				}),
				dark: picture("map-kanvas-dark.webp", "Peta sekitar Bandung", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["onsite", "remote"],
			relocate: false,
			timezone: "Asia/Jakarta",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: true,
			whatsapp: { show: true, number: "6285755571462" },
			form: false,
			profiles: true,
			note: t("Punya merek yang butuh cerita visual? Ceritakan briefmu."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
