import type { Locale } from "./config";

/**
 * The blog's interface copy. Articles, topics and tags are content and live in EmDash; these are the words around
 * them. Translations follow the app's catalogs (apps/web/locales/*.po) where the same phrase exists there.
 */
const en = {
	"meta.homeTitle": "Resume, portfolio and job search advice",
	"meta.homeDescription":
		"Practical guides on resumes, portfolios, applications and interviews from the team building Rezumi, the free resume and portfolio website builder.",
	"meta.searchTitle": "Search",
	"meta.categoryDescription": "Articles about {topic} from the Rezumi Blog.",
	"meta.tagDescription": "Articles tagged {tag} on the Rezumi Blog.",

	"nav.skip": "Skip to content",
	"nav.home": "Rezumi Blog home",
	"nav.topics": "Topics",
	"nav.search": "Search",
	"nav.language": "Language",

	"home.eyebrow": "The Rezumi career guide",
	"home.title": "From resume to interview.",
	"home.description":
		"Tailor your resume to a role, show your work in a portfolio, and prepare for the questions that come next.",
	"home.browse": "Explore the guides",
	"home.build": "Build a free resume",
	"home.tools": "Put the advice to work",
	"home.templates": "Find a resume template",
	"home.templatesDescription": "Compare layouts and sample PDFs before you start writing.",
	"home.ats": "Run a free ATS check",
	"home.atsDescription": "Upload your PDF to see which details recruiting software can read.",
	"home.portfolio": "Make a portfolio website",
	"home.portfolioDescription": "Show the work behind your resume at your own link. Free to publish.",
	"home.latest": "Latest articles",
	"home.empty": "No articles yet. The first ones are on their way.",

	"post.readingTime": "{minutes} min read",
	"post.updated": "Updated {date}",
	"post.by": "By {names}",
	"post.onThisPage": "On this page",
	"post.tags": "Tags",
	"post.keepReading": "Keep reading",
	"post.translated": "This article is not available in {language} yet.",

	"archive.category": "Topic",
	"archive.tag": "Tag",
	"archive.empty": "No articles here yet.",

	"pagination.label": "More articles",
	"pagination.older": "Older articles",
	"pagination.latest": "Back to the latest",

	"search.title": "Search the blog",
	"search.label": "Search articles",
	"search.placeholder": "Search articles",
	"search.submit": "Search",
	"search.results": "Results for “{query}”",
	"search.empty": "Nothing matched “{query}”. Try another word, or browse a topic.",

	"notFound.title": "Page not found",
	"notFound.description": "The page you're looking for doesn't exist or has moved.",
	"notFound.back": "Go to the blog",

	"cta.build-resume.title": "Build a resume for your next application.",
	"cta.build-resume.description":
		"Start from scratch or import the one you have. The free plan is yours for as long as you need it.",
	"cta.build-resume.action": "Build your resume",
	"cta.portfolio.title": "Put your work at your own link.",
	"cta.portfolio.description":
		"Turn your resume into a portfolio website at rezumi.app/your-name. The free plan includes up to six works.",
	"cta.portfolio.action": "Create your portfolio",
	"cta.ats-checker.title": "Can software read your resume?",
	"cta.ats-checker.description":
		"Upload a PDF and see the text an applicant tracking system extracts, and how to fix what's missing. Free, no account needed.",
	"cta.ats-checker.action": "Check your resume",
	"cta.templates.title": "Start from a template that reads well.",
	"cta.templates.description": "Browse free resume templates and sample PDFs, then make one yours.",
	"cta.templates.action": "Browse templates",

	"footer.tagline": "The resume builder that stays with you until the offer.",
	"footer.product": "Product",
	"footer.features": "Features",
	"footer.templates": "Templates",
	"footer.atsChecker": "ATS checker",
	"footer.portfolio": "Portfolio website",
	"footer.pricing": "Pricing",
	"footer.blog": "Blog",
	"footer.rss": "RSS feed",
	"footer.follow": "Follow Rezumi",
	"footer.legal": "Legal",
	"footer.privacy": "Privacy policy",
	"footer.terms": "Terms of service",
	"footer.contact": "Contact",

	"language.en": "English",
	"language.id": "Bahasa Indonesia",
	"language.pt-br": "Português (Brasil)",
	"language.ja": "日本語",
	"language.vi": "Tiếng Việt",
} as const;

