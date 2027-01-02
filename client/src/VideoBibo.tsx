// Video Bibo: rangkuman papan berbahasa Indonesia untuk tiap video bab
// berbahasa Inggris (pola Video Saka di Belajar Psikologi), supaya yang
// belum bisa Bahasa Inggris tetap belajar isinya. Video aslinya tetap ada
// dan tetap diputar di dalam halaman — Bibo tidak menggantikannya.
//
// Isi tiap rangkuman adalah teknik sungguhan video bab itu (bukan teks
// umum): pembuka, inti teknik, langkah praktik, kalimat contoh siap ucap,
// penutup. Enam adegan papan, sekitar 2 menit didengar. Narasi memakai
// suara Indonesia (id-ID) perangkat bila tersedia; bila tidak ada, kami
// mengatakannya jujur dan adegan tetap bisa dibaca manual — tidak pernah
// memaksa suara bahasa lain. Tanpa file audio/video baru, HP tetap ringan.
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Square, Volume2 } from "lucide-react";
import type { VideoSource } from "./curriculum";
import { CharacterAvatar } from "./game-ui";
import { VideoPlayer } from "./VideoPlayer";
import { keepDailyAlive } from "./daily";

export interface BiboSummary {
  videoId: string;
  /** Nama pendek tekniknya, dipakai lagi di langkah Bicara. */
  teknik: string;
  pembuka: string;
  inti: string[];
  langkah: string[];
  contoh: string;
  penutup: string;
}

