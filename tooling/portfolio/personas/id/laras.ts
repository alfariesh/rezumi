import type { PersonaDefinition } from "../../persona";

/**
 * Warta: Laras Kusumawardhani, a features editor and content strategist in Yogyakarta (the gallery's Aksara resume).
 * Her works read as articles, so each one's first tag is its rubric. Every publication, number and person here is made
 * up; the images are `images/warta-*.webp`.
 */
export const laras: PersonaDefinition = {
	id: "laras",
	theme: "warta",
	resume: "aksara",
	username: "laras",
	accent: "rgba(180, 35, 24, 1)",
	photo: "laras.webp",
	profiles: [
		{
			network: "LinkedIn",
			username: "laraskusuma",
			url: "https://www.linkedin.com/in/laraskusuma",
			icon: "linkedin-02",
		},
		{ network: "Medium", username: "laraskusuma", url: "https://medium.com/@laraskusuma", icon: "medium" },
	],
	minimal: "Editor feature di Yogyakarta.",
	long: {
		name: "Gusti Raden Ayu Laras Kusumawardhani Pringgodigdokusumowati",
		headline:
			"Editor feature, ahli strategi konten, dan pembawa podcast untuk jurnalisme panjang, liputan kota, dan newsletter berbayar",
	},
	arabic: {
		headline: "محررة تحقيقات واستراتيجية محتوى",
		greeting: "أحرر قصصاً طويلة عن المدن والطعام والناس الذين يحيونها، ثم أخطط لوصولها إلى القرّاء.",
		availability: "متاحة لأدوار مديرة التحرير",
	},
	portfolio: ({ t, picture, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"Saya menyunting tulisan panjang tentang kota, makanan, dan orang-orang yang menghidupinya, lalu merancang jalannya ke pembaca.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Terbuka untuk peran managing editor"),
				roles: ["Managing Editor", "Head of Content"],
				types: ["full-time", "freelance"],
			},
			highlights: [
				metric("hl-1", "Rata-rata waktu baca", "6:15", {
					context: "menit, dari 2:40",
				}),
				metric("hl-2", "Pelanggan newsletter", 18_000, { format: "compact" }),
				metric("hl-3", "Pendengar podcast per bulan", 45_000, { format: "compact" }),
				metric("hl-4", "Feature disunting per bulan", 10),
			],
			buttons: [
				{ kind: "contact", label: t("Pesan tulisan") },
				{ kind: "resume", label: t("Lihat CV") },
			],
			effect: {
				phrases: [t("Ahli strategi konten"), t("Pembawa podcast")],
			},
		},
		about: {
			content: t(
				"<p><strong>Sepuluh tahun menulis tentang kota, makanan, dan layanan publik.</strong> Saya mulai sebagai reporter harian di Yogyakarta, menulis feature di Jakarta, dan kini memimpin desk feature Majalah Lembayung: enam penulis, dua fotografer, dan sepuluh tulisan panjang setiap bulan.</p><p>Saya menyunting untuk pembaca yang punya waktu sepanjang perjalanan pulang, bukan sepanjang sore. Setiap tulisan layak panjangnya, setiap angka disertai maknanya, dan setiap judul diuji sebelum terbit.</p>",
			),
		},
		works: {
			items: [
				{
					...work({
						id: "w-coast",
						slug: "kota-tenggelam",
						title: "Kota yang tenggelam pelan-pelan",
						summary:
							"Setahun di pesisir utara Jawa, tempat tanah turun sepuluh sentimeter setahun dan tanggul laut terus ditinggikan.",
						role: "Penulis dan editor",
						date: "2024",
						tags: ["Lingkungan", "Tulisan panjang", "Award"],
						cover: "warta-1.webp",
						featured: true,
						metrics: [
							// The card's highlight. Time spent on the published story is the magazine's figure, not this page's
							// reading time ("1 min read" counts the portfolio's own text), so it comes second and says so.
							metric("m-shares", "Dibagikan di minggu pertama", 12_400, {
								format: "compact",
								series: [1200, 3900, 6800, 8700, 10_300, 11_600, 12_400],
							}),
							metric("m-read", "Waktu baca di situs majalah", "11:40", {
								change: { direction: "up", text: "4× situs", good: true },
								context: "menit, untuk tulisan 4.200 kata",
							}),
							metric("m-council", "Dikutip di rapat DPRD", 2, {
								context: "Semarang dan Pekalongan",
							}),
						],
						blocks: [
							text(
								"w-coast-t",
								"<p>Di pesisir utara Jawa, tanah turun lebih cepat daripada laut naik. Di beberapa desa dekat Semarang, tanah turun sepuluh sentimeter setahun, dan keluarga meninggikan lantai rumah setiap beberapa tahun sampai pintu tak lagi muat.</p><p>Selama setahun saya mengikuti tiga keluarga itu, seorang nelayan, seorang kepala sekolah, dan pria yang menjalankan satu-satunya pompa penjaga pasar tetap kering, juga para insinyur yang mengukur tanah di bawah mereka.</p><h3>Liputan</h3><p>Kami datang setiap tiga bulan, pada pasang yang sama, dari tiga titik yang sama, agar pembaca bisa melihat air bergerak di dinding yang sama.</p>",
							),
							{
								id: "w-coast-g",
								type: "images",
								layout: "grid",
								images: [
									{
										...picture("warta-g1.webp", "Perahu di tepi tanggul laut"),
										caption: t("Tambak Lorok, Maret: perahu tertambat di atas jalan lama"),
									},
									{
										...picture("warta-g2.webp", "Penurunan tanah setiap tahun"),
										caption: t("Penurunan tanah, 2015–2024"),
									},
									{
										...picture("warta-g3.webp", "Peta pesisir yang turun"),
										caption: t("Pesisir yang turun paling cepat, merah"),
									},
								],
							},
							text(
								"w-coast-p",
								"<h3>Penyuntingan</h3><p>Draf pertama berisi sebelas ribu kata. Yang terbit empat ribu dua ratus, dan setiap angka di dalamnya disertai gambaran maknanya: sebuah anak tangga, sebuah kusen pintu, sebuah lantai kelas.</p><blockquote><p>Tak ada yang bilang laut datang. Mereka bilang tanahnya yang pergi.</p></blockquote><p>Tulisan ini meraih Feature Panjang Terbaik di Anugerah Pena Nusantara 2024, dan dua DPRD mengutipnya dalam rapat tentang air tanah.</p>",
							),
							{
								id: "w-coast-a",
								type: "embed",
								provider: "spotify",
								ref: "episode/4kTq8Rm2LxNw7PbZc3Ve9H",
								title: t("Ruang Tunggu, episode 31: tanahnya yang pergi"),
								thumbnail: picture("warta-3.webp", "Sampul podcast"),
							},
							{
								id: "w-coast-v",
								type: "video",
								provider: "youtube",
								videoId: "Lk7pQw2NmZr",
								title: t("Film pendek: tiga dinding, satu tahun"),
								thumbnail: picture("warta-interview.webp", "Video: tiga dinding, satu tahun"),
							},
							{
								id: "w-coast-pdf",
								type: "pdf",
								file: pdf("coast-print", "The city that sinks slowly", 8),
								title: t("Edisi cetak, 8 halaman"),
								pages: 8,
								bytes: 3_200_000,
								preview: picture("warta-pdf.webp", "Halaman pembuka feature", {
									width: 640,
									height: 905,
								}),
							},
							{
								id: "w-coast-l",
								type: "link",
								url: "https://medium.com/@laraskusuma/the-land-is-leaving",
								title: t("Catatan meliput cerita yang lambat"),
								description: t("Cara kami merencanakan setahun kunjungan mengikuti tabel pasang."),
								siteName: "medium.com",
								brandIcon: "medium",
							},
						],
					}),
					primaryLink: {
						label: t("Baca tulisannya"),
						url: "https://lembayung.example/feature/kota-tenggelam",
					},
				},
				work({
					id: "w-kitchen",
					slug: "dapur-terakhir",
					title: "Dapur terakhir di Gang Sayidan",
					summary:
						"Setahun di dalam warung keluarga berusia 70 tahun, dari belanja pasar pukul empat pagi sampai piring terakhir.",
					role: "Penulis",
					date: "2023",
					tags: ["Kuliner", "Tulisan panjang"],
					cover: "warta-2.webp",
					metrics: [metric("m-kitchen", "Pembaca", 86_000, { format: "compact" })],
					blocks: [
						text(
							"w-kitchen-t",
							"<p>Bu Sri memasak gudeg yang sama sejak 1989, di panci yang sama milik ibunya. Gang di sekitarnya kini penuh kafe; dapurnya tak bergeser sejengkal pun.</p><p>Saya menulisnya mengikuti urutan harinya, sehingga cerita berakhir saat piring terakhir habis.</p>",
						),
					],
				}),
				{
					...work({
						id: "w-podcast",
						slug: "ruang-tunggu",
						title: "Ruang Tunggu, podcast tentang menunggu",
						summary: "Acara mingguan tentang layanan publik: antrean, formulir, dan orang-orang di balik loket.",
						role: "Penggagas dan pembawa acara",
						date: "2022–2025",
						tags: ["Podcast", "Layanan publik"],
						cover: "warta-3.webp",
						metrics: [metric("m-podcast", "Pendengar per bulan", 45_000, { format: "compact" })],
						blocks: [
							text(
								"w-podcast-t",
								"<p>Setiap episode dimulai di ruang tunggu: rumah sakit, kantor pertanahan, antrean paspor. Kami ikut menunggu bersama orang-orang di sana, lalu bertanya kepada kantornya mengapa.</p>",
							),
							{
								id: "w-podcast-s",
								type: "embed",
								provider: "soundcloud",
								ref: "laraskusuma/sets/ruang-tunggu",
								title: t("Ruang Tunggu, musim kedua"),
								thumbnail: picture("warta-3.webp", "Sampul podcast"),
							},
						],
					}),
					primaryLink: { label: t("Dengarkan"), url: "https://lembayung.example/ruang-tunggu" },
				},
				work({
					id: "w-newsletter",
					slug: "lembayung-weekly",
					title: "Lembayung Weekly, newsletter berbayar",
					summary: "Delapan belas ribu pelanggan di tahun pertama, dengan tingkat buka yang tak pernah di bawah 52%.",
					role: "Editor",
					date: "2023",
					tags: ["Newsletter", "Pembaca"],
					cover: "warta-4.webp",
					metrics: [metric("m-newsletter", "Pelanggan", 18_000, { format: "compact" })],
					blocks: [
						text(
							"w-newsletter-t",
							"<p>Satu tulisan panjang, tiga catatan singkat, dan satu rekomendasi, setiap Jumat pukul enam pagi.</p>",
						),
					],
				}),
				work({
					id: "w-calendar",
					slug: "kalender-redaksi",
					title: "Kalender redaksi berbasis waktu baca",
					summary:
						"Merencanakan dari apa yang selesai dibaca, bukan yang diklik: waktu baca naik dari 2:40 menjadi 6:15 menit.",
					role: "Ahli strategi konten",
					date: "2022",
					tags: ["Strategi", "Analytics"],
					cover: "warta-5.webp",
					metrics: [
						metric("m-calendar", "Waktu baca", "6:15", {
							change: { direction: "up", text: "dari 2:40", good: true },
						}),
					],
					blocks: [
						text(
							"w-calendar-t",
							"<p>Lebih sedikit tulisan, waktu persiapan lebih panjang, dan rapat Senin yang dimulai dari tulisan yang selesai dibaca pekan lalu.</p>",
						),
					],
				}),
				work({
					id: "w-headlines",
					slug: "uji-judul",
					title: "Uji judul untuk ruang redaksi",
					summary: "Panduan satu halaman dan uji mingguan: trafik pencarian ke feature berlipat dua dalam setahun.",
					role: "Penulis",
					date: "2019",
					tags: ["SEO", "Panduan"],
					cover: "warta-6.webp",
					metrics: [metric("m-headlines", "Trafik pencarian", 2, { format: "multiplier" })],
					blocks: [
						text(
							"w-headlines-t",
							"<p>Dua judul per tulisan, satu minggu trafik, dan satu aturan: pemenangnya mengatakan isi tulisannya.</p>",
						),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Feature panjang"),
					description: t(
						"Feature hasil liputan tentang kota, makanan, dan layanan publik, dari usulan sampai suntingan akhir.",
					),
					price: t("Mulai Rp6 jt / tulisan"),
					cta: { kind: "contact", label: t("Ajukan tulisan") },
				},
				{
					id: "sv-2",
					title: t("Strategi redaksi"),
					description: t(
						"Rencana kalender dan newsletter yang dibangun dari apa yang benar-benar selesai dibaca pembaca Anda.",
					),
					price: t("Mulai Rp20 jt"),
					cta: { kind: "contact", label: t("Tanya lewat form") },
				},
				{
					id: "sv-3",
					title: t("Lokakarya menulis"),
					description: t("Lokakarya sehari untuk ruang redaksi dan tim komunikasi: struktur, angka, dan judul."),
					price: t("Rp8 jt / hari"),
					cta: { kind: "whatsapp", label: t("Tanya lewat WhatsApp") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"Laras menyunting seperti reporter yang baik mewawancarai: ia mendengar lebih dulu, lalu menanyakan satu hal yang mengubah ceritanya.",
					),
					name: "Dimas Wirawan",
					role: t("Pemimpin redaksi, Majalah Lembayung"),
					consent: true,
				},
				{
					id: "ts-2",
					quote: t("Kalendernya mengubah situs kami dari sekadar klik menjadi bacaan."),
					name: "Rani Hapsari",
					role: "Audience Director, Kanal Kota",
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Tim kami masih memakai aturan dari lokakaryanya: sebutkan angkanya, lalu sebutkan maknanya."),
					name: "Yudha Pratama",
					role: t("Kepala Komunikasi, Yayasan Kota Kita"),
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "teaching",
				title: t("Mengajar"),
				content: t(
					"<p>Dosen tamu penulisan feature di Universitas Gadjah Mada sejak 2023. Setiap semester, mahasiswa saya meliput satu cerita dari awal sampai akhir; tiga terbaik terbit di Majalah Lembayung.</p>",
				),
				hidden: false,
			},
		],
		location: {
			label: "Yogyakarta, Indonesia",
			point: { lat: -7.8, lng: 110.36, precision: "city" },
			showMap: true,
			map: {
				light: picture("map-warta-light.webp", "Peta sekitar Yogyakarta", {
					width: 800,
					height: 480,
				}),
				dark: picture("map-warta-dark.webp", "Peta sekitar Yogyakarta", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["hybrid", "remote"],
			relocate: true,
			timezone: "Asia/Jakarta",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: true,
			whatsapp: { show: true, number: "6281355524471" },
			form: false,
			profiles: true,
			note: t("Punya usulan tulisan, atau butuh editor? Kirim pesan; saya membalas dalam dua hari kerja."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