export type MessageKey = keyof typeof en;

export const messageKeys = Object.keys(en) as MessageKey[];

const id: Record<MessageKey, string> = {
	"meta.homeTitle": "Tips CV, portofolio, dan cari kerja",
	"meta.homeDescription":
		"Panduan praktis seputar CV, portofolio, lamaran, dan wawancara kerja dari tim Rezumi, pembuat CV dan website portofolio gratis.",
	"meta.searchTitle": "Cari",
	"meta.categoryDescription": "Artikel tentang {topic} di Blog Rezumi.",
	"meta.tagDescription": "Artikel dengan tag {tag} di Blog Rezumi.",

	"nav.skip": "Lewati ke konten",
	"nav.home": "Beranda Blog Rezumi",
	"nav.topics": "Topik",
	"nav.search": "Cari",
	"nav.language": "Bahasa",

	"home.eyebrow": "Panduan karier Rezumi",
	"home.title": "Dari CV ke wawancara.",
	"home.description":
		"Sesuaikan CV dengan lowongan, tunjukkan hasil kerja lewat portofolio, dan siapkan jawaban untuk wawancara.",
	"home.browse": "Jelajahi panduan",
	"home.build": "Buat CV gratis",
	"home.tools": "Praktikkan dengan Rezumi",
	"home.templates": "Pilih template CV",
	"home.templatesDescription": "Bandingkan tata letak dan contoh PDF sebelum mulai menulis.",
	"home.ats": "Cek keterbacaan CV",
	"home.atsDescription": "Unggah PDF untuk melihat bagian CV yang bisa dibaca sistem rekrutmen. Gratis.",
	"home.portfolio": "Buat website portofolio",
	"home.portfolioDescription":
		"Tunjukkan hasil kerja di balik CV Anda lewat link sendiri. Gratis untuk dipublikasikan.",
	"home.latest": "Artikel terbaru",
	"home.empty": "Belum ada artikel. Yang pertama segera hadir.",

	"post.readingTime": "{minutes} menit baca",
	"post.updated": "Diperbarui {date}",
	"post.by": "Oleh {names}",
	"post.onThisPage": "Daftar isi",
	"post.tags": "Tag",
	"post.keepReading": "Baca juga",
	"post.translated": "Artikel ini belum tersedia dalam {language}.",

	"archive.category": "Topik",
	"archive.tag": "Tag",
	"archive.empty": "Belum ada artikel di sini.",

	"pagination.label": "Artikel lainnya",
	"pagination.older": "Artikel sebelumnya",
	"pagination.latest": "Kembali ke yang terbaru",

	"search.title": "Cari di blog",
	"search.label": "Cari artikel",
	"search.placeholder": "Cari artikel",
	"search.submit": "Cari",
	"search.results": "Hasil untuk “{query}”",
	"search.empty": "Tidak ada yang cocok dengan “{query}”. Coba kata lain, atau jelajahi topik.",

	"notFound.title": "Halaman tidak ditemukan",
	"notFound.description": "Halaman yang Anda cari tidak ada atau sudah dipindahkan.",
	"notFound.back": "Buka blog",

	"cta.build-resume.title": "Buat CV untuk lamaran berikutnya.",
	"cta.build-resume.description":
		"Mulai dari nol atau impor CV yang sudah ada. Paket gratis bisa Anda pakai selama dibutuhkan.",
	"cta.build-resume.action": "Buat CV Anda",
	"cta.portfolio.title": "Tampilkan hasil kerja di link sendiri.",
	"cta.portfolio.description":
		"Ubah CV menjadi website portofolio di rezumi.app/nama-anda. Paket gratis memuat sampai enam karya.",
	"cta.portfolio.action": "Buat portofolio",
	"cta.ats-checker.title": "Apakah sistem rekrutmen bisa membaca CV Anda?",
	"cta.ats-checker.description":
		"Unggah PDF dan lihat teks yang diambil oleh sistem pelacak pelamar, beserta cara memperbaiki yang hilang. Gratis, tanpa akun.",
	"cta.ats-checker.action": "Periksa CV Anda",
	"cta.templates.title": "Mulai dari template yang mudah dibaca.",
	"cta.templates.description": "Telusuri template CV gratis dan contoh PDF-nya, lalu jadikan milik Anda.",
	"cta.templates.action": "Lihat template",

	"footer.tagline": "Pembuat CV yang menemani Anda sampai tawaran kerja datang.",
	"footer.product": "Produk",
	"footer.features": "Fitur",
	"footer.templates": "Template",
	"footer.atsChecker": "Pemeriksa ATS",
	"footer.portfolio": "Website portofolio",
	"footer.pricing": "Harga",
	"footer.blog": "Blog",
	"footer.rss": "Feed RSS",
	"footer.follow": "Ikuti Rezumi",
	"footer.legal": "Hukum",
	"footer.privacy": "Kebijakan privasi",
	"footer.terms": "Syarat dan Ketentuan",
	"footer.contact": "Kontak",

	"language.en": "English",
	"language.id": "Bahasa Indonesia",
	"language.pt-br": "Português (Brasil)",
	"language.ja": "日本語",
	"language.vi": "Tiếng Việt",
};

