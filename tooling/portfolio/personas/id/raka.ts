import type { PersonaDefinition } from "../../persona";

/**
 * Sintaks: Raka Mahendra, who leads data analytics and analytics engineering at a marketplace in Jakarta (the
 * gallery's Horizon resume). His works read as repositories, so their tags are the tools they're built with. Every
 * company, repository, number and person here is made up; the images are `images/sintaks-*.webp`.
 */
export const raka: PersonaDefinition = {
	id: "raka",
	theme: "sintaks",
	resume: "horizon",
	username: "raka",
	accent: "rgba(34, 197, 94, 1)",
	photo: "raka.webp",
	profiles: [
		{ network: "GitHub", username: "rakamahendra", url: "https://github.com/rakamahendra", icon: "github" },
		{
			network: "LinkedIn",
			username: "rakamahendra",
			url: "https://www.linkedin.com/in/rakamahendra",
			icon: "linkedin-02",
		},
	],
	minimal: "Analytics engineer di Jakarta.",
	long: {
		name: "Raden Mas Raka Mahendra Wiryodiningratkusumo",
		headline:
			"Head of Data Analytics dan analytics engineering untuk marketplace, platform eksperimen, dan lapisan metrik",
	},
	arabic: {
		headline: "قائد هندسة التحليلات · SQL وPython وdbt",
		greeting: "أبني طبقة بيانات تثق بها الشركة: تعريف واحد لكل مقياس، مُختبَر مثل الشيفرة، وسريع بما يكفي للسؤال التالي.",
		availability: "متاح لأدوار مهندس تحليلات أول",
	},
	portfolio: ({ t, picture, pdf, metric, text, work }) => ({
		basics: {
			headline: t("Lead analytics engineering · SQL, Python, dbt"),
		},
		hero: {
			greeting: t(
				"Saya membangun lapisan data yang bisa dipercaya: satu definisi per metrik, diuji seperti kode, cukup cepat untuk pertanyaan berikutnya.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Terbuka untuk peran staff analytics engineer"),
				roles: ["Staff Analytics Engineer", "Head of Data"],
				types: ["full-time", "contract"],
			},
			highlights: [
				metric("hl-1", "Pengguna metrik per minggu", 1800),
				metric("hl-2", "Biaya warehouse", -46, { format: "percent" }),
				metric("hl-3", "Eksperimen per tahun", 220),
				metric("hl-4", "Tambahan GMV 2025", 310_000_000_000, {
					format: "currency",
					currency: "IDR",
				}),
			],
			buttons: [
				{ kind: "link", url: "https://github.com/rakamahendra", label: "GitHub" },
				{ kind: "resume", label: t("Lihat CV") },
				{ kind: "contact", label: t("Hubungi saya") },
			],
			effect: { phrases: [t("Analytics engineer"), "dbt · BigQuery · Python"] },
		},
		about: {
			content: t(
				"<p><strong>Dua belas tahun mengubah pertanyaan menjadi SQL yang teruji.</strong> Saya mulai di risiko kredit sebuah bank, pindah ke logistik, dan kini memimpin 24 analis dan analytics engineer di Seranta, marketplace dengan 30 juta pembeli.</p><p>Saya peduli pada bagian yang membosankan: definisi metrik di version control, tes yang gagal sebelum dasbor salah, dan dokumentasi yang benar-benar dibaca. Itulah yang membuat tim bisa bertanya hal berikutnya, bukan berdebat soal angka kemarin.</p>",
			),
		},
		works: {
			items: [
				{
					...work({
						id: "w-metrics",
						slug: "metrics-layer",
						title: "Lapisan metrik bersama di dbt",
						summary:
							"Satu definisi teruji untuk 340 metrik bisnis, dipakai 1.800 orang per minggu; biaya kueri warehouse turun 46%.",
						role: "Tech lead",
						date: "2023–2025",
						tags: ["dbt", "SQL", "BigQuery"],
						cover: "sintaks-1.webp",
						featured: true,
						metrics: [
							metric("m-cost", "Biaya kueri warehouse", -46, {
								format: "percent",
								change: { direction: "down", text: "vs 2023", good: true },
								series: [100, 96, 88, 79, 70, 63, 58, 54],
								context: "per bulan, dibanding tahun sebelumnya",
							}),
							metric("m-users", "Pengguna per minggu", 1800, {
								change: { direction: "up", text: "dari 240", good: true },
								before: 240,
								series: [240, 410, 690, 920, 1240, 1500, 1800],
							}),
							metric("m-tests", "Tes data di CI", 1260, {
								progress: 84,
								context: "84% model sudah teruji",
							}),
						],
						blocks: [
							text(
								"w-metrics-t",
								"<h3>Masalah</h3><p>Keuangan, pemasaran, dan produk masing-masing punya <strong>GMV</strong> sendiri. Tiga dasbor, tiga angka, dan satu rapat mingguan untuk menentukan mana yang benar.</p><h3>Yang saya bangun</h3><ul><li>Proyek dbt tempat setiap metrik punya satu definisi, satu pemilik, dan satu tes.</li><li>Model inkremental dan tabel berpartisi, jadi dasbor membaca hari, bukan tahun.</li><li>Aturan tinjauan singkat: tak ada metrik masuk dasbor tanpa pull request.</li></ul>",
							),
							{
								id: "w-metrics-g",
								type: "images",
								layout: "grid",
								images: [
									{
										...picture("sintaks-g1.webp", "Dasbor metrik"),
										caption: t("Dasbor yang kini dibaca semua tim"),
									},
									{
										...picture("sintaks-g2.webp", "Silsilah dari sumber ke metrik"),
										caption: t("Silsilah dari pesanan mentah ke GMV"),
									},
									{
										...picture("sintaks-g3.webp", "Biaya warehouse per bulan"),
										caption: t("Biaya warehouse per bulan"),
									},
								],
							},
							text(
								"w-metrics-p",
								"<h3>Cara kami menerapkannya</h3><p>Kami memindahkan satu metrik setiap minggu, mulai dari yang paling sering diperdebatkan. Setiap perpindahan disertai catatan singkat: angka lama, angka baru, dan alasan perbedaannya.</p><blockquote><p>Satu metrik yang tak lagi diperdebatkan lebih berharga dari sepuluh dasbor.</p></blockquote>",
							),
							{
								id: "w-metrics-v",
								type: "video",
								provider: "youtube",
								videoId: "Rk3mXb7QpLs",
								title: t("Talk: menguji metrik seperti kode"),
								thumbnail: picture("sintaks-1.webp", "Video: menguji metrik seperti kode"),
							},
							{
								id: "w-raka-loom",
								type: "embed",
								provider: "loom",
								ref: "8c1e4f02b7a94d3e9f6a1b5c2d7e0f48",
								title: t("Penjelasan: lapisan metrik dalam lima menit"),
							},
							{
								id: "w-raka-figma",
								type: "embed",
								provider: "figma",
								ref: "design/Rk4Zq8Lc2Vt7Pm9Xw3Nb?node-id=2-48",
								title: t("Tata letak dasbor di Figma"),
								thumbnail: picture("sintaks-2.webp", "Figma: tata letak dasbor"),
							},
							{
								id: "w-metrics-s",
								type: "embed",
								provider: "google-slides",
								ref: "1sKq9RkM4fJ2tLwPz8VbXn3HcYdQe7UaBm5",
								title: t("Slide: satu angka per pertanyaan"),
								thumbnail: picture("sintaks-slides.webp", "Slide pertama talk"),
							},
							{
								id: "w-metrics-pdf",
								type: "pdf",
								file: pdf("metric-handbook", "Metric definitions handbook", 14),
								title: t("Buku saku definisi metrik (contoh publik)"),
								pages: 14,
								bytes: 1_600_000,
								preview: picture("sintaks-pdf.webp", "Halaman pertama buku saku", {
									width: 640,
									height: 905,
								}),
							},
							{
								id: "w-metrics-l",
								type: "link",
								url: "https://medium.com/@rakamahendra/one-definition-per-metric",
								title: t("Satu definisi per metrik: catatan migrasi dbt"),
								description: t("Apa yang dipindahkan lebih dulu, apa yang rusak, dan aturan tinjauan yang bertahan."),
								siteName: "medium.com",
								brandIcon: "medium",
							},
							text(
								"w-metrics-r",
								"<h3>Hasil</h3><p>Tiga angka GMV menjadi satu. Debat mingguan berubah jadi tinjauan mingguan, dan tagihan warehouse turun hampir separuh.</p>",
							),
						],
					}),
					primaryLink: { label: t("Kode"), url: "https://github.com/rakamahendra/metrics-layer" },
				},
				{
					...work({
						id: "w-experiments",
						slug: "experiment-platform",
						title: "Platform eksperimen",
						summary:
							"Dari enam uji per kuartal menjadi 220 per tahun, dengan hasil yang dibaca sama oleh seluruh perusahaan.",
						role: "Product owner",
						date: "2022–2024",
						tags: ["Python", "Airflow", "Statistika"],
						cover: "sintaks-2.webp",
						metrics: [metric("m-exp", "Uji per tahun", 220)],
						blocks: [
							text(
								"w-experiments-t",
								"<p>Setiap uji dimulai dari templat yang sudah berisi metrik, efek minimum, dan ukuran sampelnya. Airflow memeriksa pembagian setiap jam dan menghentikan uji yang menyimpang.</p><p>Hasilnya datang dengan satu kalimat yang bisa diulang product manager di rapat.</p>",
							),
						],
					}),
					primaryLink: { label: t("Kode"), url: "https://github.com/rakamahendra/abacus" },
				},
				work({
					id: "w-uplift",
					slug: "voucher-uplift",
					title: "Model uplift untuk voucher",
					summary:
						"Voucher hanya untuk pembeli yang tak akan berbelanja tanpanya: GMV sama dengan biaya promo 28% lebih hemat.",
					role: "Analis utama",
					date: "2024",
					tags: ["Python", "scikit-learn", "SQL"],
					cover: "sintaks-3.webp",
					metrics: [
						metric("m-uplift", "Biaya promo", -28, {
							format: "percent",
							change: { direction: "down", text: "−28%", good: true },
						}),
					],
					blocks: [
						text(
							"w-uplift-t",
							"<p>Pendekatan uplift dua model, diperiksa terhadap kelompok kontrol setiap minggu. Bagian tersulit bukan modelnya, tetapi menyepakati bahwa pembeli yang tetap berbelanja adalah voucher yang terbuang.</p>",
						),
					],
				}),
				work({
					id: "w-forecast",
					slug: "seller-forecasts",
					title: "Prakiraan permintaan per seller",
					summary:
						"Prakiraan mingguan untuk 60.000 seller, dikirim ke tempat mereka mengisi stok; stok habis turun 23%.",
					role: "Analytics lead",
					date: "2020–2022",
					tags: ["Python", "Deret waktu", "BigQuery"],
					cover: "sintaks-4.webp",
					metrics: [
						metric("m-forecast", "Stok habis", -23, {
							format: "percent",
							change: { direction: "down", text: "−23%", good: true },
						}),
					],
					blocks: [
						text(
							"w-forecast-t",
							"<p>Satu model per kategori, bukan per seller: seller kecil meminjam kekuatan dari rak tempat mereka berada.</p>",
						),
					],
				}),
				work({
					id: "w-eta",
					slug: "delivery-eta",
					title: "Waktu kirim untuk 140 hub",
					summary: "Model waktu kirim yang dipakai hub untuk menyusun shift; paket terlambat turun 18%.",
					role: "Senior data analyst",
					date: "2017–2019",
					tags: ["SQL", "Python", "Geospasial"],
					cover: "sintaks-5.webp",
					metrics: [
						metric("m-eta", "Paket terlambat", -18, {
							format: "percent",
							change: { direction: "down", text: "−18%", good: true },
						}),
					],
					blocks: [
						text(
							"w-eta-t",
							"<p>Setiap hub mendapat angka paginya sendiri: berapa paket akan terlambat hari ini bila tak ada yang diubah.</p>",
						),
					],
				}),
				work({
					id: "w-academy",
					slug: "analytics-academy",
					title: "Analytics Academy",
					summary:
						"Kursus SQL internal: 420 staf produk, pemasaran, dan operasional kini menjawab pertanyaannya sendiri.",
					role: "Penggagas dan pengajar",
					date: "2023–2025",
					tags: ["SQL", "Looker"],
					cover: "sintaks-6.webp",
					metrics: [metric("m-academy", "Peserta lulus", 420)],
					blocks: [
						text(
							"w-academy-t",
							"<p>Enam minggu, satu pertanyaan nyata per minggu, dan proyek akhir yang masuk ke dasbor tim sendiri.</p>",
						),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Tinjauan proyek dbt"),
					description: t(
						"Dua minggu meninjau model, tes, dan tagihan warehouse Anda, diakhiri daftar perbaikan berurut sesuai penghematannya.",
					),
					price: t("Mulai Rp25 jt"),
					icon: "source-code",
					cta: { kind: "contact", label: t("Tanya lewat form") },
				},
				{
					id: "sv-2",
					title: t("Lokakarya metrik"),
					description: t(
						"Satu hari bersama pimpinan produk dan keuangan untuk menyepakati sepuluh angka terpenting dan pemiliknya.",
					),
					price: t("Rp15 jt / hari"),
					icon: "analytics-01",
					cta: { kind: "contact", label: t("Tanya lewat form") },
				},
				{
					id: "sv-3",
					title: t("Mentoring untuk analis data"),
					description: t("Empat sesi tentang SQL, pemodelan, dan menyampaikan hasil dalam satu kalimat."),
					price: t("Rp750 rb / sesi"),
					icon: "teaching",
					cta: { kind: "whatsapp", label: t("Tanya lewat WhatsApp") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"Raka membuat angka kami membosankan dalam arti terbaik: setiap tim kini mendapat jawaban yang sama untuk pertanyaan yang sama.",
					),
					name: "Dewi Anggraini",
					role: "VP Finance, Seranta",
					consent: true,
				},
				{
					id: "ts-2",
					quote: t(
						"Platform eksperimen mengubah cara kami merilis. Kami berhenti berdebat soal hasil dan mulai menjalankan lebih banyak uji.",
					),
					name: "Bimo Prasetyo",
					role: "Group Product Manager, Seranta",
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Tinjauan dbt-nya memangkas tagihan BigQuery bulanan kami hampir separuh dalam enam minggu."),
					name: "Sekar Wulandari",
					role: "CTO, Kedai Daring",
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "now",
				title: t("Sekarang"),
				content: t(
					"<ul><li>Menulis panduan singkat menguji metrik di dbt.</li><li>Membimbing dua analis yang pindah ke analytics engineering.</li><li>Menyusun ulang kursus SQL Academy untuk sintaks pipe baru BigQuery.</li></ul>",
				),
				hidden: false,
			},
		],
		location: {
			label: "Jakarta, Indonesia",
			point: { lat: -6.2, lng: 106.85, precision: "city" },
			showMap: true,
			map: {
				light: picture("map-sintaks-light.webp", "Peta sekitar Jakarta", {
					width: 800,
					height: 480,
				}),
				dark: picture("map-sintaks-dark.webp", "Peta sekitar Jakarta", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["remote", "hybrid"],
			relocate: false,
			timezone: "Asia/Jakarta",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: false,
			whatsapp: { show: true, number: "6281155532690" },
			form: false,
			profiles: true,
			note: t("Punya masalah data yang butuh mata kedua? Saya membalas dalam dua hari kerja."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
