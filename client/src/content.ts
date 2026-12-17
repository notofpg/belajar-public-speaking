import { MORE_LESSONS } from "./content-more";

// Kurikulum public speaking — konten asli yang ditulis untuk aplikasi ini.
// Enam tahap, dari nol sampai siap tampil. Setiap pelajaran: penjelasan,
// contoh kurang tepat vs lebih baik, dan satu latihan kecil.

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  intro: string;
  points: string[];
  wrong: string;
  better: string;
  practice: string;
}

export interface Stage {
  id: string;
  title: string;
  subtitle: string;
  lessons: Lesson[];
}

export const STAGES: Stage[] = [
  {
    id: "tahap-1",
    title: "Berani Mulai",
    subtitle: "Mengatasi grogi dan rasa takut bicara",
    lessons: [
      {
        id: "1-1",
        title: "Kenapa Kita Grogi? Itu Normal",
        minutes: 4,
        intro:
          "Jantung berdebar, tangan dingin, perut mulas sebelum bicara di depan orang — itu bukan tanda kamu tidak berbakat. Itu reaksi alami tubuh yang sedang menyiapkan energi. Bahkan pembicara profesional pun merasakannya; bedanya, mereka sudah terbiasa dan tahu cara mengelolanya. Grogi tidak perlu dihilangkan, cukup dijinakkan.",
        points: [
          "Grogi adalah energi. Energi yang sama bisa membuat suaramu lebih hidup kalau disalurkan, bukan dilawan.",
          "Penonton tidak melihat grogimu sebesar yang kamu rasakan. Gemetar kecil hampir tidak pernah disadari orang lain.",
          "Semakin sering kamu tampil, semakin kecil groginya. Tidak ada jalan pintas selain jam terbang.",
          "Fokuskan pikiran ke penonton: 'apa yang bisa kubantu untuk mereka', bukan 'bagaimana penampilanku'.",
        ],
        wrong: "“Maaf ya, saya grogi banget nih, maklum baru pertama kali…”",
        better: "“Senang sekali bisa berbagi dengan Bapak Ibu semua hari ini.”",
        practice:
          "Berdiri tegak, tarik napas 4 hitungan, tahan 4, buang 6. Ulangi 3 kali. Lalu ucapkan satu kalimat pembuka dengan suara lantang, seolah di depan 20 orang.",
      },
      {
        id: "1-2",
        title: "Pernapasan: Bahan Bakar Suara",
        minutes: 5,
        intro:
          "Suara yang habis di tengah kalimat, bicara terburu-buru, dan napas tersengal hampir selalu berawal dari napas yang pendek. Pembicara yang baik bernapas dari perut (diafragma), bukan dari dada. Napas perut membuat suara lebih stabil, lebih keras tanpa berteriak, dan pikiran lebih tenang.",
        points: [
          "Letakkan tangan di perut. Saat menarik napas, perut mengembang; saat membuang, perut mengempis. Bahu tidak ikut naik.",
          "Buang napas lebih panjang dari menarik napas — itu yang menenangkan detak jantung.",
          "Ambil napas di jeda antar kalimat, bukan di tengah kalimat.",
          "Sebelum tampil, lakukan 5 napas perut pelan. Jangan napas cepat-cepat, bisa pusing.",
        ],
        wrong: "Bicara satu kalimat panjang tanpa jeda sampai napas habis dan suara menciut di ujung.",
        better: "Bicara per kalimat pendek. Di setiap titik, berhenti sebentar dan ambil napas dari perut.",
        practice:
          "Latihan 'lilin': bayangkan ada lilin 30 cm di depanmu. Buang napas pelan dan rata seolah meniup api agar bergoyang tapi tidak padam, selama mungkin. Ulangi 5 kali.",
      },
      {
        id: "1-3",
        title: "Postur dan Bahasa Tubuh Dasar",
        minutes: 5,
        intro:
          "Sebelum kamu mengucapkan satu kata pun, penonton sudah menilai dari caramu berdiri. Postur yang tegak dan terbuka memberi kesan percaya diri — dan anehnya, berdiri tegak juga membuatmu benar-benar merasa lebih berani. Bahasa tubuh bukan hiasan; ia adalah separuh dari pesanmu.",
        points: [
          "Berdiri dengan dua kaki selebar bahu, berat badan merata. Jangan bertumpu pada satu kaki atau bergoyang-goyang.",
          "Dada terbuka, bahu rileks ke bawah, dagu sejajar lantai — tidak menunduk, tidak mendongak.",
          "Tangan jangan disembunyikan di saku atau dilipat di dada. Biarkan lepas di samping, siap bergerak mengikuti kata-katamu.",
          "Senyum sebelum mulai bicara. Tiga detik senyuman dan sapuan pandangan ke penonton mengubah suasana ruangan.",
        ],
        wrong: "Berdiri membungkuk, tangan di saku, mata menatap lantai sambil berkata “selamat pagi”.",
        better: "Berdiri tegak, tersenyum, menyapu pandangan ke seluruh ruangan, baru menyapa dengan lantang.",
        practice:
          "Berlatih di depan cermin: berdiri tegak 30 detik tanpa bergerak, lalu ucapkan salam pembuka. Perhatikan tanganmu — biarkan lepas, jangan masuk saku.",
      },
    ],
  },
  {
    id: "tahap-2",
    title: "Suara yang Jelas",
    subtitle: "Artikulasi, volume, tempo, dan intonasi",
    lessons: [
      {
        id: "2-1",
        title: "Artikulasi: Ucapkan Setiap Kata dengan Jelas",
        minutes: 5,
        intro:
          "Banyak pembicara sebenarnya punya materi bagus, tapi penonton gagal menangkapnya karena kata-kata ditelan: 'sebenarnya' jadi 'sebnernya', ujung kalimat hilang. Artikulasi adalah soal menggerakkan bibir, lidah, dan rahang dengan sungguh-sungguh. Kabar baiknya: ini keterampilan otot, bisa dilatih seperti olahraga.",
        points: [
          "Buka mulut lebih lebar dari kebiasaan bicara sehari-hari, terutama pada vokal a, e, o.",
          "Ucapkan akhiran kata sampai tuntas: 'penting' bukan 'penteng', 'dapat' bukan 'dapet'.",
          "Latihan pembelit lidah 5 menit sehari melatih kelincahan lidah dan bibir — ada di menu Latihan, bagian Pemanasan.",
          "Rekam suaramu dan dengarkan. Kata yang menurutmu jelas belum tentu jelas bagi pendengar.",
        ],
        wrong: "“Jadi sebnernya yang pengen saya sampein tuh kurang lebih begitulah…”",
        better: "“Jadi, yang ingin saya sampaikan ada tiga hal penting.”",
        practice:
          "Baca satu paragraf apa saja dengan tempo separuh lebih lambat, gerakkan bibir secara berlebihan seperti sedang mengeja untuk orang yang membaca gerak bibir. 2 menit saja.",
      },
      {
        id: "2-2",
        title: "Volume dan Proyeksi Suara",
        minutes: 4,
        intro:
          "Volume bukan berteriak. Suara yang sampai ke barisan belakang lahir dari napas perut dan niat 'berbicara kepada orang paling jauh'. Kalau penonton harus mencondongkan badan untuk mendengar, mereka akan berhenti mendengarkan dalam lima menit.",
        points: [
          "Arahkan suara ke penonton paling belakang, bukan ke lantai atau ke orang terdekat.",
          "Naikkan volume di kata-kata penting, turunkan di bagian yang akrab atau serius — variasi membuat orang terjaga.",
          "Kalau pakai mikrofon: jarak mulut ke mikrofon sekitar satu kepal tangan, dan jangan menjauh saat menoleh.",
          "Tes sederhana: kalau ruangan sebelah masih samar mendengar suaramu, volume-mu cukup untuk ruangan ini.",
        ],
        wrong: "Bicara dengan volume yang sama dari awal sampai akhir, seperti membaca pengumuman.",
        better: "Kalimat pembuka lantang, cerita dengan volume sedang, kalimat kunci kembali lantang.",
        practice:
          "Ucapkan 'Selamat pagi, semuanya!' tiga kali: ke tembok dekat, ke ujung ruangan, dan bayangkan ke ujung lapangan. Rasakan napas perut bekerja lebih keras di yang ketiga.",
      },
      {
        id: "2-3",
        title: "Tempo dan Jeda: Jangan Ngebut",
        minutes: 5,
        intro:
          "Grogi membuat hampir semua pemula bicara terlalu cepat — otak ingin segera selesai. Padahal penonton butuh waktu mencerna. Senjata rahasia pembicara hebat bukanlah kata-kata indah, melainkan jeda: berhenti 2–3 detik setelah kalimat penting. Jeda terasa sangat lama bagimu, tapi bagi penonton itu justru momen paling berkesan.",
        points: [
          "Patokan aman: bicara sedikit lebih lambat dari obrolan biasa, sekitar 120–150 kata per menit.",
          "Berhenti penuh di setiap titik. Hitung 'satu, dua' dalam hati sebelum lanjut.",
          "Setelah menyampaikan angka, nama, atau kalimat kunci — jeda. Biarkan meresap.",
          "Ganti kata pengisi 'eee…', 'anu…', 'jadi…' dengan diam. Diam selalu terdengar lebih pintar daripada 'eee'.",
        ],
        wrong: "“Jadi intinya kita harus mulai sekarang karena kalau tidak nanti terlambat dan semuanya akan kacau pokoknya harus cepat.”",
        better: "“Intinya satu: kita harus mulai sekarang. (jeda) Karena kalau terlambat, semuanya akan jauh lebih sulit.”",
        practice:
          "Di menu Latihan, ambil topik acak dan bicara 1 menit. Setiap ingin berkata 'eee', berhenti dan diam saja. Di akhir sesi, catat berapa kali kata pengisi keluar.",
      },
      {
        id: "2-4",
        title: "Intonasi: Biar Tidak Monoton",
        minutes: 5,
        intro:
          "Suara yang datar seperti robot adalah penyebab utama penonton mengantuk, sebagus apa pun materinya. Intonasi adalah naik-turunnya nada suara. Prinsipnya sederhana: suaramu harus mengikuti rasa dari kata-katamu — antusias terdengar antusias, serius terdengar serius.",
        points: [
          "Naikkan nada di kata yang paling penting dalam kalimat: 'Ini kabar yang SANGAT baik.'",
          "Kalimat tanya diakhiri nada naik; kalimat pernyataan diakhiri nada turun dan mantap.",
          "Turunkan nada dan pelankan suara saat menyampaikan hal serius — penonton otomatis ikut hening.",
          "Hindari pola 'nada membaca': naik di awal, datar di tengah, turun di akhir, berulang-ulang.",
        ],
        wrong: "Membaca seluruh naskah dengan nada yang sama, mata tidak lepas dari kertas.",
        better: "Menguasai isi naskah, menatap penonton, dan membiarkan suara naik-turun mengikuti isi cerita.",
        practice:
          "Ucapkan kalimat 'Saya tidak percaya ini terjadi' dengan empat rasa berbeda: senang, marah, sedih, terkejut. Rasakan bagaimana nada mengubah arti.",
      },
    ],
  },
  {
    id: "tahap-3",
    title: "Menyusun Materi",
    subtitle: "Struktur pembuka, isi, dan penutup yang nempel di ingatan",
    lessons: [
      {
        id: "3-1",
        title: "Struktur Dasar: Pembuka – Isi – Penutup",
        minutes: 5,
        intro:
          "Pidato yang enak didengar selalu punya kerangka yang jelas, sesederhana apa pun temanya. Rumusnya klasik: sampaikan apa yang akan kamu sampaikan (pembuka), sampaikan isinya (isi), lalu sampaikan kembali apa yang sudah kamu sampaikan (penutup). Pengulangan yang rapi membuat pesan menempel.",
        points: [
          "Pembuka: tangkap perhatian, perkenalkan diri seperlunya, sebutkan gambaran isi ('hari ini ada tiga hal…').",
          "Isi: maksimal 3 poin utama. Lebih dari itu, penonton tidak akan mengingatnya. Setiap poin: pernyataan, contoh/bukti, simpulan kecil.",
          "Penutup: ringkas ketiga poin, lalu tutup dengan kalimat yang berkesan atau ajakan bertindak. Jangan membuka topik baru di penutup.",
          "Tulis kerangka di kartu kecil: cukup kata kunci, bukan naskah lengkap — supaya kamu bicara, bukan membaca.",
        ],
        wrong: "Mulai langsung ke isi tanpa pembuka, melompat-lompat antar topik, lalu berhenti dengan 'ya sudah, itu saja'.",
        better: "Pembuka yang jelas, tiga poin berurutan dengan penanda 'pertama… kedua… ketiga…', penutup yang merangkum dan mengajak.",
        practice:
          "Buka menu Latihan, bagian Naskah Saya, dan buat naskah pertamamu: topik bebas, isi pembuka 2 kalimat, isi 3 poin (satu kalimat tiap poin), penutup 2 kalimat.",
      },
      {
        id: "3-2",
        title: "Pembuka yang Menarik Perhatian",
        minutes: 5,
        intro:
          "Penonton memutuskan dalam 30 detik pertama apakah kamu layak didengarkan. Pembuka 'Assalamualaikum, perkenalkan nama saya…, saya akan presentasi tentang…' memang sopan, tapi tidak menangkap siapa-siapa. Ada empat pembuka yang hampir selalu berhasil: pertanyaan, cerita singkat, fakta mengejutkan, dan kutipan.",
        points: [
          "Pertanyaan: 'Siapa di sini yang pernah grogi bicara di depan kelas?' — penonton langsung terlibat.",
          "Cerita: 'Tiga tahun lalu, saya pernah pingsan sebelum presentasi…' — manusia tidak bisa menolak cerita.",
          "Fakta/angka: mulai dengan data yang membuat orang terkejut, lalu hubungkan ke topikmu.",
          "Setelah pembuka menarik, baru perkenalan diri dan gambaran isi. Urutannya: kait dulu, baru salam panjang.",
        ],
        wrong: "“Selamat pagi. Perkenalkan nama saya Budi dari divisi pemasaran. Pada kesempatan ini saya akan mempresentasikan laporan…”",
        better: "“Pernah tidak, merasa jantung mau copot lima menit sebelum presentasi? Saya pernah. Pagi ini saya bagikan cara mengatasinya.”",
        practice:
          "Ambil satu topik dan tulis tiga versi pembuka: satu pertanyaan, satu cerita, satu fakta. Pilih yang paling membuatmu sendiri penasaran.",
      },
      {
        id: "3-3",
        title: "Penutup yang Berkesan",
        minutes: 4,
        intro:
          "Penutup adalah hal terakhir yang didengar penonton — dan yang paling lama diingat. Penutup yang lemah ('sekian dari saya, terima kasih') membuang semua kerja kerasmu. Penutup yang kuat merangkum, menyentuh rasa, dan memberi penonton sesuatu untuk dilakukan.",
        points: [
          "Rangkum poin utama dalam satu-dua kalimat. Pengulangan terakhir ini yang dibawa pulang penonton.",
          "Akhiri dengan ajakan bertindak yang konkret: bukan 'semoga bermanfaat', tapi 'mulai besok, coba satu hal ini…'.",
          "Kalimat terakhir ucapkan dengan nada turun, mantap, lalu berhenti. Jangan menambahkan 'eee… ya begitu' setelahnya.",
          "Ucapkan terima kasih setelah kalimat penutup, singkat saja, lalu senyum dan beri jeda sebelum turun.",
        ],
        wrong: "“Ya… itu saja dari saya. Kalau ada yang kurang mohon maaf. Sekian, terima kasih.”",
        better: "“Mulai dari napas, suara, lalu struktur. Tiga hal itu saja dulu. Coba satu minggu ini — dan rasakan bedanya. Terima kasih.”",
        practice:
          "Tulis kalimat penutup untuk naskahmu di menu Latihan, bagian Naskah Saya: satu kalimat rangkuman + satu kalimat ajakan. Hafalkan kalimat ini di luar kepala.",
      },
    ],
  },
  {
    id: "tahap-4",
    title: "Terhubung dengan Penonton",
    subtitle: "Kontak mata, cerita, dan interaksi",
    lessons: [
      {
        id: "4-1",
        title: "Kontak Mata dan Gerakan Tangan",
        minutes: 5,
        intro:
          "Kontak mata adalah cara tercepat membangun kepercayaan. Penonton yang merasa 'dilihat' akan merasa diajak bicara, bukan diceramahi. Begitu juga tangan: gerakan yang selaras dengan kata-kata membuatmu terlihat yakin; gerakan yang gelisah mengalihkan perhatian dari pesanmu.",
        points: [
          "Tatap satu orang selama satu kalimat penuh, lalu pindah ke orang lain di sisi berbeda. Jangan menyapu terlalu cepat seperti kipas angin.",
          "Jangan bicara ke layar, ke naskah, atau ke langit-langit. Materi pendukung adalah alat bantumu, bukan penontonmu.",
          "Gunakan tangan untuk menekankan: menunjukkan angka dengan jari, membuka telapak tangan saat menjelaskan, mengepal saat menegaskan.",
          "Hindari gerakan pengganggu: memainkan pulpen, menggaruk, memegang wajah, atau bergoyang terus-menerus.",
        ],
        wrong: "Mata menatap slide dari awal sampai akhir sambil membacakan isinya kata per kata.",
        better: "Sesekali melirik slide, lalu kembali menatap penonton dan menjelaskan dengan kata-kata sendiri.",
        practice:
          "Latihan 'tiga titik': letakkan tiga benda di kiri, tengah, kanan ruangan. Sampaikan satu topik sambil menatap bergantian ketiga titik itu, satu kalimat per titik.",
      },
      {
        id: "4-2",
        title: "Bercerita: Senjata Paling Kuat",
        minutes: 6,
        intro:
          "Data membuat orang paham, cerita membuat orang ingat dan tergerak. Otak manusia dirancang untuk cerita: ada tokoh, ada masalah, ada perubahan. Setiap poin penting dalam materimu akan jauh lebih kuat bila dibungkus satu cerita singkat yang nyata.",
        points: [
          "Struktur cerita sederhana: keadaan awal → masalah/kesulitan → usaha → hasil/perubahan. Empat langkah, tidak perlu rumit.",
          "Pakai detail yang bisa dibayangkan: tempat, waktu, satu dialog pendek. 'Pagi itu di warung kopi…' lebih hidup daripada 'suatu hari…'.",
          "Cerita pribadi yang jujur — termasuk kegagalan — membuat penonton merasa dekat denganmu.",
          "Satu poin cukup satu cerita pendek (30–60 detik). Cerita yang terlalu panjang menenggelamkan pesan utamanya.",
        ],
        wrong: "Menyebut lima data dan statistik berturut-turut tanpa satu pun contoh nyata.",
        better: "Satu data penting, lalu satu cerita nyata yang membuktikannya, baru simpulan.",
        practice:
          "Ceritakan dengan suara keras satu pengalamanmu yang gagal lalu berhasil, maksimal 1 menit. Pakai struktur: awal → masalah → usaha → hasil.",
      },
      {
        id: "4-3",
        title: "Melibatkan Penonton",
        minutes: 5,
        intro:
          "Penonton yang pasif cepat bosan; penonton yang dilibatkan merasa memiliki acara itu. Keterlibatan tidak harus rumit — pertanyaan sederhana, angkat tangan, atau minta mereka mengulang satu kalimat kunci sudah mengubah suasana ruangan.",
        points: [
          "Ajukan pertanyaan yang mudah dijawab: angkat tangan, anggukan, atau jawaban satu kata serentak.",
          "Beri jeda setelah bertanya. Penonton butuh 3–5 detik untuk berpikir; jangan langsung dijawab sendiri.",
          "Sebut hal yang relevan dengan penonton: daerah mereka, pekerjaan mereka, masalah yang mereka hadapi.",
          "Akhiri bagian penting dengan memeriksa pemahaman: 'Sampai sini, ada yang mau ditanyakan?' — lalu benar-benar menunggu.",
        ],
        wrong: "Bicara 30 menit tanpa henti tanpa sekali pun menyapa atau bertanya kepada penonton.",
        better: "Setiap 5–7 menit ada momen interaksi: pertanyaan, contoh dari penonton, atau ajakan mengulang kalimat kunci.",
        practice:
          "Siapkan dua pertanyaan angkat-tangan untuk topik naskahmu, dan latih mengucapkannya dengan jeda 5 detik setelahnya (hitung dalam hati).",
      },
    ],
  },
  {
    id: "tahap-5",
    title: "Situasi Nyata",
    subtitle: "Impromptu, tanya jawab, dan berbagai acara",
    lessons: [
      {
        id: "5-1",
        title: "Bicara Dadakan (Impromptu) Tanpa Panik",
        minutes: 6,
        intro:
          "Diminta bicara tiba-tiba — sambutan mendadak, pendapat di rapat, perkenalan di acara — adalah momen yang paling ditakuti. Rahasianya: kamu tidak perlu spontan dari nol. Ada kerangka yang bisa dipakai untuk topik apa pun dalam hitungan detik: Pendapat, Alasan, Contoh, lalu tegaskan kembali pendapatmu.",
        points: [
          "Tarik napas dan ambil 3 detik sebelum menjawab. Jeda singkat terlihat tenang, bukan bingung.",
          "Sampaikan pendapatmu dulu, lalu alasan, beri satu contoh, tutup dengan mengulang pendapat.",
          "Kalau benar-benar kosong, beli waktu dengan jujur: 'Pertanyaan yang bagus. Menurut saya ada dua hal…' — kalimat itu sendiri sudah struktur.",
          "Lebih baik bicara 1 menit yang rapi daripada 5 menit yang berputar-putar. Berhenti saat sudah selesai.",
        ],
        wrong: "Panik, bicara memutar ke mana-mana, mengulang hal yang sama, dan berhenti tiba-tiba dengan 'ya begitu'.",
        better: "“Menurut saya latihan lebih penting dari bakat. (alasan) Karena bakat tanpa latihan berhenti di tempat. (contoh) Saya sendiri dulu gemetar… (tegas kembali) Jadi, latihanlah kuncinya.”",
        practice:
          "Di menu Latihan, acak topik dan bicara 1 menit dengan kerangka Pendapat–Alasan–Contoh–Penegasan. Ini latihan bicara dadakan terbaik — lakukan tiap hari.",
      },
      {
        id: "5-2",
        title: "Menjawab Pertanyaan dengan Tenang",
        minutes: 5,
        intro:
          "Sesi tanya jawab sering lebih menentukan kesan daripada presentasinya sendiri. Kuncinya bukan mengetahui semua jawaban, melainkan terlihat tenang dan jujur. Penonton memaafkan 'saya belum tahu' yang disampaikan dengan mantap, tapi tidak memaafkan jawaban ngawur yang disampaikan dengan panik.",
        points: [
          "Dengarkan pertanyaan sampai selesai, jangan memotong. Ulangi intinya singkat: 'Jadi pertanyaannya soal biaya, ya.'",
          "Jawab inti pertanyaannya dulu dalam 1–2 kalimat, baru penjelasan tambahan bila perlu.",
          "Tidak tahu? Katakan dengan tenang: 'Itu di luar yang saya kuasai, nanti saya carikan jawabannya.' Itu jawaban profesional.",
          "Pertanyaan menjebak atau menyerang: tetap sopan, jawab substansinya, jangan terpancing emosi.",
        ],
        wrong: "Memotong pertanyaan, menjawab panjang lebar ke topik lain, atau mengarang jawaban yang tidak diketahui.",
        better: "Mendengar, mengulang inti pertanyaan, menjawab singkat dan jelas, mengakui bila tidak tahu.",
        practice:
          "Minta teman atau keluarga melempar satu pertanyaan sulit tentang topikmu. Latih menjawab dengan pola: ulang inti → jawab inti → tambahan seperlunya.",
      },
      {
        id: "5-3",
        title: "Menyesuaikan Gaya dengan Acara",
        minutes: 5,
        intro:
          "Pembicara yang baik membaca ruangan. Sambutan pernikahan, presentasi kantor, ceramah, dan pidato kemerdekaan memakai 'baju' yang berbeda: bahasa, tempo, dan tingkat keformalan harus menyesuaikan acara, penonton, dan waktu yang diberikan.",
        points: [
          "Acara formal (upacara, resmi): bahasa baku, struktur rapi, humor sangat sedikit, tepat waktu.",
          "Acara santai (komunitas, keluarga): bahasa sehari-hari, cerita dan humor lebih banyak, interaksi bebas.",
          "Presentasi kerja: langsung ke inti, data dan usulan jelas, siapkan jawaban soal biaya dan waktu.",
          "Apa pun acaranya: datang lebih awal, cek tempat dan alat, dan hormati batas waktu. Terlambat selesai adalah kesalahan yang paling diingat panitia.",
        ],
        wrong: "Membawakan sambutan pernikahan dengan gaya presentasi laporan keuangan, lengkap dengan data dan grafik.",
        better: "Sambutan pernikahan: hangat, singkat, satu cerita manis tentang mempelai, doa, selesai dalam 3 menit.",
        practice:
          "Ambil topik yang sama dan bayangkan disampaikan di dua acara berbeda: rapat kantor dan arisan keluarga. Tulis perbedaan pembukanya.",
      },
    ],
  },
  {
    id: "tahap-6",
    title: "Siap Tampil",
    subtitle: "Persiapan akhir dan kebiasaan pembicara",
    lessons: [
      {
        id: "6-1",
        title: "Cara Berlatih yang Benar",
        minutes: 5,
        intro:
          "Membaca naskah berulang-ulang di dalam hati bukan latihan — itu menghafal. Public speaking adalah keterampilan badan: mulut, napas, dan keberanian hanya berkembang kalau kamu berlatih dengan suara keras, berdiri, dan (idealnya) direkam. Sepuluh menit latihan bersuara mengalahkan satu jam membaca.",
        points: [
          "Latihan selalu dengan suara keras dan posisi berdiri, seperti tampil sungguhan.",
          "Rekam video dengan HP. Menonton rekaman diri sendiri memang tidak nyaman, tapi itu guru tercepat: kamu langsung melihat semua kebiasaan burukmu.",
          "Latih per bagian: pembuka sampai lancar, lalu isi, lalu penutup. Jangan selalu dari awal.",
          "Jadwalkan latihan singkat tapi sering — 10 menit setiap hari jauh lebih baik daripada 2 jam sekali seminggu.",
        ],
        wrong: "Menghafal naskah kata per kata semalaman, lalu panik di panggung karena satu kalimat lupa dan semuanya buyar.",
        better: "Menguasai kerangka dan kata kunci, berlatih bersuara beberapa kali, sehingga lupa satu kalimat pun bisa lanjut dengan kata-kata sendiri.",
        practice:
          "Rekam video latihanmu hari ini — cukup pembuka naskahmu, 1 menit. Tonton sekali, catat satu hal yang mau diperbaiki di Jurnal Latihan.",
      },
      {
        id: "6-2",
        title: "Daftar Cek Sebelum Tampil",
        minutes: 4,
        intro:
          "Pembicara berpengalaman tidak mengandalkan ingatan di hari tampil — mereka memakai daftar periksa. Sebagian besar kegagalan tampil bukan soal kemampuan, tapi soal persiapan kecil yang terlewat: materi belum siap, alat tidak dicek, datang terburu-buru. Aplikasi ini menyediakan daftar cek siap pakai di menu Latihan → Bantuan Saat Grogi; centang satu per satu sebelum kamu tampil.",
        points: [
          "Sehari sebelumnya: naskah/kerangka selesai, pakaian disiapkan, lokasi dan jam acara dikonfirmasi.",
          "Dua jam sebelumnya: makan secukupnya (jangan kekenyangan, jangan kosong), kurangi kopi bila membuat jantung berdebar.",
          "Tiba di lokasi: cek mikrofon dan alat tampil, kenali panggung/ruangan, ke toilet, lakukan 5 napas perut.",
          "Lima menit sebelumnya: baca sekali lagi kalimat pembuka dan penutupmu. Dua kalimat itu yang paling menentukan.",
        ],
        wrong: "Datang mepet waktu, belum pernah mencoba mikrofon, baru menyusun materi di perjalanan.",
        better: "Datang lebih awal, semua sudah dicek, tinggal pemanasan napas dan menunggu giliran dengan tenang.",
        practice: "Buka daftar cek di menu Latihan → Bantuan Saat Grogi dan biasakan mencentangnya setiap akan tampil — termasuk untuk latihan besar.",
      },
      {
        id: "6-3",
        title: "Setelah Tampil: Evaluasi dan Terus Naik Level",
        minutes: 4,
        intro:
          "Pembicara hebat tidak lahir dari satu penampilan, tapi dari kebiasaan menilai penampilan sendiri dengan jujur lalu memperbaikinya satu per satu. Setiap selesai tampil — sekecil apa pun, termasuk latihan di aplikasi ini — luangkan dua menit untuk evaluasi. Itulah yang mengubah pengalaman menjadi kemampuan.",
        points: [
          "Tulis tiga hal: apa yang sudah bagus, apa yang paling mengganggu, apa satu hal yang diperbaiki di penampilan berikutnya.",
          "Fokus perbaiki satu hal saja setiap kali. Memperbaiki sepuluh hal sekaligus tidak pernah berhasil.",
          "Minta masukan dari satu orang yang kamu percaya, dengan pertanyaan spesifik: 'Bagian mana yang paling membosankan?' bukan 'Bagaimana tadi?'.",
          "Rayakan kemajuan kecil. Berani tampil saja sudah mengalahkan sebagian besar orang yang tidak pernah mencoba.",
        ],
        wrong: "Selesai tampil langsung lupa, atau sebaliknya menyalahkan diri berhari-hari tanpa mencatat pelajaran apa pun.",
        better: "Dua menit evaluasi tertulis setiap selesai tampil, satu fokus perbaikan untuk penampilan berikutnya.",
        practice:
          "Setelah sesi latihan berikutnya di menu Latihan, isi catatan jurnal dengan format: 1 hal bagus, 1 hal mengganggu, 1 fokus perbaikan.",
      },
    ],
  },
];