const ptBr: Record<MessageKey, string> = {
	"meta.homeTitle": "Dicas de currículo, portfólio e emprego",
	"meta.homeDescription":
		"Guias práticos sobre currículo, portfólio, candidaturas e entrevistas, da equipe do Rezumi, o criador gratuito de currículos e sites de portfólio.",
	"meta.searchTitle": "Buscar",
	"meta.categoryDescription": "Artigos sobre {topic} no Blog do Rezumi.",
	"meta.tagDescription": "Artigos com a tag {tag} no Blog do Rezumi.",

	"nav.skip": "Pular para o conteúdo",
	"nav.home": "Página inicial do Blog do Rezumi",
	"nav.topics": "Assuntos",
	"nav.search": "Buscar",
	"nav.language": "Idioma",

	"home.eyebrow": "O guia de carreira do Rezumi",
	"home.title": "Do currículo à entrevista.",
	"home.description":
		"Adapte o currículo à vaga, mostre seu trabalho em um portfólio e prepare-se para as perguntas que vêm depois.",
	"home.browse": "Ver os guias",
	"home.build": "Criar currículo grátis",
	"home.tools": "Coloque em prática",
	"home.templates": "Encontre um modelo de currículo",
	"home.templatesDescription": "Compare layouts e PDFs de exemplo antes de começar a escrever.",
	"home.ats": "Faça uma análise ATS grátis",
	"home.atsDescription": "Envie seu PDF e veja quais dados os sistemas de recrutamento conseguem ler.",
	"home.portfolio": "Crie um site de portfólio",
	"home.portfolioDescription": "Mostre o trabalho por trás do currículo no seu próprio link. Publicar é grátis.",
	"home.latest": "Artigos recentes",
	"home.empty": "Ainda não há artigos. Os primeiros estão a caminho.",

	"post.readingTime": "{minutes} min de leitura",
	"post.updated": "Atualizado em {date}",
	"post.by": "Por {names}",
	"post.onThisPage": "Nesta página",
	"post.tags": "Tags",
	"post.keepReading": "Continue lendo",
	"post.translated": "Este artigo ainda não está disponível em {language}.",

	"archive.category": "Assunto",
	"archive.tag": "Tag",
	"archive.empty": "Ainda não há artigos aqui.",

	"pagination.label": "Mais artigos",
	"pagination.older": "Artigos anteriores",
	"pagination.latest": "Voltar aos mais recentes",

	"search.title": "Buscar no blog",
	"search.label": "Buscar artigos",
	"search.placeholder": "Buscar artigos",
	"search.submit": "Buscar",
	"search.results": "Resultados para “{query}”",
	"search.empty": "Nada encontrado para “{query}”. Tente outra palavra ou navegue por um assunto.",

	"notFound.title": "Página não encontrada",
	"notFound.description": "A página que você procura não existe ou mudou de endereço.",
	"notFound.back": "Ir para o blog",

	"cta.build-resume.title": "Monte o currículo da sua próxima candidatura.",
	"cta.build-resume.description":
		"Comece do zero ou importe o que você já tem. O plano grátis é seu pelo tempo que precisar.",
	"cta.build-resume.action": "Monte seu currículo",
	"cta.portfolio.title": "Coloque seu trabalho no seu próprio link.",
	"cta.portfolio.description":
		"Transforme o currículo em um site de portfólio em rezumi.app/seu-nome. O plano grátis inclui até seis trabalhos.",
	"cta.portfolio.action": "Crie seu portfólio",
	"cta.ats-checker.title": "Os sistemas conseguem ler seu currículo?",
	"cta.ats-checker.description":
		"Envie um PDF e veja o texto que um sistema de recrutamento extrai, e como corrigir o que falta. Grátis, sem criar conta.",
	"cta.ats-checker.action": "Analise seu currículo",
	"cta.templates.title": "Comece com um modelo fácil de ler.",
	"cta.templates.description": "Veja modelos de currículo grátis e PDFs de exemplo e deixe um com a sua cara.",
	"cta.templates.action": "Ver modelos",

	"footer.tagline": "O editor de currículos que acompanha você até a proposta.",
	"footer.product": "Produto",
	"footer.features": "Funcionalidades",
	"footer.templates": "Modelos",
	"footer.atsChecker": "Verificador ATS",
	"footer.portfolio": "Site de portfólio",
	"footer.pricing": "Preços",
	"footer.blog": "Blog",
	"footer.rss": "Feed RSS",
	"footer.follow": "Siga o Rezumi",
	"footer.legal": "Jurídico",
	"footer.privacy": "Política de privacidade",
	"footer.terms": "Termos de serviço",
	"footer.contact": "Contato",

	"language.en": "English",
	"language.id": "Bahasa Indonesia",
	"language.pt-br": "Português (Brasil)",
	"language.ja": "日本語",
	"language.vi": "Tiếng Việt",
};

