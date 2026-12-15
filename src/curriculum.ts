// Data dari laporan lengkap "Public Speaking untuk Introvert" (13 halaman)
// yang dibuat untuk pengguna proyek Bicara: rencana 4 minggu hari per hari,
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
      { day: 4, task: "Latihan napas kotak 4-4-4-4 (di menu Rencana, bagian Bantuan Saat Grogi), lalu rekam audio 1,5 menit." },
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
  weekNums: number[];
  learned: string;
  task: string;
}

export const VIDEOS: VideoSource[] = [
  {
    id: "presenta",
    title: "8 Cara Public Speaking yang Baik Agar Tidak Grogi",
    creator: "Presenta Edu / Muhammad Noer (artikel + video)",
    url: "https://presenta.co.id/artikel/video-belajar-public-speaking-pemula/",
    weeks: "Minggu 1",
    weekNums: [1],
    learned: "Dasar pemula: percaya diri, mindset, rileks, senyum, kontak mata, bicara jelas, bahasa tubuh, dan latihan.",
    task: "Pilih 3 dari 8 cara itu, lalu rekam video 1 menit sambil mempraktikkannya. Jangan lanjut ke video lain sebelum rekaman ini selesai.",
  },
  {
    id: "maxnata",
    title: "Cara Belajar Public Speaking untuk Mahasiswa Introvert",
    creator: "Instagram @max.nata",
    url: "https://www.instagram.com/reel/Dafdd9GpBp1/",
    weeks: "Minggu 1",
    weekNums: [1],
    learned: "7 langkah khas introvert: ubah mindset, latihan sendiri dengan menceritakan aktivitas harian, rekam audio dulu (bukan video), progres durasi 1-3-5 menit, dan napas kotak 4 detik.",
    task: "Rekam audio 1 menit menceritakan aktivitas hari ini, lalu dengarkan. Ini langkah berani nomor 2.",
  },
  {
    id: "radenhaniff",
    title: "2 Metode Latihan untuk Introvert",
    creator: "Instagram @radenhaniff",
    url: "https://www.instagram.com/reel/DIbQka3voq_/",
    weeks: "Minggu 1–2",
    weekNums: [1, 2],
    learned: "Dua trik untuk yang malu melihat wajah sendiri: rekam memakai kamera belakang HP, dan meniru podcast / pembicara di YouTube dari kamar sendiri.",
    task: "Rekam 2 menit dengan kamera belakang, lalu tirukan 1 menit dari pembicara favoritmu dengan gaya yang sama persis.",
  },
  {
    id: "selfforge",
    title: "Public Speaking for Introverts: Top Tips to Speak With Confidence",
    creator: "Self-Forge (YouTube)",
    url: "https://www.youtube.com/watch?v=H_tFfgjDDZ4",
    weeks: "Minggu 2",
    weekNums: [2],
    learned: "Tips khusus introvert, persiapan, dan mengelola rasa grogi yang merujuk riset Harvard / UC Berkeley.",
    task: "Tulis 1 tips persiapan dari video itu ke kartu poinmu, lalu lakukan gladi 3 menit memakainya.",
  },
  {
    id: "speakso",
    title: "The Art of Powerful Communication",
    creator: "Speak So People Listen (YouTube)",
    url: "https://www.youtube.com/watch?v=rbfPshupkLg",
    weeks: "Minggu 2–3",
    weekNums: [2, 3],
    learned: "Komunikasi yang jelas, bahasa tubuh, kontak mata, dan tantangan praktik 7 hari.",
    task: "Mulai tantangan 7 harinya versi mini: 1 topik Pendapat–Alasan–Contoh per hari selama 3 hari berturut-turut, masing-masing direkam.",
  },
  {
    id: "classycareer",
    title: "How to Get Over Your Speaking Fears",
    creator: "Classy Career Girl (YouTube + artikel)",
    url: "https://www.youtube.com/watch?v=GksWnOZ0rEc",
    articleUrl: "https://www.classycareergirl.com/how-to-get-over-your-speaking-fears-video/",
    weeks: "Minggu 3",
    weekNums: [3],
    learned: "Persiapan tampil, fokus menguatkan intro & penutup, mengenali ruangan sebelum tampil, dan melibatkan audiens.",
    task: "Kunjungi / bayangkan ruangan tampilmu, lalu latih hanya intro dan penutup masing-masing 5 kali.",
  },
  {
    id: "davidjp",
    title: "Public Speaking for Beginners: The 3-Day Challenge Compilation",
    creator: "David JP Phillips",
    url: "https://avail.video/r/rpt_01m6001g4zkymvvy1wsqcg",
    weeks: "Lanjutan setelah 4 minggu",
    weekNums: [],
    learned: "Percaya diri, menarik perhatian, kejelasan bicara, dan menghilangkan kata pengisi — program lanjutan, bukan untuk minggu pertama.",
    task: "Jalankan tantangan 3 harinya, satu tantangan per hari, dan bandingkan rekaman hari ke-1 dan ke-3.",
  },
  {
    id: "retora",
    title: "Cara Atasi Grogi: 7 Teknik Terukur",
    creator: "Retora (artikel)",
    url: "https://retora.id/panduan/cara-atasi-grogi-bicara-di-depan-umum/",
    weeks: "Minggu 1, dibaca ulang setiap hari tampil",
    weekNums: [1],
    learned: "Napas 4-4-4, berani bertahap dari 5 ke 50 orang, dan mengubah grogi jadi semangat.",
    task: "Praktikkan napas 4-4-4 selama 2 menit sebelum sesi latihan hari ini.",
  },
  {
    id: "talkactive",
    title: "Teknik Pernapasan Perut",
    creator: "Talkactive (artikel)",
    url: "https://talkactive.co.id/cara-mengatasi-grogi-public-speaking/",
    weeks: "Minggu 1, dibaca ulang setiap hari tampil",
    weekNums: [1],
    learned: "Napas perut: tarik 4 hitungan, tahan 2–4, hembus 6–8, diulang 5 kali sebelum tampil.",
    task: "Lakukan 5 putaran persis sebelum rekaman latihan berikutnya; catat seberapa grogi sebelum dan sesudahnya.",
  },
  {
    id: "talenta",
    title: "5 Teknik Pernapasan untuk Presentasi dan Public Speaking",
    creator: "Talenta Mastery Academy (artikel)",
    url: "https://talentamasteryacademy.com/5-teknik-pernapasan-untuk-presentasi-dan-public-speaking/",
    weeks: "Minggu 1, dibaca ulang setiap hari tampil",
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
  { key: "misi-panggung", title: "Bicara 3–5 menit di depan kelompok kecil / komunitas", detail: "Misi puncak rencana 4 minggu (Hari 26). Grogi 3–4/10 dan selesai tanpa kabur = berhasil.", rung: 9 },
  { key: "misi-berikutnya", title: "Jadwalkan panggung berikutnya dalam 2 minggu", detail: "Komunitas, klub bicara seperti Toastmasters, atau presentasi kecil di tempat kerja — supaya momentum tidak hilang.", rung: 10 },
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
