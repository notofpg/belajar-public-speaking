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
  { rung: 4, situation: "Bicara 2 menit di depan cermin / dinding kosong", typical: 4 },
  { rung: 5, situation: "Bicara 2 menit di depan 1 orang terpercaya", typical: 5 },
  { rung: 6, situation: "Ajukan pertanyaan / pendapat singkat di pertemuan kecil", typical: 6 },
  { rung: 7, situation: "Bicara 3 menit di depan 2–3 orang", typical: 6 },
  { rung: 8, situation: "Presentasi / cerita 5 menit di depan 5 orang", typical: 7 },
  { rung: 9, situation: "Bicara 5 menit di depan 5–10 orang / komunitas", typical: 8 },
  { rung: 10, situation: "Bicara di acara yang lebih formal", typical: 9 },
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
  weekNums: number[];
  learned: string;
  task: string;
}

export const VIDEOS: VideoSource[] = [
  // --- Video YouTube: SATU video yang benar untuk tiap bab, urut Bab 1-10.
  // Judul dan kanal persis dari oEmbed YouTube, dicek ulang 2026-12-21.
  // Video bab hanya tampil di level PERTAMA bab itu (langkah Contoh) dan
  // di menu Materi > Video; level lain tidak mengulang video yang sama.
  {
    id: "selfforge",
    chapter: 1,
    title: "Public Speaking for Introverts: Top Tips to Speak With Confidence",
    creator: "The Self Forge",
    url: "https://www.youtube.com/watch?v=H_tFfgjDDZ4",
    weeks: "Bab 1 · Fondasi & Mengatasi Grogi",
    weekNums: [1],
    learned: "Kenapa introvert grogi dan cara menenangkannya: persiapan kecil, latihan sendiri dulu, dan mengelola rasa grogi sebelum bicara. Ini persis yang kamu latih di Level 1–7.",
    task: "Pilih 1 tips persiapan dari video itu, tenangkan napas 3 putaran, lalu rekam bicara 1 menit sendirian.",
  },
  {
    id: "treasure",
    chapter: 2,
    title: "How to Speak So That People Want to Listen | Julian Treasure | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
    weeks: "Bab 2 · Suara & Artikulasi",
    weekNums: [2],
    learned: "Kotak alat suaramu: register dada, nada, tempo, jeda, dan volume — plus pemanasan suara sebelum tampil. Ini bahan Level 8–14: bicara pelan, jeda, dan suara yang terdengar.",
    task: "Lakukan pemanasan suara dari video itu, lalu rekam 2 menit. Dengarkan sekali saja: suaramu sudah bervariasi, atau masih datar?",
  },
  {
    id: "chris-anderson",
    chapter: 3,
    title: "TED's secret to great public speaking | Chris Anderson | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=-FOCpMAww28",
    weeks: "Bab 3 · Struktur Bicara",
    weekNums: [3],
    learned: "Rahasia bicara yang rapi menurut kepala TED: satu ide inti yang jadi benang merah (throughline), lalu semua isi digantungkan pada benang itu. Persis struktur awal–isi–penutup di Level 15–21.",
    task: "Tulis satu ide inti bicaramu dalam 1 kalimat, lalu susun 3 poin yang semuanya mendukung kalimat itu.",
  },
  {
    id: "classycareer",
    chapter: 4,
    title: "How to Get Over Your Speaking fears",
    creator: "Classy Career Girl",
    url: "https://www.youtube.com/watch?v=GksWnOZ0rEc",
    articleUrl: "https://www.classycareergirl.com/how-to-get-over-your-speaking-fears-video/",
    weeks: "Bab 4 · Tampil & Spontanitas",
    weekNums: [4],
    learned: "Persiapan sebelum tampil sungguhan: kuatkan pembuka dan penutup, kenali ruangan sebelum hari tampil, dan libatkan penonton. Bekal gladi dan hari tampil di Level 22–28.",
    task: "Bayangkan ruangan tampilmu, lalu latih hanya pembuka dan penutup, masing-masing 5 kali.",
  },
  {
    id: "stanton",
    chapter: 5,
    title: "The clues to a great story | Andrew Stanton | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=KxDwieKpawg",
    weeks: "Bab 5 · Cerita yang Menggerakkan",
    weekNums: [5],
    learned: "Dari pembuat film Pixar: cerita kuat membuat penonton ingin tahu kelanjutannya — ada janji di awal, masalah, dan perubahan. Dasar tokoh–masalah–perubahan di Level 29–40.",
    task: "Ceritakan kisahmu 2 menit, tapi berhenti sebentar tepat sebelum bagian paling seru. Rasakan jedanya.",
  },
  {
    id: "sinek",
    chapter: 6,
    title: "How Great Leaders Inspire Action | Simon Sinek | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=qp0HIF3SfI4",
    weeks: "Bab 6 · Persuasi & Pengaruh",
    weekNums: [6],
    learned: "Orang bergerak karena 'kenapa'-nya, bukan 'apa'-nya. Mulai dari alasan dan keyakinanmu, baru caranya, baru usulnya — inti persuasi yang jujur di Level 41–52.",
    task: "Sampaikan idemu 2 menit dengan urutan: kenapa ini penting → bagaimana caranya → apa usulmu.",
  },
  {
    id: "phillips",
    chapter: 7,
    title: "How to avoid death By PowerPoint | David JP Phillips | TEDxStockholmSalon",
    creator: "TEDx Talks",
    url: "https://www.youtube.com/watch?v=Iwpi1Lm6dFo",
    weeks: "Bab 7 · Presentasi Kerja & Profesional",
    weekNums: [7],
    learned: "Lima aturan slide yang tidak membosankan: satu pesan per slide, jangan membaca slide, yang penting yang paling besar, dan maksimal enam benda per slide. Bekal presentasi kerja Level 53–64.",
    task: "Perbaiki satu slide-mu: sisakan satu pesan dan satu angka atau gambar besar, lalu presentasikan 1 menit tanpa membaca.",
  },
  {
    id: "cuddy",
    chapter: 8,
    title: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    weeks: "Bab 8 · Panggung, Acara & Sambutan",
    weekNums: [8],
    learned: "Bahasa tubuh di panggung: postur terbuka, bahu rileks, dan tangan terlihat membuat penonton membaca ketenanganmu sebelum kamu bicara. Pakai sebagai ritual postur sebelum tampil di Level 65–76.",
    task: "Sebelum latihan hari ini, berdiri tegak dengan postur terbuka 2 menit, lalu sampaikan sambutan 2 menit.",
  },
  {
    id: "headlee",
    chapter: 9,
    title: "Celeste Headlee: 10 ways to have a better conversation | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=R1vskiVDwl4",
    weeks: "Bab 9 · Tanya Jawab & Situasi Sulit",
    weekNums: [9],
    learned: "Sepuluh aturan mendengar dan menjawab: hadir penuh, jangan menggurui, akui kalau belum tahu, dengarkan sampai selesai, dan singkat. Tepat untuk tanya-jawab sulit Level 77–88.",
    task: "Minta Guru AI bertanya 3 hal; dengarkan sampai selesai, ulangi intinya, lalu jawab singkat.",
  },
  {
    id: "robinson",
    chapter: 10,
    title: "Do schools kill creativity? | Sir Ken Robinson | TED",
    creator: "TED",
    url: "https://www.youtube.com/watch?v=iG9CE55wbtY",
    weeks: "Bab 10 · Master Panggung",
    weekNums: [10],
    learned: "Contoh keynote kelas master: satu gagasan besar, cerita, humor yang tenang, dan jeda yang berani. Tonton sebagai teladan gaya, bukan untuk ditiru kata per kata — bahan Level 89–100.",
    task: "Catat 3 hal yang dia lakukan (pembuka, jeda, humor), lalu pakai satu di gladi puncakmu.",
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
  { key: "misi-suara", title: "Kirim pesan suara 1 menit ke 1 orang terpercaya", detail: "Ceritakan harimu atau satu topik ringan. Ini jembatan dari rekaman sendiri ke didengar orang lain.", rung: 5 },
  { key: "misi-pendapat", title: "Sampaikan 1 pendapat / pertanyaan singkat di pertemuan kecil", detail: "Rapat, kelas, pengajian, atau kumpul keluarga. Satu kalimat pun dihitung.", rung: 6 },
  { key: "misi-cerita", title: "Bicara 3 menit di depan 2–3 orang", detail: "Pakai kartu poin Pendapat–Alasan–Contoh. Minta 1 pujian + 1 saran saja setelahnya.", rung: 7 },
  { key: "misi-presentasi", title: "Presentasi / cerita 5 menit di depan 5 orang", detail: "Di tempat kerja, komunitas, atau acara keluarga. Rekam bila diizinkan.", rung: 8 },
  { key: "misi-panggung", title: "Bicara 3–5 menit di depan kelompok kecil / komunitas", detail: "Misi puncak Bab 4 (Level 26). Grogi 3–4/10 dan selesai tanpa kabur = berhasil.", rung: 9 },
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

export const CHAPTERS: Chapter[] = [
  { id: 1, title: "Fondasi & Mengatasi Grogi", focus: "Semua latihan sendiri, tanpa penonton.", target: "Rekam video 2 menit terasa biasa.", from: 1, to: 7 },
  { id: 2, title: "Suara & Artikulasi", focus: "Suara jelas, tempo tenang, jeda menggantikan kata pengisi.", target: "Bicara 2 menit jelas tanpa ngebut.", from: 8, to: 14 },
  { id: 3, title: "Struktur Bicara", focus: "Awal–isi–penutup dan bicara di depan 1–2 orang.", target: "Bicara 3 menit rapi di depan 1–2 orang.", from: 15, to: 21 },
  { id: 4, title: "Tampil & Spontanitas", focus: "Bicara utuh 3–5 menit plus tanya-jawab singkat.", target: "Tampil 3–5 menit di depan kelompok kecil.", from: 22, to: 28 },
  { id: 5, title: "Cerita yang Menggerakkan", focus: "Bercerita yang membuat orang ingat dan merasakan.", target: "Cerita 3 menit yang nempel di ingatan pendengar.", from: 29, to: 40 },
  { id: 6, title: "Persuasi & Pengaruh", focus: "Meyakinkan dengan logika, bukti, dan rasa — tanpa manipulasi.", target: "Persuasi 2 menit yang membuat orang mau bertindak.", from: 41, to: 52 },
  { id: 7, title: "Presentasi Kerja & Profesional", focus: "Presentasi, rapat, slide, dan bicara ke atasan.", target: "Presentasi kerja 10 menit yang jelas dan meyakinkan.", from: 53, to: 64 },
  { id: 8, title: "Panggung, Acara & Sambutan", focus: "MC, sambutan, pidato, dan mengelola panggung.", target: "Pidato 7 menit di depan penonton yang lebih besar.", from: 65, to: 76 },
  { id: 9, title: "Tanya Jawab & Situasi Sulit", focus: "Pertanyaan sulit, gangguan, dan keadaan tak terduga.", target: "Tetap tenang dan jelas dalam situasi apa pun.", from: 77, to: 88 },
  { id: 10, title: "Master Panggung", focus: "Gaya khas, keynote panjang, dan mengajar orang lain.", target: "Tampil puncak 10–15 menit sebagai public speaker handal.", from: 89, to: 100 },
];

export const TOTAL_LEVELS = 100;

export function chapterOfLevel(level: number): Chapter {
  return CHAPTERS.find((c) => level >= c.from && level <= c.to) ?? CHAPTERS[CHAPTERS.length - 1]!;
}

// [judul, tujuan, materi, contoh, tugas sesi latihan, menit, target detik, jenis]
type RawLevel = [string, string, string, string, string, number, number, LevelKind];

const BASE_LEVELS: RawLevel[] = [
  ["Suara Pertamaku", "Hari ini kamu cuma bicara sendiri di kamar. Tidak ada yang menonton.", "Grogi itu normal dan bukan tanda tidak berbakat. Langkah pertama pembicara mana pun sama: mengeluarkan suara dengan sengaja, sendirian, tanpa dinilai siapa pun. Otak belajar bahwa bicara keras itu aman. Sebelum bicara, tenangkan napas dulu: tarik 4 hitungan, tahan 2, hembuskan 6 — tiga putaran saja. Di langkah latihan ada panduannya.", "Contoh topik gampang: “Saya suka kopi karena…” lalu sebutkan 3 alasan pendek.", "Pilih 1 topik yang kamu kuasai. Tulis 3 poin, masing-masing 1 kalimat. Baca keras-keras 1 menit sambil berdiri.", 10, 60, "Latihan"],
  ["Susun Bicara Pendek", "Belajar menyusun bicara supaya tidak bingung di tengah jalan.", "Bicara yang rapi tidak butuh hafalan, cukup kerangka: Pendapat → Alasan → Contoh → Penegasan. Kerangka ini bisa dipakai untuk topik apa pun, termasuk bicara dadakan.", "“Belajar bicara itu bisa dilatih (pendapat), karena ini keterampilan otot dan keberanian (alasan). Saya sendiri mulai dari rekaman 1 menit (contoh). Jadi siapa pun bisa mulai (penegasan).”", "Susun topikmu dengan Pendapat → Alasan → Contoh → Penegasan. Ucapkan keras-keras 3x sambil berdiri.", 10, 60, "Latihan"],
  ["Dengar Suaraku Sendiri", "Rekam suaramu sebentar, lalu dengarkan tanpa menghakimi.", "Mendengar suara sendiri terasa aneh bagi semua orang. Rekaman adalah cermin paling jujur: dari sana kamu tahu tempo, kejelasan, dan kata pengisimu (kata seperti “eee…” dan “anu” saat berpikir) — bukan dari perasaan saja.", "Cukup 1 menit cerita kegiatan hari ini. Aneh mendengar suara sendiri itu normal.", "Rekam audio 1 menit di menu Latihan. Dengarkan sekali. Tulis 1 kekuatan + 1 perbaikan.", 10, 60, "Rekam"],
  ["Napas Tenang Dulu", "Napas pelan membuat grogi turun. Baru setelah itu bicara.", "Napas adalah bahan bakar suara. Buang napas lebih panjang dari menarik napas menenangkan detak jantung. Napas kotak 4-4-4-4 adalah ritual tetap banyak pembicara sebelum tampil.", "Tarik napas 4 hitungan, tahan 4, hembuskan 4, tahan 4. Ulangi beberapa kali.", "Latihan napas kotak 4-4-4-4 (menu Latihan → Bantuan Saat Grogi), lalu rekam audio 1,5 menit.", 10, 90, "Rekam"],
  ["Video Pertamaku", "Pertama kali rekam wajahmu bicara. Hanya untuk kamu sendiri.", "Video menunjukkan yang tidak terdengar di audio: postur, kontak mata, gerakan tangan, ekspresi. Menonton diri sendiri memang tidak nyaman, tapi itu guru tercepat.", "Letakkan HP setinggi mata, berdiri, bicara 1 menit. Tidak perlu bagus.", "Rekam video 1 menit. Tonton tanpa menghakimi; catat tempo bicaramu.", 10, 60, "Rekam"],
  ["Perbaiki Satu Hal Saja", "Tidak usah perbaiki semuanya. Satu hal kecil saja hari ini.", "Memperbaiki sepuluh hal sekaligus tidak pernah berhasil. Pembicara hebat naik level dengan satu fokus per sesi: tempo, atau senyum, atau jeda. Kecil tapi selesai.", "Misalnya bicara lebih pelan, atau senyum di awal. Pilih satu.", "Ulangi video 2 menit. Fokus hanya pada 1 perbaikan dari Level 3.", 10, 120, "Rekam"],
  ["Lihat Kemajuanku", "Hari santai. Bandingkan rekaman awal dan rekaman terakhirmu.", "Kemajuan yang terlihat memberi keberanian untuk lanjut. Bandingkan rekaman pertama dan terakhir: tempo, keberanian menatap kamera, dan rasa grogimu.", "Perhatikan satu hal yang sudah lebih baik. Itu bukti kamu maju.", "Dengarkan rekaman Level 3 dan Level 6 sebentar, lalu rekam ulang topik Level 1 selama 1 menit. Itu bukti kemajuanmu, bukan cuma catatan.", 10, 60, "Materi"],
  ["Bicara Pelan dan Jelas", "Bicara pelan terdengar lebih percaya diri daripada bicara cepat.", "Grogi membuat orang ngebut. Tempo nyaman sekitar 120–150 kata per menit. Bicara sedikit lebih lambat dari obrolan biasa memberi pendengar waktu mencerna.", "Baca satu paragraf: cepat, lalu lambat, lalu pakai jeda. Rasakan bedanya.", "Baca 1 paragraf dengan 3 cara: cepat, lambat, dengan jeda sengaja. Rekam dan pilih yang paling jelas.", 10, 120, "Rekam"],
  ["Diam Itu Boleh", "Ganti kata “eee…” dengan diam sebentar. Diam itu wajar.", "Jeda 2 detik terasa lama bagimu, tapi bagi pendengar itu momen berpikir yang wajar. Diam selalu terdengar lebih pintar daripada kata pengisi.", "Saat lupa kata, berhenti 2 detik, napas, lalu lanjut. Pendengar tidak keberatan.", "Latihan jeda: ganti “eee/anu” dengan diam 2 detik. Bicara 2 menit di depan cermin atau rekam.", 10, 120, "Latihan"],
  ["Suara yang Terdengar", "Latih suara supaya jelas sampai ke orang paling belakang.", "Artikulasi artinya mengucapkan setiap kata dengan jelas sampai tuntas. Volume bukan berteriak. Suara yang sampai jauh lahir dari napas perut dan niat berbicara kepada orang paling jauh. Buka mulut lebih lebar, ucapkan akhiran kata sampai tuntas.", "Bicara ke dinding seberang ruangan. Buka mulut lebih lebar.", "Latihan volume & artikulasi: bicara ke dinding seberang ruangan 2 menit, buka mulut lebih lebar.", 10, 120, "Latihan"],
  ["Awal yang Lancar", "Kalau kalimat pertama lancar, grogi biasanya langsung turun.", "30 detik pertama menentukan kesan dan rasa grogimu sendiri. Pembuka yang dilatih sampai hafal alurnya membuat sisanya jauh lebih mudah.", "Latih kalimat pembukamu 10 kali sampai hafal jalannya.", "Latih pembuka saja 10x sampai hafal alurnya. Rekam yang terakhir.", 10, 60, "Rekam"],
  ["Hitung Kata Pengisi", "Kenali kata “eee, anu” supaya bisa dikurangi pelan-pelan.", "Kata pengisi berkurang bukan dengan menekan diri, tapi dengan menggantinya jadi jeda. Targetnya turun sepertiga, bukan langsung nol.", "Tidak perlu nol. Berkurang sedikit saja sudah bagus.", "Rekam video 3 menit. Hitung kata pengisi dari transkrip. Target: berkurang dari Bab 1.", 12, 180, "Rekam"],
  ["Bicara Sambil Bergerak", "Bergerak pelan membantu napas dan membuat bicara lebih alami.", "Tubuh yang kaku membuat suara ikut kaku. Gerakan tangan yang selaras dengan kata-kata dan langkah pelan membuat bicara terasa hidup.", "Jalan pelan di ruangan sambil bicara 3 menit.", "Bicara 3 menit sambil berjalan pelan di ruangan — latih napas dan gerak alami.", 10, 180, "Latihan"],
  ["Bukti Kemajuanku", "Lihat lagi rekaman lama dan baru. Tulis kemajuanmu.", "Evaluasi tertulis mengubah pengalaman jadi kemampuan: apa yang bagus, apa yang mengganggu, satu fokus berikutnya. Itu kebiasaan semua pembicara yang terus naik level.", "Tulis 3 hal yang sekarang lebih baik dari minggu pertama.", "Putar rekaman Level 5 vs Level 12 sebentar, lalu bicara 1 menit menyebutkan 3 kemajuan konkretmu dengan suara keras. Rekam.", 10, 60, "Materi"],
  ["Susun Cerita 3 Bagian", "Bicara yang rapi punya awal, isi, dan penutup.", "Rumus klasik: pembuka 10–15%, isi maksimal 3 poin (70–80%), penutup 10–15%. Lebih dari 3 poin, pendengar tidak akan mengingatnya.", "Awal sebentar, isi 3 poin, penutup sebentar. Sesederhana itu.", "Susun pembuka, isi 3 poin, penutup di Naskah Saya (maksimal 5 menit menulis), lalu langsung ucapkan kerangkanya keras-keras 2 menit. Menulis tanpa bicara tidak dihitung selesai.", 15, 180, "Materi"],
  ["Cukup Bawa Catatan Kecil", "Kamu tidak perlu hafal semua kata. Catatan poin saja cukup.", "Menghafal kata per kata membuat panik saat satu kalimat lupa. Kartu poin berisi kata kunci membuatmu bicara, bukan membaca — dan tetap bisa lanjut walau lupa.", "Tulis 3 kata kunci di kertas kecil. Lihat seperlunya saja.", "Latih bicaramu dengan kartu poin saja. Rekam video 3 menit.", 12, 180, "Rekam"],
  ["Bicara ke Satu Orang", "Langkah berani pertama: bicara di depan 1 orang yang kamu percaya.", "Pendengar sungguhan pertama adalah lompatan terbesar — dan paling menyembuhkan. Minta masukan yang aman: 1 pujian + 1 saran saja.", "Minta dia memberi 1 pujian dan 1 saran saja. Tidak lebih.", "Bicara 2 menit di depan 1 orang terpercaya (atau kirim pesan suara/video ke dia). Minta 1 pujian + 1 saran.", 15, 120, "Misi Nyata"],
  ["Sambungkan Poin-Poin", "Kata sambung membuat bicaramu gampang diikuti.", "Transisi adalah rambu jalan bagi pendengar: pertama… selain itu… terakhir…. Tanpa rambu, pendengar tersesat walau isinya bagus.", "Pakai: “pertama… selain itu… terakhir…”.", "Perbaiki 1 saran dari Level 17. Latih transisi antarpoin sambil merekam 3 menit.", 12, 180, "Rekam"],
  ["Lihat Mata Pendengar", "Kontak mata membuat pendengar merasa diajak bicara.", "Tatap satu orang selama satu pikiran penuh, lalu pindah. Kontak mata membangun kepercayaan lebih cepat daripada kata-kata apa pun.", "Lihat satu orang untuk satu kalimat, lalu pindah ke orang lain.", "Bicara 3 menit di depan 1–2 orang (atau 3 titik di ruangan). Latih kontak mata per pikiran.", 15, 180, "Misi Nyata"],
  ["Bicara Dadakan", "Latih bicara tanpa persiapan, pakai Pendapat–Alasan–Contoh.", "Bicara dadakan bukan spontan dari nol — ada kerangkanya. Ambil 3 detik, sampaikan pendapat, alasan, satu contoh, tegaskan. Satu menit rapi mengalahkan lima menit berputar.", "Ambil topik apa saja, bicara 1 menit. Salah-salah sedikit tidak apa-apa.", "Ambil topik acak di menu Latihan, bicara 1 menit pakai Pendapat–Alasan–Contoh. Rekam.", 10, 60, "Dadakan"],
  ["Latihan Seperti Asli", "Coba bicara 3 menit penuh, seperti tampil sungguhan.", "Simulasi penuh melatih semuanya sekaligus: pembuka, isi, penutup, dan menjawab pertanyaan. Catat rasa grogi sebelum/sesudah untuk melihat kemajuan.", "Setelah selesai, jawab 2 pertanyaan. Catat rasa grogimu.", "Simulasi penuh 3 menit + jawab 2 pertanyaan (minta Guru AI jadi penanya). Catat grogi sebelum/sesudah.", 15, 180, "Rekam"],
  ["Gladi Bersih", "Latihan terakhir sebelum tampil, semirip mungkin dengan aslinya.", "Gladi yang mirip aslinya — tempat, jam, pakaian — membuat hari tampil terasa seperti pengulangan, bukan kejadian baru yang menakutkan.", "Pakai baju yang akan dipakai tampil. Berdiri di tempat yang mirip.", "Gladi bersih 5 menit di tempat dan jam yang mirip hari tampil, pakai pakaian tampil. Rekam.", 15, 300, "Rekam"],
  ["Di Depan Beberapa Orang", "Bicara di depan 3–5 orang yang aman: keluarga atau teman.", "Jumlah pendengar naik pelan-pelan: 0 → 1 → 2–3 → 5–10. Setiap anak tangga yang terasa aman membuat tangga berikutnya lebih ringan.", "Mereka di pihakmu. Selesai bicara saja sudah menang.", "Bicara 5 menit di depan 3–5 orang (keluarga/teman/komunitas kecil), atau rekam seolah di depan mereka.", 20, 300, "Misi Nyata"],
  ["Kalau Pikiran Kosong", "Lupa kata itu biasa. Ada cara gampang untuk lanjut lagi.", "Pendengar tidak tahu naskahmu. Yang terlihat hanya jeda singkat. Jeda, minum air, ulangi kalimat terakhir, lihat kartu poin — lalu lanjut dengan tenang.", "Berhenti, minum air, ulangi kalimat terakhir, lihat catatan kecilmu.", "Latihan pikiran kosong: sengaja berhenti di tengah bicara 3 menit, pakai cara penyelamat, lalu lanjut.", 12, 180, "Latihan"],
  ["Siap Ditanya", "Siapkan jawaban untuk pertanyaan yang paling mungkin muncul.", "Tanya-jawab menentukan kesan akhir. Jawab inti dulu 1–2 kalimat, baru tambahan. Tidak tahu pun boleh, asal disampaikan dengan tenang dan jujur.", "Jawab pendek: pendapat, alasan, contoh. Selesai.", "Siapkan jawaban Pendapat–Alasan–Contoh untuk 3 pertanyaan tersulit. Latih dengan Guru AI.", 15, 180, "Dadakan"],
  ["Hari Tampilku", "Hari ini kamu tampil sungguhan di depan kelompok kecil.", "Ini misi puncak fondasimu. Grogi 3–4 dari 10 dan selesai tanpa kabur adalah keberhasilan penuh. Mulai, dan selesaikan.", "Grogi sedikit itu wajar. Yang penting: mulai, dan selesaikan.", "Tampil utama: bicara 3–5 menit di depan kelompok kecil. Rekam jika diizinkan.", 20, 300, "Misi Nyata"],
  ["Belajar dari Rekaman", "Lihat rekaman tampilmu dan ambil pelajarannya dengan tenang.", "Evaluasi 2 menit setelah tampil: yang berhasil, yang diperbaiki, rasa grogi dibanding Level 1. Satu fokus perbaikan untuk penampilan berikutnya.", "Tulis: yang berhasil, dan satu hal untuk diperbaiki lain kali.", "Tonton rekaman tampilmu, lalu rekam 1 menit: yang berhasil, satu yang diperbaiki lain kali, dan rasa grogimu dibanding Level 1.", 12, 60, "Materi"],
  ["Rencanakan Berikutnya", "Supaya tidak berhenti, jadwalkan kesempatan bicara berikutnya.", "Momentum adalah segalanya. Pembicara handal bukan yang sekali tampil hebat, tapi yang terus punya panggung berikutnya — sekecil apa pun.", "Dalam 2 minggu: komunitas, acara keluarga, atau presentasi kecil.", "Rencanakan panggung berikutnya dalam 2 minggu dan tulis tanggalnya. Lanjut ke Bab 5: Cerita.", 10, 60, "Misi Nyata"],
];

const ADVANCED_LEVELS: RawLevel[] = [
  // Bab 5 — Cerita yang Menggerakkan (29-40)
  ["Cerita Pribadi Pertamaku", "Data membuat paham, cerita membuat ingat. Mulai dari kisahmu sendiri.", "Otak manusia dirancang untuk cerita: ada tokoh, masalah, perubahan. Cerita pribadi yang jujur — termasuk kegagalan — membuat pendengar merasa dekat denganmu.", "“Dulu saya pernah gemetar hanya untuk memperkenalkan nama…”", "Ceritakan 1 pengalaman pribadimu 2 menit. Rekam video.", 15, 120, "Rekam"],
  ["Tokoh, Masalah, Perubahan", "Setiap cerita kuat punya tiga tulang ini.", "Struktur cerita: keadaan awal → masalah → usaha → hasil. Tanpa masalah, tidak ada cerita; tanpa perubahan, tidak ada makna.", "Awal: “Saya pendiam.” Masalah: “Diminta presentasi.” Usaha: “Latihan tiap pagi.” Hasil: “Berani tampil.”", "Susun ceritamu dengan 4 langkah itu, lalu ceritakan 2 menit.", 15, 120, "Latihan"],
  ["Detail yang Terlihat", "Detail konkret membuat pendengar ikut hadir di ceritamu.", "“Pagi itu di warung kopi, hujan deras, tangan saya dingin” jauh lebih hidup daripada “suatu hari saya grogi”. Pakai detail tempat, waktu, dan rasa — secukupnya.", "Sebutkan 3 detail indra: yang terlihat, terdengar, terasa.", "Ceritakan kembali kisah Level 29 dengan 3 detail indra. Rekam 2 menit.", 15, 120, "Rekam"],
  ["Dialog dalam Cerita", "Satu kalimat dialog menghidupkan tokoh lebih dari sepuluh penjelasan.", "Tirukan suara tokoh secukupnya dan beri jeda sebelum kalimat pentingnya. Dialog membuat cerita terasa terjadi sekarang, bukan diceritakan dari jauh.", "Lalu ibu berkata pelan, “Coba saja dulu, Nak.” (jeda)", "Sisipkan 1–2 dialog pendek ke ceritamu. Ceritakan 3 menit.", 15, 180, "Rekam"],
  ["Konflik & Ketegangan", "Ketegangan membuat pendengar menahan napas dan menunggu akhir.", "Naikkan taruhannya: apa yang hilang kalau gagal? Perlambat tempo menjelang titik balik, lalu beri jeda. Jangan buru-buru menyelesaikan masalahnya.", "“Kalau presentasi ini gagal, proyek kami berhenti…”", "Ceritakan kisah dengan taruhan yang jelas. Rekam 3 menit, perhatikan jeda di titik balik.", 15, 180, "Rekam"],
  ["Emosi Tanpa Berlebihan", "Emosi yang jujur dan terkendali menyentuh; yang dibuat-buat menjauhkan.", "Tunjukkan emosi lewat detail dan suara yang berubah wajar, bukan akting berlebihan. Turunkan volume di bagian serius — pendengar akan ikut hening.", "Suara pelan: “Saat itu saya benar-benar ingin pulang saja.”", "Ceritakan momen paling emosional dari kisahmu, 2 menit, dengan volume yang berubah mengikuti rasa.", 15, 120, "Latihan"],
  ["Cerita 1 Menit", "Cerita pendek yang padat adalah senjata serbaguna.", "Satu menit cukup untuk: kait pembuka, masalah, titik balik, makna. Potong semua yang tidak menggerakkan cerita. Kepadatan adalah keterampilan.", "Kait: “Saya pernah pingsan sebelum presentasi.”", "Padatkan ceritamu jadi tepat 1 menit. Rekam, dengarkan, potong lagi.", 12, 60, "Rekam"],
  ["Cerita 3 Menit", "Cerita utuh dengan napas yang cukup untuk pendengar meresap.", "Tiga menit memberi ruang untuk detail, dialog, dan jeda. Jaga alurnya: setiap bagian harus menjawab “lalu apa?” dari pendengar.", "Pembuka kait → latar singkat → masalah → usaha → hasil → makna.", "Ceritakan kisah utuh 3 menit di depan cermin/kamera. Minta evaluasi AI.", 18, 180, "Rekam"],
  ["Humor Ringan yang Aman", "Humor yang aman mencairkan ruangan tanpa menyinggung siapa pun.", "Humor teraman: menertawakan diri sendiri dan situasi umum, bukan orang lain. Letakkan setelah pendengar percaya padamu, dan jangan memaksa tertawa.", "“Tangan saya gemetar sampai pointer lasernya seperti disko.”", "Sisipkan 1 humor ringan tentang dirimu ke dalam cerita 2 menit.", 15, 120, "Latihan"],
  ["Metafora & Perumpamaan", "Perumpamaan mengubah ide abstrak jadi gambar yang nempel.", "“Grogi itu seperti kuda liar: bukan dibunuh, tapi ditunggangi.” Satu metafora yang tepat lebih kuat daripada tiga penjelasan panjang.", "Bandingkan topikmu dengan hal sehari-hari yang semua orang kenal.", "Buat 3 metafora untuk topik favoritmu, pakai 1 dalam bicara 2 menit.", 15, 120, "Latihan"],
  ["Cerita untuk Mengajar", "Cerita terbaik mengajar tanpa terasa menggurui.", "Susun: cerita dulu, baru pelajarannya. Pendengar menyimpulkan sendiri — dan simpulan sendiri jauh lebih melekat daripada ceramah.", "Cerita gagal → “Dari situ saya belajar satu hal…”", "Ajarkan 1 pelajaran hidup lewat cerita 3 menit. Rekam.", 18, 180, "Rekam"],
  ["Ujian Bab 5: Panggung Cerita", "Buktikan ceritamu bisa menggerakkan pendengar sungguhan.", "Ujian bab ini: cerita 3 menit di depan orang (atau kamera) dengan kait, konflik, dialog, dan makna. Minta pendengar menyebut bagian yang paling diingat.", "Kalau mereka ingat satu adegan, ceritamu berhasil.", "Ceritakan kisah terbaikmu 3 menit di depan 2–5 orang / rekam video penuh.", 20, 180, "Ujian Bab"],
  // Bab 6 — Persuasi & Pengaruh (41-52)
  ["Satu Pesan yang Nempel", "Kalau pesanmu tidak bisa diringkas 1 kalimat, materinya belum siap.", "Persuasi artinya meyakinkan orang supaya mau bertindak, dengan jujur. Persuasi mulai dari kejelasan: satu pesan utama yang diulang di awal dan akhir. Semua isi lain adalah pendukung pesan itu.", "“Latihan 10 menit sehari mengalahkan bakat.”", "Tulis pesan 1 kalimat untuk topikmu, lalu bicara 2 menit hanya mendukungnya.", 15, 120, "Latihan"],
  ["Kenali Penontonmu", "Persuasi yang tepat sasaran bicara dalam bahasa pendengarnya.", "Sebelum bicara, jawab: siapa mereka, apa masalah mereka, apa yang mereka pedulikan? Contoh dan bahasa harus relevan dengan hidup mereka.", "Untuk petani: contoh sawah. Untuk karyawan: contoh rapat.", "Tulis profil penontonmu, lalu sesuaikan pembuka bicaramu untuk mereka. Ucapkan 2 menit.", 15, 120, "Materi"],
  ["Alasan Logis", "Logika yang runtut membuat orang merasa aman untuk setuju.", "Susun alasan dari yang terkuat, maksimal tiga. Setiap alasan: pernyataan → bukti/contoh → kaitan ke pesan utama.", "Pertama… selain itu… yang terpenting…", "Susun 3 alasan logis untuk pendapatmu. Sampaikan 3 menit.", 15, 180, "Rekam"],
  ["Bukti & Angka yang Jujur", "Angka yang jujur dan diterjemahkan jadi makna sangat meyakinkan.", "Jangan menumpuk statistik. Pilih 1–2 angka terkuat, sebut sumbernya, lalu terjemahkan: “artinya, dari 10 orang, 7 mengalami…”", "“7 dari 10 orang grogi bicara di depan umum — kamu tidak sendirian.”", "Cari 1 data pendukung topikmu (atau pakai pengalaman nyata), sampaikan dalam bicara 2 menit.", 15, 120, "Latihan"],
  ["Kepercayaan Diri yang Dipercaya", "Orang percaya pada pembicara yang tenang, jujur, dan menguasai bahan.", "Kepercayaan dibangun dari persiapan, kejujuran soal batas pengetahuan, dan konsistensi. Mengakui “saya belum tahu” dengan mantap justru menaikkan kepercayaan.", "“Bagian itu di luar yang saya kuasai; yang saya tahu pasti adalah…”", "Latih menjawab 3 pertanyaan sulit dengan jujur dan tenang bersama Guru AI.", 15, 180, "Dadakan"],
  ["Rasa Tanpa Manipulasi", "Sentuh rasa dengan cerita nyata, bukan menakut-nakuti.", "Persuasi etis menggerakkan lewat makna dan harapan, bukan ancaman atau rasa bersalah. Pendengar yang merasa dihormati akan mendengarkan sampai akhir.", "“Bayangkan anak kita berani bicara sejak kecil…”", "Sampaikan topikmu 2 menit dengan 1 cerita menyentuh + harapan positif.", 15, 120, "Rekam"],
  ["Menjawab Keberatan", "Keberatan yang dijawab dengan hormat mengubah penolak jadi pendengar.", "Dengarkan, akui bagian yang benar, lalu jawab intinya. Jangan menyerang orangnya; jawab gagasannya.", "“Betul, biayanya memang perlu dipikirkan. Karena itu usul saya bertahap…”", "Tulis 3 keberatan terkuat terhadap idemu, latih jawabannya keras-keras.", 15, 180, "Latihan"],
  ["Sebelum dan Sesudah", "Kontras membuat manfaat terasa nyata.", "Gambarkan keadaan sekarang yang bermasalah, lalu keadaan setelah solusi — sedetail mungkin. Pendengar harus bisa membayangkan dirinya di “sesudah”.", "“Dulu: gemetar. Sekarang: tampil 5 menit dengan tenang.”", "Sampaikan idemu dengan pola sebelum → sesudah → jembatan caranya, 2 menit.", 15, 120, "Latihan"],
  ["Ajakan Bertindak", "Persuasi tanpa ajakan yang jelas hanya jadi hiburan.", "Tutup dengan satu tindakan konkret, kecil, dan bisa dilakukan hari ini. Bukan “semoga bermanfaat”, tapi “mulai besok, lakukan ini 10 menit”.", "“Malam ini, rekam suaramu 1 menit. Itu saja.”", "Tulis ajakan bertindak untuk bicaramu, latih penutupnya 5x sampai mantap.", 12, 60, "Latihan"],
  ["Persuasi 2 Menit", "Gabungkan pesan, alasan, cerita, dan ajakan dalam 2 menit.", "Struktur persuasi pendek: kait → pesan → alasan+bukti → cerita singkat → ajakan. Dua menit yang padat mengalahkan sepuluh menit yang kabur.", "Kait pertanyaan → pesan → bukti → cerita → ajakan.", "Sampaikan persuasi utuh 2 menit. Rekam dan minta evaluasi AI.", 18, 120, "Rekam"],
  ["Debat Santun", "Berbeda pendapat tanpa kehilangan teman adalah keterampilan master.", "Serang gagasan, hormati orangnya. Ulangi pendapat lawan dengan adil sebelum menjawab — itu tanda percaya diri, bukan kelemahan.", "“Kalau saya tangkap, maksud Anda… Betul? Baik, pandangan saya…”", "Minta Guru AI jadi lawan debat santun 5 menit tentang topik ringan.", 20, 300, "Dadakan"],
  ["Ujian Bab 6: Meyakinkan Nyata", "Yakinkan pendengar sungguhan untuk melakukan satu hal.", "Ujian: persuasi 3 menit di depan orang/kamera yang berakhir dengan ajakan konkret. Berhasil bila pendengar bisa mengulang pesan dan ajakanmu.", "Pesan 1 kalimat + alasan + cerita + ajakan.", "Sampaikan persuasi 3 menit di depan 2–5 orang / rekam penuh.", 20, 180, "Ujian Bab"],
  // Bab 7 — Presentasi Kerja & Profesional (53-64)
  ["Presentasi 1 Kalimat Inti", "Presentasi kerja yang baik bisa diringkas dalam 1 kalimat.", "Atasan dan rekan sibuk. Sampaikan kesimpulan dulu, baru pendukungnya — kebalikan dari gaya bercerita. Ini menghormati waktu mereka.", "“Usul saya: mulai bulan depan, karena tiga alasan berikut.”", "Ringkas presentasimu jadi 1 kalimat inti, lalu sampaikan 2 menit.", 15, 120, "Latihan"],
  ["Slide yang Membantu", "Slide adalah alat bantu visual, bukan naskah yang dibacakan.", "Satu slide satu ide, kata sesedikit mungkin, huruf besar. Kamu yang bicara; slide hanya menunjukkan bukti/gambar. Jangan pernah membelakangi penonton untuk membaca slide.", "Slide: 1 angka besar. Kamu: ceritanya.", "Buat kerangka 5 slide untuk topikmu (judul tiap slide = 1 kalimat), presentasikan 3 menit tanpa membaca.", 18, 180, "Rekam"],
  ["Data Jadi Cerita", "Angka tanpa makna tidak diingat; angka dengan cerita diingat.", "Untuk setiap data: apa angkanya, apa artinya, jadi kita harus apa. Tiga langkah itu mengubah laporan jadi keputusan.", "“Penjualan turun 20% (angka), terutama di kota kecil (arti), jadi fokus kita ke sana (tindakan).”", "Ambil 3 data dari pekerjaan/belajarmu, sampaikan dengan pola angka→arti→tindakan.", 15, 180, "Latihan"],
  ["Laporan Kemajuan", "Laporan yang jelas: selesai apa, kendala apa, berikutnya apa.", "Format laporan singkat: hasil → kendala → rencana → kebutuhan dukungan. Empat bagian, tanpa berputar-putar.", "“Selesai 80%. Kendala: bahan terlambat. Berikutnya: … Butuh: …”", "Sampaikan laporan kemajuan kegiatanmu 2 menit dengan format itu. Rekam.", 15, 120, "Rekam"],
  ["Usulan & Minta Persetujuan", "Usulan yang disetujui menjawab: apa, kenapa, berapa, risikonya apa.", "Siapkan jawaban soal biaya, waktu, dan risiko sebelum ditanya. Usulan bertahap (mulai kecil) lebih mudah disetujui daripada lompatan besar.", "“Mulai dari 1 tim dulu selama sebulan, biayanya sekian, risikonya kecil karena…”", "Susun usulanmu dan sampaikan 3 menit seolah ke pengambil keputusan.", 18, 180, "Rekam"],
  ["Presentasi ke Atasan", "Atasan menilai kejelasan dan ketenanganmu, bukan panjang bicaramu.", "Mulai dari kesimpulan, siapkan jawaban pertanyaan tersulit, dan berhenti tepat waktu. Berani berkata “belum tahu, saya carikan” itu profesional.", "Kesimpulan → 3 pendukung → kebutuhan → tanya-jawab.", "Simulasi presentasi ke atasan 3 menit + 2 pertanyaan sulit dari Guru AI.", 18, 180, "Dadakan"],
  ["Rapat: Singkat & Jelas", "Di rapat, yang dihargai adalah yang bicara seperlunya tapi berbobot.", "Siapkan 1 kalimat pendapat + 1 alasan sebelum bicara. Dengarkan, catat, lalu bicara saat relevan — bukan paling keras.", "“Saya setuju, dengan catatan jadwalnya digeser seminggu, karena…”", "Latih menyampaikan pendapat rapat dalam 30 detik, 3 topik berbeda.", 12, 60, "Dadakan"],
  ["Presentasi Online", "Kamera adalah mata penontonmu; tatap lensanya, bukan layarnya.", "Posisi kamera setinggi mata, cahaya dari depan, latar rapi. Bicara sedikit lebih pelan dan beri jeda untuk jeda koneksi. Sapa peserta dengan nama bila bisa.", "Tatap lensa saat menyampaikan kalimat kunci.", "Rekam presentasi online 3 menit menatap kamera. Tonton hasilnya.", 15, 180, "Rekam"],
  ["Demo Produk / Ide", "Tunjukkan, jangan hanya ceritakan.", "Demo yang baik: masalah → tunjukkan solusinya bekerja → hasil → ajakan. Latih urutan klik/langkah sampai tanpa berpikir, siapkan rencana cadangan bila alat gagal.", "“Lihat, dalam 10 detik hasilnya langsung terlihat…”", "Demo-kan 1 produk/ide/keterampilanmu dalam 3 menit. Rekam.", 18, 180, "Rekam"],
  ["Presentasi 5 Menit", "Lima menit utuh: pembuka, 3 poin, penutup, tepat waktu.", "Latih dengan timer. Bila kelebihan waktu, potong isi — bukan mempercepat tempo. Tepat waktu adalah tanda menghormati penonton.", "Pembuka 30 detik, tiap poin ±1 menit, penutup 30 detik.", "Presentasi penuh 5 menit dengan timer. Rekam dan evaluasi.", 20, 300, "Rekam"],
  ["Presentasi 10 Menit", "Presentasi panjang butuh rambu dan variasi supaya tidak membosankan.", "Setiap 3–4 menit beri variasi: cerita, pertanyaan, contoh, atau ringkasan sementara. Sebutkan rambu: “poin kedua dari tiga…”", "“Kita sudah bahas pertama. Sekarang yang kedua…”", "Presentasi 10 menit dengan 3 poin + 1 interaksi. Rekam (boleh tanpa video).", 25, 600, "Rekam"],
  ["Ujian Bab 7: Presentasi Profesional", "Presentasikan seperti di depan pengambil keputusan sungguhan.", "Ujian: presentasi 5–7 menit + tanya-jawab. Dinilai dari kejelasan pesan, struktur, ketenangan menjawab, dan ketepatan waktu.", "Kesimpulan dulu, bukti menyusul, ajakan di akhir.", "Presentasi ujian 5–7 menit di depan orang / rekam + jawab 3 pertanyaan Guru AI.", 25, 420, "Ujian Bab"],

  // Bab 8 — Panggung, Acara & Sambutan (65-76)
  ["Sambutan Singkat", "Sambutan yang baik: hangat, singkat, tepat waktu.", "Struktur sambutan: salam → syukur/terima kasih → maksud acara 1 kalimat → harapan → penutup. Tiga menit cukup; sambutan bukan ceramah.", "“Selamat datang. Terima kasih sudah hadir. Malam ini kita berkumpul untuk…”", "Tulis dan sampaikan sambutan acara keluarga/komunitas 2 menit. Rekam.", 15, 120, "Rekam"],
  ["MC Dasar", "MC adalah pengatur suasana dan waktu acara.", "Tugas MC: membuka, memperkenalkan, menjembatani, menutup — dengan energi yang pas dan waktu yang dijaga. Siapkan daftar susunan acara dan nama-nama penting, latih pengucapannya.", "“Hadirin, acara berikutnya adalah… Mari kita sambut…”", "Latih membuka acara dan memperkenalkan 2 pengisi acara, total 3 menit.", 18, 180, "Latihan"],
  ["Pidato Acara Keluarga", "Di acara keluarga, kehangatan mengalahkan keformalan.", "Satu cerita manis, satu doa/harapan, selesai. Sebut nama orang-orang penting dengan benar. Jangan terlalu panjang — tamu datang untuk merayakan, bukan mendengarkan pidato.", "Cerita singkat tentang yang dirayakan → doa → terima kasih.", "Sampaikan pidato acara keluarga 3 menit (pernikahan/ulang tahun/syukuran).", 15, 180, "Rekam"],
  ["Ceramah Singkat yang Rapi", "Ceramah singkat yang rapi: satu tema, satu dalil/alasan, satu ajakan.", "Pilih satu tema kecil dan dalami, jangan semua tema sekaligus. Buka dengan kisah/pertanyaan, sampaikan inti dengan tenang, tutup dengan ajakan amal yang konkret.", "Tema kecil → kisah → inti → ajakan.", "Sampaikan ceramah/tausiyah singkat 5 menit dengan satu tema. Rekam.", 20, 300, "Rekam"],
  ["Pidato Motivasi", "Motivasi yang menggerakkan lahir dari kejujuran, bukan teriakan.", "Ceritakan perjuangan nyata, tunjukkan jalan kecil yang bisa dimulai hari ini, dan akhiri dengan keyakinan yang tenang. Hindari janji berlebihan.", "“Saya juga mulai dari gemetar. Langkah pertamamu cukup 1 menit.”", "Sampaikan pidato motivasi 4 menit untuk pemula yang grogi. Rekam.", 18, 240, "Rekam"],
  ["Toast & Ucapan Selamat", "Ucapan selamat yang berkesan itu personal dan singkat.", "Sebut satu sifat/kisah spesifik orangnya, sampaikan harapan, angkat gelas/doa. Satu menit yang tulus mengalahkan lima menit yang umum.", "“Untuk sahabat yang selalu datang paling awal saat orang susah…”", "Latih toast/ucapan selamat 1 menit untuk 2 orang berbeda.", 12, 60, "Latihan"],
  ["Memperkenalkan Pembicara", "Perkenalan yang baik membuat penonton penasaran sebelum pembicara naik.", "Sebutkan: siapa dia, kenapa dia layak didengar (1 bukti), dan apa yang akan kita dapat. Singkat, lalu beri panggung sepenuhnya.", "“Pembicara kita telah melatih 500 orang berani tampil. Sambut…”", "Tulis dan sampaikan perkenalan pembicara 1 menit, 2 versi.", 12, 60, "Latihan"],
  ["Mengelola Panggung & Mikrofon", "Panggung dan mikrofon adalah alatmu; kuasai sebelum tampil.", "Datang awal, coba mikrofon, kenali posisi berdiri dan cahaya. Jarak mulut ke mikrofon ± satu kepal tangan; jangan menjauh saat menoleh. Bergeraklah dengan tujuan, bukan gelisah.", "Tes suara: “Selamat pagi, apakah suara saya terdengar jelas di belakang?”", "Latih bicara 3 menit sambil bergerak terarah di ruangan, seolah memegang mikrofon.", 15, 180, "Latihan"],
  ["Bicara ke Penonton Besar", "Penonton besar butuh energi, jeda, dan kalimat yang lebih sederhana.", "Perbesar gerakan dan volume, perlambat tempo, sederhanakan kalimat. Sapu pandangan ke kiri–tengah–kanan secara bergantian per pikiran.", "Kalimat pendek. Jeda. Tatap belakang. Lanjut.", "Sampaikan pidato 4 menit seolah ke 100 orang: suara ke dinding terjauh, gerakan besar.", 18, 240, "Rekam"],
  ["Mengatasi Gangguan Teknis", "Mikrofon mati dan slide macet bukan akhir dunia — ketenanganmu yang dinilai.", "Siapkan rencana cadangan: kartu poin kertas, suara tanpa mikrofon, materi tanpa slide. Tersenyum, akui sebentar, lanjut. Penonton memaafkan gangguan, bukan kepanikan.", "“Mikrofonnya istirahat sebentar; suara saya saja cukup ya.”", "Latih bicara 3 menit, di tengahnya pura-pura alat gagal, lanjut tanpa panik.", 15, 180, "Latihan"],
  ["Pidato 7 Menit", "Pidato utuh dengan pembuka kuat, isi berbobot, penutup berkesan.", "Tujuh menit: pembuka kait 1 menit, isi 3 poin masing-masing ±1,5 menit dengan cerita/bukti, penutup ajakan 1 menit. Latih per bagian, lalu utuh dengan timer.", "Kait → 3 poin → ajakan yang diingat pulang.", "Sampaikan pidato utuh 7 menit. Rekam dan minta evaluasi AI.", 25, 420, "Rekam"],
  ["Ujian Bab 8: Panggung Nyata", "Naik panggung sungguhan — acara apa pun yang tersedia.", "Ujian: tampil 5–7 menit di acara nyata (sambutan, MC, pidato, ceramah) atau simulasi penuh di depan 5+ orang. Tepat waktu dan selesai dengan tenang adalah kemenangan.", "Datang awal, cek alat, napas, kalimat pertama mantap.", "Tampil ujian Bab 8 di acara nyata / depan 5+ orang. Catat evaluasinya.", 30, 420, "Ujian Bab"],
  // Bab 9 — Tanya Jawab & Situasi Sulit (77-88)
  ["Dengar, Ulangi, Jawab", "Pola emas tanya-jawab yang membuatmu terlihat tenang dan cerdas.", "Dengarkan sampai selesai, ulangi inti pertanyaan singkat, jawab inti dulu 1–2 kalimat, baru tambahan. Mengulang memberi otakmu waktu berpikir.", "“Jadi pertanyaannya soal biaya, ya. Jawaban singkatnya…”", "Latih pola ini untuk 5 pertanyaan dari Guru AI.", 15, 180, "Dadakan"],
  ["Pertanyaan Sulit", "Pertanyaan sulit dijawab dengan struktur, bukan dengan panik.", "Beli waktu dengan jujur: “Pertanyaan bagus.” Lalu jawab bagian yang kamu kuasai, akui batasnya, tawarkan tindak lanjut. Jangan mengarang.", "“Yang saya tahu pasti…; sisanya akan saya carikan.”", "Minta Guru AI melempar 3 pertanyaan sulit tentang topikmu; jawab dengan pola emas.", 18, 240, "Dadakan"],
  ["Pertanyaan Menjebak", "Jebakan dijawab dengan tenang pada substansinya, bukan emosinya.", "Jangan terpancing nada penanya. Pisahkan fakta dari tuduhan, jawab faktanya singkat, dan kembalikan ke topik utama dengan sopan.", "“Saya luruskan faktanya: … Kembali ke topik kita…”", "Simulasi pertanyaan menjebak bersama Guru AI, 5 menit.", 18, 300, "Dadakan"],
  ["Penonton yang Mengganggu", "Satu pengganggu tidak boleh mencuri acara untuk semua orang.", "Tetap sopan dan singkat: akui, tawarkan bicara setelah sesi, lanjutkan. Jangan berdebat panjang di depan penonton lain.", "“Terima kasih, kita bahas berdua setelah sesi ya. Lanjut ke poin berikutnya…”", "Latih 3 kalimat penenang pengganggu, ucapkan keras-keras sampai natural.", 12, 120, "Latihan"],
  ["Lupa Materi di Tengah", "Lupa itu manusiawi; cara pulihmu yang menunjukkan kelasmu.", "Jeda, napas, minum air, ulangi kalimat terakhir dengan kata lain, lihat kartu poin. Penonton hanya melihat jeda singkat — kecuali kamu panik dan mengumumkannya.", "“Jadi intinya tadi…” (ulangi, lalu lanjut)", "Bicara 4 menit; sengaja berhenti 2x dan pulih dengan cara penyelamat.", 15, 240, "Latihan"],
  ["Waktu Dipotong Panitia", "Pembicara handal bisa memadatkan materi tanpa kehilangan pesan.", "Siapkan versi 10, 5, dan 2 menit dari materimu. Bila waktu dipotong: sampaikan pesan inti + 1 bukti + penutup. Potong isi, jangan ngebut.", "“Waktu kita singkat, jadi langsung ke intinya…”", "Padatkan pidato 7 menitmu jadi 2 menit. Sampaikan dengan timer.", 15, 120, "Latihan"],
  ["Salah Ucap & Memperbaiki", "Salah ucap yang diperbaiki dengan senyum justru membuatmu disukai.", "Koreksi singkat tanpa drama: “Maksud saya…”. Jangan meminta maaf berlebihan. Penonton melupakan kesalahan kecil dalam hitungan detik.", "“Tahun 2024 — maaf, 2025 — …” lalu lanjut.", "Latih koreksi santai: baca teks dan sengaja perbaiki 5 kata dengan tenang.", 12, 120, "Latihan"],
  ["Wawancara & Podcast", "Di wawancara, jawaban terbaik adalah cerita pendek yang padat.", "Jawab dengan pola: jawaban singkat → cerita/bukti → pelajaran. Hindari jawaban satu kata dan jawaban berputar 5 menit. Siapkan 3 cerita andalanmu.", "“Singkatnya: bisa dilatih. Contohnya waktu saya…”", "Simulasi wawancara 5 pertanyaan bersama Guru AI; rekam jawabanmu.", 20, 300, "Dadakan"],
  ["Bicara Dadakan 2 Menit", "Dua menit dadakan yang rapi adalah tanda kematangan pembicara.", "Kerangka tetap Pendapat–Alasan–Contoh–Penegasan, kini dengan cerita mini dan penutup ajakan. Ambil 5 detik berpikir sebelum mulai — itu terlihat tenang.", "Pendapat → alasan → cerita mini → penegasan.", "3 topik acak, masing-masing 2 menit, direkam. Minta evaluasi AI.", 18, 120, "Dadakan"],
  ["Panel & Diskusi", "Di panel, yang menonjol adalah yang mendengar dan menyambung, bukan yang paling lama bicara.", "Catat poin pembicara lain, sambungkan pendapatmu dengan hormat, dan sampaikan dengan padat. Setuju sebagian itu wajar dan terlihat dewasa.", "“Saya menyambung poin Ibu tadi, dengan tambahan…”", "Simulasi panel bersama Guru AI: 3 putaran pendapat singkat.", 18, 240, "Dadakan"],
  ["Negosiasi dengan Tenang", "Negosiasi adalah persuasi dua arah dengan telinga yang terbuka.", "Pisahkan orang dari masalah, dengarkan kepentingan di balik posisi, tawarkan pilihan yang menguntungkan dua pihak. Suara tenang adalah kekuatan.", "“Kebutuhan utama Anda apa? Kebutuhan saya… Bagaimana kalau…”", "Simulasi negosiasi ringan (jadwal/harga/tugas) bersama Guru AI, 5 menit.", 20, 300, "Dadakan"],
  ["Ujian Bab 9: Tekanan Nyata", "Buktikan ketenanganmu saat keadaan tidak ideal.", "Ujian: presentasi 5 menit + pertanyaan sulit/menjebak + gangguan di tengah. Dinilai dari ketenangan, kejelasan, dan cara pulih — bukan kesempurnaan.", "Tenang, jelas, pulih, selesai.", "Ujian tekanan: presentasi 5 menit, Guru AI/orang lain memberi pertanyaan sulit di tengah.", 25, 300, "Ujian Bab"],
  // Bab 10 — Master Panggung (89-100)
  ["Gaya Khasmu Sendiri", "Pembicara handal tidak meniru; ia menemukan suaranya sendiri.", "Kenali kekuatan khasmu: cerita, humor, ketenangan, data, atau kehangatan. Asah itu jadi ciri, sambil tetap menambal kelemahan dasar.", "“Ciri saya: cerita jujur dan jeda yang tenang.”", "Tulis gaya khasmu dalam 1 kalimat, sampaikan bicara 3 menit dengan gaya itu.", 18, 180, "Rekam"],
  ["Pembuka Kelas Master", "Pembuka master membuat ruangan hening dalam 10 detik.", "Mulai dari tengah cerita, pertanyaan tajam, atau kalimat yang mengejutkan — lalu jeda. Jangan mulai dengan permintaan maaf atau biodata panjang.", "“Saya pernah pingsan sebelum presentasi.” (jeda panjang)", "Tulis 3 pembuka master untuk topikmu, latih yang terbaik 10x.", 15, 60, "Latihan"],
  ["Penutup yang Diingat", "Penutup master adalah kalimat yang dibawa pulang penonton.", "Kembali ke pembuka (lingkaran cerita), sampaikan ajakan, lalu kalimat terakhir dengan nada turun dan berhenti. Jangan merusak penutup dengan tambahan setelahnya.", "“Mulai dari 1 menit malam ini. Itu saja. Terima kasih.”", "Tulis penutup lingkaran untuk pidatomu, latih sampai hafal di luar kepala.", 15, 60, "Latihan"],
  ["Suara Panggung Besar", "Suara master mengisi ruangan tanpa berteriak.", "Gabungkan napas perut, artikulasi penuh, variasi volume dan tempo. Bisikan yang disengaja di momen penting bisa lebih kuat daripada teriakan.", "Lantang di kalimat kunci, pelan di momen akrab.", "Sampaikan teks yang sama 3 versi volume/tempo. Rekam dan bandingkan.", 15, 180, "Rekam"],
  ["Bahasa Tubuh Master", "Tubuh master bergerak dengan tujuan dan diam dengan percaya diri.", "Gerakan tangan menegaskan, langkah menandai perpindahan poin, diam total saat jeda penting. Hilangkan gerakan gelisah terakhir yang masih tersisa.", "Satu langkah = satu poin baru.", "Rekam video bicara 4 menit; tonton tanpa suara, nilai bahasa tubuhmu.", 18, 240, "Rekam"],
  ["Materi 15 Menit", "Materi panjang dibangun dari modul-modul kecil yang rapi.", "Susun 15 menit: pembuka 2, tiga modul isi masing-masing 3–4 menit (poin+cerita+bukti), penutup 2. Setiap modul bisa berdiri sendiri bila waktu dipotong.", "3 modul, masing-masing punya cerita dan simpulan kecil.", "Susun kerangka materi 15 menitmu di Naskah Saya, lalu ucapkan pembuka dan simpulan tiap modul keras-keras, total 2 menit.", 25, 60, "Materi"],
  ["Keynote 15 Menit", "Keynote adalah pidato utama: satu gagasan besar yang mengubah cara pandang.", "Satu gagasan, diulang dengan variasi, dibuktikan cerita dan data, ditutup ajakan besar. Latih per modul, lalu utuh minimal 2x dengan timer.", "Gagasan besar di awal, tengah, dan akhir — dengan kata berbeda.", "Sampaikan keynote 15 menit (rekam audio/video). Minta evaluasi AI.", 35, 900, "Rekam"],
  ["Mengajar Orang Lain Bicara", "Mengajar adalah bukti tertinggi penguasaan.", "Ajari satu orang teknik yang paling kamu kuasai: napas, jeda, struktur, atau cerita. Jelaskan sederhana, beri contoh, beri dia latihan kecil dan masukan yang aman.", "“Coba rekam 1 menit; saya dengarkan dan beri 1 pujian + 1 saran.”", "Ajari 1 orang (langsung/chat) satu teknik bicara, 15 menit.", 20, 300, "Misi Nyata"],
  ["Merek Pribadi Pembicara", "Reputasi pembicara dibangun dari konsistensi tampil dan membantu.", "Tentukan tema keahlianmu, kumpulkan bukti tampil (rekaman, testimoni), dan terus ambil panggung kecil. Orang mengundang pembicara yang terlihat dan terbukti.", "Tema: “Membantu pemula berani bicara.”", "Tulis tema keahlianmu + 3 panggung berikutnya, lalu rekam perkenalan dirimu sebagai pembicara dalam 1 menit.", 15, 60, "Materi"],
  ["Gladi Puncak", "Gladi terakhir sebelum tampil puncak, semirip mungkin dengan aslinya.", "Tempat, pakaian, alat, dan urutan acara semirip aslinya. Rekam penuh, perbaiki satu hal terakhir, lalu berhenti berlatih dan istirahat cukup.", "Satu gladi penuh, satu perbaikan, lalu percaya.", "Gladi penuh materi puncakmu 10–15 menit dengan timer. Rekam.", 30, 900, "Rekam"],
  ["Tampil Puncak", "Panggung puncakmu: 10–15 menit di depan penonton sungguhan.", "Ini pembuktian perjalananmu dari Level 1. Grogi sedikit itu wajar bahkan bagi master. Mulai dengan kalimat pertama yang sudah hafal, dan selesaikan dengan penutup yang diingat.", "Kalimat pertama mantap, penutup berkesan, tepat waktu.", "Tampil puncak 10–15 menit di depan penonton nyata (atau rekam penuh seolah panggung besar).", 40, 900, "Misi Nyata"],
  ["Wisuda: Public Speaker Handal", "Kamu menyelesaikan 100 level. Sekarang jaga dan bagikan kemampuan ini.", "Public speaker handal bukan yang tidak grogi, tapi yang tetap tampil, terus berlatih, dan membantu orang lain berani. Jadwalkan panggung berikutnya dan rayakan perjalananmu.", "Dari gemetar di kamar, sampai menggerakkan ruangan.", "Tulis refleksi perjalananmu + jadwal panggung berikutnya. Rayakan — kamu wisuda!", 20, 60, "Misi Nyata"],
];

export const LEVELS: LevelDef[] = [...BASE_LEVELS, ...ADVANCED_LEVELS].map(
  ([title, goal, lesson, example, task, minutes, targetSeconds, kind], i) => ({
    level: i + 1,
    title,
    goal,
    lesson,
    example,
    task,
    minutes,
    targetSeconds,
    kind,
  }),
);

export function levelDef(level: number): LevelDef {
  return LEVELS[Math.min(Math.max(level, 1), TOTAL_LEVELS) - 1]!;
}

export function levelTitle(level: number): string {
  return levelDef(level).title;
}