// Tahap lanjutan (7-11): dari bercerita sampai jadi pembicara handal.
// Ditambahkan pada rombakan besar; pelajaran lama 1-1..6-3 tidak berubah.
const EXTRA_STAGES: Stage[] = [
  {
    id: "tahap-7",
    title: "Bercerita & Emosi",
    subtitle: "Cerita yang membuat orang ingat dan merasakan",
    lessons: [
      {
        id: "7-1", title: "Kenapa Cerita Mengalahkan Data", minutes: 5,
        intro: "Data membuat orang paham, cerita membuat orang ingat dan tergerak. Otak manusia dirancang mengikuti tokoh yang menghadapi masalah. Satu cerita nyata yang tepat sering lebih meyakinkan daripada sepuluh statistik.",
        points: ["Setiap poin penting bungkus dengan satu cerita singkat yang nyata.", "Cerita pribadi yang jujur, termasuk kegagalan, membangun kedekatan.", "Satu poin cukup satu cerita 30–60 detik; lebih panjang menenggelamkan pesan.", "Akhiri cerita dengan makna: apa pelajarannya bagi pendengar."],
        wrong: "Menyebut lima data berturut-turut tanpa satu pun contoh nyata.",
        better: "Satu data penting, satu cerita nyata yang membuktikannya, lalu simpulan.",
        practice: "Ceritakan satu pengalaman gagal-lalu-berhasilmu dalam 1 menit. Rekam di menu Latihan.",
      },
      {
        id: "7-2", title: "Struktur Cerita: Tokoh–Masalah–Perubahan", minutes: 6,
        intro: "Cerita kuat punya tulang yang sama: keadaan awal, masalah, usaha, hasil/perubahan. Tanpa masalah tidak ada ketegangan; tanpa perubahan tidak ada makna. Kerangka ini membuat ceritamu tidak berputar-putar.",
        points: ["Mulai sedekat mungkin dengan masalahnya; latar secukupnya saja.", "Naikkan taruhan: apa yang hilang kalau tokoh gagal?", "Titik balik adalah momen keputusan atau kesadaran baru.", "Tutup dengan perubahan dan satu kalimat makna."],
        wrong: "Menceritakan semua kejadian berurutan tanpa masalah yang jelas, lalu berhenti begitu saja.",
        better: "“Dulu saya… lalu masalahnya… saya mencoba… akhirnya… dan itu mengubah cara saya…”",
        practice: "Susun ceritamu dalam 4 langkah itu, lalu ceritakan 2 menit.",
      },
      {
        id: "7-3", title: "Detail Indra dan Dialog", minutes: 5,
        intro: "Detail konkret membuat pendengar ikut hadir: tempat, waktu, suara, rasa. Satu kalimat dialog menghidupkan tokoh lebih dari sepuluh penjelasan. Kuncinya secukupnya — detail dipilih, bukan ditumpahkan.",
        points: ["Sebutkan 2–3 detail indra di adegan terpenting saja.", "Dialog pendek dengan jeda sebelum kalimat kuncinya.", "Tirukan suara tokoh secukupnya, jangan jadi akting berlebihan.", "Potong detail yang tidak menggerakkan cerita."],
        wrong: "“Suatu hari saya grogi sekali waktu mau presentasi.”",
        better: "“Pagi itu hujan deras. Di ruang rapat yang dingin, tangan saya sampai berkeringat memegang kertas.”",
        practice: "Ceritakan kembali kisahmu dengan 3 detail indra + 1 dialog. Rekam 2 menit.",
      },
      {
        id: "7-4", title: "Humor yang Aman", minutes: 5,
        intro: "Humor mencairkan ruangan dan membuatmu disukai, asal aman. Humor teraman adalah menertawakan diri sendiri dan situasi umum. Humor yang menyinggung kelompok, fisik, atau keyakinan orang lain selalu merugikan pembicara.",
        points: ["Letakkan humor setelah pendengar percaya padamu, bukan di detik pertama.", "Satu humor ringan per bagian sudah cukup; jangan memaksa.", "Beri jeda setelah kalimat lucu supaya tawa punya ruang.", "Kalau tidak ada yang tertawa, lanjut saja dengan tenang — jangan diulang."],
        wrong: "Membuka dengan lelucon tentang kelompok tertentu yang mungkin ada di ruangan.",
        better: "“Tangan saya gemetar sampai pointer lasernya bergerak seperti lampu disko.”",
        practice: "Sisipkan satu humor tentang dirimu ke cerita 2 menit. Rekam.",
      },
      {
        id: "7-5", title: "Metafora yang Nempel", minutes: 5,
        intro: "Metafora mengubah ide abstrak jadi gambar yang diingat. Grogi seperti kuda liar yang ditunggangi, belajar bicara seperti melatih otot. Satu metafora tepat lebih kuat daripada tiga penjelasan panjang.",
        points: ["Ambil perumpamaan dari dunia pendengarmu: sawah, dapur, olahraga, perjalanan.", "Satu metafora utama per bicara; jangan berganti-ganti gambar.", "Kembali ke metafora itu di penutup untuk lingkaran yang rapi.", "Uji: kalau harus dijelaskan panjang, metaforanya belum tepat."],
        wrong: "Menjelaskan grogi dengan istilah psikologi yang asing bagi pendengar.",
        better: "“Grogi itu energi. Seperti api kompor: bisa membakar, bisa juga memasak — tergantung kita yang mengatur.”",
        practice: "Buat 3 metafora untuk topik favoritmu, pakai satu dalam bicara 2 menit.",
      },
    ],
  },
  {
    id: "tahap-8",
    title: "Persuasi & Meyakinkan",
    subtitle: "Menggerakkan orang tanpa manipulasi",
    lessons: [
      {
        id: "8-1", title: "Satu Pesan, Diulang Dua Kali", minutes: 5,
        intro: "Pendengar tidak bisa mengulang bacaan. Karena itu pesan utama harus datang di awal dan di akhir. Kalau pesanmu tidak bisa diringkas satu kalimat, materinya belum siap — potong isi, bukan tambah hafalan.",
        points: ["Tulis pesan utama dalam satu kalimat sebelum menyusun isi.", "Semua poin lain adalah pendukung pesan itu; yang tidak mendukung, buang.", "Ulangi pesan di penutup dengan kata yang sedikit berbeda.", "Uji: pendengar harus bisa mengulang pesanmu setelah selesai."],
        wrong: "Membahas lima pesan sekaligus sampai pendengar tidak ingat satu pun.",
        better: "“Latihan 10 menit sehari mengalahkan bakat.” — dibuktikan, diceritakan, diulang di akhir.",
        practice: "Tulis pesan 1 kalimat untuk topikmu, bicara 2 menit hanya mendukungnya.",
      },
      {
        id: "8-2", title: "Logika, Bukti, dan Kepercayaan", minutes: 6,
        intro: "Persuasi yang kokoh berdiri di tiga kaki: alasan logis, bukti/angka yang jujur, dan kepercayaan pada pembicara. Kepercayaan dibangun dari persiapan dan kejujuran — termasuk berani mengakui batas pengetahuan.",
        points: ["Maksimal tiga alasan, urut dari yang terkuat.", "Pilih 1–2 angka terkuat, sebut sumbernya, terjemahkan artinya.", "Mengakui belum tahu dengan mantap menaikkan kepercayaan.", "Jangan pernah mengarang data; sekali ketahuan, semua pesan runtuh."],
        wrong: "“Pokoknya ini yang terbaik, percaya saja sama saya.”",
        better: "“Tiga alasannya… datanya… dan bagian yang belum saya tahu akan saya carikan.”",
        practice: "Susun 3 alasan + 1 bukti untuk pendapatmu. Sampaikan 3 menit.",
      },
      {
        id: "8-3", title: "Menyentuh Rasa dengan Jujur", minutes: 5,
        intro: "Orang bergerak karena rasa, lalu membenarkannya dengan logika. Sentuh rasa lewat cerita nyata dan harapan positif — bukan menakut-nakuti, mempermalukan, atau membuat bersalah. Persuasi etis menghormati pendengar.",
        points: ["Cerita nyata satu orang lebih menyentuh daripada angka besar yang abstrak.", "Gambarkan masa depan yang diharapkan, bukan hanya ketakutan.", "Hindari janji berlebihan yang tidak bisa kamu buktikan.", "Pendengar yang merasa dihormati mendengarkan sampai akhir."],
        wrong: "“Kalau tidak ikut cara ini, hidup Anda akan gagal total.”",
        better: "“Bayangkan anak kita berani bicara sejak kecil, tanpa bertahun-tahun grogi seperti kita.”",
        practice: "Sampaikan topikmu 2 menit: satu cerita menyentuh + harapan positif.",
      },
      {
        id: "8-4", title: "Menjawab Keberatan", minutes: 6,
        intro: "Keberatan bukan serangan; itu tanda pendengar berpikir. Jawab dengan pola: dengarkan, akui bagian yang benar, jawab intinya, kembalikan ke pesan utama. Menyerang orangnya selalu kalah.",
        points: ["Siapkan jawaban untuk 3 keberatan terkuat sebelum tampil.", "Akui dulu: “Betul, biayanya memang perlu dipikirkan…”", "Jawab substansi, bukan nada atau pribadi penanya.", "Usulan bertahap lebih mudah diterima daripada lompatan besar."],
        wrong: "“Anda salah. Pokoknya usul saya yang benar.”",
        better: "“Kekhawatiran yang wajar. Karena itu usul saya mulai kecil dulu, sebulan, lalu kita nilai.”",
        practice: "Tulis 3 keberatan terhadap idemu dan latih jawabannya keras-keras.",
      },
      {
        id: "8-5", title: "Ajakan Bertindak yang Jelas", minutes: 4,
        intro: "Persuasi tanpa ajakan hanya jadi hiburan. Tutup dengan satu tindakan konkret, kecil, dan bisa dilakukan hari ini. Ajakan yang jelas menyebut apa, kapan, dan langkah pertamanya.",
        points: ["Satu ajakan saja; dua ajakan membagi fokus.", "Buat sekecil mungkin: langkah pertama hari ini.", "Sebutkan waktu: malam ini, besok pagi, minggu ini.", "Ucapkan dengan nada turun mantap, lalu berhenti."],
        wrong: "“Semoga bermanfaat ya, terima kasih.”",
        better: "“Malam ini, rekam suaramu satu menit. Itu saja langkah pertamanya.”",
        practice: "Tulis ajakan bertindak untuk bicaramu dan latih penutupnya 5 kali.",
      },
    ],
  },
  {
    id: "tahap-9",
    title: "Presentasi Kerja",
    subtitle: "Jelas, singkat, dan meyakinkan di tempat kerja",
    lessons: [
      {
        id: "9-1", title: "Kesimpulan Dulu, Bukti Menyusul", minutes: 5,
        intro: "Di tempat kerja, waktu adalah mata uang. Sampaikan kesimpulan di awal, baru pendukungnya. Atasan yang sibuk menghargai pembicara yang langsung ke inti dan berhenti tepat waktu.",
        points: ["Kalimat pertama: usul/kesimpulanmu.", "Lalu maksimal tiga pendukung terkuat.", "Tutup dengan kebutuhan: keputusan, dukungan, atau langkah berikutnya.", "Siapkan jawaban soal biaya, waktu, dan risiko."],
        wrong: "Bercerita panjang lebar 10 menit, kesimpulan baru muncul di akhir — atau tidak sama sekali.",
        better: "“Usul saya mulai bulan depan. Tiga alasannya…”",
        practice: "Sampaikan usulmu dengan pola kesimpulan-dulu dalam 2 menit. Rekam.",
      },
      {
        id: "9-2", title: "Slide yang Membantu, Bukan Dibaca", minutes: 5,
        intro: "Slide adalah alat bantu visual, bukan naskah. Satu slide satu ide, kata sesedikit mungkin. Kamu yang bicara; slide menunjukkan bukti. Membaca slide kata per kata membunuh perhatian ruangan.",
        points: ["Judul slide = satu kalimat kesimpulan, bukan topik umum.", "Angka besar dan gambar mengalahkan paragraf kecil.", "Jangan membelakangi penonton untuk membaca layar.", "Siapkan materi tanpa slide sebagai cadangan bila alat gagal."],
        wrong: "Slide penuh teks kecil yang dibacakan persis kata per kata.",
        better: "Slide menampilkan satu angka besar; kamu menceritakan artinya.",
        practice: "Buat kerangka 5 slide (judul = kalimat) dan presentasikan 3 menit tanpa membaca.",
      },
      {
        id: "9-3", title: "Data Jadi Keputusan", minutes: 6,
        intro: "Angka tanpa makna tidak diingat dan tidak mengubah apa-apa. Untuk setiap data sampaikan tiga hal: angkanya, artinya, dan tindakan yang diusulkan. Itulah yang mengubah laporan jadi keputusan.",
        points: ["Pilih data yang relevan dengan keputusan, bukan semua data.", "Terjemahkan persen jadi gambaran nyata: “dari 10, 7 di antaranya…”", "Bandingkan dengan target atau periode sebelumnya.", "Akhiri tiap data dengan “jadi kita perlu…”"],
        wrong: "Membacakan tabel angka selama 5 menit tanpa satu pun simpulan.",
        better: "“Turun 20%, terutama di kota kecil. Jadi fokus kita pindah ke sana.”",
        practice: "Ambil 3 data kegiatanmu, sampaikan dengan pola angka → arti → tindakan.",
      },
      {
        id: "9-4", title: "Rapat dan Presentasi Online", minutes: 5,
        intro: "Di rapat, yang dihargai adalah yang bicara seperlunya tapi berbobot: satu kalimat pendapat plus satu alasan. Di presentasi online, kamera adalah mata penonton — tatap lensanya saat kalimat kunci.",
        points: ["Siapkan pendapat 1 kalimat + 1 alasan sebelum bicara di rapat.", "Kamera setinggi mata, cahaya dari depan, latar rapi.", "Bicara sedikit lebih pelan online; beri jeda untuk koneksi.", "Sapa peserta dengan nama bila memungkinkan."],
        wrong: "Bicara panjang di rapat tanpa pendapat yang jelas; presentasi online sambil menatap lantai.",
        better: "“Saya setuju, dengan catatan jadwal digeser seminggu, karena…” sambil menatap kamera.",
        practice: "Rekam presentasi online 3 menit menatap kamera. Tonton hasilnya.",
      },
      {
        id: "9-5", title: "Demo dan Presentasi Panjang", minutes: 6,
        intro: "Demo yang baik menunjukkan, bukan menceritakan: masalah, solusi bekerja, hasil, ajakan. Presentasi 10 menit butuh rambu dan variasi tiap 3–4 menit: cerita, pertanyaan, contoh, ringkasan sementara.",
        points: ["Latih urutan demo sampai tanpa berpikir; siapkan cadangan.", "Sebutkan rambu: “poin kedua dari tiga…”", "Beri variasi sebelum penonton bosan, bukan sesudah.", "Kelebihan waktu? Potong isi, jangan mempercepat tempo."],
        wrong: "Menjelaskan produk 10 menit tanpa pernah menunjukkannya bekerja.",
        better: "“Lihat — dalam 10 detik hasilnya langsung terlihat.”",
        practice: "Demo-kan satu produk/ide/keterampilanmu dalam 3 menit. Rekam.",
      },
    ],
  },
  {
    id: "tahap-10",
    title: "Panggung & Acara",
    subtitle: "Sambutan, MC, pidato, dan penonton besar",
    lessons: [
      {
        id: "10-1", title: "Sambutan dan MC yang Rapi", minutes: 6,
        intro: "Sambutan yang baik hangat, singkat, tepat waktu: salam, terima kasih, maksud acara satu kalimat, harapan, penutup. MC adalah pengatur suasana dan waktu — siapkan susunan acara dan latih pengucapan nama-nama penting.",
        points: ["Sambutan tiga menit cukup; itu bukan ceramah.", "MC membuka, memperkenalkan, menjembatani, menutup.", "Jaga waktu dengan sopan; acara yang molor melelahkan semua orang.", "Sebut nama dengan benar — itu bentuk penghormatan."],
        wrong: "Sambutan 15 menit yang membahas semua hal kecuali maksud acara.",
        better: "“Selamat datang, terima kasih sudah hadir. Malam ini kita berkumpul untuk…”",
        practice: "Sampaikan sambutan 2 menit lalu perkenalan pengisi acara 1 menit. Rekam.",
      },
      {
        id: "10-2", title: "Pidato Acara dan Ceramah Singkat", minutes: 6,
        intro: "Di acara keluarga, kehangatan mengalahkan keformalan: satu cerita manis, satu doa, selesai. Ceramah singkat yang rapi memilih satu tema kecil: kisah, inti, ajakan konkret. Satu tema yang dalam mengalahkan semua tema yang dangkal.",
        points: ["Sesuaikan bahasa dengan acara dan penontonnya.", "Satu tema, satu kisah, satu ajakan.", "Sebut orang-orang penting dengan benar dan hangat.", "Tepat waktu adalah bagian dari adab tampil."],
        wrong: "Pidato pernikahan bergaya laporan keuangan; ceramah membahas sepuluh tema sekaligus.",
        better: "Cerita singkat tentang mempelai, doa tulus, terima kasih — tiga menit selesai.",
        practice: "Sampaikan pidato acara keluarga atau ceramah singkat 3–5 menit. Rekam.",
      },
      {
        id: "10-3", title: "Mikrofon, Panggung, dan Penonton Besar", minutes: 6,
        intro: "Datang awal, coba mikrofon, kenali panggung. Jarak mulut ke mikrofon sekitar satu kepal tangan. Penonton besar butuh gerakan dan volume lebih besar, tempo lebih pelan, kalimat lebih sederhana.",
        points: ["Tes suara ke barisan paling belakang sebelum acara.", "Sapu pandangan kiri–tengah–kanan, satu pikiran per arah.", "Bergerak dengan tujuan; diam dengan percaya diri.", "Siapkan rencana cadangan bila alat gagal."],
        wrong: "Baru pertama memegang mikrofon saat acara dimulai, bicara ke lantai.",
        better: "“Selamat pagi, apakah suara saya terdengar jelas di belakang?” sambil tersenyum menyapu ruangan.",
        practice: "Bicara 4 menit seolah ke 100 orang: suara ke dinding terjauh, gerakan besar. Rekam.",
      },
      {
        id: "10-4", title: "Saat Alat Gagal dan Keadaan Berubah", minutes: 5,
        intro: "Mikrofon mati, slide macet, waktu dipotong — penonton memaafkan gangguan, bukan kepanikan. Siapkan kartu poin kertas, versi materi yang lebih pendek, dan kalimat penenang yang sudah dilatih.",
        points: ["Selalu bawa kartu poin kertas sebagai cadangan.", "Siapkan versi 10, 5, dan 2 menit dari materimu.", "Akui gangguan sebentar dengan senyum, lalu lanjut.", "Potong isi bila waktu dipotong; jangan ngebut."],
        wrong: "Berhenti total dan meminta maaf berulang-ulang karena slide tidak muncul.",
        better: "“Slide-nya istirahat; tidak apa-apa, intinya sederhana…” lalu lanjut dengan tenang.",
        practice: "Bicara 3 menit; di tengah pura-pura alat gagal dan lanjut tanpa panik.",
      },
      {
        id: "10-5", title: "Pidato 7 Menit yang Utuh", minutes: 7,
        intro: "Pidato utuh: pembuka kait satu menit, isi tiga poin masing-masing dengan cerita atau bukti, penutup ajakan satu menit. Latih per bagian, lalu utuh dengan timer. Tepat waktu adalah tanda menghormati penonton.",
        points: ["Pembuka harus menangkap dalam 30 detik pertama.", "Tiap poin: pernyataan, cerita/bukti, simpulan kecil.", "Penutup kembali ke pembuka lalu ajakan konkret.", "Gladi utuh minimal dua kali sebelum tampil."],
        wrong: "Isi bagus tapi pembuka datar dan penutup habis tanpa kesimpulan.",
        better: "Kait mengejutkan → tiga poin berbukti → ajakan yang dibawa pulang.",
        practice: "Sampaikan pidato utuh 7 menit dengan timer. Rekam dan minta evaluasi AI.",
      },
    ],
  },
  {
    id: "tahap-11",
    title: "Jadi Pembicara Handal",
    subtitle: "Gaya khas, keynote, dan mengajar orang lain",
    lessons: [
      {
        id: "11-1", title: "Menemukan Gaya Khasmu", minutes: 6,
        intro: "Pembicara handal tidak meniru orang lain; ia menemukan suaranya sendiri. Kenali kekuatan khasmu — cerita, humor, ketenangan, data, kehangatan — dan asah jadi ciri, sambil menambal kelemahan dasar.",
        points: ["Tulis gaya khasmu dalam satu kalimat.", "Tiru teknik pembicara lain, bukan kepribadiannya.", "Konsistensi gaya membangun kepercayaan dan reputasi.", "Tetap latih dasar: napas, jeda, struktur, kontak mata."],
        wrong: "Meniru gaya pembicara terkenal sampai terdengar seperti orang lain.",
        better: "“Ciri saya: cerita jujur, jeda tenang, ajakan kecil yang konkret.”",
        practice: "Sampaikan bicara 3 menit dengan gaya khasmu. Rekam dan nilai.",
      },
      {
        id: "11-2", title: "Pembuka dan Penutup Kelas Master", minutes: 7,
        intro: "Pembuka master membuat ruangan hening dalam sepuluh detik: mulai dari tengah cerita, pertanyaan tajam, atau kalimat mengejutkan — lalu jeda. Penutup master kembali ke pembuka dan berakhir dengan kalimat yang dibawa pulang.",
        points: ["Jangan mulai dengan permintaan maaf atau biodata panjang.", "Jeda setelah kalimat pembuka adalah bagian dari pembuka.", "Penutup melingkar: kembali ke gambar/cerita awal.", "Kalimat terakhir nada turun, lalu berhenti. Jangan ditambah-tambahi."],
        wrong: "“Maaf sebelumnya, saya bukan pembicara hebat, perkenalkan nama saya…”",
        better: "“Saya pernah pingsan sebelum presentasi.” (jeda) “Hari ini saya bagikan jalan keluarnya.”",
        practice: "Tulis 3 pembuka master dan 1 penutup lingkaran; latih yang terbaik 10 kali.",
      },
      {
        id: "11-3", title: "Keynote: Satu Gagasan Besar", minutes: 7,
        intro: "Keynote adalah pidato utama: satu gagasan besar yang mengubah cara pandang, diulang dengan variasi, dibuktikan cerita dan data, ditutup ajakan besar. Materi 15 menit dibangun dari tiga modul yang masing-masing bisa berdiri sendiri.",
        points: ["Satu gagasan, disebut di awal, tengah, akhir dengan kata berbeda.", "Tiga modul isi: poin, cerita, bukti, simpulan kecil.", "Variasi tiap 3–4 menit menjaga perhatian.", "Latih per modul, lalu utuh dengan timer minimal dua kali."],
        wrong: "Lima belas menit berisi sepuluh gagasan yang tidak berhubungan.",
        better: "Satu gagasan besar yang dibuktikan dari tiga sudut berbeda.",
        practice: "Susun kerangka keynote 15 menitmu di Naskah Saya.",
      },
      {
        id: "11-4", title: "Wawancara, Panel, dan Negosiasi", minutes: 6,
        intro: "Di wawancara, jawaban terbaik adalah cerita pendek yang padat. Di panel, yang menonjol adalah yang mendengar dan menyambung. Di negosiasi, suara tenang dan telinga terbuka adalah kekuatan.",
        points: ["Wawancara: jawaban singkat → cerita → pelajaran.", "Panel: catat, sambungkan, sampaikan padat.", "Negosiasi: dengarkan kepentingan di balik posisi.", "Siapkan tiga cerita andalan untuk situasi apa pun."],
        wrong: "Menjawab wawancara berputar lima menit; di panel bicara paling lama tanpa mendengar.",
        better: "“Singkatnya bisa dilatih. Contohnya waktu saya…”",
        practice: "Simulasi wawancara 5 pertanyaan bersama Guru AI. Rekam jawabanmu.",
      },
      {
        id: "11-5", title: "Mengajar dan Membangun Reputasi", minutes: 6,
        intro: "Mengajar adalah bukti tertinggi penguasaan dan cara tercepat memperdalam kemampuan. Reputasi pembicara dibangun dari konsistensi: tema keahlian yang jelas, bukti tampil, dan terus mengambil panggung berikutnya.",
        points: ["Ajari satu orang teknik yang paling kamu kuasai.", "Tentukan tema keahlianmu dalam satu kalimat.", "Kumpulkan rekaman dan testimoni tampilmu.", "Selalu punya panggung berikutnya yang terjadwal."],
        wrong: "Berhenti tampil setelah sekali berhasil, lalu kemampuan menguap.",
        better: "“Tema saya membantu pemula berani bicara — dan bulan ini saya tampil dua kali.”",
        practice: "Ajari satu orang satu teknik bicara hari ini, lalu jadwalkan panggung berikutnya.",
      },
    ],
  },
];
STAGES.push(...EXTRA_STAGES);

