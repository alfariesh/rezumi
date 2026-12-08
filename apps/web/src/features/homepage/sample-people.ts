import type { Locale } from "@rezumi/utils/locale";
import { useLingui } from "@lingui/react";
import { isLocale } from "@rezumi/utils/locale";

type Person = {
	/** As the country writes it, family name first where it does. */
	name: string;
	/** What the avatar shows: two letters, or one where the script joins letters or a name starts with its family name. */
	initials: string;
	/** The address in the mockups: `rezumi.app/<handle>`. */
	handle: string;
	city: string;
	phone: string;
};

type Places = {
	/** Where the person works now and worked before; the second is the courier company of the resume's last line. */
	companies: [current: string, previous: string];
	school: string;
	/** The companies on the application board, beside Northwind and the current one. */
	prospects: [saved: string, applied: string, interview: string];
};

export type SamplePerson = Person & Places;

const internationalPlaces: Places = {
	companies: ["Lumen Labs", "Parcel & Co."],
	school: "Meridian Institute of Design",
	prospects: ["Cedar Coffee", "Brightwater", "Harbor Digital"],
};

/** Companies and schools that sound local, for the primary languages (K2); the others use the international ones. */
const localPlaces: Partial<Record<Locale, Places>> = {
	"en-GB": {
		companies: ["Hartwell Digital", "Swiftmoor Couriers"],
		school: "Pennine School of Design",
		prospects: ["Fern & Kettle", "Brightwater", "Harbour Digital"],
	},
	"id-ID": {
		companies: ["Kirana Digital", "Kurir Kilat"],
		school: "Institut Desain Nusantara",
		prospects: ["Kopi Kita", "Arunika", "Sagara Digital"],
	},
	"ms-MY": {
		companies: ["Seri Kreatif", "Hantar Laju"],
		school: "Institut Reka Bentuk Titiwangsa",
		prospects: ["Kopi Senja", "Teraju", "Arus Digital"],
	},
	"es-ES": {
		companies: ["Estudio Brisa", "Reparto Ágil"],
		school: "Escuela de Diseño del Turia",
		prospects: ["Café Alameda", "Brújula", "Marea Digital"],
	},
	"pt-BR": {
		companies: ["Aroeira Digital", "Vaivém Entregas"],
		school: "Instituto Jacarandá de Design",
		prospects: ["Café Varanda", "Bússola", "Maré Digital"],
	},
	"de-DE": {
		companies: ["Nordlicht GmbH", "Paketwerk"],
		school: "Hochschule für Gestaltung Isartal",
		prospects: ["Kaffee Linde", "Feldahorn", "Hafen Digital"],
	},
	"fr-FR": {
		companies: ["Atelier Lumio", "Colis Malin"],
		school: "École de design des Deux Rives",
		prospects: ["Café Tilleul", "Boussole", "Marée Digitale"],
	},
};

/**
 * The invented person in the landing page's mockups, one per language, so a visitor sees someone from their country.
 * Data rather than translations: a translator must not change a name. No one here is real: the names are common, the
 * phone numbers end in zeros or come from a range kept for fiction, and the email is at example.com.
 *
 * Many languages mark gender in a job title or a past tense, so a name has to fit the catalog's wording: those of
 * am, ar, bg, ca, cs, el, es, he, hi, kn, lt, lv, mr, ne, pl, ru, sk, sl, sq, sr and uk are written about a man, de about a
 * woman. Change the hero's translations together with the name.
 */
