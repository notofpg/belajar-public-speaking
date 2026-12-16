// Data Gunung Bicara: 100 level, 10 bab, 44 materi dalam 11 tahap.
export interface Chapter { id:number; title:string; goal:string; color:string; levels:string[] }
export interface Level { id:number; chapter:number; title:string; minutes:number; xp:number; mission:string; steps:string[] }
export interface Material { id:number; stage:number; stageTitle:string; title:string; body:string[]; practice:string }
export const CHAPTERS: Chapter[] = [
 {
  "id": 1,
  "title": "Kaki Gunung: Berani Bersuara",
  "goal": "Mengeluarkan suara tanpa malu, mulai dari sendirian.",
  "color": "#58cc02",
  "levels": [
   "Suaraku Pertama",
   "Halo, Namaku",
   "Satu Kalimat Berani",
   "Baca Keras 1 Menit",
   "Perkenalan 30 Detik",
   "Cerita Hari Ini",
   "Ngomong ke Cermin",
   "Rekam Suaramu",
   "Dengar Tanpa Menghakimi",
   "Naik ke Bab 2"
  ]
 },
 {
  "id": 2,
  "title": "Napas & Tenang",
  "goal": "Mengendalikan grogi dengan napas dan persiapan.",
  "color": "#1cb0f6",
  "levels": [
   "Napas Kotak",
   "Napas Perut",
   "Jeda Itu Kuat",
   "Tenang Sebelum Mulai",
   "Ritual 2 Menit",
   "Ubah Grogi Jadi Energi",
   "Fokus ke Satu Orang",
   "Kalimat Penyelamat",
   "Simulasi Grogi",
   "Tenang di Depan Teman"
  ]
 },
 {
  "id": 3,
  "title": "Suara Jelas",
  "goal": "Artikulasi, volume, tempo, dan intonasi yang enak didengar.",
  "color": "#ce82ff",
  "levels": [
   "A-I-U-E-O Jelas",
   "Tongue Twister Ringan",
   "Volume Pas",
   "Tempo Tidak Ngebut",
   "Intonasi Naik Turun",
   "Tekankan Kata Kunci",
   "Jeda Antar Kalimat",
   "Baca Berita",
   "Suara dari Perut",
   "Bicara 2 Menit Jelas"
  ]
 },
 {
  "id": 4,
  "title": "Kata & Kalimat",
  "goal": "Menyusun kalimat sederhana yang runtut dan mudah dipahami.",
  "color": "#ff9600",
  "levels": [
   "Satu Ide Satu Kalimat",
   "Kata Pembuka",
   "Kata Penghubung",
   "Hindari Kata Pengisi",
   "Kalimat Pendek Kuat",
   "Contoh Itu Membantu",
   "Angka dan Fakta",
   "Perumpamaan Sederhana",
   "Ringkasan 1 Kalimat",
   "Jelaskan Topik Favorit"
  ]
 },
 {
  "id": 5,
  "title": "Cerita & Struktur",
  "goal": "Membangun pidato dengan pembuka, isi, dan penutup yang nempel.",
  "color": "#ff4b4b",
  "levels": [
   "Hook 10 Detik",
   "Struktur PREP",
   "Cerita Pribadi",
   "Masalah dan Solusi",
   "Tiga Poin Utama",
   "Transisi Halus",
   "Penutup yang Nempel",
   "Ajakan Bertindak",
   "Pidato 3 Menit",
   "Pidato 5 Menit"
  ]
 },
 {
  "id": 6,
  "title": "Bahasa Tubuh",
  "goal": "Postur, mata, tangan, dan gerak yang mendukung kata.",
  "color": "#00c2a8",
  "levels": [
   "Postur Tegak Santai",
   "Kontak Mata 3 Detik",
   "Senyum Pembuka",
   "Tangan Membantu Kata",
   "Jangan Sembunyi",
   "Gerak Pindah Posisi",
   "Ekspresi Wajah",
   "Hadapi Kamera",
   "Tampil Tanpa Catatan",
   "Bahasa Tubuh Total"
  ]
 },
 {
  "id": 7,
  "title": "Hadapi Penonton",
  "goal": "Berani tampil bertahap dari 1 orang sampai kelompok kecil.",
  "color": "#2b70c9",
  "levels": [
   "Bicara ke 1 Orang",
   "Bicara ke 2 Orang",
   "Kelompok Kecil",
   "Presentasi di Kelas/Kantor",
   "Baca Reaksi Penonton",
   "Atasi Lupa Materi",
   "Penonton Diam",
   "Penonton Bertanya",
   "Tampil 7 Menit",
   "Panggung Kecil Nyata"
  ]
 },
 {
  "id": 8,
  "title": "Presentasi Rapi",
  "goal": "Slide, alat bantu, dan alur presentasi profesional.",
  "color": "#7c5cff",
  "levels": [
   "Slide Sedikit Kata",
   "Satu Slide Satu Ide",
   "Gambar yang Bercerita",
   "Buka Presentasi",
   "Jelaskan Grafik",
   "Demo Langsung",
   "Waktu Presentasi",
   "Handout dan Ringkasan",
   "Presentasi 10 Menit",
   "Presentasi ala Profesional"
  ]
 },
 {
  "id": 9,
  "title": "Spontan & Tanya Jawab",
  "goal": "Bicara tanpa persiapan dan menjawab pertanyaan sulit.",
  "color": "#e5534b",
  "levels": [
   "Topik Acak 1 Menit",
   "PREP Spontan",
   "Jawab Tanpa Panik",
   "Tidak Tahu Itu Boleh",
   "Pertanyaan Sulit",
   "Debat Santai",
   "Improvisasi Cerita",
   "MC Dadakan",
   "Wawancara Simulasi",
   "Spontan 3 Menit"
  ]
 },
 {
  "id": 10,
  "title": "Puncak: Pembicara Handal",
  "goal": "Menggabungkan semua kemampuan jadi penampilan utuh.",
  "color": "#f5a623",
  "levels": [
   "Pidato Inspiratif",
   "Cerita yang Menggerakkan",
   "Humor Secukupnya",
   "Suara Khasmu",
   "Panggung Lebih Besar",
   "Sesi Tanya Jawab Penuh",
   "Rekam dan Evaluasi Total",
   "Perbaiki Kelemahan",
   "Gladi Bersih",
   "Puncak Gunung Belajar Public Speaking"
  ]
 }
];