// 44 materi tambahan (4 per tahap) — total 88 materi. Id lama tidak
// berubah supaya progres pengguna tetap utuh.
for (const stage of STAGES) {
  const more = MORE_LESSONS[stage.id];
  if (more) stage.lessons.push(...more);
}


export const ALL_LESSONS: Lesson[] = STAGES.flatMap((s) => s.lessons);
export const TOTAL_LESSONS = ALL_LESSONS.length;

export function stageOfLesson(lessonId: string): number {
  return STAGES.findIndex((s) => s.lessons.some((l) => l.id === lessonId));
}

// Topik latihan bicara dadakan — diambil acak di menu Latihan.
export const TOPICS: string[] = [
  "Ceritakan pekerjaan atau kegiatanmu sehari-hari",
  "Kenapa kampung/desa kita adalah tempat yang baik untuk tinggal",
  "Pengalaman paling berkesan dalam hidupmu",
  "Hobi yang paling kamu sukai dan alasannya",
  "Kalau punya uang satu miliar, apa yang akan kamu lakukan?",
  "Pentingnya menjaga kesehatan sejak muda",
  "Ceritakan tentang orang yang paling kamu kagumi",
  "Manfaat belajar hal baru di usia berapa pun",
  "Makanan favoritmu dan kenangan di baliknya",
  "Kenapa kita harus menjaga kebersihan lingkungan",
  "Pengalaman pertama yang tidak akan terlupakan",
  "Cita-citamu dan langkah kecil untuk mencapainya",
  "Pentingnya menabung untuk masa depan",
  "Ceritakan tentang sahabat atau keluargamu",
  "Teknologi: membantu atau malah menyusahkan?",
  "Kenapa olahraga penting walau hanya sebentar",
  "Tempat yang paling ingin kamu kunjungi",
  "Pelajaran berharga dari sebuah kegagalan",
  "Cara mengatur waktu yang baik menurutmu",
  "Kenapa kita harus menghormati orang tua",
  "Buku, film, atau video yang mengubah caramu berpikir",
  "Kalau bisa punya satu kekuatan super, apa itu?",
  "Pentingnya berkata jujur dalam kehidupan sehari-hari",
  "Ceritakan musim atau cuaca favoritmu",
  "Apa yang membuatmu bahagia akhir-akhir ini?",
  "Kenapa berani bicara mengubah hidup seseorang",
  "Ceritakan kegagalan yang mengajarkanmu sesuatu",
  "Kalau bisa bicara dengan dirimu 10 tahun lalu, apa pesanmu?",
  "Pentingnya mendengarkan sebelum berbicara",
  "Desa/kota impianmu di masa depan",
  "Kenapa kita harus berani mencoba hal baru",
  "Orang yang paling berjasa dalam hidupmu",
  "Cara mengatasi rasa malas menurutmu",
  "Kalau jadi pemimpin sehari, apa yang kamu ubah?",
  "Kenangan masa kecil yang paling hangat",
  "Pentingnya keluarga dalam hidupmu",
  "Teknologi apa yang paling mengubah hidupmu?",
  "Kenapa membaca itu penting",
  "Ceritakan perjalanan paling jauh yang pernah kamu lakukan",
  "Apa arti sukses menurutmu?",
  "Kenapa kita harus menjaga alam",
  "Hari paling membahagiakan dalam hidupmu",
  "Kalau punya waktu luang sebulan, apa yang kamu lakukan?",
  "Pentingnya berkata terima kasih",
  "Ceritakan tentang guru yang paling berkesan",
  "Kenapa disiplin lebih penting dari motivasi",
  "Makanan daerah yang harus dicoba semua orang",
  "Apa yang ingin kamu wariskan ke anak cucu?",
  "Kenapa tertawa itu menyehatkan",
  "Ceritakan mimpi besarmu dan langkah pertamanya",
  "Pentingnya tidur cukup",
  "Kalau bisa mengulang satu hari, hari apa itu?",
  "Kenapa kita harus memaafkan",
  "Ceritakan tentang tetangga/lingkungan tempat tinggalmu",
  "Apa pelajaran dari masa sulit yang pernah kamu alami?",
  "Kenapa belajar bahasa itu membuka dunia",
  "Ceritakan keputusan tersulit yang pernah kamu ambil",
  "Pentingnya berolahraga di pagi hari",
  "Kalau jadi kaya raya, apa yang tetap tidak akan kamu ubah?",
  "Kenapa anak muda harus berani bicara",
  "Perkenalkan dirimu dalam 30 detik",
  "Ceritakan rutinitas pagimu",
  "Kenapa sarapan itu penting",
  "Tempat makan favorit di daerahmu",
  "Ceritakan tetangga yang baik hati",
  "Pengalaman naik kendaraan umum yang berkesan",
  "Kenapa kita harus antre dengan tertib",
  "Cara merawat tanaman di rumah",
  "Ceritakan hewan peliharaan atau hewan favoritmu",
  "Pentingnya minum air putih yang cukup",
  "Kenapa jalan kaki itu menyehatkan",
  "Ceritakan pasar atau warung langgananmu",
  "Pengalaman membantu orang lain",
  "Kenapa kita harus membuang sampah pada tempatnya",
  "Cara menghemat listrik di rumah",
  "Ceritakan guru atau mentor yang mengubah hidupmu",
  "Pentingnya belajar dari kesalahan",
  "Kenapa kerja sama lebih kuat dari kerja sendiri",
  "Ceritakan perubahan terbesar di daerahmu",
  "Kalau bisa membuka usaha, usaha apa itu?",
  "Pentingnya menjaga janji",
  "Ceritakan buku atau cerita masa kecil favoritmu",
  "Kenapa kita harus berani bertanya",
  "Cara menghadapi hari yang buruk",
  "Ceritakan pencapaian kecil yang membuatmu bangga",
  "Pentingnya istirahat yang cukup",
  "Kenapa mendengarkan anak itu penting",
  "Ceritakan tradisi keluarga yang kamu sukai",
  "Kalau jadi guru sehari, apa yang kamu ajarkan?",
  "Pentingnya menjaga kebersihan diri",
  "Kenapa kita harus menghargai perbedaan",
  "Ceritakan pengalaman pertama bekerja atau berusaha",
  "Cara mengatur uang jajan atau gaji",
  "Pentingnya berkata maaf dan memaafkan",
  "Ceritakan kota atau desa yang ingin kamu tinggali",
  "Kenapa belajar teknologi itu perlu untuk semua umur",
  "Pengalaman tampil atau bicara yang paling grogi",
  "Cara membuat orang lain tersenyum",
  "Pentingnya menjaga persahabatan",
  "Ceritakan makanan sehat yang enak menurutmu",
  "Kenapa kita harus merencanakan masa depan",
  "Kalau punya satu hari bebas penuh, apa yang kamu lakukan?",
  "Pentingnya berterima kasih kepada orang tua",
  "Ceritakan pengalaman tersesat atau salah jalan",
  "Cara menjaga semangat saat gagal",
  "Kenapa olahraga bersama lebih menyenangkan",
  "Ceritakan benda kesayanganmu dan alasannya",
  "Pentingnya membaca berita dengan bijak",
  "Kenapa kita harus menjaga sungai dan laut",
  "Ceritakan perayaan atau hari besar favoritmu",
  "Cara berbicara sopan kepada orang yang lebih tua",
  "Pentingnya menjaga kesehatan mental",
  "Kenapa berani tampil membuka banyak pintu",
  "Ceritakan orang yang menginspirasimu untuk berani",
  "Cara memulai kebiasaan baik yang kecil",
  "Pentingnya kerja keras dan kerja cerdas",
  "Ceritakan impianmu untuk keluarga",
  "Kenapa kita harus bangga dengan bahasa kita",
  "Kalau bisa memberi nasihat ke anak muda, apa itu?",
  "Pentingnya tidak menyerah saat belajar hal sulit",
];

