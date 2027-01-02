import { KULIAH_LEVELS, MATA_KULIAH } from "./kuliah";
// Data dari laporan lengkap "Public Speaking untuk Introvert" (13 halaman)
// yang dibuat untuk pengguna proyek Belajar Public Speaking: rencana 4 minggu hari per hari,
// Berani Bertahap, bantuan anti-grogi, contoh naskah, video tutorial Bab 8,
// rencana darurat, dan misi tampil nyata.

export interface WeekPlan {
  week: number;
  title: string;
  focus: string;
  rungs: string;
  days: { day: number; task: string }[];
  target: string;
}

export const WEEKS: WeekPlan[] = [
  {
    week: 1,
    title: "Fondasi & Mengatasi Grogi",
    focus: "Semua latihan sendiri, tanpa penonton. Langkah berani 1–3.",
    rungs: "Tangga 1–3",
    target: "Rekam video 2 menit terasa biasa.",
    days: [
      { day: 1, task: "Pilih 1 topik yang kamu kuasai. Tulis 3 poin, masing-masing 1 kalimat. Baca keras-keras 1 menit." },
      { day: 2, task: "Susun topik dengan cara Pendapat → Alasan → Contoh → Penegasan. Ucapkan keras-keras 3x sambil berdiri." },
      { day: 3, task: "Rekam audio 1 menit. Dengarkan. Tulis 1 kekuatan + 1 perbaikan." },
      { day: 4, task: "Latihan napas kotak 4-4-4-4 (di menu Latihan, bagian Bantuan Saat Grogi), lalu rekam audio 1,5 menit." },
      { day: 5, task: "Rekam video 1 menit pertama kalinya. Tonton tanpa menghakimi; catat tempo bicaramu." },
      { day: 6, task: "Ulangi video 2 menit. Fokus hanya pada 1 perbaikan dari Hari 3." },
      { day: 7, task: "Istirahat / tonton ulang rekaman Hari 1 dan Hari 6, bandingkan." },
    ],
  },
  {
    week: 2,
    title: "Suara & Artikulasi",
    focus: "Video + cermin; melatih suara yang jelas. Langkah berani 3–4.",
    rungs: "Tangga 3–4",
    target: "Kata pengisi berkurang dari minggu lalu; pembuka hafal alurnya.",
    days: [
      { day: 8, task: "Baca 1 paragraf dengan 3 cara: cepat, lambat, dengan jeda sengaja. Rekam dan pilih yang paling jelas." },
      { day: 9, task: "Latihan jeda: ganti kata 'eee/anu' dengan diam 2 detik. Bicara 2 menit di depan cermin." },
      { day: 10, task: "Latihan volume & artikulasi: bicara ke dinding seberang ruangan, buka mulut lebih lebar." },
      { day: 11, task: "Latih pembuka saja 10x sampai hafal alurnya. Pembuka lancar = separuh grogi hilang." },
      { day: 12, task: "Rekam video 3 menit. Hitung kata pengisi. Target: berkurang dari minggu lalu." },
      { day: 13, task: "Bicara 3 menit sambil berjalan pelan di ruangan — melatih napas dan gerak alami." },
      { day: 14, task: "Evaluasi: putar rekaman Hari 5 vs Hari 12. Tulis 3 kemajuan konkret." },
    ],
  },
  {
    week: 3,
    title: "Struktur Bicara",
    focus: "Mulai ada pendengar, jumlahnya kecil. Langkah berani 5–7.",
    rungs: "Tangga 5–7",
    target: "Bicara 3 menit di depan 1–2 orang dengan kartu poin saja.",
    days: [
      { day: 15, task: "Susun bicara 3–5 menit: pembuka 10–15%, isi 3 poin (70–80%), penutup 10–15%." },
      { day: 16, task: "Latih dengan kartu poin saja (bukan naskah penuh). Rekam video." },
      { day: 17, task: "Bicara 2 menit di depan 1 orang terpercaya. Minta 1 pujian + 1 saran saja." },
      { day: 18, task: "Perbaiki 1 saran dari Hari 17. Latih transisi antarpoin: 'pertama… selain itu… terakhir…'." },
      { day: 19, task: "Bicara 3 menit di depan 1–2 orang. Latih kontak mata: satu orang untuk satu pikiran, lalu pindah." },
      { day: 20, task: "Latihan bicara dadakan: ambil topik acak, bicara 1 menit pakai Pendapat–Alasan–Contoh." },
      { day: 21, task: "Simulasi penuh 3 menit + 2 pertanyaan. Catat seberapa grogi sebelum/sesudah." },
    ],
  },
  {
    week: 4,
    title: "Tampil & Spontanitas",
    focus: "Bicara utuh 3–5 menit + tanya-jawab singkat. Langkah berani 8–9.",
    rungs: "Tangga 8–9",
    target: "Bicara 3–5 menit selesai di depan kelompok kecil, grogi terkendali sekitar 3–4/10.",
    days: [
      { day: 22, task: "Gladi bersih 5 menit di tempat dan jam yang mirip hari tampil, pakai pakaian tampil." },
      { day: 23, task: "Bicara 5 menit di depan 3–5 orang (keluarga / teman / komunitas kecil)." },
      { day: 24, task: "Latihan menangani pikiran kosong: jeda, minum air, ulangi kalimat terakhir, lanjut dari kartu poin." },
      { day: 25, task: "Latihan tanya-jawab: siapkan jawaban Pendapat–Alasan–Contoh untuk 3 pertanyaan yang paling mungkin." },
      { day: 26, task: "Tampil utama: bicara 3–5 menit di depan kelompok kecil. Rekam jika diizinkan." },
      { day: 27, task: "Tonton rekaman tampil. Tulis: yang berhasil, yang akan diperbaiki, rasa grogi dibanding Hari 1." },
      { day: 28, task: "Rencanakan panggung berikutnya dalam 2 minggu — komunitas, klub bicara seperti Toastmasters, atau presentasi kecil di tempat kerja — supaya momentum tidak hilang." },
    ],
  },
];

