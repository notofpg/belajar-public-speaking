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
          "Buka menu Rencana, bagian Naskah Saya, dan buat naskah pertamamu: topik bebas, isi pembuka 2 kalimat, isi 3 poin (satu kalimat tiap poin), penutup 2 kalimat.",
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
          "Tulis kalimat penutup untuk naskahmu di menu Rencana, bagian Naskah Saya: satu kalimat rangkuman + satu kalimat ajakan. Hafalkan kalimat ini di luar kepala.",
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
          "Pembicara berpengalaman tidak mengandalkan ingatan di hari tampil — mereka memakai daftar periksa. Sebagian besar kegagalan tampil bukan soal kemampuan, tapi soal persiapan kecil yang terlewat: materi belum siap, alat tidak dicek, datang terburu-buru. Aplikasi ini menyediakan daftar cek siap pakai di menu Rencana → Bantuan Saat Grogi; centang satu per satu sebelum kamu tampil.",
        points: [
          "Sehari sebelumnya: naskah/kerangka selesai, pakaian disiapkan, lokasi dan jam acara dikonfirmasi.",
          "Dua jam sebelumnya: makan secukupnya (jangan kekenyangan, jangan kosong), kurangi kopi bila membuat jantung berdebar.",
          "Tiba di lokasi: cek mikrofon dan alat tampil, kenali panggung/ruangan, ke toilet, lakukan 5 napas perut.",
          "Lima menit sebelumnya: baca sekali lagi kalimat pembuka dan penutupmu. Dua kalimat itu yang paling menentukan.",
        ],
        wrong: "Datang mepet waktu, belum pernah mencoba mikrofon, baru menyusun materi di perjalanan.",
        better: "Datang lebih awal, semua sudah dicek, tinggal pemanasan napas dan menunggu giliran dengan tenang.",
        practice: "Buka daftar cek di menu Rencana → Bantuan Saat Grogi dan biasakan mencentangnya setiap akan tampil — termasuk untuk latihan besar.",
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
];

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
