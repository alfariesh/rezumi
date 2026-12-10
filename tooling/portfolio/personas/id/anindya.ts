import type { PersonaDefinition } from "../../persona";

/** Prima: Anindya Dewi, a private banker in Jakarta (`mockups/prima.html`). Client names are disguised. */
export const anindya: PersonaDefinition = {
	id: "anindya",
	theme: "prima",
	resume: "purnama",
	username: "anindya",
	accent: "rgba(22, 30, 52, 1)",
	photo: "anindya.webp",
	profiles: [
		{
			network: "LinkedIn",
			username: "anindyadewi",
			url: "https://www.linkedin.com/in/anindyadewi",
			icon: "linkedin-02",
		},
	],
	minimal: "Private banker di Jakarta.",
	long: {
		name: "Raden Ajeng Anindya Dewi Prameswarikusumaningrum",
		headline:
			"Senior Relationship Manager untuk private banking, perencanaan suksesi keluarga, dan portofolio pendapatan tetap",
	},
	arabic: {
		headline: "مديرة علاقات أولى · الخدمات المصرفية الخاصة",
		greeting: "أرافق العائلات في إدارة ثرواتها عبر الأجيال، من خلافة الأعمال إلى تعليم الأبناء في الخارج.",
		availability: "متاحة لمنصب رئيسة الخدمات المصرفية الخاصة",
	},
	portfolio: ({ t, picture, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"Saya mendampingi keluarga menata kekayaan lintas generasi, dari suksesi usaha hingga pendidikan anak di luar negeri.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Terbuka untuk peran Head of Private Banking"),
				roles: ["Head of Private Banking", "Wealth Advisory Lead"],
				types: ["full-time"],
			},
			highlights: [
				metric("hl-1", "Aset dikelola", 4_600_000_000_000, {
					format: "currency",
					currency: "IDR",
					context: "48 keluarga",
				}),
				metric("hl-2", "Pertumbuhan portofolio", 38, {
					format: "percent",
					prefix: "+",
					context: "dalam 3 tahun",
				}),
				metric("hl-3", "Dana baru 2025", 1_200_000_000_000, {
					format: "currency",
					currency: "IDR",
					context: "tertinggi dari 26 banker",
				}),
				metric("hl-4", "Retensi nasabah utama", 100, {
					format: "percent",
					context: "5 tahun terakhir",
				}),
			],
			buttons: [
				{ kind: "pdf", label: t("Unduh CV (PDF)") },
				{ kind: "contact", label: t("Jadwalkan perkenalan") },
			],
			effect: {
				phrases: [t("Penasihat kekayaan"), t("Pendamping suksesi keluarga")],
			},
		},
		about: {
			content: t(
				"<p><strong>Private banker dengan empat belas tahun pengalaman di manajemen kekayaan.</strong> Kini saya mendampingi 48 keluarga dengan total aset Rp4,6 T.</p><p>Saya menyusun portofolio sesuai tujuan keluarga dan menjaga hubungan jangka panjang: tak satu pun dari 20 nasabah utama saya berpindah dalam lima tahun terakhir.</p>",
			),
		},
		works: {
			items: [
				work({
					id: "w-succession",
					slug: "suksesi-keluarga",
					title: "Suksesi usaha keluarga generasi kedua",
					summary: "Menata ulang aset Rp1,1 T agar tiga bersaudara bisa meneruskan usaha tanpa sengketa.",
					role: "Relationship manager utama",
					date: "2024",
					tags: ["Suksesi", "Family office"],
					cover: "prima-1.webp",
					featured: true,
					metrics: [
						metric("m-assets", "Aset yang ditata", 1_100_000_000_000, {
							format: "currency",
							currency: "IDR",
							change: { direction: "up", text: "+77%", good: true },
							before: 620_000_000_000,
							series: [620, 690, 760, 840, 930, 1020, 1100],
							context: "usaha, properti, dan portofolio",
						}),
						metric("m-meetings", "Rapat keluarga sampai sepakat", 3, {
							change: { direction: "down", text: "dari 11", good: true },
							before: 11,
							context: "per keputusan besar",
						}),
						metric("m-tax", "Biaya pajak peralihan", -18, {
							format: "percent",
							change: { direction: "down", text: "−18%", good: true },
							context: "dibanding skenario awal",
						}),
					],
					blocks: [
						text(
							"w-succession-t",
							"<h3>Masalah</h3><p>Tiga bersaudara mewarisi usaha distribusi dan aset properti. Tanpa rencana tertulis, setiap rapat keluarga berakhir tanpa keputusan.</p><h3>Peran saya</h3><ul><li>Memimpin 14 rapat keluarga bersama penasihat pajak dan notaris.</li><li>Menyusun peta aset dan skenario peralihan lima tahun.</li><li>Menjaga satu dokumen keputusan yang disetujui ketiga ahli waris.</li></ul>",
						),
						{
							id: "w-succession-g",
							type: "images",
							layout: "grid",
							images: [
								{
									...picture("prima-g1.webp", "Peta aset sebelum penataan"),
									caption: t("Peta aset sebelum penataan"),
								},
								{
									...picture("prima-g2.webp", "Struktur kepemilikan baru"),
									caption: t("Struktur kepemilikan baru"),
								},
								{
									...picture("prima-g3.webp", "Jadwal peralihan lima tahun"),
									caption: t("Jadwal peralihan lima tahun"),
								},
							],
						},
						text(
							"w-succession-p",
							"<h3>Proses</h3><p>Kami mulai dari pertanyaan, bukan produk: siapa yang ingin menjalankan usaha, siapa yang ingin keluar, dan apa yang dianggap adil oleh orang tua.</p><p>Setiap skenario ditulis dengan angka pajak, risiko, dan dampaknya pada usaha, lalu dibahas satu per satu.</p><blockquote><p>Keluarga tidak butuh produk baru. Mereka butuh satu dokumen yang sama-sama mereka pahami.</p></blockquote>",
						),
						{
							id: "w-succession-v",
							type: "video",
							provider: "youtube",
							videoId: "Hq4mTt9WbZe",
							title: t("Wawancara: menyiapkan generasi penerus"),
							thumbnail: picture("prima-g1.webp", "Video: menyiapkan generasi penerus"),
						},
						{
							id: "w-fam-slides",
							type: "embed",
							provider: "google-slides",
							ref: "1Kq8ZtR4mVn2Lc7Pw9Xb3Hy6Jd0Fs5Ga1Te",
							title: t("Slide lokakarya suksesi keluarga"),
						},
						{
							id: "w-succession-pdf",
							type: "pdf",
							file: pdf("family-review", "Family review framework", 9),
							title: t("Kerangka tinjauan keluarga (contoh tanpa data nasabah)"),
							pages: 9,
							bytes: 1_100_000,
							preview: picture("prima-pdf.webp", "Halaman pertama kerangka", {
								width: 640,
								height: 905,
							}),
						},
						{
							id: "w-succession-l",
							type: "link",
							url: "https://www.linkedin.com/pulse/five-questions-succession-anindya-dewi",
							title: t("Lima pertanyaan sebelum menyusun rencana suksesi"),
							description: t("Tulisan untuk buletin nasabah, kini dipakai sebagai bahan pelatihan RM."),
							siteName: "linkedin.com",
							brandIcon: "linkedin-02",
						},
						text(
							"w-succession-r",
							"<h3>Hasil</h3><p>Ketiga bersaudara menandatangani rencana suksesi dalam tujuh bulan. Usaha tetap berjalan tanpa gangguan, dan aset yang ditata kini Rp1,1 T.</p>",
						),
					],
				}),
				work({
					id: "w-education",
					slug: "dana-pendidikan",
					title: "Dana pendidikan tiga anak di luar negeri",
					summary: "Rencana 12 tahun dengan obligasi bertingkat; target dana tercapai dua tahun lebih cepat.",
					role: "Perencana portofolio",
					date: "2021–2025",
					tags: ["Pendidikan", "Obligasi"],
					cover: "prima-2.webp",
					metrics: [
						metric("m-education", "Lebih cepat", "2 tahun", {
							change: { direction: "up", text: "dari rencana", good: true },
						}),
					],
					blocks: [
						text(
							"w-education-t",
							"<p>Setiap tanggal kuliah anak punya obligasinya sendiri, jadi tak ada pembayaran yang bergantung pada pasar bulan itu.</p>",
						),
					],
				}),
				work({
					id: "w-review",
					slug: "tinjauan-kuartalan",
					title: "Tinjauan keluarga per kuartal",
					summary: "Format rapat bersama penasihat pajak dan hukum, diadopsi seluruh tim private banking.",
					role: "Penggagas",
					date: "2021",
					tags: ["Proses", "Tim"],
					cover: "prima-3.webp",
					metrics: [metric("m-review", "Banker yang memakai", 26)],
					blocks: [
						text(
							"w-review-t",
							"<p>Satu agenda, satu halaman angka, dan satu daftar keputusan yang dikirim ke keluarga keesokan harinya.</p>",
						),
					],
				}),
				work({
					id: "w-audit",
					slug: "obligasi-audit",
					title: "Portofolio obligasi tanpa temuan audit",
					summary: "Empat audit berturut-turut tanpa temuan untuk portofolio pendapatan tetap Rp2,1 T.",
					role: "Relationship manager",
					date: "2018–2021",
					tags: ["Kepatuhan", "Pendapatan tetap"],
					cover: "prima-4.webp",
					metrics: [metric("m-audit", "Temuan audit", 0, { context: "4 audit" })],
					blocks: [
						text(
							"w-audit-t",
							"<p>Setiap transaksi membawa catatan kesesuaian dan tanda tangan nasabah sebelum dieksekusi.</p>",
						),
					],
				}),
				work({
					id: "w-coaching",
					slug: "pembinaan-rm",
					title: "Membina RM junior",
					summary: "Pendampingan enam bulan; dua dari tiga RM dipromosikan dalam 18 bulan.",
					role: "Mentor",
					date: "2023–2025",
					tags: ["Kepemimpinan"],
					cover: "prima-5.webp",
					metrics: [metric("m-coaching", "Dipromosikan", "2 dari 3")],
					blocks: [
						text(
							"w-coaching-t",
							"<p>Telepon nasabah bersama setiap minggu, lalu satu pelajaran tertulis setelahnya.</p>",
						),
					],
				}),
				work({
					id: "w-priority",
					slug: "nasabah-prioritas",
					title: "Rencana per segmen nasabah prioritas",
					summary: "Menata ulang 220 nasabah prioritas berdana Rp1,3 T; pendapatan fee naik 52%.",
					role: "Relationship manager",
					date: "2014–2018",
					tags: ["Segmentasi", "Penjualan"],
					cover: "prima-6.webp",
					metrics: [
						metric("m-priority", "Pendapatan fee", 52, {
							format: "percent",
							prefix: "+",
							change: { direction: "up", text: "+52%", good: true },
						}),
					],
					blocks: [
						text(
							"w-priority-t",
							"<p>Empat segmen, masing-masing dengan ritme kontak dan pilihan produknya sendiri.</p>",
						),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Pembicara seminar"),
					description: t("Topik: perencanaan suksesi keluarga, investasi pendapatan tetap, dan etika penasihat."),
					cta: { kind: "contact", label: t("Pesan lewat form") },
				},
				{
					id: "sv-2",
					title: t("Pelatihan relationship manager"),
					description: t("Kelas dua hari untuk RM baru: membaca kebutuhan keluarga, KYC, dan tinjauan berkala."),
					price: t("Mulai Rp12 jt / kelas"),
					cta: { kind: "contact", label: t("Pesan lewat form") },
				},
				{
					id: "sv-3",
					title: t("Mentoring karier perbankan"),
					description: t("Empat sesi untuk lulusan dan officer muda yang ingin masuk private banking."),
					price: t("Rp900 rb / sesi"),
					cta: { kind: "whatsapp", label: t("Tanya lewat WhatsApp") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"Anindya adalah alasan banyak keluarga bertahan bersama kami. Ia mendengar lebih dulu, baru menyarankan.",
					),
					name: "Ratna Dewanti",
					role: "Head of Private Banking, Bank Karsa Utama",
					consent: true,
				},
				{
					id: "ts-2",
					quote: t(
						"Tinjauan kuartalan yang ia rancang kini jadi standar tim. Rapat lebih singkat, keputusan lebih jelas.",
					),
					name: "Harun Siswanto",
					role: t("Penasihat pajak keluarga"),
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Mentoring dengan Bu Anindya membuat saya siap memegang portofolio pertama saya."),
					name: "Alya Prameswari",
					role: "Relationship Manager, Bank Karsa Utama",
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "principles",
				title: t("Prinsip kerja"),
				content: t(
					"<ol><li>Kepentingan keluarga di atas target penjualan.</li><li>Setiap saran ditulis, lengkap dengan risikonya.</li><li>Tinjauan rutin, bukan hanya saat pasar turun.</li></ol>",
				),
				hidden: false,
			},
		],
		location: {
			label: "Jakarta, Indonesia",
			point: { lat: -6.2, lng: 106.85, precision: "city" },
			showMap: true,
			map: {
				light: picture("map-prima-light.webp", "Peta sekitar Jakarta", {
					width: 800,
					height: 480,
				}),
				dark: picture("map-prima-dark.webp", "Peta sekitar Jakarta", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["onsite", "hybrid"],
			relocate: false,
			timezone: "Asia/Jakarta",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: false,
			whatsapp: { show: true, number: "6281555560937" },
			form: false,
			profiles: true,
			note: t("Ingin berdiskusi tentang peran atau undangan bicara? Saya membalas dalam dua hari kerja."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