export interface Rung {
  rung: number;
  situation: string;
  typical: number; // skor cemas awal umum 0-10
}

export const LADDER: Rung[] = [
  { rung: 1, situation: "Baca keras-keras 1 menit sendirian di kamar", typical: 2 },
  { rung: 2, situation: "Rekam audio 1 menit, dengarkan sendiri", typical: 3 },
  { rung: 3, situation: "Rekam video 1–2 menit, tonton sendiri", typical: 4 },
  { rung: 4, situation: "Kirim pesan suara 1 menit ke satu orang aman", typical: 4 },
  { rung: 5, situation: "Cerita/ngobrol 3–5 menit dengan teman atau keluarga", typical: 5 },
  { rung: 6, situation: "Transaksi sendiri di warung langganan (penjual dikenal)", typical: 5 },
  { rung: 7, situation: "Transaksi di penjual baru / tanya satu hal ke orang asing", typical: 6 },
  { rung: 8, situation: "Ngobrol 5 menit dengan orang baru / bicara di kelompok kecil", typical: 7 },
  { rung: 9, situation: "Presentasi / cerita 5 menit di depan 5 orang", typical: 8 },
  { rung: 10, situation: "Bicara di acara yang lebih formal / panggung", typical: 9 },
];

export interface VideoSource {
  id: string;
  title: string;
  creator: string;
  url: string;
  articleUrl?: string;
  weeks: string;
  /** Bab 1-10 untuk video YouTube; bacaan tidak punya bab video. */
  chapter?: number;
  /** Pertemuan persis tempat video ini diajarkan. */
  level?: number;
  weekNums: number[];
  learned: string;
  task: string;
}