export const TOTAL_TOPICS = TOPICS.length;

// Topik acak yang tidak mengulang topik yang sedang tampil.
export function randomTopic(except?: string): string {
  const pool = except ? TOPICS.filter((t) => t !== except) : TOPICS;
  return pool[Math.floor(Math.random() * pool.length)] ?? TOPICS[0]!;
}

// Pembelit lidah untuk melatih artikulasi — ucapkan pelan dulu, lalu makin cepat.
export const TWISTERS: string[] = [
  "Ular melingkar di atas pagar",
  "Satu ribu, dua ribu, tiga ribu biru",
  "Kuku kaki kakekku kaku-kaku",
  "Kelapa diparut, kepala digaruk",
  "Dudung, ambilkan dudang di dinding dong",
  "Soto roti, roti soto, soto roti, roti soto",
  "Ikan kembung kempis, kempis-kempis dikembungkan",
  "Semut-semut di sumur Sumsum, Sumsel",
  "Toko-toko di Kotabaru tutup pukul tujuh",
  "Kakakku memakai kemeja kekecilan di keketatan",
  "Baju baru Basri dibeli di pasar Rabu",
  "Rudi lari-lari di lorong lalu lalang",
  "Susi susah-susah menyusun susu di susunan",
  "Papa pergi pagi-pagi pakai payung putih",
  "Tuti tuti, tuti titi, titi tuti",
  "Kera-kera di Kerinci kencing di kunci",
  "Lala lari lurus lalu belok kiri",
  "Dedi didi dede duduk di dudukan",
  "Bola-bola di Bali bolak-balik dibeli",
  "Rina rani rini rona-rona di arena",
];