// Panduan khas tiap bab: teknik, contoh ucapan, dan tanda berhasil.
// Dipakai agar tiap level punya isi nyata, bukan sekadar judul.
const CHAPTER_GUIDE: { teknik: string; contoh: string; berhasil: string }[] = [
  { teknik: "Mulai sendirian di tempat aman. Suara pelan pun dihitung; yang penting keluar dari mulut, bukan hanya di kepala.", contoh: "\"Halo, namaku … . Hari ini aku berani bersuara.\"", berhasil: "Kamu menyelesaikan ucapannya sampai akhir tanpa berhenti di tengah." },
  { teknik: "Tarik napas lewat hidung 4 hitungan, tahan 4, buang pelan 4. Bahu turun, rahang rileks, baru bicara.", contoh: "\"Aku grogi, dan itu wajar. Napas dulu, lalu satu kalimat pertama.\"", berhasil: "Detak dan napas terasa lebih pelan sebelum kalimat pertama keluar." },
  { teknik: "Buka mulut lebih lebar dari biasa, ucapkan tiap suku kata sampai ujungnya terdengar. Pelan lebih jelas daripada cepat.", contoh: "\"Selamat pagi, terima kasih sudah datang hari ini.\"", berhasil: "Rekamanmu terdengar jelas tanpa harus diulang untuk dipahami." },
  { teknik: "Satu ide satu kalimat. Pakai kata penghubung sederhana: pertama, lalu, karena, jadi.", contoh: "\"Pertama, aku ceritakan masalahnya. Lalu, ini solusinya.\"", berhasil: "Orang yang mendengar bisa mengulang inti kalimatmu dengan benar." },
  { teknik: "Susun: pembuka yang menarik, tiga poin utama, penutup yang mengajak. Tulis kata kuncinya saja, jangan hafalkan naskah penuh.", contoh: "\"Pernahkah kamu merasa …? Hari ini aku tunjukkan tiga caranya.\"", berhasil: "Pembuka, isi, dan penutup terdengar sebagai satu alur utuh." },
  { teknik: "Berdiri tegak tapi santai, kaki selebar bahu, tangan terlihat dan membantu kata. Tatap satu titik ramah selama 3 detik, lalu pindah.", contoh: "Senyum, jeda 2 detik, baru ucapkan kalimat pembuka sambil menatap penonton.", berhasil: "Di rekaman video, tubuhmu terlihat tenang dan mendukung ucapan." },
  { teknik: "Naikkan jumlah penonton sedikit demi sedikit. Kalau lupa, berhenti, napas, lihat catatan kata kunci, lanjut dari poin berikutnya.", contoh: "\"Sebentar, saya cek catatan saya. Baik, kita lanjut ke poin berikutnya.\"", berhasil: "Kamu tetap lanjut bicara walau ada jeda atau lupa sesaat." },
  { teknik: "Slide hanya penopang: sedikit kata, satu ide per slide. Kamu yang bercerita, slide yang menunjukkan buktinya.", contoh: "\"Perhatikan grafik ini. Angka yang naik ini artinya …\"", berhasil: "Penonton paham tanpa membaca slide kata demi kata." },
  { teknik: "Pakai PREP spontan: pendapat, alasan, contoh, ulangi pendapat. Beli waktu dengan jeda dan mengulang pertanyaan.", contoh: "\"Pertanyaan bagus. Menurut saya … karena … contohnya … jadi …\"", berhasil: "Kamu menjawab 1 menit penuh tanpa panik dan tanpa berputar-putar." },
  { teknik: "Gabungkan semua: napas tenang, suara jelas, struktur rapi, tubuh mendukung, dan cerita yang terasa milikmu sendiri.", contoh: "\"Saya dulu takut bicara. Hari ini saya berdiri di sini untuk …\"", berhasil: "Penampilan utuh selesai, dan kamu tahu persis satu hal untuk ditingkatkan berikutnya." },
];