const people: Record<Exclude<Locale, "zu-ZA">, Person> = {
	"af-ZA": { name: "Anika Botha", initials: "AB", handle: "anika", city: "Kaapstad", phone: "+27 82 000 0000" },
	"am-ET": { name: "ዳዊት አለሙ", initials: "ዳ", handle: "dawit", city: "አዲስ አበባ", phone: "+251 91 000 0000" },
	"ar-SA": { name: "عمر الحربي", initials: "ع", handle: "omar", city: "الرياض", phone: "+966 50 000 0000" },
	"az-AZ": { name: "Aysel Məmmədova", initials: "AM", handle: "aysel", city: "Bakı", phone: "+994 50 000 00 00" },
	"bg-BG": { name: "Николай Петров", initials: "НП", handle: "nikolay", city: "Пловдив", phone: "+359 88 000 0000" },
	"bn-BD": { name: "তানিয়া রহমান", initials: "তা", handle: "tania", city: "ঢাকা", phone: "+880 1700 000000" },
	"ca-ES": { name: "Arnau Vidal", initials: "AV", handle: "arnau", city: "Girona", phone: "+34 600 000 000" },
	"cs-CZ": { name: "Jakub Procházka", initials: "JP", handle: "jakub", city: "Brno", phone: "+420 600 000 000" },
	"da-DK": { name: "Freja Nielsen", initials: "FN", handle: "freja", city: "Aarhus", phone: "+45 20 00 00 00" },
	"de-DE": { name: "Lena Hoffmann", initials: "LH", handle: "lena", city: "München", phone: "+49 171 3920000" },
	"el-GR": { name: "Μάριος Αλεξίου", initials: "ΜΑ", handle: "marios", city: "Θεσσαλονίκη", phone: "+30 690 000 0000" },
	"en-US": { name: "Alex Bennett", initials: "AB", handle: "alex", city: "Austin", phone: "+1 512 555 0100" },
	"en-GB": { name: "Olivia Hughes", initials: "OH", handle: "olivia", city: "Manchester", phone: "+44 7700 900000" },
	"es-ES": { name: "Álvaro Serrano", initials: "ÁS", handle: "alvaro", city: "Valencia", phone: "+34 600 000 000" },
	"fa-IR": { name: "سارا احمدی", initials: "س", handle: "sara", city: "شیراز", phone: "+98 912 000 0000" },
	"fi-FI": { name: "Aino Virtanen", initials: "AV", handle: "aino", city: "Tampere", phone: "+358 40 000 0000" },
	"fr-FR": { name: "Élodie Marchand", initials: "ÉM", handle: "elodie", city: "Lyon", phone: "+33 6 39 98 00 00" },
	"he-IL": { name: "נועם לוי", initials: "נל", handle: "noam", city: "תל אביב", phone: "+972 50 000 0000" },
	"hi-IN": { name: "रोहन मेहता", initials: "रो", handle: "rohan", city: "जयपुर", phone: "+91 90000 00000" },
	"hu-HU": { name: "Kovács Anna", initials: "KA", handle: "anna", city: "Szeged", phone: "+36 20 000 0000" },
	"id-ID": { name: "Rani Pratiwi", initials: "RP", handle: "rani", city: "Bandung", phone: "+62 812 0000 0000" },
	"it-IT": { name: "Elisa Moretti", initials: "EM", handle: "elisa", city: "Torino", phone: "+39 320 000 0000" },
	"ja-JP": { name: "佐藤 美咲", initials: "佐", handle: "misaki", city: "大阪", phone: "+81 90 0000 0000" },
	"km-KH": { name: "សុខ ដារា", initials: "សុ", handle: "dara", city: "ភ្នំពេញ", phone: "+855 12 000 000" },
	"kn-IN": { name: "ಅರ್ಜುನ್ ಹೆಗ್ಡೆ", initials: "ಅ", handle: "arjun", city: "ಬೆಂಗಳೂರು", phone: "+91 90000 00000" },
	"ko-KR": { name: "김서연", initials: "김", handle: "seoyeon", city: "부산", phone: "+82 10 0000 0000" },
	"lt-LT": { name: "Tomas Kazlauskas", initials: "TK", handle: "tomas", city: "Kaunas", phone: "+370 600 00000" },
	"lv-LV": { name: "Mārtiņš Kalniņš", initials: "MK", handle: "martins", city: "Rīga", phone: "+371 20 000 000" },
	"ml-IN": { name: "ആതിര നായർ", initials: "ആ", handle: "athira", city: "കൊച്ചി", phone: "+91 90000 00000" },
	"mr-IN": { name: "अमेय जोशी", initials: "अ", handle: "ameya", city: "पुणे", phone: "+91 90000 00000" },
	"ms-MY": { name: "Aisyah Rahman", initials: "AR", handle: "aisyah", city: "Kuala Lumpur", phone: "+60 12 000 0000" },
	"ne-NP": { name: "सुमन श्रेष्ठ", initials: "सु", handle: "suman", city: "काठमाडौं", phone: "+977 980 0000000" },
	"nl-NL": { name: "Sanne de Vries", initials: "SV", handle: "sanne", city: "Utrecht", phone: "+31 6 0000 0000" },
	"no-NO": { name: "Ingrid Hansen", initials: "IH", handle: "ingrid", city: "Bergen", phone: "+47 400 00 000" },
	"or-IN": { name: "ଅନନ୍ୟା ଦାସ", initials: "ଅ", handle: "ananya", city: "ଭୁବନେଶ୍ୱର", phone: "+91 90000 00000" },
	"pl-PL": { name: "Kamil Wójcik", initials: "KW", handle: "kamil", city: "Wrocław", phone: "+48 500 000 000" },
	"pt-BR": { name: "Camila Souza", initials: "CS", handle: "camila", city: "São Paulo", phone: "+55 11 90000 0000" },
	"pt-PT": { name: "Inês Carvalho", initials: "IC", handle: "ines", city: "Porto", phone: "+351 910 000 000" },
	"ro-RO": { name: "Ioana Popescu", initials: "IP", handle: "ioana", city: "Cluj-Napoca", phone: "+40 720 000 000" },
	"ru-RU": { name: "Артём Соколов", initials: "АС", handle: "artem", city: "Казань", phone: "+7 900 000 00 00" },
	"sk-SK": { name: "Martin Kováč", initials: "MK", handle: "martin", city: "Košice", phone: "+421 900 000 000" },
	"sl-SI": { name: "Luka Novak", initials: "LN", handle: "luka", city: "Maribor", phone: "+386 40 000 000" },
	"sq-AL": { name: "Ardit Shehu", initials: "AS", handle: "ardit", city: "Tiranë", phone: "+355 69 000 0000" },
	"sr-SP": { name: "Стефан Илић", initials: "СИ", handle: "stefan", city: "Нови Сад", phone: "+381 60 000 0000" },
	"sv-SE": { name: "Elin Andersson", initials: "EA", handle: "elin", city: "Göteborg", phone: "+46 70 000 00 00" },
	"ta-IN": { name: "கவிதா முருகன்", initials: "க", handle: "kavitha", city: "சென்னை", phone: "+91 90000 00000" },
	"te-IN": { name: "లావణ్య రెడ్డి", initials: "లా", handle: "lavanya", city: "హైదరాబాద్", phone: "+91 90000 00000" },
	"th-TH": { name: "ณัฐชา ศรีสุข", initials: "ณ", handle: "natcha", city: "เชียงใหม่", phone: "+66 80 000 0000" },
	"tr-TR": { name: "Elif Kaya", initials: "EK", handle: "elif", city: "İzmir", phone: "+90 530 000 00 00" },
	"uk-UA": { name: "Олексій Бондаренко", initials: "ОБ", handle: "oleksii", city: "Львів", phone: "+380 50 000 0000" },
	"uz-UZ": {
		name: "Dilnoza Rahimova",
		initials: "DR",
		handle: "dilnoza",
		city: "Samarqand",
		phone: "+998 90 000 00 00",
	},
	"vi-VN": { name: "Nguyễn Thu Hà", initials: "NH", handle: "thuha", city: "Đà Nẵng", phone: "+84 90 000 0000" },
	"zh-CN": { name: "陈思远", initials: "陈", handle: "siyuan", city: "杭州", phone: "+86 130 0000 0000" },
	"zh-TW": { name: "林怡君", initials: "林", handle: "yijun", city: "台中", phone: "+886 900 000 000" },
};

/** The person for a locale; the default language's for the pseudo-locale and anything unknown. */
export function samplePersonFor(locale: string): SamplePerson {
	const known = isLocale(locale) && locale !== "zu-ZA" ? locale : "en-US";
	return { ...people[known], ...(localPlaces[known] ?? internationalPlaces) };
}

/** The person for the page's language. */
export function useSamplePerson() {
	const { i18n } = useLingui();
	return samplePersonFor(i18n.locale);
}