export interface ChecklistItem {
  key: string;
  label: string;
  when: string;
}

export const CHECKLIST: ChecklistItem[] = [
  { key: "naskah-selesai", label: "Kerangka/naskah sudah selesai dan dibaca ulang", when: "Sehari sebelum" },
  { key: "latihan-bersuara", label: "Sudah latihan dengan suara keras minimal 2 kali", when: "Sehari sebelum" },
  { key: "pakaian", label: "Pakaian tampil sudah disiapkan dan rapi", when: "Sehari sebelum" },
  { key: "lokasi-jam", label: "Lokasi dan jam acara sudah dikonfirmasi", when: "Sehari sebelum" },
  { key: "makan", label: "Makan secukupnya, tidak kosong dan tidak kekenyangan", when: "2 jam sebelum" },
  { key: "datang-awal", label: "Datang lebih awal dari jadwal tampil", when: "Di lokasi" },
  { key: "cek-mikrofon", label: "Mikrofon dan alat tampil sudah dicoba", when: "Di lokasi" },
  { key: "napas", label: "Pemanasan: 5 napas perut pelan", when: "5 menit sebelum" },
  { key: "pembuka-penutup", label: "Kalimat pembuka dan penutup dibaca sekali lagi", when: "5 menit sebelum" },
];
