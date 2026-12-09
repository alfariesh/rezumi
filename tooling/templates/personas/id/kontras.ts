import type { Persona } from "../persona";

/** Kontras, the bold poster: an art director and motion designer at an advertising agency in Jakarta. */
export const kontras: Persona = {
	name: "Andreas Rondonuwu",
	headline: "Art Director & Motion Designer",
	email: "andreas.rondonuwu@email.com",
	phone: "+62 812 5558 1973",
	location: "Jakarta, Indonesia",
	website: { url: "https://rondonuwu.studio", label: "rondonuwu.studio" },
	details: [
		{ icon: "behance-02", text: "behance.net/andreasrondonuwu", link: "https://behance.net/andreasrondonuwu" },
		{ icon: "vimeo", text: "vimeo.com/andreasrondonuwu", link: "https://vimeo.com/andreasrondonuwu" },
	],
	summary:
		"**Art director dan motion designer dengan sembilan tahun pengalaman di desain dan periklanan**, membangun kampanye yang bergerak, dari bumper enam detik hingga fasad LED sepanjang 60 meter. Saya membawa ide dari sketsa pertama hingga render akhir, serta mengarahkan animator, ilustrator, dan artis 3D menuju satu suara visual yang tegas. Karya saya telah menjangkau lebih dari 120 juta penonton di TV, digital, dan media luar ruang.",
	experience: [
		{
			company: "Pijar Lima Advertising",
			position: "Art Director",
			location: "Jakarta",
			period: "Apr 2022 – Sekarang",
			bullets: [
				"Memimpin tujuh desainer dan animator untuk sembilan klien retainer di bidang telko, perbankan, dan FMCG.",
				"Mengarahkan kampanye Ramadan untuk operator seluler yang ditonton 48 juta kali; brand recall naik 22 poin.",
				"Menyusun toolkit motion di After Effects dan Cinema 4D; waktu dari storyboard ke materi final turun dari 15 menjadi 9 hari.",
			],
		},
		{
			company: "Gerak Visual Studio",
			position: "Senior Motion Designer",
			location: "Jakarta",
			period: "Jan 2019 – Mar 2022",
			bullets: [
				"Menganimasikan lebih dari 140 iklan TV dan digital untuk 30 klien, dari video penjelasan hingga title sequence.",
				"Membangun pipeline 3D studio dengan Cinema 4D dan Redshift, layanan baru yang menyumbang 30% pendapatan pada 2021.",
			],
		},
		{
			company: "Rangka Media",
			position: "Graphic Designer",
			location: "Jakarta",
			period: "Agu 2017 – Des 2018",
			bullets: [
				"Merancang grafis dan video pendek harian untuk portal berita; pengikut Instagram tumbuh dari 80.000 menjadi 410.000.",
			],
		},
	],
	projects: [
		{
			name: "Fasad LED “Lampu Kota”",
			period: "2025",
			description:
				"Animasi 3D dua menit di fasad LED 60 meter di Sudirman untuk ulang tahun sebuah bank; dilihat 2,3 juta orang per minggu.",
		},
		{
			name: "Seri tipografi “Peribahasa Bergerak”",
			period: "2023",
			description:
				"Seri pribadi berisi 30 animasi tipografi kinetik tentang peribahasa Indonesia; 1,4 juta tayangan di Instagram dan Vimeo.",
		},
	],
	education: [
		{
			school: "Institut Kesenian Jakarta",
			degree: "Sarjana Desain (S.Ds.)",
			area: "Desain Komunikasi Visual",
			grade: "IPK 3,52",
			location: "Jakarta",
			period: "2013 – 2017",
		},
	],
	skills: [
		{
			name: "Art direction",
			keywords: ["Konsep kampanye", "Storyboarding", "Tipografi"],
		},
		{
			name: "Motion",
			keywords: ["Animasi 2D", "3D & CGI", "Tipografi kinetik"],
		},
		{
			name: "Perangkat",
			keywords: ["After Effects", "Cinema 4D", "Redshift", "Premiere Pro", "Figma"],
		},
	],
	awards: [
		{
			title: "Emas, Motion Graphics",
			awarder: "Festival Iklan Nusantara",
			date: "2025",
		},
		{
			title: "Title Sequence Terbaik",
			awarder: "Pekan Motion Asia",
			date: "2021",
		},
	],
	layout: {
		main: ["summary", "experience", "projects", "education"],
		sidebar: ["skills", "awards"],
	},
	columns: { projects: 2, skills: 3, awards: 2 },
};
