import type { PersonaDefinition } from "../../persona";

/** Lugas: Nadia Rahmawati, a payments product manager in Jakarta (`mockups/lugas.html`). */
export const nadia: PersonaDefinition = {
	id: "nadia",
	theme: "lugas",
	resume: "meridian",
	username: "nadia",
	accent: "rgba(31, 58, 104, 1)",
	photo: "nadia.webp",
	portraits: { paper: "paper-portrait.webp" },
	profiles: [
		{
			network: "LinkedIn",
			username: "nadiarahmawati",
			url: "https://www.linkedin.com/in/nadiarahmawati",
			icon: "linkedin-02",
		},
	],
	minimal: "Product manager pembayaran digital di Jakarta.",
	long: {
		name: "Nadia Kusumawardhaniputri Rahmawati Puspitasari",
		headline: "Senior Product Manager untuk pembayaran digital, merchant, dan eksperimen produk berskala besar",
	},
	arabic: {
		headline: "مديرة منتجات أولى · المدفوعات",
		greeting: "أبني منتجات دفع يستخدمها الملايين كل يوم، وأحرص على أن يكون كل إصدار قابلاً للقياس.",
		availability: "متاحة لدور قائدة منتجات",
	},
	portfolio: ({ t, picture, pdf, metric, text, work }) => ({
		hero: {
			greeting: t(
				"Saya membangun produk pembayaran yang dipakai jutaan orang setiap hari, dan memastikan setiap rilis bisa diukur.",
			),
			showPicture: true,
			availability: {
				show: true,
				text: t("Terbuka untuk peran Lead PM"),
				roles: ["Lead Product Manager", "Head of Payments Product"],
				types: ["full-time"],
			},
			highlights: [
				metric("hl-1", "pengguna QR per bulan", 4_000_000, { format: "compact" }),
				metric("hl-2", "pembayaran berhasil", 97.5, { format: "percent" }),
				metric("hl-3", "uji A/B per tahun", 40, { suffix: "+" }),
			],
			buttons: [{ kind: "resume" }, { kind: "pdf" }, { kind: "contact" }],
			effect: {
				phrases: [t("Pemimpin produk pembayaran"), t("Pelatih eksperimen")],
			},
		},
		about: {
			content: t(
				"<p><strong>Product manager dengan delapan tahun pengalaman di pembayaran digital</strong>, dari pendaftaran merchant hingga pembayaran QR yang dipakai 4 juta orang setiap bulan.</p><p>Saya mengubah riset dan data menjadi roadmap yang dipercaya tim engineering, lalu merilis dalam langkah kecil yang terukur. Di luar kantor, saya membimbing PM pemula dan menulis catatan produk setiap Jumat.</p>",
			),
		},
		works: {
			items: [
				work({
					id: "w-qr",
					slug: "qr-checkout",
					title: "QR checkout yang jarang gagal",
					summary:
						"Menata ulang alur bayar QR untuk 4 juta pengguna: dari 91% menjadi 97,5% pembayaran berhasil dalam empat kuartal.",
					role: "Senior PM · tim 11 orang",
					date: "2022–2024",
					tags: ["Pembayaran", "Eksperimen", "Mobile"],
					cover: "lugas-1.webp",
					featured: true,
					metrics: [
						metric("m-qr", "Pembayaran berhasil", 97.5, {
							format: "percent",
							change: { direction: "up", text: "+6,5 poin", good: true },
							before: 91,
							series: [91, 92.4, 93.1, 95, 95.9, 97.2, 97.5],
							context: "4 kuartal setelah rilis",
						}),
					],
					blocks: [
						text(
							"w-qr-t",
							"<h3>Masalah</h3><p>Satu dari sebelas pembayaran QR gagal di layar terakhir. Pengguna mencoba lagi, lalu menyerah dan membayar tunai.</p><h3>Peran saya</h3><ul><li>Memimpin discovery bersama 2 desainer dan 1 peneliti.</li><li>Menulis spesifikasi dan rencana eksperimen untuk 9 engineer.</li><li>Melaporkan hasil mingguan ke tim risiko dan direksi.</li></ul>",
						),
						{
							id: "w-qr-g",
							type: "images",
							layout: "grid",
							images: [
								{
									...picture("lugas-g1.webp", "Layar QR sebelum perubahan"),
									caption: t("Layar QR sebelum perubahan"),
								},
								{
									...picture("lugas-g2.webp", "Konfirmasi nominal yang lebih jelas"),
									caption: t("Konfirmasi nominal yang lebih jelas"),
								},
								picture("lugas-g3.webp", "Struk instan setelah bayar"),
							],
						},
						{
							id: "w-qr-m2",
							type: "metrics",
							items: [
								metric("m-qr-2", "Waktu bayar rata-rata", 38, {
									suffix: " dtk",
									change: { direction: "down", text: "−42%", good: true },
									before: 66,
									series: [66, 61, 55, 49, 44, 40, 38],
									context: "dari scan sampai struk",
								}),
								metric("m-qr-3", "Tiket bantuan soal QR", 1200, {
									format: "compact",
									suffix: "/bln",
									change: { direction: "down", text: "−58%", good: true },
									before: 2860,
								}),
							],
						},
						text(
							"w-qr-p",
							"<h3>Proses</h3><p>Kami merekam 60 sesi pembayaran di warung dan kafe, lalu menemukan dua penyebab utama: nominal yang salah ketik dan koneksi yang putus di layar konfirmasi.</p><p>Setiap perubahan dirilis ke 5% pengguna lebih dulu. Hanya yang menaikkan keberhasilan tanpa menambah waktu bayar yang lanjut ke semua pengguna.</p><blockquote><p>Kalau satu perubahan tidak bisa diukur dalam dua minggu, kami pecah lagi sampai bisa.</p></blockquote>",
						),
						{
							id: "w-qr-v",
							type: "video",
							provider: "youtube",
							videoId: "nRzPq7Lk2Xa",
							title: t("Demo alur QR checkout baru"),
							thumbnail: picture("lugas-1.webp", "Video: alur QR checkout baru"),
						},
						{
							id: "w-qr-figma",
							type: "embed",
							provider: "figma",
							ref: "design/Qx7RkP2mVt9LcN4wZb8H?node-id=12-408",
							title: t("Alur QR checkout di Figma"),
							thumbnail: picture("lugas-2.webp", "Figma: alur QR checkout"),
						},
						{
							id: "w-qr-loom",
							type: "embed",
							provider: "loom",
							ref: "5f2c8a71d04e4b93a6e1c07d8b25f3a9",
							title: t("Penjelasan untuk tim risiko"),
						},
						{
							id: "w-qr-pdf",
							type: "pdf",
							file: pdf("qr-case-study", "QR checkout case study", 12),
							title: t("Studi kasus QR checkout (versi publik)"),
							pages: 12,
							bytes: 2_400_000,
							preview: picture("lugas-pdf.webp", "Halaman pertama studi kasus", {
								width: 640,
								height: 905,
							}),
						},
						{
							id: "w-qr-l",
							type: "link",
							url: "https://medium.com/@nadiarahmawati/fewer-failed-payments",
							title: t("Cara kami menurunkan pembayaran gagal tanpa menambah langkah"),
							description: t("Catatan produk tentang tiga eksperimen yang paling berpengaruh."),
							siteName: "medium.com",
							brandIcon: "medium",
						},
						text(
							"w-qr-r",
							"<h3>Hasil</h3><p>Dalam empat kuartal, pembayaran berhasil naik dari 91% menjadi 97,5%, dan keluhan gagal bayar turun 58%. Pola rilis bertahap ini kini dipakai tiga tim lain.</p>",
						),
					],
				}),
				work({
					id: "w-split",
					slug: "patungan",
					title: "Patungan dan kartu tersimpan",
					summary: "Dua fitur yang kini menyumbang 18% volume transaksi bulanan.",
					role: "Senior PM",
					date: "2023",
					tags: ["Pembayaran"],
					cover: "lugas-2.webp",
					metrics: [metric("m-split", "Volume transaksi", 18, { format: "percent" })],
					blocks: [
						text(
							"w-split-t",
							"<p>Wawancara menunjukkan teman saling transfer setelah makan bersama. Patungan mengubahnya jadi satu ketukan.</p>",
						),
					],
				}),
				work({
					id: "w-merchant",
					slug: "pendaftaran-merchant",
					title: "Pendaftaran merchant di bawah satu jam",
					summary: "Verifikasi dokumen otomatis memangkas waktu daftar dari lima hari menjadi 52 menit.",
					role: "PM, Merchant Platform",
					date: "2020",
					tags: ["Onboarding"],
					cover: "lugas-3.webp",
					metrics: [metric("m-merchant", "Waktu daftar", "52 mnt")],
					blocks: [
						text(
							"w-merchant-t",
							"<p>Sebagian besar dari lima hari habis untuk membaca foto KTP. Kini model memeriksanya, dan manusia hanya melihat yang meragukan.</p>",
						),
					],
				}),
				work({
					id: "w-dashboard",
					slug: "dasbor-merchant",
					title: "Dasbor swalayan untuk merchant kecil",
					summary: "Dasbor dua bahasa yang menumbuhkan merchant aktif dari 60 ribu menjadi 310 ribu.",
					role: "PM, Merchant Platform",
					date: "2019–2021",
					tags: ["Dashboard"],
					cover: "lugas-4.webp",
					metrics: [
						metric("m-dashboard", "Merchant aktif", 310_000, {
							format: "compact",
							before: 60_000,
						}),
					],
					blocks: [
						text("w-dashboard-t", "<p>Penjualan, pencairan, dan refund di satu layar, terbaca di HP murah.</p>"),
					],
				}),
				work({
					id: "w-experiments",
					slug: "ritme-eksperimen",
					title: "Ritme eksperimen mingguan",
					summary:
						"Tinjauan bersama data science: lebih dari 40 uji A/B per tahun, semuanya dengan keputusan tertulis.",
					role: "Senior PM",
					date: "2022–kini",
					tags: ["Eksperimen"],
					cover: "lugas-5.webp",
					metrics: [metric("m-experiments", "Uji A/B per tahun", 40, { suffix: "+" })],
					blocks: [
						text(
							"w-experiments-t",
							"<p>Tiga puluh menit setiap Selasa: apa yang diuji, apa yang dipelajari, apa yang diputuskan.</p>",
						),
					],
				}),
				work({
					id: "w-courier",
					slug: "pelacakan-kurir",
					title: "Pelacakan kurir langsung",
					summary: "Peta kurir untuk 1.200 pengemudi; telepon “paket saya di mana” turun sepertiga.",
					role: "Associate PM · Rantai Logistik",
					date: "2017",
					tags: ["Logistik"],
					cover: "lugas-6.webp",
					metrics: [
						metric("m-courier", "Telepon ke CS", -33, {
							format: "percent",
							change: { direction: "down", text: "−33%", good: true },
						}),
					],
					blocks: [
						text(
							"w-courier-t",
							"<p>Produk pertama saya: peta yang diperbarui tiap 30 detik dan pesan saat kurir sudah dekat.</p>",
						),
					],
				}),
			],
		},
		services: {
			items: [
				{
					id: "sv-1",
					title: t("Audit alur pembayaran"),
					description: t("Saya menelusuri checkout-mu, menandai titik gagal, lalu memberi daftar perbaikan berurutan."),
					price: t("Mulai Rp7,5 jt"),
					cta: { kind: "whatsapp", label: t("Tanya lewat WhatsApp") },
				},
				{
					id: "sv-2",
					title: t("Mentoring PM"),
					description: t("Empat sesi 60 menit untuk PM 0–3 tahun: discovery, prioritas, dan menulis spesifikasi."),
					price: t("Rp1,2 jt / sesi"),
					cta: { kind: "contact", label: t("Kirim pesan") },
				},
				{
					id: "sv-3",
					title: t("Pembicara & workshop"),
					description: t("Topik: eksperimen produk, pembayaran digital, dan kerja PM bersama data."),
					cta: { kind: "contact", label: t("Kirim pesan") },
				},
			],
		},
		testimonials: {
			items: [
				{
					id: "ts-1",
					quote: t(
						"Nadia membuat rapat prioritas jadi singkat: datanya jelas, keputusannya tertulis, dan tim tahu alasannya.",
					),
					name: "Damar Wicaksana",
					role: "Engineering Manager, Kilau Pay",
					consent: true,
				},
				{
					id: "ts-2",
					quote: t("Spesifikasi dari Nadia paling jarang memicu pertanyaan ulang. Kami bisa langsung membangun."),
					name: "Sinta Halim",
					role: "Lead Designer, Kilau Pay",
					consent: true,
				},
				{
					id: "ts-3",
					quote: t("Mentor yang sabar tapi tegas soal data. Setelah empat sesi, saya berani memimpin uji A/B pertama."),
					name: "Yoga Pratama",
					role: "Product Manager, Ladang Digital",
					consent: true,
				},
			],
		},
		custom: [
			{
				id: "notes",
				title: t("Catatan produk"),
				content: t(
					"<p>Setiap Jumat saya menulis satu pelajaran dari eksperimen minggu itu: apa yang diuji, apa yang gagal, dan keputusan yang diambil. Sudah 86 catatan sejak 2024.</p>",
				),
				button: {
					kind: "link",
					label: t("Baca catatannya"),
					url: "https://nadiarahmawati.id/catatan",
				},
				hidden: false,
			},
		],
		location: {
			label: "Jakarta, Indonesia",
			point: { lat: -6.2, lng: 106.85, precision: "city" },
			showMap: true,
			map: {
				light: picture("map-lugas-light.webp", "Peta sekitar Jakarta", {
					width: 800,
					height: 480,
				}),
				dark: picture("map-lugas-dark.webp", "Peta sekitar Jakarta", {
					width: 800,
					height: 480,
				}),
			},
			workModes: ["hybrid", "remote"],
			relocate: false,
			timezone: "Asia/Jakarta",
			showLocalTime: true,
		},
		contact: {
			email: true,
			phone: false,
			website: true,
			whatsapp: { show: true, number: "6281255501824" },
			form: false,
			profiles: true,
			note: t("Sedang mencari PM untuk produk pembayaran? Mari ngobrol."),
		},
		sections: { order: [], hidden: ["profiles"], titles: {}, hiddenItems: {} },
	}),
};