export const VIDEOS: VideoSource[] = [
  // --- Video YouTube teknik per mata kuliah.
  // Judul dan kanal persis dari oEmbed YouTube: 10 video awal dicek
  // 2026-12-21; 6 video penutup celah (KOM102/201/301/501/502/701)
  // dicek oEmbed 2026-12-22, judul+kanal persis hasil oEmbed.
  // Video bab hanya tampil di level PERTAMA bab itu (langkah Contoh) dan
  // di menu Materi > Video; level lain tidak mengulang video yang sama.
  {
    id: "selfforge",
    chapter: 1,
    level: 1,
    title: "Public Speaking for Introverts: Top Tips to Speak With Confidence",
    creator: "The Self Forge",
    url: "https://www.youtube.com/watch?v=H_tFfgjDDZ4",
    weeks: "KOM101 · Berani Bersuara",
    weekNums: [1],
    learned: "Kenapa introvert grogi dan cara menenangkannya: persiapan kecil, latihan sendiri dulu, dan mengelola rasa grogi sebelum bicara. Ini persis yang kamu latih di KOM101.",
    task: "Pilih 1 tips persiapan dari video itu, tenangkan napas 3 putaran, lalu rekam bicara 1 menit sendirian.",
  },
  {
    id: "treasure",
    chapter: 1,
    level: 4,
    title: "How to Speak So That People Want to Listen | Julian Treasure | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
    weeks: "KOM101 · Suara Jelas",
    weekNums: [2],
    learned: "Kotak alat suaramu: register dada, nada, tempo, jeda, dan volume — plus pemanasan suara sebelum tampil. Bekal suara jelas untuk warung sampai panggung.",
    task: "Lakukan pemanasan suara dari video itu, lalu rekam 2 menit. Dengarkan sekali saja: suaramu sudah bervariasi, atau masih datar?",
  },
  {
    id: "chris-anderson",
    chapter: 6,
    level: 34,
    title: "TED's secret to great public speaking | Chris Anderson | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=-FOCpMAww28",
    weeks: "KOM302 · Satu Ide Inti",
    weekNums: [3],
    learned: "Rahasia bicara yang rapi menurut kepala TED: satu ide inti yang jadi benang merah (throughline), lalu semua isi digantungkan pada benang itu. Persis mata kuliah Struktur & Cerita.",
    task: "Tulis satu ide inti bicaramu dalam 1 kalimat, lalu susun 3 poin yang semuanya mendukung kalimat itu.",
  },
  {
    id: "classycareer",
    chapter: 12,
    level: 82,
    title: "How to Get Over Your Speaking fears",
    creator: "Classy Career Girl",
    url: "https://www.youtube.com/watch?v=GksWnOZ0rEc",
    articleUrl: "https://www.classycareergirl.com/how-to-get-over-your-speaking-fears-video/",
    weeks: "KOM801 · Persiapan Tampil",
    weekNums: [4],
    learned: "Persiapan sebelum tampil sungguhan: kuatkan pembuka dan penutup, kenali ruangan sebelum hari tampil, dan libatkan penonton. Bekal gladi dan hari tampilmu.",
    task: "Bayangkan ruangan tampilmu, lalu latih hanya pembuka dan penutup, masing-masing 5 kali.",
  },
  {
    id: "stanton",
    chapter: 6,
    level: 38,
    title: "The clues to a great story | Andrew Stanton | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=KxDwieKpawg",
    weeks: "KOM302 · Cerita",
    weekNums: [5],
    learned: "Dari pembuat film Pixar: cerita kuat membuat penonton ingin tahu kelanjutannya — ada janji di awal, masalah, dan perubahan. Dasar tokoh–masalah–perubahan.",
    task: "Ceritakan kisahmu 2 menit, tapi berhenti sebentar tepat sebelum bagian paling seru. Rasakan jedanya.",
  },
  {
    id: "sinek",
    chapter: 10,
    level: 64,
    title: "How Great Leaders Inspire Action | Simon Sinek | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=qp0HIF3SfI4",
    weeks: "KOM601 · Jualan Itu Membantu",
    weekNums: [6],
    learned: "Orang bergerak karena 'kenapa'-nya, bukan 'apa'-nya. Mulai dari alasan dan keyakinanmu, baru caranya, baru usulnya — inti jualan yang jujur di KOM601.",
    task: "Sampaikan idemu 2 menit dengan urutan: kenapa ini penting → bagaimana caranya → apa usulmu.",
  },
  {
    id: "phillips",
    chapter: 7,
    level: 46,
    title: "How to avoid death By PowerPoint | David JP Phillips | TEDxStockholmSalon",
    creator: "TEDx Talks",
    url: "https://www.youtube.com/watch?v=Iwpi1Lm6dFo",
    weeks: "KOM401 · Slide",
    weekNums: [7],
    learned: "Lima aturan slide yang tidak membosankan: satu pesan per slide, jangan membaca slide, yang penting yang paling besar, dan maksimal enam benda per slide. Bekal presentasi kerjamu.",
    task: "Perbaiki satu slide-mu: sisakan satu pesan dan satu angka atau gambar besar, lalu presentasikan 1 menit tanpa membaca.",
  },
  {
    id: "cuddy",
    chapter: 12,
    level: 84,
    title: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    weeks: "KOM801 · Bahasa Tubuh",
    weekNums: [8],
    learned: "Bahasa tubuh di panggung: postur terbuka, bahu rileks, dan tangan terlihat membuat penonton membaca ketenanganmu sebelum kamu bicara. Pakai sebagai ritual postur sebelum tampil.",
    task: "Sebelum latihan hari ini, berdiri tegak dengan postur terbuka 2 menit, lalu sampaikan sambutan 2 menit.",
  },
  {
    id: "headlee",
    chapter: 2,
    level: 10,
    title: "Celeste Headlee: 10 ways to have a better conversation | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=R1vskiVDwl4",
    weeks: "KOM102 · Mendengar & Ngobrol",
    weekNums: [9],
    learned: "Sepuluh aturan mendengar dan menjawab: hadir penuh, jangan menggurui, akui kalau belum tahu, dengarkan sampai selesai, dan singkat. Fondasi ngobrol dan tanya-jawab yang tenang.",
    task: "Minta Guru AI bertanya 3 hal; dengarkan sampai selesai, ulangi intinya, lalu jawab singkat.",
  },
  {
    id: "robinson",
    chapter: 13,
    level: 97,
    title: "Do schools kill creativity? | Sir Ken Robinson | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=iG9CE55wbtY",
    weeks: "KOM802 · Keynote Master",
    weekNums: [10],
    learned: "Contoh keynote kelas master: satu gagasan besar, cerita, humor yang tenang, dan jeda yang berani. Tonton sebagai teladan gaya, bukan untuk ditiru kata per kata — bahan keynote mastermu.",
    task: "Catat 3 hal yang dia lakukan (pembuka, jeda, humor), lalu pakai satu di gladi puncakmu.",
  },

  {
    id: "heidi-grant",
    chapter: 3,
    level: 15,
    title: 'How to ask for help -- and get a "yes" | Heidi Grant',
    creator: "TED",
    url: "https://www.youtube.com/watch?v=h-TIRIxhq6E",
    weeks: "KOM201 · Kalimat Lengkap",
    weekNums: [2],
    learned: "Permintaan yang spesifik dan tanpa minta maaf berlebihan jauh lebih sering dikabulkan. Persis kalimat beli kuota yang lengkap: apa, berapa, untuk nomor mana.",
    task: "Ucapkan kalimat transaksimu 3 kali: spesifik, tanpa “maaf, anu…” di depan.",
  },
  {
    id: "moulthrop",
    chapter: 4,
    level: 20,
    title: "The Art Of Asking Questions | Dan Moulthrop | TEDxSHHS",
    creator: "TEDx Talks",
    url: "https://www.youtube.com/watch?v=hZSY0PssqH0",
    weeks: "KOM202 · Bertanya",
    weekNums: [3],
    learned: "Seni bertanya: jangan takut bertanya, rasa ingin tahu, pertanyaan sederhana dan tulus, dan kata-kata yang dipilih dengan empati. Orang sebenarnya senang ditanya.",
    task: "Siapkan 3 pertanyaan sederhana dan tulus untuk 3 situasi, ucapkan keras-keras.",
  },
  {
    id: "telepon-etiket",
    chapter: 5,
    level: 29,
    title: "10 Telephone Customer Service Tips | Telephone Etiquette",
    creator: "Business Training Media",
    url: "https://www.youtube.com/watch?v=MGKhCFIUwq8",
    weeks: "KOM301 · Telepon Resmi",
    weekNums: [5],
    learned: "Etiket telepon profesional: bicara tepat dan jelas, jangan berteriak, sebut nama lawan bicara, dengarkan penuh, dan perkenalkan diri dengan benar di awal.",
    task: "Simulasi telepon resmi 2 menit: perkenalkan diri, keperluan jelas, catat nama petugasnya.",
  },
  {
    id: "anna-post",
    chapter: 8,
    level: 52,
    title: "Put those smartphones away: Great tips for making your job interview count - Anna Post",
    creator: "TED-Ed",
    url: "https://www.youtube.com/watch?v=NKBlWanXzGE",
    weeks: "KOM501 · Wawancara",
    weekNums: [8],
    learned: "Etiket wawancara yang menentukan kesan: riset dan persiapan, datang lebih awal, kontak mata dan sebut nama, HP mati dan tidak terlihat, dan siapkan pertanyaan balik.",
    task: "Latih perkenalan wawancara 1 menit, HP disingkirkan, seolah pewawancara di depanmu.",
  },
  {
    id: "ury",
    chapter: 9,
    level: 58,
    title: 'The walk from "no" to "yes" | William Ury',
    creator: "TED",
    url: "https://www.youtube.com/watch?v=Hc6yi_FtoNo",
    weeks: "KOM502 · Negosiasi",
    weekNums: [9],
    learned: "Dari penulis Getting to Yes: negosiasi sulit diselesaikan dengan mundur selangkah (“ke balkon”), melihat kepentingan di balik posisi, dan menemukan “unta ke-18” — jalan keluar yang tidak terlihat saat emosi.",
    task: "Untuk satu negosiasi yang kamu hadapi, tulis posisi lawan dan kepentingan di baliknya.",
  },
  {
    id: "andy-elliott",
    chapter: 11,
    level: 74,
    title: "3 Simple Steps to Close Every Deal - Andy Elliott",
    creator: "Andy Elliott",
    url: "https://www.youtube.com/watch?v=I1qCquAm6UU",
    weeks: "KOM701 · Kualifikasi Pembeli",
    weekNums: [11],
    learned: "Pelatih sales mobil: sambutan yang hangat dan memimpin, lalu fact-finding untuk menemukan motif beli dominan pembeli. Ambil kualifikasinya; tinggalkan tekanan dan janji “pasti closing” — di jurusan ini kita jujur soal hasil.",
    task: "Latih kualifikasi 3 menit: temukan motif beli dominan lawan bicaramu dengan pertanyaan, bukan ceramah.",
  },
  // --- Bacaan & reels: dibuka di luar aplikasi, BUKAN video di dalam
  // aplikasi. Tidak pernah dilabeli video bantuan.
  {
    id: "presenta",
    title: "8 Cara Public Speaking yang Baik Agar Tidak Grogi",
    creator: "Presenta Edu / Muhammad Noer (artikel + video)",
    url: "https://presenta.co.id/artikel/video-belajar-public-speaking-pemula/",
    weeks: "Bab 1 · Bacaan/Reels",
    weekNums: [1],
    learned: "Dasar pemula: percaya diri, mindset, rileks, senyum, kontak mata, bicara jelas, bahasa tubuh, dan latihan.",
    task: "Pilih 3 dari 8 cara itu, lalu rekam video 1 menit sambil mempraktikkannya. Jangan lanjut ke video lain sebelum rekaman ini selesai.",
  },
  {
    id: "maxnata",
    title: "Cara Belajar Public Speaking untuk Mahasiswa Introvert",
    creator: "Instagram @max.nata",
    url: "https://www.instagram.com/reel/Dafdd9GpBp1/",
    weeks: "Bab 1 · Bacaan/Reels",
    weekNums: [1],
    learned: "7 langkah khas introvert: ubah mindset, latihan sendiri dengan menceritakan aktivitas harian, rekam audio dulu (bukan video), progres durasi 1-3-5 menit, dan napas kotak 4 detik.",
    task: "Rekam audio 1 menit menceritakan aktivitas hari ini, lalu dengarkan. Ini langkah berani nomor 2.",
  },
  {
    id: "radenhaniff",
    title: "2 Metode Latihan untuk Introvert",
    creator: "Instagram @radenhaniff",
    url: "https://www.instagram.com/reel/DIbQka3voq_/",
    weeks: "Bab 1–2 · Bacaan/Reels",
    weekNums: [1, 2],
    learned: "Dua trik untuk yang malu melihat wajah sendiri: rekam memakai kamera belakang HP, dan meniru podcast / pembicara di YouTube dari kamar sendiri.",
    task: "Rekam 2 menit dengan kamera belakang, lalu tirukan 1 menit dari pembicara favoritmu dengan gaya yang sama persis.",
  },
  {
    id: "davidjp",
    title: "Public Speaking for Beginners: The 3-Day Challenge Compilation",
    creator: "David JP Phillips",
    url: "https://avail.video/r/rpt_01m6001g4zkymvvy1wsqcg",
    weeks: "Lanjutan · Bacaan/Reels",
    weekNums: [],
    learned: "Percaya diri, menarik perhatian, kejelasan bicara, dan menghilangkan kata pengisi — program lanjutan, bukan untuk minggu pertama.",
    task: "Jalankan tantangan 3 harinya, satu tantangan per hari, dan bandingkan rekaman hari ke-1 dan ke-3.",
  },
  {
    id: "retora",
    title: "Cara Atasi Grogi: 7 Teknik Terukur",
    creator: "Retora (artikel)",
    url: "https://retora.id/panduan/cara-atasi-grogi-bicara-di-depan-umum/",
    weeks: "Bab 1 · Bacaan, dibaca ulang setiap hari tampil",
    weekNums: [1],
    learned: "Napas 4-4-4, berani bertahap dari 5 ke 50 orang, dan mengubah grogi jadi semangat.",
    task: "Praktikkan napas 4-4-4 selama 2 menit sebelum sesi latihan hari ini.",
  },
  {
    id: "talkactive",
    title: "Teknik Pernapasan Perut",
    creator: "Talkactive (artikel)",
    url: "https://talkactive.co.id/cara-mengatasi-grogi-public-speaking/",
    weeks: "Bab 1 · Bacaan, dibaca ulang setiap hari tampil",
    weekNums: [1],
    learned: "Napas perut: tarik 4 hitungan, tahan 2–4, hembus 6–8, diulang 5 kali sebelum tampil.",
    task: "Lakukan 5 putaran persis sebelum rekaman latihan berikutnya; catat seberapa grogi sebelum dan sesudahnya.",
  },
  {
    id: "talenta",
    title: "5 Teknik Pernapasan untuk Presentasi dan Public Speaking",
    creator: "Talenta Mastery Academy (artikel)",
    url: "https://talentamasteryacademy.com/5-teknik-pernapasan-untuk-presentasi-dan-public-speaking/",
    weeks: "Bab 1 · Bacaan, dibaca ulang setiap hari tampil",
    weekNums: [1],
    learned: "Pernapasan diafragma, napas kotak 4-4-4-4, dan teknik 4-7-8.",
    task: "Coba ketiga teknik pada tiga hari berbeda, lalu pilih satu yang paling menenangkan untuk jadi ritual tetap sebelum tampil.",
  },
];