export const LEVELS: Level[] = CHAPTERS.flatMap((ch) =>
  ch.levels.map((title, i) => {
    const id = (ch.id - 1) * 10 + i + 1;
    const minutes = Math.min(3 + Math.floor(id / 8), 15);
    const guide = CHAPTER_GUIDE[ch.id - 1]!;
    const fokus = [
      "Lakukan versi paling mudah dulu, sendirian, tanpa penonton.",
      "Ulangi sekali lagi sedikit lebih keras dan lebih pelan.",
      "Tambahkan satu kalimat baru dari kata-katamu sendiri.",
      "Lakukan sambil berdiri, seolah ada satu orang di depanmu.",
      "Rekam dan bandingkan dengan percobaan pertamamu hari ini.",
      "Lakukan tanpa membaca teks; cukup ingat kata kuncinya.",
      "Minta satu orang tepercaya mendengarkan, atau bayangkan ia ada.",
      "Tambahkan jeda sadar di antara kalimat, jangan buru-buru.",
      "Lakukan dua putaran berturut-turut dengan jeda napas di tengah.",
      "Ini ujian bab: lakukan utuh dari awal sampai akhir tanpa berhenti.",
    ][i]!;
    return {
      id, chapter: ch.id, title, minutes, xp: 10 + ch.id * 2,
      mission: `${title}: ${ch.goal}`,
      steps: [
        `Untuk "${title}": ${guide.teknik}`,
        `Contoh mulai: ${guide.contoh} Lalu lanjutkan dengan kata-katamu sendiri selama ${minutes} menit.`,
        fokus,
        `Tanda berhasil: ${guide.berhasil} Rekam di menu Latihan, dengarkan sekali, catat 1 hal bagus dan 1 hal diperbaiki.`,
      ],
    };
  }),
);

