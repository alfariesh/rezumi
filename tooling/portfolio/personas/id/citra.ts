import type { PersonaDefinition } from "../../persona";

/** Mozaik: Citra Maharani, a brand and visual designer in Denpasar (`mockups/mozaik.html`). */
export const citra: PersonaDefinition = {
	id: "citra",
	theme: "mozaik",
	resume: "kirana",
	username: "citra",
	accent: "rgba(29, 111, 115, 1)",
	photo: "citra.webp",
	portraits: { brutal: "brutal-portrait.webp" },
	profiles: [
		{ network: "Behance", username: "citramaharani", url: "https://www.behance.net/citramaharani", icon: "behance-01" },
		{ network: "Dribbble", username: "citramaharani", url: "https://dribbble.com/citramaharani", icon: "dribbble" },
		{
			network: "Instagram",
			username: "citra.maharani",
			url: "https://instagram.com/citra.maharani",
			icon: "instagram",
		},
	],
	minimal: "Brand designer di Denpasar, Bali.",
	long: {
		name: "Ni Luh Putu Citra Maharani Suryakusumadewiningrat",
		headline: "Brand & Visual Designer untuk identitas merek, kemasan, panduan merek, dan wayfinding usaha di Bali",
	},
	arabic: {
		headline: "مصممة علامات تجارية وهوية بصرية",
		greeting: "مصممة علامات تجارية في بالي، أساعد الفلل والمقاهي والحرفيين على امتلاك هوية سهلة التذكر ومتّسقة.",
		availability: "تتوفر مواعيد لمشاريع يناير 2026",
	},
	portfolio: ({ t, picture, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"Brand designer di Bali. Saya membantu vila, kedai kopi, dan perajin punya identitas yang mudah diingat dan konsisten.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Slot proyek Januari 2026 tersedia"),
				roles: ["Brand Designer", "Packaging Designer"],
				types: ["freelance", "part-time"],
			},
			highlights: [
				metric("hl-1", "klien identitas", 25, { suffix: "+" }),
				metric("hl-2", "toko penjual skincare", 85, {
					change: { direction: "up", text: "dari 12", good: true },
					before: 12,
				}),
			],
			buttons: [{ kind: "whatsapp" }, { kind: "contact", label: t("Kirim brief") }],
			effect: {
				phrases: [t("Desainer kemasan"), t("Desainer wayfinding")],
			},
		},
		about: {
			content: t(
				"<p><strong>Brand designer dengan sembilan tahun pengalaman membangun identitas untuk hospitality, kuliner, dan gaya hidup.</strong></p><p>Saya mengubah brief menjadi sistem visual yang jelas, dari logo dan tipografi hingga kemasan dan signage, lalu menjaganya tetap konsisten saat merek berkembang.</p>",
			),
		},
		works: {
			items: [
				work({
					id: "w-tenun",
					slug: "tenun-lestari",
					title: "Identitas Tenun Lestari",
					summary: "Identitas, kemasan, dan toko pop-up untuk koperasi 120 perajin tenun.",
					role: "Lead brand designer",
					date: "2024",
					tags: ["Identitas", "Kemasan", "Pop-up"],
					cover: "mozaik-1.webp",
					featured: true,
					metrics: [
						metric("m-fair", "Penjualan pameran", 2, {
							format: "multiplier",
							change: { direction: "up", text: "dari Rp93 jt", good: true },
							context: "pameran Jakarta pertama",
						}),
						metric("m-repeat", "Pembeli kembali", 38, {
							format: "percent",
							change: { direction: "up", text: "+21 poin", good: true },
							before: 17,
							series: [17, 21, 26, 30, 34, 38],
							context: "6 bulan setelah pameran",
						}),
						metric("m-weavers", "Perajin aktif", 120, {
							change: { direction: "up", text: "+34", good: true },
							before: 86,
							context: "anggota koperasi",
						}),
					],
					blocks: [
						text(
							"w-tenun-t",
							"<h3>Masalah</h3><p>Koperasi 120 penenun di Karangasem menjual kain terbaik, tapi di pameran mereka kalah menonjol dari merek kota. Kemasan dan papan nama dibuat seadanya.</p><h3>Peran saya</h3><ul><li>Riset motif bersama 12 penenun senior.</li><li>Merancang logo, sistem warna, label kain, dan kotak kemasan.</li><li>Mengarahkan desain toko pop-up untuk pameran Jakarta.</li></ul>",
						),
						{
							id: "w-tenun-g",
							type: "images",
							layout: "carousel",
							images: [
								{
									...picture("mozaik-g1.webp", "Motif dasar dari kain gringsing"),
									caption: t("Motif dasar dari kain gringsing"),
								},
								{
									...picture("mozaik-g2.webp", "Label dan kotak kain"),
									caption: t("Label dan kotak kain"),
								},
								{
									...picture("mozaik-g3.webp", "Toko pop-up di Jakarta"),
									caption: t("Toko pop-up di Jakarta"),
								},
							],
						},
						text(
							"w-tenun-p",
							"<h3>Proses</h3><p>Logo diambil dari pola dasar kain gringsing yang disederhanakan menjadi empat bentuk. Setiap penenun mendapat label dengan nama dan desanya.</p><p>Kemasan memakai karton daur ulang dan satu warna cetak agar biaya per kotak tetap di bawah Rp4.000.</p><blockquote><p>Pembeli ingin tahu siapa yang menenun kainnya. Label itu kini jadi bagian yang paling sering difoto.</p></blockquote>",
						),
						{
							id: "w-tenun-v",
							type: "video",
							provider: "youtube",
							videoId: "Vq7nLm3RkTe",
							title: t("Proses: dari motif ke logo"),
							thumbnail: picture("mozaik-g1.webp", "Video: dari motif ke logo"),
						},
						{
							id: "w-motif-figma",
							type: "embed",
							provider: "figma",
							ref: "board/Mt4Vq9Lc2Rk7Pz8Xw3Nb?node-id=4-120",
							title: t("Papan motif di Figma"),
							thumbnail: picture("mozaik-2.webp", "Figma: papan motif"),
						},
						{
							id: "w-tenun-pdf",
							type: "pdf",
							file: pdf("brand-guide", "Tenun Lestari brand guidelines", 32),
							title: t("Panduan merek Tenun Lestari"),
							pages: 32,
							bytes: 6_200_000,
							preview: picture("mozaik-pdf.webp", "Sampul panduan merek", {
								width: 640,
								height: 905,
							}),
						},
						{
							id: "w-tenun-l",
							type: "link",
							url: "https://www.behance.net/gallery/tenun-lestari-identity",
							title: t("Tenun Lestari — identitas & kemasan"),
							description: t("Studi kasus lengkap dengan mockup dan foto pop-up."),
							siteName: "behance.net",
							brandIcon: "behance-01",
						},
						text(
							"w-tenun-r",
							"<h3>Hasil</h3><p>Penjualan di pameran Jakarta pertama naik dua kali lipat dibanding pameran sebelumnya, dan 38% pembeli kembali membeli dalam enam bulan.</p>",
						),
					],
				}),
				work({
					id: "w-ubud",
					slug: "ubud-food-walk",
					title: "Penunjuk arah Ubud Food Walk",
					summary: "Peta, signage, dan set ikon untuk jalur kuliner sepanjang 3 km.",
					role: "Desainer wayfinding",
					date: "2023",
					tags: ["Signage", "Ikon"],
					cover: "mozaik-2.webp",
					metrics: [metric("m-ubud", "Pengunjung/bulan", 9000, { format: "compact" })],
					blocks: [
						text("w-ubud-t", "<p>Dua belas titik, satu warna per jalan, dan ikon yang terbaca turis tanpa kata.</p>"),
					],
				}),
				work({
					id: "w-segara",
					slug: "sari-segara",
					title: "Rebranding Sari Segara",
					summary: "Skincare lokal Bali dengan kemasan baru; toko penjualnya naik dari 12 ke 85.",
					role: "Senior brand designer",
					date: "2023",
					tags: ["Kemasan", "Rebranding"],
					cover: "mozaik-3.webp",
					metrics: [
						metric("m-segara", "Toko penjual", 85, {
							change: { direction: "up", text: "dari 12", good: true },
							before: 12,
						}),
					],
					blocks: [
						text(
							"w-segara-t",
							"<p>Botol bening kehijauan, tanda ombak, dan label yang tahan di rak kamar mandi yang basah.</p>",
						),
					],
				}),
				work({
					id: "w-sanur",
					slug: "kopi-pagi-sanur",
					title: "Sistem identitas Kopi Pagi Sanur",
					summary: "Satu panduan merek untuk 40 gerai, dari cangkir sampai papan menu.",
					role: "Brand designer",
					date: "2022",
					tags: ["Panduan merek"],
					cover: "mozaik-4.webp",
					metrics: [metric("m-sanur", "Gerai", 40)],
					blocks: [
						text(
							"w-sanur-t",
							"<p>Setiap kepala gerai mendapat panduan 24 halaman yang sama dan satu folder file siap pakai.</p>",
						),
					],
				}),
				work({
					id: "w-library",
					slug: "pustaka-ilustrasi",
					title: "Pustaka ilustrasi bersama",
					summary: "Ilustrasi modular untuk 10 merek ritel; waktu produksi konten turun separuh.",
					role: "Visual designer · Ombak Digital",
					date: "2021",
					tags: ["Ilustrasi", "Sistem"],
					cover: "mozaik-5.webp",
					metrics: [
						metric("m-library", "Waktu produksi", -50, {
							format: "percent",
							change: { direction: "down", text: "−50%", good: true },
						}),
					],
					blocks: [
						text(
							"w-library-t",
							"<p>Dua ratus bentuk yang bisa digabung menjadi adegan, setiap merek dengan paletnya sendiri.</p>",
						),
					],
				}),
				work({
					id: "w-homecoming",
					slug: "pulang-kampung",
					title: "Kampanye “Pulang Kampung”",
					summary: "Kampanye Lebaran untuk jaringan ritel yang menjangkau 6 juta orang.",
					role: "Visual designer",
					date: "2020",
					tags: ["Kampanye", "Sosial"],
					cover: "mozaik-6.webp",
					metrics: [metric("m-homecoming", "Jangkauan", 6_000_000, { format: "compact" })],
					blocks: [
						text("w-homecoming-t", "<p>Cerita perjalanan pulang, digambar sebagai kartu pos dari dua belas kota.</p>"),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Identitas merek lengkap"),
					description: t("Logo, warna, tipografi, dan aplikasi utama dalam enam minggu."),
					price: t("Mulai Rp18 jt"),
					cta: { kind: "whatsapp", label: t("Tanya lewat WhatsApp") },
				},
				{
					id: "sv-2",
					title: t("Desain kemasan"),
					description: t("Kemasan siap cetak, termasuk mockup dan pendampingan ke percetakan."),
					price: t("Mulai Rp6 jt / SKU"),
					cta: { kind: "contact", label: t("Pesan lewat form") },
				},
				{
					id: "sv-3",
					title: t("Panduan merek"),
					description: t("Buku panduan yang dipakai tim dan vendor tanpa perlu bertanya."),
					price: t("Mulai Rp8 jt"),
					cta: { kind: "contact", label: t("Pesan lewat form") },
				},
				{
					id: "sv-4",
					title: "Signage & wayfinding",
					description: t("Papan nama, peta, dan ikon untuk ruang publik atau usaha."),
					price: t("Sesuai cakupan"),
					cta: { kind: "contact", label: t("Pesan lewat form") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t("Citra membuat koperasi kami terlihat sekelas butik, tanpa kehilangan cerita para penenun."),
					name: "Ni Made Sari",
					role: t("Ketua, Koperasi Tenun Lestari"),
					consent: true,
				},
				{
					id: "ts-2",
					quote: t("Panduan mereknya rapi sekali. Tim kami di 40 gerai akhirnya memakai logo yang sama."),
					name: "Gede Arimbawa",
					role: t("Operasional, Kopi Pagi Sanur"),
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Cepat, teliti, dan selalu datang dengan tiga arah yang benar-benar berbeda."),
					name: "Laura Hendrawan",
					role: "Marketing Lead, Sari Segara",
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "process",
				title: t("Cara saya bekerja"),
				content: t(
					"<ol><li><strong>Brief.</strong> Satu jam ngobrol tentang usaha, pelanggan, dan pesaing.</li><li><strong>Arah.</strong> Tiga arah visual yang benar-benar berbeda untuk dipilih.</li><li><strong>Sistem.</strong> Logo, warna, huruf, dan aplikasi utama.</li><li><strong>Serah terima.</strong> File siap pakai dan panduan merek.</li></ol>",
				),
				hidden: false,
			},
		],
		location: {
			label: "Denpasar, Bali",
			point: { lat: -8.65, lng: 115.22, precision: "city" },
			showMap: true,
			map: {
				light: picture("map-mozaik-light.webp", "Peta sekitar Denpasar", {
					width: 800,
					height: 480,
				}),
				dark: picture("map-mozaik-dark.webp", "Peta sekitar Denpasar", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["remote", "onsite"],
			relocate: true,
			timezone: "Asia/Makassar",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: true,
			whatsapp: { show: true, number: "6281755506125" },
			form: false,
			profiles: true,
			note: t("Punya usaha yang butuh identitas baru? Kirim briefmu, saya balas dalam 24 jam."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