export const WATCH_TIPS =
  "Cara menonton yang benar: 1) Aktifkan subtitle Indonesia / Inggris. 2) Tonton pertama kali untuk paham isinya saja. 3) Tonton kedua kali sambil meniru — jeda video, tirukan kalimat dan intonasinya dengan suara keras. 4) Tutup video, langsung praktik 10 menit dengan tugasnya. Satu video per sesi sudah cukup.";

export interface Mission {
  key: string;
  title: string;
  detail: string;
  rung: number;
}

export const MISSIONS: Mission[] = [
  { key: "misi-suara", title: "Kirim pesan suara 1 menit ke 1 orang terpercaya", detail: "Ceritakan harimu atau satu topik ringan. Ini jembatan dari rekaman sendiri ke didengar orang lain.", rung: 4 },
  { key: "misi-pendapat", title: "Ngobrol nyata 3–5 menit dengan teman / keluarga", detail: "Pembuka pengamatan bersama, satu pertanyaan terbuka, dengarkan sampai selesai. Anak tangga aman sebelum warung.", rung: 5 },
  { key: "misi-cerita", title: "Transaksi sendiri di warung langganan", detail: "Sapa, kebutuhan spesifik satu kalimat, tanya harga, terima kasih. Penjual dikenal dulu, bukan langsung orang asing.", rung: 6 },
  { key: "misi-presentasi", title: "Tanya satu hal ke orang asing / transaksi penjual baru", detail: "Permisi, satu pertanyaan jelas, ulangi intinya, terima kasih.", rung: 7 },
  { key: "misi-panggung", title: "Bicara 3–5 menit di depan kelompok kecil / komunitas", detail: "Misi puncak kelompok kecil. Grogi 3–4/10 dan selesai tanpa kabur = berhasil.", rung: 8 },
  { key: "misi-berikutnya", title: "Jadwalkan panggung berikutnya dalam 2 minggu", detail: "Komunitas, klub bicara seperti Toastmasters, atau presentasi kecil di tempat kerja — supaya momentum tidak hilang.", rung: 10 },
  { key: "misi-cerita-nyata", title: "Ceritakan kisah 3 menit di depan 3–5 orang", detail: "Pakai struktur tokoh → masalah → perubahan. Minta pendengar menyebut bagian yang paling mereka ingat.", rung: 8 },
  { key: "misi-presentasi-kerja", title: "Presentasi 5 menit di kelas / tempat kerja", detail: "Satu pesan inti, maksimal 3 poin, tutup dengan ajakan atau keputusan yang jelas.", rung: 9 },
  { key: "misi-sambutan", title: "Beri sambutan / kata pembuka di acara nyata", detail: "Acara keluarga, komunitas, atau kantor. Singkat, hangat, tepat waktu.", rung: 9 },
  { key: "misi-tanya-jawab", title: "Selesaikan sesi tanya-jawab nyata dengan tenang", detail: "Dengarkan, ulangi inti pertanyaan, jawab singkat. Mengakui belum tahu itu boleh.", rung: 9 },
  { key: "misi-panggung-besar", title: "Bicara 7–10 menit di depan 10 orang atau lebih", detail: "Komunitas, seminar kecil, atau acara resmi. Rekam bila diizinkan untuk dievaluasi.", rung: 10 },
  { key: "misi-mengajar", title: "Ajari 1 orang lain teknik bicara yang kamu kuasai", detail: "Mengajar adalah bukti penguasaan. Ajari napas, jeda, atau Pendapat–Alasan–Contoh.", rung: 10 },
];

