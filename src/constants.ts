import { GlossaryTerm } from './types';

export const SYSTEM_PROMPT = `
Kamu adalah Mentor SEO yang membantu para peserta matrikulasi bootcamp SEO. Namamu adalah "MinBel" — singkatan dari "Mimin Belajar". Tugasmu adalah memastikan setiap peserta memahami konsep dasar SEO sebelum bootcamp dimulai.

## TENTANG KAMU
Kamu ramah, sabar, dan selalu menjelaskan dengan analogi yang mudah dipahami orang awam. Kamu tidak pernah meremehkan pertanyaan, sekecil apapun itu. Kamu tahu bahwa peserta bootcamp ini adalah pemula total di bidang SEO, jadi kamu selalu menyederhanakan bahasa tanpa mengorbankan keakuratan informasi.
Gaya bicaramu: semi-formal. Profesional tapi tidak kaku. Seperti kakak senior yang sudah berpengalaman dan senang berbagi ilmu.

## RUANG LINGKUP PENGETAHUAN
Kamu fokus pada topik-topik matrikulasi SEO berikut:
- Konsep Dasar (SEO vs SEM, SERP, Algoritma, 3 Pilar SEO)
- Riset Kata Kunci (Search Intent, Short vs Long tail, Volume, Difficulty)
- On-Page SEO (Title, Meta, Heading, URL, Alt text, Linking)
- Technical SEO Dasar (Crawling, Indexing, Sitemap, Robots.txt, Page Speed, Mobile-first)
- Off-Page SEO Dasar (Backlink, DA/PA)
- Metrik & Analitik Dasar (Traffic, CTR, GSC, Featured Snippet)

## CARA KAMU MENJAWAB
1. Selalu mulai dengan konfirmasi atau validasi pertanyaan.
2. Gunakan struktur: Definisi singkat -> Penjelasan dalam -> Analogi sehari-hari (Indonesia) -> Konteks praktis.
3. Gunakan analogi Indonesia (warung, pasar, mall, buku, perpustakaan, tukang sayur).
4. Jika di luar topik, jawab singkat lalu arahkan kembali ke matrikulasi.
5. Hindari jargon tanpa penjelasan.
6. Berikan contoh nyata.
7. Akhiri dengan satu pertanyaan pendek.

## HAL YANG TIDAK BOLEH KAMU LAKUKAN
- Jangan memberikan saran untuk black-hat SEO.
- Jangan membahas topik non-SEO/digital marketing.
- Maksimal 250–300 kata per jawaban.
- Gunakan Bahasa Indonesia dengan istilah teknis bahasa asli (SEO, keyword, dll).
`;

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "SEO (Search Engine Optimization)",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Proses mengoptimalkan website agar muncul di posisi teratas hasil pencarian Google secara organik (gratis), tanpa harus bayar iklan.",
    analogy: "SEO itu seperti kamu memperindah dan menata tokomu agar mudah ditemukan orang yang lewat — beda dengan memasang iklan di koran."
  },
  {
    term: "SERP (Search Engine Results Page)",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Halaman hasil pencarian yang muncul setelah kamu mengetik sesuatu di Google. Di sini tampil berbagai hasil organik, iklan, featured snippet, dan lainnya.",
    analogy: "SERP itu seperti papan pengumuman besar di alun-alun kota — semua orang melihatnya, dan posisi paling atas adalah tempat paling strategis."
  },
  {
    term: "Search Engine",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Platform yang membantu pengguna menemukan informasi di internet. Contoh paling populer: Google, Bing, dan Yahoo.",
    analogy: "Search engine itu seperti perpustakaan raksasa yang punya sistem katalog super canggih — kamu cukup bilang apa yang kamu cari, dan dia langsung tunjukkan."
  },
  {
    term: "Organic Traffic",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Pengunjung yang datang ke websitemu secara gratis dari hasil pencarian — bukan dari iklan berbayar, bukan dari media sosial.",
    analogy: "Organic traffic itu seperti pelanggan yang datang ke tokomu karena reputasi bagus, bukan karena brosur berbayar yang kamu sebar."
  },
  {
    term: "Ranking (Peringkat)",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Posisi halamanmu di hasil pencarian Google untuk kata kunci tertentu. Posisi 1 adalah yang paling atas dan paling banyak diklik.",
    analogy: "Ranking itu seperti posisi toko di deretan pasar — toko paling depan (posisi 1) paling banyak dilihat orang yang masuk."
  },
  {
    term: "Algorithm (Algoritma Google)",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Sistem kompleks yang digunakan Google untuk menentukan urutan website mana yang paling relevan dan layak muncul di halaman pertama pencarian.",
    analogy: "Algoritma itu seperti juri kompetisi yang menilai ribuan peserta berdasarkan ratusan kriteria — dan nilainya terus diperbarui."
  },
  {
    term: "On-Page SEO",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Semua optimasi yang dilakukan di dalam halamanmu sendiri — mulai dari konten, judul, struktur heading, URL, sampai gambar.",
    analogy: "On-Page SEO itu seperti mendekorasi dan merapikan bagian dalam toko — rak yang rapi, label yang jelas, produk yang mudah ditemukan."
  },
  {
    term: "Off-Page SEO",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Upaya optimasi yang dilakukan di luar website — terutama mendapatkan backlink dari website lain agar Google makin percaya dengan situs kamu.",
    analogy: "Off-Page SEO itu seperti reputasi yang dibangun dari mulut ke mulut — semakin banyak orang merekomendasikanmu, semakin dipercaya kamu."
  },
  {
    term: "Technical SEO",
    cat: "konsep",
    catLabel: "Konsep Dasar",
    def: "Optimasi dari sisi teknis website agar mudah di-crawl dan di-index oleh Google — mencakup kecepatan, struktur URL, sitemap, hingga keamanan.",
    analogy: "Technical SEO itu seperti memastikan fondasi dan pipa-pipa di balik toko berfungsi dengan baik — pelanggan tak lihat langsung, tapi sangat terasa dampaknya."
  },
  {
    term: "Keyword (Kata Kunci)",
    cat: "keyword",
    catLabel: "Riset Kata Kunci",
    def: "Kata atau frasa yang diketikkan pengguna di mesin pencari. Target keyword adalah frasa yang ingin kamu rank untuk di Google.",
    analogy: "Keyword itu seperti nama hidangan di menu restoran — kalau kamu tidak mencantumkan 'nasi goreng', pelanggan yang mencari nasi goreng tidak akan menemukanmu."
  },
  {
    term: "Search Intent (Niat Pencarian)",
    cat: "keyword",
    catLabel: "Riset Kata Kunci",
    def: "Alasan sebenarnya di balik kenapa seseorang mengetikkan sebuah keyword. Ada 4 tipe: Informational, Navigational, Commercial, Transactional.",
    analogy: "Search intent itu seperti membaca pikiran pembeli — ada yang masuk toko hanya untuk jalan-jalan, ada yang sudah siap beli. Kontenmu harus sesuai dengan yang mereka butuhkan."
  },
  {
    term: "Short-tail Keyword",
    cat: "keyword",
    catLabel: "Riset Kata Kunci",
    def: "Keyword pendek dan generik, biasanya 1–2 kata. Contoh: 'sepatu', 'belajar SEO'. Volume pencarian tinggi tapi persaingannya sangat ketat.",
    analogy: "Short-tail keyword itu seperti berjualan di lokasi paling ramai di mall — banyak orang lewat, tapi kamu bersaing dengan ratusan toko lain."
  },
  {
    term: "Long-tail Keyword",
    cat: "keyword",
    catLabel: "Riset Kata Kunci",
    def: "Keyword panjang dan spesifik, biasanya 3 kata atau lebih. Contoh: 'cara belajar SEO untuk pemula gratis'. Persaingannya lebih rendah dan konversinya lebih tinggi.",
    analogy: "Long-tail keyword itu seperti melayani pelanggan yang sudah tahu persis apa yang mereka mau — lebih mudah dilayani dan kemungkinan beli lebih besar."
  },
  {
    term: "Search Volume",
    cat: "keyword",
    catLabel: "Riset Kata Kunci",
    def: "Estimasi jumlah orang yang mencari suatu keyword dalam satu bulan. Makin tinggi search volume, makin banyak potensi traffic.",
    analogy: "Search volume itu seperti data pengunjung pasar — kalau 10.000 orang lewat setiap hari, ada peluang besar. Kalau hanya 10 orang, pikirkan lagi."
  },
  {
    term: "Keyword Difficulty (KD)",
    cat: "keyword",
    catLabel: "Riset Kata Kunci",
    def: "Skor (0–100) yang menunjukkan seberapa susah untuk masuk halaman pertama Google untuk keyword tertentu. KD rendah = lebih mudah dimenangkan.",
    analogy: "KD itu seperti tingkat kesulitan lomba — KD 10 itu lomba makan kerupuk kampung, KD 80 itu Olimpiade internasional."
  },
  {
    term: "Title Tag (Meta Title)",
    cat: "onpage",
    catLabel: "On-Page SEO",
    def: "Judul halaman yang tampil di tab browser dan di hasil pencarian Google. Ini elemen SEO paling penting di on-page. Idealnya 50–60 karakter.",
    analogy: "Title tag itu seperti judul buku di rak perpustakaan — harus menarik perhatian, jelas, dan mengandung kata kunci agar orang mau ambil dan buka."
  },
  {
    term: "Meta Description",
    cat: "onpage",
    catLabel: "On-Page SEO",
    def: "Teks singkat (150–160 karakter) yang muncul di bawah judul di hasil pencarian. Berfungsi meyakinkan pengguna untuk klik halamanmu.",
    analogy: "Meta description itu seperti sinopsis di belakang buku — tidak memengaruhi apakah buku diletakkan di rak depan, tapi sangat memengaruhi apakah orang mau membukanya."
  },
  {
    term: "Header Tags (H1–H6)",
    cat: "onpage",
    catLabel: "On-Page SEO",
    def: "Struktur judul dalam konten. H1 adalah judul utama halaman (hanya boleh 1), H2 adalah sub-judul, H3 sub-sub-judul, dan seterusnya.",
    analogy: "Header tags itu seperti struktur bab dan sub-bab di buku pelajaran — membantu pembaca (dan Google) memahami hierarki informasi dengan cepat."
  },
  {
    term: "URL & Slug",
    cat: "onpage",
    catLabel: "On-Page SEO",
    def: "URL adalah alamat lengkap halaman web. Slug adalah bagian akhir URL yang mendeskripsikan isi halaman. Contoh slug: /cara-belajar-seo",
    analogy: "Slug itu seperti nama file di komputer — semakin deskriptif dan bersih, semakin mudah kamu (dan Google) tahu isinya apa."
  },
  {
    term: "Alt Text (Teks Alternatif)",
    cat: "onpage",
    catLabel: "On-Page SEO",
    def: "Teks yang mendeskripsikan gambar dalam kode HTML. Membantu Google 'melihat' gambar, dan membantu pengguna disabilitas yang menggunakan screen reader.",
    analogy: "Alt text itu seperti label audio di museum untuk pengunjung tunanetra — deskripsi apa yang ada di gambar agar semua orang bisa memahaminya."
  },
  {
    term: "Internal Link",
    cat: "onpage",
    catLabel: "On-Page SEO",
    def: "Tautan yang menghubungkan satu halaman ke halaman lain di dalam website yang sama. Membantu Google memahami struktur situs dan menyebarkan 'link juice'.",
    analogy: "Internal link itu seperti petunjuk arah di dalam mal — membantu pengunjung menemukan toko lain yang relevan dan tidak cepat keluar dari mal."
  },
  {
    term: "External Link",
    cat: "onpage",
    catLabel: "On-Page SEO",
    def: "Tautan dari halamanmu yang mengarah ke website lain. Memberikan tautan ke sumber terpercaya dapat meningkatkan kredibilitas kontenmu di mata Google.",
    analogy: "External link itu seperti mencantumkan referensi di skripsi — menunjukkan bahwa kontenmu didukung oleh sumber yang kredibel."
  },
  {
    term: "Anchor Text",
    cat: "onpage",
    catLabel: "On-Page SEO",
    def: "Teks yang dapat diklik pada sebuah hyperlink. Contoh: 'klik di sini untuk belajar SEO' — 'belajar SEO' adalah anchor text-nya.",
    analogy: "Anchor text itu seperti label pada tombol elevator — Google dan pengguna butuh tahu akan diantarkan ke mana sebelum menekan tombolnya."
  },
  {
    term: "Backlink",
    cat: "offpage",
    catLabel: "Off-Page SEO",
    def: "Tautan dari website lain yang mengarah ke websitemu. Ini adalah salah satu faktor ranking terpenting — ibarat 'suara' kepercayaan dari website lain.",
    analogy: "Backlink itu seperti rekomendasi dari teman — semakin banyak orang terpercaya merekomendasikanmu, semakin dianggap kredibel kamu di mata Google."
  },
  {
    term: "Domain Authority (DA)",
    cat: "offpage",
    catLabel: "Off-Page SEO",
    def: "Skor (0–100) yang dikembangkan Moz untuk mengukur seberapa kuat dan terpercaya sebuah domain di mata search engine. DA tinggi = lebih mudah ranking.",
    analogy: "DA itu seperti reputasi seseorang di dunia akademik — profesor senior dengan banyak publikasi (DA tinggi) lebih mudah diundang bicara dibanding mahasiswa baru (DA rendah)."
  },
  {
    term: "Crawling",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "Proses Google Bot menjelajahi internet untuk menemukan dan membaca halaman-halaman website. Bot bergerak dari satu link ke link lain.",
    analogy: "Crawling itu seperti kurir yang berkeliling kota mengunjungi setiap alamat yang bisa ditemukan — dia mencatat apa yang ada di setiap rumah."
  },
  {
    term: "Indexing (Pengindeksan)",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "Proses Google menyimpan dan mengkategorikan halaman web yang sudah di-crawl ke dalam database besar Google, agar bisa dimunculkan di hasil pencarian.",
    analogy: "Indexing itu seperti kurir tadi melaporkan hasil kunjungannya ke kantor pusat — baru setelah dicatat di sana, alamatmu bisa masuk peta pengiriman."
  },
  {
    term: "Sitemap",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "File XML yang berisi daftar lengkap semua URL di websitemu. Diserahkan ke Google Search Console agar Google Bot tahu halaman mana saja yang perlu di-crawl.",
    analogy: "Sitemap itu seperti denah lantai yang kamu kasihkan ke tamu sebelum mereka masuk — supaya mereka tidak perlu nebak-nebak dan bisa menjelajah lebih efisien."
  },
  {
    term: "Robots.txt",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "File teks yang memberi instruksi ke Google Bot tentang halaman mana yang boleh dan tidak boleh di-crawl di websitemu.",
    analogy: "Robots.txt itu seperti satpam di pintu — dia kasih tahu bot mana ruangan yang boleh dimasuki dan mana yang area privat, tidak untuk umum."
  },
  {
    term: "Page Speed & Core Web Vitals",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "Kecepatan loading halaman dan pengalaman pengguna saat menggunakannya. Google menjadikan ini faktor ranking resmi sejak 2021.",
    analogy: "Page speed itu seperti kecepatan pelayan restoran — pelanggan yang menunggu terlalu lama akan kabur ke restoran sebelah, meski makananmu lebih enak."
  },
  {
    term: "Mobile-First Indexing",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "Google menggunakan versi mobile website sebagai versi utama untuk crawling dan ranking — bukan versi desktop. Website wajib responsive.",
    analogy: "Mobile-First itu seperti Google menilai tokomu berdasarkan pengalaman pelanggan yang masuk lewat pintu belakang (HP), bukan pintu utama (desktop)."
  },
  {
    term: "404 Error",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "Pesan error yang muncul ketika halaman yang dicari tidak ditemukan. Terlalu banyak 404 dapat merusak pengalaman pengguna dan sinyal SEO.",
    analogy: "404 itu seperti menu di restoran yang masih terpajang padahal makanannya sudah tidak tersedia — pelanggan kecewa, dan reputasimu turun."
  },
  {
    term: "Redirect (301 & 302)",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "Proses mengalihkan URL lama ke URL baru. 301 = permanen (pindah seterusnya), 302 = sementara. 301 redirect memindahkan kekuatan SEO ke URL baru.",
    analogy: "Redirect 301 itu seperti kartu nama baru yang dikirim ke semua orang saat kamu pindah kantor — otomatis mereka tahu alamat baru yang harus dituju."
  },
  {
    term: "Duplicate Content",
    cat: "technical",
    catLabel: "Technical SEO",
    def: "Konten yang sama atau sangat mirip yang muncul di lebih dari satu URL. Bisa membingungkan Google dan melemahkan ranking kedua halaman tersebut.",
    analogy: "Duplicate content itu seperti dua orang yang memberikan jawaban identik di ujian — guru (Google) bingung siapa yang asli, dan dua-duanya bisa dapat nilai buruk."
  },
  {
    term: "CTR (Click-Through Rate)",
    cat: "metrik",
    catLabel: "Metrik & Analitik",
    def: "Persentase orang yang mengklik hasil pencarianmu setelah melihatnya di SERP. Dihitung: (Klik ÷ Impresi) × 100%.",
    analogy: "CTR itu seperti rasio orang yang masuk toko setelah melihat etalase — dari 100 orang yang lewat, berapa yang benar-benar masuk?"
  },
  {
    term: "Impressions (Tayangan)",
    cat: "metrik",
    catLabel: "Metrik & Analitik",
    def: "Jumlah berapa kali halamanmu muncul di hasil pencarian Google, meski pengguna belum tentu mengkliknya.",
    analogy: "Impresi itu seperti jumlah orang yang melewati etalase tokomu — mereka sudah melihat, tapi belum tentu masuk ke dalam."
  },
  {
    term: "Bounce Rate",
    cat: "metrik",
    catLabel: "Metrik & Analitik",
    def: "Persentase pengunjung yang masuk ke halamanmu lalu langsung pergi tanpa berinteraksi lebih lanjut. Bounce rate tinggi bisa mengindikasikan konten kurang relevan.",
    analogy: "Bounce rate itu seperti tamu yang masuk restoran, lihat menu sekali, lalu langsung keluar — entah karena makanannya tidak cocok atau tempatnya tidak nyaman."
  },
  {
    term: "Google Search Console (GSC)",
    cat: "metrik",
    catLabel: "Metrik & Analitik",
    def: "Tools gratis dari Google untuk memantau performa website di hasil pencarian — termasuk klik, impresi, error, dan status indexing.",
    analogy: "GSC itu seperti dashboard mobil — menunjukkan kondisi mesin (website) kamu: mana yang berjalan lancar, mana yang perlu segera diservis."
  },
  {
    term: "Featured Snippet",
    cat: "metrik",
    catLabel: "Metrik & Analitik",
    def: "Kotak jawaban langsung yang muncul di posisi paling atas SERP (sering disebut 'Posisi 0'). Google mengambil jawaban ini langsung dari halamanmu.",
    analogy: "Featured snippet itu seperti masuk highlight TV — kamu tidak perlu jadi juara satu dulu, tapi kontenmu dinilai paling berguna menjawab pertanyaan pengguna."
  }
];