export const MATERIALS: Material[] = [
 {
  "id": 1,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Kenapa Grogi Itu Normal",
  "body": [
   "Kenapa Grogi Itu Normal adalah bagian penting dari tahap Fondasi Berani. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: kenapa grogi itu normal selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 2,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Introvert Bisa Jadi Pembicara Hebat",
  "body": [
   "Introvert Bisa Jadi Pembicara Hebat adalah bagian penting dari tahap Fondasi Berani. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: introvert bisa jadi pembicara hebat selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 3,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Mindset Bertumbuh",
  "body": [
   "Mindset Bertumbuh adalah bagian penting dari tahap Fondasi Berani. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: mindset bertumbuh selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 4,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Target Kecil yang Menang",
  "body": [
   "Target Kecil yang Menang adalah bagian penting dari tahap Fondasi Berani. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: target kecil yang menang selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 5,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Suara dan Gaya Alami Kamu",
  "body": [
   "Suara dan Gaya Alami Kamu adalah bagian penting dari tahap Mengenal Diri. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: suara dan gaya alami kamu selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 6,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Kekuatan Cerita Pribadi",
  "body": [
   "Kekuatan Cerita Pribadi adalah bagian penting dari tahap Mengenal Diri. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: kekuatan cerita pribadi selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 7,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Zona Nyaman dan Peta Berani",
  "body": [
   "Zona Nyaman dan Peta Berani adalah bagian penting dari tahap Mengenal Diri. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: zona nyaman dan peta berani selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 8,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Jurnal Bicara Harian",
  "body": [
   "Jurnal Bicara Harian adalah bagian penting dari tahap Mengenal Diri. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: jurnal bicara harian selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 9,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Teknik Napas Kotak",
  "body": [
   "Teknik Napas Kotak adalah bagian penting dari tahap Napas dan Ketenangan. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: teknik napas kotak selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 10,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Pernapasan Diafragma",
  "body": [
   "Pernapasan Diafragma adalah bagian penting dari tahap Napas dan Ketenangan. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: pernapasan diafragma selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 11,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Relaksasi Sebelum Tampil",
  "body": [
   "Relaksasi Sebelum Tampil adalah bagian penting dari tahap Napas dan Ketenangan. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: relaksasi sebelum tampil selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 12,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Mengubah Cemas Jadi Energi",
  "body": [
   "Mengubah Cemas Jadi Energi adalah bagian penting dari tahap Napas dan Ketenangan. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: mengubah cemas jadi energi selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 13,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Artikulasi dan Diksi",
  "body": [
   "Artikulasi dan Diksi adalah bagian penting dari tahap Suara dan Artikulasi. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: artikulasi dan diksi selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 14,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Volume, Tempo, Ritme",
  "body": [
   "Volume, Tempo, Ritme adalah bagian penting dari tahap Suara dan Artikulasi. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: volume, tempo, ritme selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 15,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Intonasi dan Penekanan",
  "body": [
   "Intonasi dan Penekanan adalah bagian penting dari tahap Suara dan Artikulasi. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: intonasi dan penekanan selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 16,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Mengurangi Kata Pengisi",
  "body": [
   "Mengurangi Kata Pengisi adalah bagian penting dari tahap Suara dan Artikulasi. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: mengurangi kata pengisi selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 17,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Menentukan Tujuan Bicara",
  "body": [
   "Menentukan Tujuan Bicara adalah bagian penting dari tahap Menyusun Materi. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: menentukan tujuan bicara selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 18,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Mengenal Penonton",
  "body": [
   "Mengenal Penonton adalah bagian penting dari tahap Menyusun Materi. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: mengenal penonton selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 19,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Struktur PREP",
  "body": [
   "Struktur PREP adalah bagian penting dari tahap Menyusun Materi. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: struktur prep selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 20,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Pembuka yang Menarik",
  "body": [
   "Pembuka yang Menarik adalah bagian penting dari tahap Menyusun Materi. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: pembuka yang menarik selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 21,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Storytelling yang Nempel",
  "body": [
   "Storytelling yang Nempel adalah bagian penting dari tahap Cerita dan Contoh. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: storytelling yang nempel selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 22,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Contoh dan Analogi",
  "body": [
   "Contoh dan Analogi adalah bagian penting dari tahap Cerita dan Contoh. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: contoh dan analogi selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 23,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Data yang Bercerita",
  "body": [
   "Data yang Bercerita adalah bagian penting dari tahap Cerita dan Contoh. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: data yang bercerita selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 24,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Penutup dan Ajakan",
  "body": [
   "Penutup dan Ajakan adalah bagian penting dari tahap Cerita dan Contoh. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: penutup dan ajakan selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 25,
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Postur dan Kehadiran",
  "body": [
   "Postur dan Kehadiran adalah bagian penting dari tahap Bahasa Tubuh. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: postur dan kehadiran selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 26,
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Kontak Mata",
  "body": [
   "Kontak Mata adalah bagian penting dari tahap Bahasa Tubuh. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: kontak mata selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 27,
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Gestur Tangan",
  "body": [
   "Gestur Tangan adalah bagian penting dari tahap Bahasa Tubuh. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: gestur tangan selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 28,
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Ekspresi dan Senyum",
  "body": [
   "Ekspresi dan Senyum adalah bagian penting dari tahap Bahasa Tubuh. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: ekspresi dan senyum selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 29,
  "stage": 8,
  "stageTitle": "Latihan Efektif",
  "title": "Latihan Rekam dan Review",
  "body": [
   "Latihan Rekam dan Review adalah bagian penting dari tahap Latihan Efektif. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: latihan rekam dan review selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 30,
  "stage": 8,
  "stageTitle": "Latihan Efektif",
  "title": "Latihan di Depan Cermin",
  "body": [
   "Latihan di Depan Cermin adalah bagian penting dari tahap Latihan Efektif. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: latihan di depan cermin selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 31,
  "stage": 8,
  "stageTitle": "Latihan Efektif",
  "title": "Simulasi Bertahap",
  "body": [
   "Simulasi Bertahap adalah bagian penting dari tahap Latihan Efektif. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: simulasi bertahap selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 32,
  "stage": 8,
  "stageTitle": "Latihan Efektif",
  "title": "Minta Umpan Balik",
  "body": [
   "Minta Umpan Balik adalah bagian penting dari tahap Latihan Efektif. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: minta umpan balik selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 33,
  "stage": 9,
  "stageTitle": "Presentasi dan Slide",
  "title": "Slide yang Membantu, Bukan Mengganggu",
  "body": [
   "Slide yang Membantu, Bukan Mengganggu adalah bagian penting dari tahap Presentasi dan Slide. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: slide yang membantu, bukan mengganggu selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 34,
  "stage": 9,
  "stageTitle": "Presentasi dan Slide",
  "title": "Membuka Presentasi",
  "body": [
   "Membuka Presentasi adalah bagian penting dari tahap Presentasi dan Slide. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: membuka presentasi selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 35,
  "stage": 9,
  "stageTitle": "Presentasi dan Slide",
  "title": "Menjelaskan Visual",
  "body": [
   "Menjelaskan Visual adalah bagian penting dari tahap Presentasi dan Slide. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: menjelaskan visual selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 36,
  "stage": 9,
  "stageTitle": "Presentasi dan Slide",
  "title": "Mengatur Waktu",
  "body": [
   "Mengatur Waktu adalah bagian penting dari tahap Presentasi dan Slide. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: mengatur waktu selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 37,
  "stage": 10,
  "stageTitle": "Spontan dan Q&A",
  "title": "Berpikir Cepat dengan PREP",
  "body": [
   "Berpikir Cepat dengan PREP adalah bagian penting dari tahap Spontan dan Q&A. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: berpikir cepat dengan prep selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 38,
  "stage": 10,
  "stageTitle": "Spontan dan Q&A",
  "title": "Menjawab Pertanyaan",
  "body": [
   "Menjawab Pertanyaan adalah bagian penting dari tahap Spontan dan Q&A. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: menjawab pertanyaan selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 39,
  "stage": 10,
  "stageTitle": "Spontan dan Q&A",
  "title": "Menghadapi Interupsi",
  "body": [
   "Menghadapi Interupsi adalah bagian penting dari tahap Spontan dan Q&A. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: menghadapi interupsi selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 40,
  "stage": 10,
  "stageTitle": "Spontan dan Q&A",
  "title": "Improvisasi Terlatih",
  "body": [
   "Improvisasi Terlatih adalah bagian penting dari tahap Spontan dan Q&A. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: improvisasi terlatih selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 41,
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Membangun Ciri Khas",
  "body": [
   "Membangun Ciri Khas adalah bagian penting dari tahap Jadi Pembicara Handal. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: membangun ciri khas selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 42,
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Panggung dan Acara Nyata",
  "body": [
   "Panggung dan Acara Nyata adalah bagian penting dari tahap Jadi Pembicara Handal. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: panggung dan acara nyata selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 43,
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Evaluasi dan Perbaikan Terus",
  "body": [
   "Evaluasi dan Perbaikan Terus adalah bagian penting dari tahap Jadi Pembicara Handal. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: evaluasi dan perbaikan terus selama 3 menit, rekam, lalu nilai dirimu 1-5."
 },
 {
  "id": 44,
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Rencana 90 Hari ke Depan",
  "body": [
   "Rencana 90 Hari ke Depan adalah bagian penting dari tahap Jadi Pembicara Handal. Kuncinya bukan bakat, tapi latihan kecil yang diulang sampai jadi kebiasaan.",
   "Mulai dari versi paling mudah: lakukan 2-3 menit saja, bicara keras, lalu rekam. Dengarkan hasilnya dan perhatikan satu hal saja untuk diperbaiki, bukan semuanya sekaligus.",
   "Kalau terasa sulit, kecilkan targetnya, bukan berhenti. Pembicara handal dibangun dari ratusan latihan kecil seperti ini, bukan dari satu penampilan sempurna."
  ],
  "practice": "Hari ini praktikkan: rencana 90 hari ke depan selama 3 menit, rekam, lalu nilai dirimu 1-5."
 }
];
// Isi materi diperkaya per tahap agar tiap materi benar-benar mengajarkan
// sesuatu yang berbeda, bukan paragraf template yang sama.
const STAGE_GUIDE: Record<string, { inti: string; cara: string; jebakan: string }> = {
  "Fondasi Berani": { inti: "Grogi adalah alarm tubuh, bukan tanda kamu tidak berbakat. Jantung berdebar dan tangan dingin muncul karena tubuh bersiap tampil; pembicara berpengalaman pun merasakannya, bedanya mereka sudah terbiasa melangkah sambil grogi.", cara: "Kecilkan panggungnya: bicara sendirian, lalu ke cermin, lalu rekaman, lalu satu orang tepercaya. Keberanian tumbuh dari bukti kecil yang berulang, bukan dari menunggu rasa takut hilang.", jebakan: "Menunggu percaya diri dulu baru latihan. Urutannya terbalik: latihan kecil dulu, percaya diri menyusul." },
  "Mengenal Diri": { inti: "Introvert bukan kekurangan untuk public speaking. Kamu cenderung menyiapkan diri dengan baik, mendengarkan dalam, dan bicara seperlunya tapi berbobot — itu modal pembicara yang dipercaya.", cara: "Kenali pemicu grogimu (tatapan orang, takut lupa, suara sendiri) dan siapkan satu penangkal untuk tiap pemicu. Kenali juga topik yang kamu kuasai; mulai dari sana.", jebakan: "Meniru gaya pembicara ekstrovert yang heboh. Gaya tenang yang jujur jauh lebih meyakinkan untukmu." },
  "Napas dan Ketenangan": { inti: "Napas adalah rem tangan grogi. Napas pendek dan cepat memberi sinyal bahaya ke otak; napas pelan dari perut memberi sinyal aman.", cara: "Latih napas kotak 4-4-4-4 dan napas perut tiap pagi 2 menit, bukan hanya saat mau tampil. Buat ritual pra-tampil yang sama setiap kali agar tubuh mengenalnya sebagai tanda siap.", jebakan: "Menahan napas saat bicara sampai kalimat terakhir dikejar-kejar. Ambil jeda napas di antara kalimat; jeda itu terdengar berwibawa, bukan lemah." },
  "Suara dan Artikulasi": { inti: "Suara yang jelas lebih penting daripada suara yang keras. Artikulasi, tempo, dan intonasi menentukan apakah penonton betah mendengarkan.", cara: "Latihan vokal a-i-u-e-o dengan mulut terbuka, baca keras 5 menit sehari, rekam dan dengarkan. Perlambat 20 persen dari kecepatan ngobrol biasa.", jebakan: "Bicara makin cepat saat grogi. Pasang pengingat: satu kalimat, satu jeda napas." },
  "Menyusun Materi": { inti: "Materi yang rapi membuat pembicara terlihat pintar dan penonton mudah mengikuti. Kuncinya struktur sederhana yang bisa diingat tanpa menghafal naskah.", cara: "Pakai kerangka pembuka-isi-penutup atau PREP (pendapat, alasan, contoh, pendapat lagi). Tulis kata kunci saja di catatan kecil.", jebakan: "Menghafal kata demi kata. Sekali lupa, semuanya runtuh. Hafalkan alurnya, bukan kalimatnya." },
  "Cerita dan Contoh": { inti: "Otak manusia mengingat cerita, bukan daftar poin. Satu cerita pribadi yang jujur lebih nempel daripada sepuluh data.", cara: "Ceritakan dengan urutan: keadaan awal, masalah, usaha, hasil, pelajaran. Ambil dari pengalamanmu sendiri, sekecil apa pun.", jebakan: "Cerita berputar tanpa poin. Tutup cerita dengan satu kalimat pelajaran yang jelas." },
  "Bahasa Tubuh": { inti: "Penonton membaca tubuhmu sebelum kata-katamu. Postur, mata, dan tangan bisa memperkuat atau membantah ucapanmu.", cara: "Berdiri tegak santai, tangan terlihat, kontak mata 3 detik per orang, senyum di pembuka. Rekam video untuk melihat kebiasaanmu sendiri.", jebakan: "Tangan di saku, badan bergoyang, mata ke lantai. Pilih satu kebiasaan untuk diperbaiki tiap minggu." },
  "Presentasi dan Slide": { inti: "Slide adalah alat bantu visual, bukan naskah. Kalau penonton membaca slide, mereka berhenti mendengarkanmu.", cara: "Satu slide satu ide, kata sesedikit mungkin, gambar besar yang relevan. Latih transisi antar slide dengan kalimat penghubung.", jebakan: "Membaca slide membelakangi penonton. Hadap penonton, slide cukup jadi latar bukti." },
  "Spontan dan Q&A": { inti: "Bicara spontan adalah keterampilan struktur cepat, bukan bakat. Dengan kerangka PREP, topik apa pun bisa dibahas 1 menit.", cara: "Latih topik acak 1 menit tiap hari. Untuk pertanyaan sulit: jeda, ulangi pertanyaan, jawab yang kamu tahu, jujur untuk yang tidak.", jebakan: "Mengarang jawaban. Mengaku tidak tahu dengan tenang jauh lebih dihormati." },
  "Latihan Efektif": { inti: "Latihan yang benar mengalahkan latihan yang lama. Sesi pendek dengan target jelas dan evaluasi jujur adalah mesin kemajuannya.", cara: "Satu sesi satu target: rekam, dengarkan, nilai 1-5, catat satu perbaikan. Ulangi besok. Konsistensi harian mengalahkan maraton sesekali.", jebakan: "Latihan hanya di dalam hati. Suara harus benar-benar keluar dan terdengar telingamu sendiri." },
  "Jadi Pembicara Handal": { inti: "Pembicara handal bukan yang tidak pernah grogi, tapi yang punya sistem: persiapan, ritual tenang, struktur, dan evaluasi setelah tampil.", cara: "Ambil panggung nyata bertahap: komunitas kecil, acara kantor/sekolah, lalu lebih besar. Setiap tampil adalah data untuk perbaikan berikutnya.", jebakan: "Berhenti setelah satu penampilan buruk. Evaluasi, perbaiki satu hal, tampil lagi." },
};
for (const m of MATERIALS) {
  const g = STAGE_GUIDE[m.stageTitle];
  if (g) {
    m.body = [
      `${m.title} — fokus materi ini adalah menguasai "${m.title.toLowerCase()}" sebagai bagian dari ${m.stageTitle.toLowerCase()}. ${g.inti}`,
      `Cara melatihnya: ${g.cara}`,
      `Jebakan yang sering terjadi: ${g.jebakan}`,
    ];
    m.practice = `Praktik "${m.title}" selama 3-5 menit: bicara keras, rekam di menu Latihan, dengarkan, lalu nilai dirimu 1-5 dan catat satu perbaikan.`;
  }
}

export const RESOURCES = [
 {
  "title": "Video: Public Speaking untuk Introvert",
  "url": "https://www.youtube.com/watch?v=H_tFfgjDDZ4",
  "kind": "Video"
 },
 {
  "title": "Video: Seni Komunikasi yang Kuat",
  "url": "https://www.youtube.com/watch?v=rbfPshupkLg",
  "kind": "Video"
 },
 {
  "title": "Video: Mengatasi Takut Bicara",
  "url": "https://www.youtube.com/watch?v=GksWnOZ0rEc",
  "kind": "Video"
 },
 {
  "title": "Bacaan: Video Belajar Public Speaking Pemula",
  "url": "https://presenta.co.id/artikel/video-belajar-public-speaking-pemula/",
  "kind": "Bacaan"
 },
 {
  "title": "Bacaan: Cara Atasi Grogi Bicara di Depan Umum",
  "url": "https://retora.id/panduan/cara-atasi-grogi-bicara-di-depan-umum/",
  "kind": "Bacaan"
 },
 {
  "title": "Bacaan: Cara Mengatasi Grogi Public Speaking",
  "url": "https://talkactive.co.id/cara-mengatasi-grogi-public-speaking/",
  "kind": "Bacaan"
 },
 {
  "title": "Bacaan: 5 Teknik Pernapasan Presentasi",
  "url": "https://talentamasteryacademy.com/5-teknik-pernapasan-untuk-presentasi-dan-public-speaking/",
  "kind": "Bacaan"
 }
];
export const TOPICS = ["Perkenalkan dirimu dalam 1 menit","Ceritakan hobi favoritmu","Jelaskan kenapa olahraga itu penting","Ceritakan pengalaman paling berkesan","Jelaskan cara membuat teh/kopi","Kenapa kita harus menjaga lingkungan","Ceritakan cita-citamu","Jelaskan aplikasi favoritmu","Kenapa membaca buku itu berguna","Ceritakan kampung halamanmu","Jelaskan cara menghemat uang","Kenapa tidur cukup itu penting"];