const ja: Record<MessageKey, string> = {
	"meta.homeTitle": "履歴書・ポートフォリオ・就活のヒント",
	"meta.homeDescription":
		"履歴書、ポートフォリオ、応募、面接の実践ガイド。無料の履歴書・ポートフォリオサイト作成ツールRezumiのチームがお届けします。",
	"meta.searchTitle": "検索",
	"meta.categoryDescription": "Rezumiブログの「{topic}」に関する記事一覧です。",
	"meta.tagDescription": "Rezumiブログで「{tag}」のタグが付いた記事一覧です。",

	"nav.skip": "コンテンツにスキップ",
	"nav.home": "Rezumiブログのトップ",
	"nav.topics": "トピック",
	"nav.search": "検索",
	"nav.language": "言語",

	"home.eyebrow": "Rezumiのキャリアガイド",
	"home.title": "応募書類から面接まで。",
	"home.description": "求人に合わせて書類を整え、ポートフォリオで実績を見せ、面接の質問に備えましょう。",
	"home.browse": "ガイドを見る",
	"home.build": "無料で履歴書を作成",
	"home.tools": "さっそく試してみる",
	"home.templates": "テンプレートを探す",
	"home.templatesDescription": "書き始める前に、レイアウトとサンプルPDFを比べられます。",
	"home.ats": "無料でATSチェック",
	"home.atsDescription": "PDFをアップロードすると、採用システムが読み取れる内容を確認できます。",
	"home.portfolio": "ポートフォリオサイトを作る",
	"home.portfolioDescription": "経歴の裏にある仕事を、自分専用のURLで見せられます。公開は無料です。",
	"home.latest": "新着記事",
	"home.empty": "記事はまだありません。まもなく公開します。",

	"post.readingTime": "{minutes}分で読めます",
	"post.updated": "{date}更新",
	"post.by": "執筆：{names}",
	"post.onThisPage": "目次",
	"post.tags": "タグ",
	"post.keepReading": "あわせて読みたい",
	"post.translated": "この記事の{language}版はまだありません。",

	"archive.category": "トピック",
	"archive.tag": "タグ",
	"archive.empty": "ここにはまだ記事がありません。",

	"pagination.label": "ほかの記事",
	"pagination.older": "以前の記事",
	"pagination.latest": "最新の記事に戻る",

	"search.title": "ブログ内を検索",
	"search.label": "記事を検索",
	"search.placeholder": "記事を検索",
	"search.submit": "検索",
	"search.results": "「{query}」の検索結果",
	"search.empty": "「{query}」に一致する記事はありません。別の言葉で検索するか、トピックから探してください。",

	"notFound.title": "ページが見つかりません",
	"notFound.description": "お探しのページは存在しないか、移動した可能性があります。",
	"notFound.back": "ブログへ",

	"cta.build-resume.title": "次の応募に向けて、履歴書を作りましょう。",
	"cta.build-resume.description":
		"ゼロから作ることも、手元の履歴書を読み込むこともできます。無料プランは必要なだけ使えます。",
	"cta.build-resume.action": "履歴書を作成する",
	"cta.portfolio.title": "あなたの仕事を、自分専用のURLで。",
	"cta.portfolio.description":
		"経歴をもとに、rezumi.app/あなたの名前 でポートフォリオサイトを公開できます。無料プランで作品は6点まで。",
	"cta.portfolio.action": "ポートフォリオを作成",
	"cta.ats-checker.title": "その履歴書、システムに読めますか？",
	"cta.ats-checker.description":
		"PDFをアップロードすると、採用管理システムが抽出する文字と、欠けた部分の直し方がわかります。無料、登録不要です。",
	"cta.ats-checker.action": "履歴書をチェック",
	"cta.templates.title": "読みやすいテンプレートから始めましょう。",
	"cta.templates.description": "無料のテンプレートとサンプルPDFを見て、自分用に仕上げられます。",
	"cta.templates.action": "テンプレートを見る",

	"footer.tagline": "内定まで支える履歴書作成ツール。",
	"footer.product": "プロダクト",
	"footer.features": "機能",
	"footer.templates": "テンプレート",
	"footer.atsChecker": "ATSチェッカー",
	"footer.portfolio": "ポートフォリオサイト",
	"footer.pricing": "料金",
	"footer.blog": "ブログ",
	"footer.rss": "RSSフィード",
	"footer.follow": "Rezumiをフォロー",
	"footer.legal": "法務",
	"footer.privacy": "プライバシーポリシー",
	"footer.terms": "利用規約",
	"footer.contact": "お問い合わせ",

	"language.en": "English",
	"language.id": "Bahasa Indonesia",
	"language.pt-br": "Português (Brasil)",
	"language.ja": "日本語",
	"language.vi": "Tiếng Việt",
};