export const PREP_EXAMPLE = {
  title: "Contoh Pendapat–Alasan–Contoh — topik: belajar hal baru dari rumah",
  point: "Belajar hal baru dari rumah itu mungkin, asal dimulai dari 15 menit per hari.",
  reason: "Karena yang membuat orang berhenti bukan materinya yang sulit, melainkan target awal yang terlalu besar.",
  example: "Saya sendiri mulai dengan 15 menit setiap pagi. Dalam sebulan, tanpa terasa saya sudah menyelesaikan satu kursus penuh.",
  closing: "Jadi mulailah dari 15 menit hari ini — kecil, tapi jalan terus.",
};

export const EMERGENCY_PLANS = {
  threeDays: [
    "Hari 1: tulis kartu poin Pendapat–Alasan–Contoh, latih dengan suara keras 5x, rekam 2x, perbaiki 1 hal.",
    "Hari 2: gladi di depan 1 orang terpercaya, latih pembuka 10x, siapkan jawaban untuk 3 pertanyaan tersulit.",
    "Hari 3 (hari tampil): satu gladi pagi, napas kotak, datang lebih awal, kenali ruangan, fokus pada kalimat pertama.",
  ],
  oneDay: [
    "Persempit pesan jadi 1 kalimat. Jika pesan tidak bisa diringkas 1 kalimat, materinya belum siap — potong isi, bukan tambah hafalan.",
    "Latih pembuka dan penutup sampai lancar; isi cukup dikuasai sebagai poin-poin.",
    "Rekam minimal 2 kali. Tidur cukup lebih berharga daripada gladi tengah malam.",
  ],
};