export const BIBO_SUMMARIES: BiboSummary[] = [
  {
    videoId: "selfforge",
    teknik: "persiapan kecil dan tetap jadi diri sendiri, bukan pura-pura ekstrovert",
    pembuka: "Video ini dari The Self Forge mengajarkan satu hal penting: introvert bisa bicara dengan percaya diri tanpa berpura-pura jadi ekstrovert.",
    inti: [
      "Kekuatan introvert itu persiapan. Yang membuatmu tenang bukan bakat, tapi tahu persis apa yang akan kamu katakan.",
      "Percaya diri yang tenang lebih meyakinkan daripada suara keras. Kamu tidak perlu jadi orang lain di depan penonton.",
      "Rasa grogi dikelola, bukan dihilangkan. Napas pelan dan persiapan kecil menurunkan grogi sampai bisa dipakai sebagai tenaga.",
      "Presentasi yang menarik dimulai dari penonton: apa yang mereka butuhkan, bukan apa yang ingin kamu pamerkan.",
    ],
    langkah: [
      "Tulis 3 poin bicaramu, masing-masing satu kalimat.",
      "Latih sendiri dulu dengan suara keras, berdiri, tiga kali.",
      "Sebelum mulai, tarik napas pelan 3 putaran dan kendurkan bahu.",
      "Bicara seperti dirimu yang tenang — pelan, jelas, tidak terburu-buru.",
    ],
    contoh: "“Aku memang orang yang tenang, dan hari ini aku mau berbagi tiga hal yang kupelajari. Pertama…”",
    penutup: "Sekarang giliranmu: siapkan 3 poin kecil, tenangkan napas, lalu bicara 1 menit sendirian sebagai dirimu sendiri.",
  },
  {
    videoId: "treasure",
    teknik: "kotak alat suara Julian Treasure: jeda, tempo, dan suara dari dada",
    pembuka: "Video Bab 2, Julian Treasure di TED, mengajarkan cara bicara supaya orang mau mendengarkan — memakai kotak alat suaramu sendiri.",
    inti: [
      "Hindari yang membuat orang berhenti mendengar: mengeluh, menghakimi, melebih-lebihkan, dan bicara seolah pendapatmu fakta.",
      "Sebaliknya, bicaralah dengan jujur, jadi diri sendiri, pegang kata-katamu, dan niatkan kebaikan untuk pendengar.",
      "Suara punya alat: nada dari dada terdengar lebih berwibawa, tempo bisa diperlambat, dan jeda diam justru sangat kuat.",
      "Sebelum tampil, hangatkan suara: napas besar, bibir bergetar, dan bunyi sirene pelan dari rendah ke tinggi.",
    ],
    langkah: [
      "Pemanasan 1 menit: napas besar, bibir bergetar, sirene pelan.",
      "Turunkan suara ke dada, jangan dari tenggorokan.",
      "Bicara lebih pelan dari biasanya, dan diam 2 detik di setiap titik.",
      "Kecilkan volume saat menyampaikan hal paling penting — orang akan mendekat.",
    ],
    contoh: "“Ada satu hal yang mengubah caraku belajar. (diam dua detik) Aku berhenti menunggu berani, dan mulai dari satu menit.”",
    penutup: "Sekarang praktikmu: hangatkan suara, lalu rekam 2 menit dengan jeda yang berani. Dengarkan sekali saja.",
  },
  {
    videoId: "chris-anderson",
    teknik: "benang merah Chris Anderson: satu ide inti yang mengikat semua isi",
    pembuka: "Video Bab 3 dari Chris Anderson, kepala TED, membongkar rahasia bicara yang rapi: satu benang merah.",
    inti: [
      "Bicara yang bagus membangun satu ide di kepala penonton. Satu saja — bukan lima ide sekaligus.",
      "Benang merah adalah satu kalimat yang mengikat semuanya. Setiap poin digantungkan pada benang itu.",
      "Mulai dari rasa penasaran penonton, jangan anggap mereka sudah tahu, dan pakai contoh yang mereka kenal.",
      "Buang isi yang tidak mendukung benang merah, lalu tutup dengan kuat — jangan berhenti begitu saja.",
    ],
    langkah: [
      "Tulis ide intimu dalam satu kalimat pendek.",
      "Pilih maksimal 3 poin, semuanya mendukung kalimat itu.",
      "Coret poin yang menarik tapi tidak nyambung. Itu bagian tersulitnya.",
      "Tutup dengan mengulang benang merahmu sebagai ajakan.",
    ],
    contoh: "“Satu hal yang mau kuingat dari hari ini: berani itu dilatih, bukan ditunggu. Tiga buktinya begini…”",
    penutup: "Sekarang praktikmu: tulis benang merahmu satu kalimat, lalu bicara dengan 3 poin yang semuanya menggantung di benang itu.",
  },
  {
    videoId: "classycareer",
    teknik: "persiapan tampil Classy Career Girl: kuatkan pembuka-penutup dan kenali ruangan",
    pembuka: "Video Bab 4 dari Classy Career Girl bercerita bagaimana ia mengalahkan takut presentasi — kuncinya persiapan sebelum hari tampil.",
    inti: [
      "Tulis presentasimu lebih dulu dan hafalkan poin kunci tiap bagian, bukan kata per kata.",
      "Pembuka dan penutup adalah dua bagian terpenting. Pembuka yang lancar memberi percaya diri, penutup menancapkan pesan.",
      "Datang lebih awal dan kenali ruangan tempatmu bicara, lalu bayangkan dirimu tampil dengan bagus di sana.",
      "Libatkan penonton dengan pertanyaan, dan ganti pikiran “aku akan gagal” menjadi “aku akan tampil bagus”.",
    ],
    langkah: [
      "Tulis poin kunci bicaramu, satu baris per bagian.",
      "Latih hanya pembuka dan penutup, masing-masing 5 kali.",
      "Bayangkan ruangan tampilmu: di mana kamu berdiri, di mana penonton duduk.",
      "Siapkan satu pertanyaan untuk penonton di tengah bicaramu.",
    ],
    contoh: "“Siapa di sini yang pernah grogi sebelum bicara? Aku juga. Ini tiga hal yang menolongku.”",
    penutup: "Sekarang praktikmu: latih pembuka dan penutupmu 5 kali, seolah kamu sudah berdiri di ruangan itu.",
  },
  {
    videoId: "stanton",
    teknik: "cerita Andrew Stanton: buat penonton ingin tahu kelanjutannya",
    pembuka: "Video Bab 5 dari Andrew Stanton, pembuat film Pixar, mengajarkan petunjuk cerita yang hebat: buat penonton ingin tahu kelanjutannya.",
    inti: [
      "Tugas pertama cerita: buat penonton peduli, sejak kalimat pertama. Ada janji bahwa cerita ini akan sepadan.",
      "Jangan beri semua jawaban. Beri dua tambah dua, biarkan penonton menyimpulkan empat sendiri.",
      "Cerita kuat punya tokoh yang menginginkan sesuatu, masalah yang menghalangi, dan perubahan di akhir.",
      "Ceritakan yang kamu kenal dari hidupmu sendiri — kejujuran itu yang membuat orang percaya.",
    ],
    langkah: [
      "Mulai dari momen masalahnya, bukan dari latar belakang panjang.",
      "Katakan apa yang kamu inginkan saat itu dan apa yang menghalangi.",
      "Berhenti sebentar tepat sebelum bagian paling seru.",
      "Tutup dengan perubahanmu: sekarang kamu jadi orang yang bagaimana.",
    ],
    contoh: "“Tiga bulan lalu aku tidak berani membuka mulut di rapat. Lalu suatu hari namaku dipanggil… dan semua orang menoleh.”",
    penutup: "Sekarang praktikmu: ceritakan kisahmu 2 menit, dan beri jeda tepat sebelum bagian paling seru.",
  },
  {
    videoId: "sinek",
    teknik: "lingkaran emas Simon Sinek: mulai dari kenapa, baru bagaimana, baru apa",
    pembuka: "Video Bab 6 dari Simon Sinek menjelaskan kenapa ada orang yang menggerakkan banyak orang: mereka mulai dari kenapa.",
    inti: [
      "Kebanyakan orang bicara dari luar: apa yang mereka buat, lalu bagaimana. Yang menginspirasi membaliknya.",
      "Mulai dari kenapa — alasan dan keyakinanmu. Orang tidak membeli apa yang kamu lakukan, tapi kenapa kamu melakukannya.",
      "Baru sesudah itu bagaimana caranya, dan terakhir apa usul atau produknya.",
      "Kenapa yang jujur menarik orang yang percaya hal yang sama. Itu persuasi tanpa memaksa.",
    ],
    langkah: [
      "Tulis kenapamu satu kalimat: apa yang kamu yakini.",
      "Susun urutannya: kenapa, lalu bagaimana, lalu apa usulmu.",
      "Ucapkan kenapanya pelan-pelan, itu bagian terpentingnya.",
      "Tutup dengan ajakan kecil yang jelas.",
    ],
    contoh: "“Aku percaya orang pendiam juga layak didengar. Karena itu aku berlatih lima belas menit sehari. Dan hari ini aku mengajakmu mulai dari satu menit.”",
    penutup: "Sekarang praktikmu: sampaikan idemu 2 menit dengan urutan kenapa, bagaimana, apa.",
  },
  {
    videoId: "phillips",
    teknik: "lima aturan slide David JP Phillips: satu pesan per slide, jangan membaca slide",
    pembuka: "Video Bab 7 dari David JP Phillips menyelamatkan kita dari presentasi yang membosankan, dengan lima aturan slide yang sederhana.",
    inti: [
      "Satu slide, satu pesan. Kalau ada dua pesan, buat dua slide.",
      "Jangan pernah membaca slide keras-keras — penonton membaca lebih cepat darimu dan berhenti mendengarkan.",
      "Yang paling penting harus paling besar. Mata penonton harus langsung tahu ke mana melihat.",
      "Maksimal enam benda per slide, dan latar gelap membuat penonton menatap kamu, bukan layar terang.",
    ],
    langkah: [
      "Ambil satu slide-mu dan sisakan satu pesan saja.",
      "Hapus kalimat panjang; ganti dengan satu angka atau gambar besar.",
      "Tulis kata-katamu di catatan, bukan di slide.",
      "Presentasikan 1 menit sambil menatap penonton, bukan layar.",
    ],
    contoh: "“Angka ini satu-satunya yang perlu kalian ingat hari ini. Biar kujelaskan kenapa.”",
    penutup: "Sekarang praktikmu: satu slide, satu pesan besar, lalu presentasikan 1 menit tanpa membaca.",
  },
  {
    videoId: "cuddy",
    teknik: "ritual postur terbuka sebelum tampil, dari video Amy Cuddy",
    pembuka: "Video Bab 8 dari Amy Cuddy membahas bahasa tubuh: posturmu berbicara sebelum mulutmu terbuka.",
    inti: [
      "Postur terbuka — bahu rileks, dada terbuka, tangan terlihat — dibaca penonton sebagai ketenangan.",
      "Postur mengecil, bahu membungkuk dan tangan bersembunyi, dibaca sebagai ragu, walau isimu bagus.",
      "Jujur dari Bibo: penelitian lanjutan tidak menemukan perubahan hormon seperti klaim awal video ini. Jadi kita pakai yang terbukti berguna saja — ritual postur yang menenangkan dan terlihat siap.",
      "Dua menit berdiri tegak sebelum tampil adalah ritual sederhana untuk masuk ke mode siap.",
    ],
    langkah: [
      "Sebelum latihan, berdiri tegak, kaki selebar bahu, bahu rileks.",
      "Tahan postur terbuka itu 2 menit sambil bernapas pelan.",
      "Saat bicara, biarkan tanganmu terlihat dan bergerak wajar.",
      "Jangan bersembunyi di balik catatan atau podium.",
    ],
    contoh: "“Selamat pagi semuanya. (berdiri tegak, senyum, jeda) Terima kasih sudah datang. Hari ini kita mulai dari satu cerita.”",
    penutup: "Sekarang praktikmu: ritual postur terbuka 2 menit, lalu sampaikan sambutanmu dengan tangan terlihat.",
  },
  {
    videoId: "headlee",
    teknik: "sepuluh aturan mendengar Celeste Headlee: dengarkan sampai selesai, jawab singkat",
    pembuka: "Video Bab 9 dari Celeste Headlee memberi sepuluh aturan percakapan yang lebih baik — bekal terbaik untuk tanya-jawab yang sulit.",
    inti: [
      "Hadir penuh: letakkan HP, jangan menyiapkan jawaban selagi orang masih bicara.",
      "Jangan menggurui dan jangan menyamakan pengalaman mereka dengan pengalamanmu.",
      "Berani bilang “aku belum tahu” itu jujur dan justru dipercaya.",
      "Dengarkan sampai selesai, tanya hal yang tidak kamu tahu, dan bicaralah singkat.",
    ],
    langkah: [
      "Dengarkan pertanyaan sampai benar-benar selesai.",
      "Ulangi intinya satu kalimat: “Jadi yang kamu tanyakan…”",
      "Jawab singkat dan jujur, termasuk kalau belum tahu.",
      "Tutup dengan satu pertanyaan balik bila perlu.",
    ],
    contoh: "“Pertanyaan bagus. Jujur, bagian itu belum kutahu pasti. Yang kutahu begini… dan akan kucari tahu sisanya.”",
    penutup: "Sekarang praktikmu: minta Guru AI bertanya 3 hal, dengarkan sampai selesai, ulangi intinya, lalu jawab singkat.",
  },
  {
    videoId: "robinson",
    teknik: "gaya keynote Ken Robinson: satu gagasan besar, cerita, humor tenang, jeda berani",
    pembuka: "Video ini adalah pidato TED paling terkenal, Sir Ken Robinson bertanya: apakah sekolah membunuh kreativitas?",
    inti: [
      "Satu gagasan besar dipegang dari awal sampai akhir: kreativitas sama pentingnya dengan membaca dan berhitung.",
      "Ia membuktikannya dengan cerita, bukan daftar data — termasuk penari yang dulu dikira tidak bisa diam di kelas.",
      "Humornya tenang dan kering, muncul dari cerita, bukan dipaksakan. Penonton tertawa karena kenal situasinya.",
      "Jedanya berani: ia diam, membiarkan tawa dan pikiran penonton selesai, baru lanjut. Itu tanda master.",
    ],
    langkah: [
      "Pegang satu gagasan besar untuk seluruh bicaramu.",
      "Buktikan dengan satu cerita manusia, bukan sepuluh angka.",
      "Biarkan humor datang dari ceritanya; jangan mengejar tawa.",
      "Berani diam sesudah kalimat terpentingmu.",
    ],
    contoh: "“Kita semua pernah jadi anak yang berani mengangkat tangan. (jeda) Pertanyaannya: kapan kita berhenti?”",
    penutup: "Sekarang praktikmu: catat tiga hal yang ia lakukan, lalu pakai satu — gagasan besar, cerita, atau jeda berani — di gladi puncakmu.",
  },

  {
    videoId: "heidi-grant",
    teknik: "permintaan spesifik Heidi Grant: sebut yang kamu butuhkan, tanpa minta maaf berlebihan",
    pembuka: "Video KOM201 dari Heidi Grant di TED: cara meminta sesuatu dan mendapat jawaban iya. Ini persis keterampilan warungmu.",
    inti: [
      "Orang tidak bisa membaca pikiranmu. Kebutuhan yang tidak diucapkan tidak akan dibantu.",
      "Minta dengan sangat spesifik: apa yang kamu butuhkan dan kenapa. Permintaan samar membuat orang ragu.",
      "Hindari minta maaf berlapis dan alasan panjang. Itu membuat permintaan terdengar seperti beban.",
      "Sesudah dibantu, kabari hasilnya. Orang senang tahu bantuannya berdampak.",
    ],
    langkah: [
      "Sapa dulu: “Permisi, Bu.”",
      "Sebut spesifik: apa, berapa, untuk siapa/nomor mana.",
      "Tanpa “maaf, anu, kalau boleh…” di depan.",
      "Tutup dengan terima kasih yang jelas.",
    ],
    contoh: "“Permisi Bu, beli kuota Telkomsel yang 10 giga ya. Nomornya 0812…”",
    penutup: "Sekarang praktikmu: ucapkan kalimat transaksimu 3 kali, spesifik dan tenang.",
  },
  {
    videoId: "moulthrop",
    teknik: "seni bertanya Dan Moulthrop: sederhana, tulus, dan jangan takut bertanya",
    pembuka: "Video KOM202 dari Dan Moulthrop di TEDx: seni mengajukan pertanyaan. Kabar baiknya, orang sebenarnya senang ditanya.",
    inti: [
      "Jangan takut bertanya. Sering kita diam padahal butuh informasi, padahal orang senang bercerita.",
      "Bertanya lahir dari rasa ingin tahu yang tulus pada orang dan situasinya.",
      "Pertanyaan sederhana dan pendek mengalahkan pertanyaan panjang yang rumit.",
      "Kata-kata yang dipilih menunjukkan empati. Akhiri dengan ketulusan dan terima kasih.",
    ],
    langkah: [
      "Permisi, lalu satu pertanyaan jelas.",
      "Dengarkan jawabannya sampai selesai.",
      "Ulangi intinya supaya kamu benar-benar paham.",
      "Terima kasih, selesai. Sesederhana itu.",
    ],
    contoh: "“Permisi, Pak. Jalan ke pasar lewat mana, ya? … Oh, lurus lalu belok kiri. Terima kasih.”",
    penutup: "Sekarang praktikmu: siapkan 3 pertanyaan sederhana untuk 3 situasi dan ucapkan keras-keras.",
  },
  {
    videoId: "telepon-etiket",
    teknik: "etiket telepon: perkenalkan diri, bicara jelas, dengarkan penuh, sebut nama",
    pembuka: "Video KOM301 dari Business Training Media: sepuluh tips etiket telepon profesional. Tanpa wajah, suaramu adalah semuanya.",
    inti: [
      "Perkenalkan diri dengan benar di awal: nama dan keperluanmu, jangan membuat lawan bicara menebak.",
      "Bicara tepat dan jelas dengan tempo wajar. Berteriak dan bergumam sama-sama melelahkan.",
      "Sebut nama lawan bicara dan dengarkan penuh; jangan makan, minum, atau multitasking.",
      "Sabar dan fokus pada panggilan itu saja sampai selesai dan terkonfirmasi.",
    ],
    langkah: [
      "Tulis 3 baris sebelum menelepon: siapa kamu, keperluan, yang kamu butuhkan.",
      "Sapa, sebut nama, sampaikan keperluan dalam satu kalimat.",
      "Catat nama petugas dan hasil kesepakatan.",
      "Ulangi hasil/waktu untuk konfirmasi sebelum menutup.",
    ],
    contoh: "“Selamat pagi, saya … Saya mau menanyakan jadwal servis. Dengan Bapak/Ibu siapa saya bicara?”",
    penutup: "Sekarang praktikmu: simulasi telepon resmi 2 menit dengan tiga barismu di depan mata.",
  },
  {
    videoId: "anna-post",
    teknik: "etiket wawancara Anna Post: persiapan, datang awal, HP disingkirkan, pertanyaan balik",
    pembuka: "Video KOM501 dari Anna Post di TED-Ed: tips supaya wawancara kerjamu benar-benar dihitung.",
    inti: [
      "Riset dan persiapan adalah separuh wawancara: kenali perusahaan dan latih jawabanmu keras-keras.",
      "Datang lebih awal dan cek rute sebelumnya; terlambat adalah kesalahan yang paling mudah dicegah.",
      "Sapa dengan kontak mata, senyum, dan sebut namamu. HP mati dan tidak terlihat sama sekali.",
      "Siapkan pertanyaan balik dan tanyakan langkah berikutnya di akhir.",
    ],
    langkah: [
      "Riset perusahaan: produk, pelanggan, kebutuhan posisi ini.",
      "Latih perkenalan 1 menit dan dua cerita STAR keras-keras.",
      "Singkirkan HP, tatap pewawancara, sebut namamu dengan jelas.",
      "Tutup dengan pertanyaan balik dan terima kasih.",
    ],
    contoh: "“Terima kasih kesempatannya. Saya … Pengalaman saya di … Saya melamar di sini karena…”",
    penutup: "Sekarang praktikmu: perkenalan wawancara 1 menit, HP disingkirkan, tenang dan jelas.",
  },
  {
    videoId: "ury",
    teknik: "William Ury: mundur ke balkon, gali kepentingan, temukan unta ke-18",
    pembuka: "Video KOM502 dari William Ury di TED, penulis Getting to Yes: perjalanan dari “tidak” menuju “ya”.",
    inti: [
      "Negosiasi sulit terasa buntu seperti 17 unta yang tidak bisa dibagi. Mundur selangkah memberi mata yang segar.",
      "“Pergi ke balkon”: tenangkan diri sebelum bereaksi, supaya kamu menanggapi kepentingan, bukan emosi.",
      "Di balik posisi yang keras ada kepentingan yang bisa dipenuhi dengan cara lain.",
      "Selalu ada “unta ke-18”: jalan keluar kreatif yang tidak terlihat saat semua orang terpaku pada posisi.",
    ],
    langkah: [
      "Saat ditekan, jeda dan napas dulu — pergi ke balkon.",
      "Tanya kenapa dengan ramah: kepentingan apa di balik posisi itu?",
      "Cari pilihan yang memenuhi kepentingan dua pihak.",
      "Rangkum kesepakatan dengan jelas di akhir.",
    ],
    contoh: "“Boleh tahu, yang paling Bapak khawatirkan dari harga ini apa? Mungkin ada cara lain yang cocok untuk kita berdua.”",
    penutup: "Sekarang praktikmu: tulis posisi lawan negosiasimu dan kepentingan di baliknya.",
  },
  {
    videoId: "andy-elliott",
    teknik: "kualifikasi Andy Elliott: sambutan memimpin dan temukan motif beli dominan — tanpa tekanan",
    pembuka: "Video KOM701 dari Andy Elliott, pelatih sales mobil. Bibo jujur dulu: judulnya menjanjikan closing, dan gayanya keras. Kita ambil teknik kualifikasinya, kita tinggalkan tekanan dan janji hasilnya.",
    inti: [
      "Sambutan pertama menentukan arah: hangat, percaya diri, membuat pembeli merasa disambut di rumahmu.",
      "Lalu fact-finding: tanya untuk menemukan motif beli dominan — alasan terbesar orang ini membeli.",
      "Kualifikasi yang baik membuat presentasi mobil menjawab hidup pembeli, bukan menghafal spesifikasi.",
      "Jujur dari Bibo: tidak ada teknik yang menutup semua penjualan. Hasil bergantung produk, harga, wilayah, dan stok.",
    ],
    langkah: [
      "Sapa hangat dan beri ruang: jangan langsung menempel.",
      "Tanya kebutuhan, anggaran, waktu, dan pengambil keputusan — seperti ngobrol.",
      "Temukan satu motif dominan dan jawab motif itu di walkaround.",
      "Ajak test drive, catat prospeknya, follow-up dengan disiplin.",
    ],
    contoh: "“Selamat siang, Pak, silakan lihat-lihat dulu. Kalau boleh tahu, mobilnya untuk keluarga atau usaha? Yang paling penting buat Bapak apa?”",
    penutup: "Sekarang praktikmu: kualifikasi 3 menit — temukan motif dominan dengan pertanyaan, bukan ceramah.",
  },
];