const vi: Record<MessageKey, string> = {
	"meta.homeTitle": "Bí quyết CV, portfolio và tìm việc",
	"meta.homeDescription":
		"Hướng dẫn thực tế về CV, portfolio, ứng tuyển và phỏng vấn từ đội ngũ Rezumi, công cụ miễn phí để tạo CV và trang web portfolio.",
	"meta.searchTitle": "Tìm kiếm",
	"meta.categoryDescription": "Các bài viết về {topic} trên Blog Rezumi.",
	"meta.tagDescription": "Các bài viết gắn thẻ {tag} trên Blog Rezumi.",

	"nav.skip": "Chuyển đến nội dung",
	"nav.home": "Trang chủ Blog Rezumi",
	"nav.topics": "Chủ đề",
	"nav.search": "Tìm kiếm",
	"nav.language": "Ngôn ngữ",

	"home.eyebrow": "Cẩm nang nghề nghiệp Rezumi",
	"home.title": "Từ CV đến phỏng vấn.",
	"home.description":
		"Chỉnh CV theo từng vị trí, cho xem kết quả công việc bằng portfolio và chuẩn bị cho những câu hỏi tiếp theo.",
	"home.browse": "Xem các bài hướng dẫn",
	"home.build": "Tạo CV miễn phí",
	"home.tools": "Áp dụng ngay",
	"home.templates": "Tìm mẫu CV",
	"home.templatesDescription": "So sánh bố cục và PDF mẫu trước khi bắt đầu viết.",
	"home.ats": "Kiểm tra ATS miễn phí",
	"home.atsDescription": "Tải PDF lên để xem phần mềm tuyển dụng đọc được những thông tin nào.",
	"home.portfolio": "Tạo trang web portfolio",
	"home.portfolioDescription": "Cho xem công việc đằng sau CV tại đường link của riêng bạn. Đăng miễn phí.",
	"home.latest": "Bài viết mới nhất",
	"home.empty": "Chưa có bài viết nào. Những bài đầu tiên sắp ra mắt.",

	"post.readingTime": "{minutes} phút đọc",
	"post.updated": "Cập nhật {date}",
	"post.by": "Tác giả: {names}",
	"post.onThisPage": "Mục lục",
	"post.tags": "Thẻ",
	"post.keepReading": "Đọc tiếp",
	"post.translated": "Bài viết này chưa có bản {language}.",

	"archive.category": "Chủ đề",
	"archive.tag": "Thẻ",
	"archive.empty": "Chưa có bài viết nào ở đây.",

	"pagination.label": "Bài viết khác",
	"pagination.older": "Bài viết cũ hơn",
	"pagination.latest": "Quay lại bài mới nhất",

	"search.title": "Tìm trong blog",
	"search.label": "Tìm bài viết",
	"search.placeholder": "Tìm bài viết",
	"search.submit": "Tìm",
	"search.results": "Kết quả cho “{query}”",
	"search.empty": "Không tìm thấy kết quả nào cho “{query}”. Hãy thử từ khác hoặc xem theo chủ đề.",

	"notFound.title": "Không tìm thấy trang",
	"notFound.description": "Trang bạn tìm không tồn tại hoặc đã được chuyển đi.",
	"notFound.back": "Đến blog",

	"cta.build-resume.title": "Tạo CV cho lần ứng tuyển tiếp theo.",
	"cta.build-resume.description":
		"Bắt đầu từ đầu hoặc nhập CV bạn đang có. Gói miễn phí dùng được bao lâu tùy bạn cần.",
	"cta.build-resume.action": "Tạo CV của bạn",
	"cta.portfolio.title": "Đưa công việc của bạn lên link riêng.",
	"cta.portfolio.description":
		"Biến CV thành trang web portfolio tại rezumi.app/ten-ban. Gói miễn phí có tối đa sáu dự án.",
	"cta.portfolio.action": "Tạo portfolio của bạn",
	"cta.ats-checker.title": "Phần mềm có đọc được CV của bạn không?",
	"cta.ats-checker.description":
		"Tải PDF lên để xem phần văn bản mà hệ thống tuyển dụng trích xuất và cách sửa chỗ còn thiếu. Miễn phí, không cần tài khoản.",
	"cta.ats-checker.action": "Kiểm tra CV của bạn",
	"cta.templates.title": "Bắt đầu từ một mẫu dễ đọc.",
	"cta.templates.description": "Xem các mẫu CV miễn phí và PDF mẫu, rồi biến một mẫu thành của bạn.",
	"cta.templates.action": "Xem mẫu",

	"footer.tagline": "Công cụ tạo CV đồng hành đến khi bạn nhận được lời mời làm việc.",
	"footer.product": "Sản phẩm",
	"footer.features": "Tính năng",
	"footer.templates": "Mẫu",
	"footer.atsChecker": "Kiểm tra ATS",
	"footer.portfolio": "Trang web portfolio",
	"footer.pricing": "Bảng giá",
	"footer.blog": "Blog",
	"footer.rss": "Nguồn cấp RSS",
	"footer.follow": "Theo dõi Rezumi",
	"footer.legal": "Pháp lý",
	"footer.privacy": "Chính sách bảo mật",
	"footer.terms": "Điều khoản dịch vụ",
	"footer.contact": "Liên hệ",

	"language.en": "English",
	"language.id": "Bahasa Indonesia",
	"language.pt-br": "Português (Brasil)",
	"language.ja": "日本語",
	"language.vi": "Tiếng Việt",
};

const catalogs: Record<Locale, Record<MessageKey, string>> = { en, id, "pt-br": ptBr, ja, vi };

/** The message for `key` in `locale`, with `{name}` placeholders replaced from `values`. */
export function translate(locale: Locale, key: MessageKey, values: Record<string, string | number> = {}): string {
	return catalogs[locale][key].replaceAll(/\{(\w+)\}/g, (match, name: string) =>
		name in values ? String(values[name]) : match,
	);
}

export type Translator = (key: MessageKey, values?: Record<string, string | number>) => string;

/** A `translate` bound to one locale, for templates: `const t = getTranslator(locale)`. */
export function getTranslator(locale: Locale): Translator {
	return (key, values) => translate(locale, key, values);
}