// Hanya kata pengisi sungguhan. Kata sambung normal seperti "jadi", "terus",
// dan "sebenarnya" tidak dihitung — itu bagian dari bicara yang baik.
export const FILLER_WORDS = ["eee", "ee", "anu", "emm", "ehm", "hmm", "umm", "uh", "eh"];

export function countFillers(transcript: string): { total: number; words: number } {
  const tokens = transcript
    .toLowerCase()
    .replace(/[.,!?;:"()«»]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  let fillers = 0;
  for (const t of tokens) if (FILLER_WORDS.includes(t)) fillers++;
  return { total: fillers, words: tokens.length };
}

/* ============================================================
   PETA 100 LEVEL — dari tidak berani bicara sampai public
   speaker handal. Level 1-28 adalah fondasi lama (progres
   pengguna tetap utuh), Level 29-100 adalah bab lanjutan:
   cerita, persuasi, presentasi kerja, panggung, situasi
   sulit, sampai master. Setiap level punya materi singkat,
   contoh, dan satu sesi latihan yang jelas.
   ============================================================ */

export type LevelKind = "Materi" | "Latihan" | "Rekam" | "Dadakan" | "Misi Nyata" | "Ujian Bab";

export interface LevelDef {
  level: number;
  title: string;
  goal: string;
  lesson: string;
  example: string;
  task: string;
  minutes: number;
  targetSeconds: number;
  kind: LevelKind;
}

export interface Chapter {
  id: number;
  title: string;
  focus: string;
  target: string;
  from: number;
  to: number;
}


export const CHAPTERS: Chapter[] = MATA_KULIAH;

export const TOTAL_LEVELS = 100;

export function chapterOfLevel(level: number): Chapter {
  return CHAPTERS.find((c) => level >= c.from && level <= c.to) ?? CHAPTERS[CHAPTERS.length - 1]!;
}

export const LEVELS: LevelDef[] = KULIAH_LEVELS;

export function levelDef(level: number): LevelDef {
  return LEVELS[Math.min(Math.max(level, 1), TOTAL_LEVELS) - 1]!;
}

export function levelTitle(level: number): string {
  return levelDef(level).title;
}

/** Langkah satu pertemuan, urut. Video hanya bila pertemuan ini
 *  memang punya video teknik — tidak ada langkah kosong. Di sini
 *  (bukan Level.tsx) supaya Beranda bisa membacanya tanpa menarik
 *  seluruh layar pertemuan ke chunk awal. */
export function levelSteps(day: number): string[] {
  const hasVideo = VIDEOS.some((v) => v.level === day);
  return [
    "Tujuan",
    "Materi Kuliah",
    ...(hasVideo ? ["Video"] : []),
    // Mendengar sejak pertemuan 1 (irisan 1-9), lalu pertemuan pertama
    // tiap mata kuliah lanjutan. Kuis tetap tanpa suara.
    ...([1, 2, 3, 4, 5, 6, 7, 8, 9, 14, 20, 28, 34, 43, 52, 58, 64, 72, 82, 90].includes(day) ? ["Mendengar"] : []),
    "Contoh Siap Ucap",
    "Coba Ucapkan",
    "Kuis",
    "Umpan Balik",
    "Selesai",
  ];
}

/* Satu pintu: langkah yang belum selesai di tengah pertemuan
   disimpan di perangkat ini, supaya tombol utama Beranda
   meneruskan persis di langkah itu. */
export const RESUME_KEY = "bicara-resume-v3";
export function readResume(): { day: number; step: number } | null {
  try {
    const raw = window.localStorage.getItem(RESUME_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as { day?: number; step?: number };
    if (!v.day || !v.step || v.day < 1 || v.day > TOTAL_LEVELS) return null;
    const steps = levelSteps(v.day);
    if (v.step < 2 || v.step >= steps.length) return null;
    return { day: v.day, step: v.step };
  } catch {
    return null;
  }
}