export function biboSummary(videoId: string): BiboSummary | undefined {
  return BIBO_SUMMARIES.find((s) => s.videoId === videoId);
}

interface Scene {
  label: string;
  lines: string[];
  quote?: boolean;
}

function scenesOf(s: BiboSummary): Scene[] {
  return [
    { label: "Video ini mengajarkan apa", lines: [s.pembuka] },
    { label: "Inti tekniknya", lines: s.inti.slice(0, 2) },
    { label: "Inti tekniknya, lanjutan", lines: s.inti.slice(2) },
    { label: "Langkah praktiknya", lines: s.langkah },
    { label: "Kalimat contoh — tirukan keras-keras", lines: [s.contoh], quote: true },
    { label: "Sekarang giliranmu", lines: [s.penutup] },
  ];
}

function indonesianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  return window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("id")) ?? null;
}

/** Papan Video Bibo: adegan per adegan + narasi suara Indonesia bila ada. */
export function VideoBibo({ summary }: { summary: BiboSummary }) {
  const scenes = scenesOf(summary);
  const [scene, setScene] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [voiceChecked, setVoiceChecked] = useState(false);
  const runRef = useRef(0);

  useEffect(() => {
    const check = () => {
      setVoice(indonesianVoice());
      setVoiceChecked(true);
    };
    check();
    window.speechSynthesis?.addEventListener?.("voiceschanged", check);
    return () => window.speechSynthesis?.removeEventListener?.("voiceschanged", check);
  }, []);

  const stop = () => {
    runRef.current += 1;
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setPaused(false);
  };
  useEffect(() => () => {
    runRef.current += 1;
    window.speechSynthesis?.cancel();
  }, []);

  const speakFrom = (index: number) => {
    if (!voice) return;
    const run = ++runRef.current;
    window.speechSynthesis.cancel();
    setSpeaking(true);
    setPaused(false);
    const speakScene = (i: number) => {
      if (runRef.current !== run) return;
      const sc = scenes[i];
      if (!sc) {
        setSpeaking(false);
        return;
      }
      setScene(i);
      keepDailyAlive();
      const u = new SpeechSynthesisUtterance(`${sc.label}. ${sc.lines.join(" ")}`);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.98;
      u.onend = () => speakScene(i + 1);
      u.onerror = () => {
        if (runRef.current === run) setSpeaking(false);
      };
      window.speechSynthesis.speak(u);
    };
    speakScene(index);
  };

  const cur = scenes[scene] ?? scenes[0]!;
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-[var(--accent-soft)]">
      <div className="flex items-center gap-2 px-3.5 pt-2.5">
        <CharacterAvatar character="bibo" mood="semangat" pose="bicara" size={44} />
        <div className="min-w-0">
          <p className="font-display text-[15px] leading-tight font-black text-[var(--text)]">Bibo · {cur.label}</p>
          <p className="text-[12px] font-bold text-[var(--dim)]">Adegan {scene + 1} dari {scenes.length} · rangkuman Bahasa Indonesia</p>
        </div>
      </div>
      <div className="mx-2.5 mt-2 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-3" aria-live="polite">
        {cur.lines.length > 1 ? (
          <ol className="list-decimal space-y-2 pl-5 text-[15.5px] leading-snug font-semibold text-[var(--text)]">
            {cur.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
        ) : (
          <p className={`text-[17px] leading-relaxed text-[var(--text)] ${cur.quote ? "font-black" : "font-semibold"}`}>{cur.lines[0]}</p>
        )}
      </div>
      <div className="flex items-center justify-center gap-1.5 px-3.5 pt-2.5" aria-hidden="true">
        {scenes.map((s, i) => (
          <span key={s.label + i} className={`h-2 rounded-full ${i === scene ? "w-6 bg-[var(--accent)]" : "w-2 bg-[var(--border)]"}`} />
        ))}
      </div>
      {voiceChecked && !voice && (
        <p className="px-3.5 pt-2 text-[13px] leading-snug font-bold text-[var(--dim)]">
          Suara Indonesia tidak ada di perangkat ini — Bibo tidak memakai suara bahasa lain. Baca per adegan saja, isinya sama.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2 px-3.5 py-3">
        {voice &&
          (!speaking ? (
            <button type="button" data-sound="none" onClick={() => speakFrom(scene)} className="btn-3d inline-flex min-h-[46px] items-center gap-1.5 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-4 py-2 font-black text-white">
              <Volume2 className="h-5 w-5" aria-hidden="true" /> Putar Narasi Bibo
            </button>
          ) : (
            <>
              <button
                type="button"
                data-sound="none"
                onClick={() => {
                  if (paused) {
                    window.speechSynthesis.resume();
                    setPaused(false);
                  } else {
                    window.speechSynthesis.pause();
                    setPaused(true);
                  }
                }}
                className="btn-3d inline-flex min-h-[46px] items-center gap-1.5 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-4 py-2 font-black text-white"
              >
                {paused ? <Play className="h-5 w-5" aria-hidden="true" /> : <Pause className="h-5 w-5" aria-hidden="true" />}
                {paused ? "Lanjut Suara" : "Jeda"}
              </button>
              <button type="button" data-sound="none" onClick={stop} className="inline-flex min-h-[46px] items-center gap-1.5 rounded-2xl bg-[var(--surface)] px-3.5 py-2 font-extrabold text-[var(--text)]">
                <Square className="h-4 w-4" aria-hidden="true" /> Berhenti
              </button>
            </>
          ))}
        <div className="ml-auto flex gap-1.5">
          <button
            type="button"
            aria-label="Adegan sebelumnya"
            disabled={scene === 0}
            onClick={() => {
              stop();
              setScene((s) => Math.max(0, s - 1));
            }}
            className="flex h-[46px] w-[46px] items-center justify-center rounded-2xl bg-[var(--surface)] font-black text-[var(--text)] disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={scene >= scenes.length - 1}
            onClick={() => {
              stop();
              keepDailyAlive();
              setScene((s) => Math.min(scenes.length - 1, s + 1));
            }}
            className="inline-flex h-[46px] items-center gap-1 rounded-2xl bg-[var(--surface)] px-3.5 font-black text-[var(--text)] disabled:opacity-40"
          >
            Lanjut Adegan <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** Dua pilihan yang jelas: Video Bibo (Indonesia) atau video aslinya. */
export function VideoChoice({
  video,
  defaultTab = "bibo",
  active,
  onPlay,
  onClose,
}: {
  video: VideoSource;
  defaultTab?: "bibo" | "asli";
  active?: boolean;
  onPlay?: () => void;
  onClose?: () => void;
}) {
  const summary = biboSummary(video.id);
  const [tab, setTab] = useState<"bibo" | "asli">(summary ? defaultTab : "asli");
  if (!summary) return <VideoPlayer video={video} active={active} onPlay={onPlay} onClose={onClose} />;
  const tabClass = (on: boolean) =>
    `min-h-[46px] flex-1 rounded-2xl border-2 px-2 py-1.5 text-[13.5px] leading-tight font-black ${
      on ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
    }`;
  return (
    <div className="w-full min-w-0">
      <div className="mb-2.5 flex gap-2" role="tablist" aria-label={`Pilih video Bab ${video.chapter ?? ""}: rangkuman Bibo atau video asli`}>
        <button type="button" role="tab" aria-selected={tab === "bibo"} onClick={() => setTab("bibo")} className={tabClass(tab === "bibo")}>
          Video Bibo
          <span className="block text-[11.5px] font-bold opacity-85">Bahasa Indonesia</span>
        </button>
        <button type="button" role="tab" aria-selected={tab === "asli"} onClick={() => setTab("asli")} className={tabClass(tab === "asli")}>
          Video Asli
          <span className="block text-[11.5px] font-bold opacity-85">Bahasa Inggris · subtitle</span>
        </button>
      </div>
      {tab === "bibo" ? (
        <VideoBibo summary={summary} />
      ) : (
        <VideoPlayer video={video} active={active} onPlay={onPlay} onClose={onClose} />
      )}
    </div>
  );
}
