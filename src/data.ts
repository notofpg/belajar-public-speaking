// Data Gunung Belajar Public Speaking: 100 level dalam 10 bab, 88 materi
// unik dalam 11 tahap, dan bank 120 topik latihan dalam 10 kategori.
// Fase 2: tiap level punya teknik + contoh khas sendiri (bukan template
// bab), tiap materi punya isi unik + contoh skrip + praktik, dan topik
// latihan berganti-ganti dengan target durasi bertahap.
export interface Chapter { id:number; title:string; goal:string; color:string; levels:string[] }
export interface Level { id:number; chapter:number; title:string; minutes:number; xp:number; targetDetik:number; mission:string; steps:string[] }
export interface Material { id:number; stage:number; stageTitle:string; title:string; body:string[]; contoh:string; practice:string }
export interface PracticeTopic { kategori:string; topik:string; targetDetik:number; pembuka:string; panduan:string[] }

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


// Detail khas tiap level: teknik, contoh ucapan yang bisa ditiru, target
// durasi bicara (detik, naik bertahap 30 -> 300), dan tanda berhasil.
const LEVEL_DETAIL: { teknik:string; contoh:string; targetDetik:number; berhasil:string }[] = [
 {
  "teknik": "Mulai dari suara paling kecil yang nyaman, lalu naikkan sedikit. Tujuannya bukan bagus, tapi berani terdengar oleh telingamu sendiri.",
  "contoh": "“Halo, ini suaraku. Aku sedang belajar bicara dengan berani.”",
  "targetDetik": 30,
  "berhasil": "Kamu bersuara penuh selama target waktu tanpa berhenti karena malu."
 },
 {
  "teknik": "Sebut namamu pelan, lalu ulangi lebih jelas sambil tersenyum. Nama yang diucapkan mantap membuat awal bicara terasa milikmu.",
  "contoh": "“Halo, namaku Raka. Senang bertemu denganmu.”",
  "targetDetik": 30,
  "berhasil": "Namamu terdengar jelas pada ucapan kedua atau ketiga."
 },
 {
  "teknik": "Pilih satu kalimat pendek yang kamu yakini, ucapkan sekali tanpa menambah penjelasan. Satu kalimat selesai lebih baik daripada rencana panjang yang batal.",
  "contoh": "“Aku bisa belajar bicara selangkah demi selangkah.”",
  "targetDetik": 30,
  "berhasil": "Satu kalimat selesai diucapkan dengan suara terdengar sampai kata terakhir."
 },
 {
  "teknik": "Baca teks apa saja keras-keras dan tandai titik untuk berhenti bernapas. Jangan kejar cepat; ikuti tanda baca seperti rambu jalan.",
  "contoh": "“Pagi ini udara terasa segar. Aku berjalan pelan sambil melihat langit yang cerah.”",
  "targetDetik": 60,
  "berhasil": "Kamu membaca satu menit dan berhenti bernapas di tanda baca, bukan di tengah kata."
 },
 {
  "teknik": "Pakai rumus nama, asal atau kegiatan, lalu satu hal yang kamu suka. Tiga potong info ini cukup untuk perkenalan yang hangat.",
  "contoh": "“Halo, aku Sinta. Aku bekerja di toko buku, dan aku suka membaca cerita petualangan.”",
  "targetDetik": 30,
  "berhasil": "Perkenalan selesai sekitar 30 detik dengan tiga info yang jelas."
 },
 {
  "teknik": "Ceritakan harimu dengan urutan pagi, siang, dan satu hal berkesan. Urutan waktu membantu otakmu tidak loncat-loncat.",
  "contoh": "“Pagi ini aku sarapan roti. Siang tadi aku membantu teman, dan sore ini aku merasa lega.”",
  "targetDetik": 45,
  "berhasil": "Cerita punya awal, tengah, dan akhir yang runtut."
 },
 {
  "teknik": "Lihat matamu sendiri di cermin, bukan mulutmu. Angguk kecil saat selesai satu kalimat agar terasa seperti bicara ke orang sungguhan.",
  "contoh": "“Hari ini aku berlatih. Aku tidak harus sempurna, aku hanya perlu mulai.”",
  "targetDetik": 45,
  "berhasil": "Kamu menatap cermin selama bicara dan tidak terus menunduk."
 },
 {
  "teknik": "Rekam dengan ponsel diletakkan sejauh satu lengan. Anggap rekaman itu catatan latihan, bukan ujian yang harus langsung bagus.",
  "contoh": "“Ini rekaman pertamaku. Aku ingin mendengar suaraku dengan tenang.”",
  "targetDetik": 45,
  "berhasil": "Satu rekaman selesai dibuat dan disimpan tanpa dihapus karena malu."
 },
 {
  "teknik": "Dengarkan rekamanmu dan tulis satu hal yang sudah baik sebelum mencari kekurangan. Cara ini melatih telinga yang adil, bukan menghakimi.",
  "contoh": "“Suara awalku sudah jelas. Besok aku mau bicara sedikit lebih pelan.”",
  "targetDetik": 45,
  "berhasil": "Kamu menemukan minimal satu hal baik dari rekamanmu sendiri."
 },
 {
  "teknik": "Gabungkan perkenalan dan cerita singkat tanpa membaca catatan. Ini jembatan kecil sebelum masuk latihan napas dan ketenangan.",
  "contoh": "“Halo, aku Dimas. Hari ini aku belajar bersuara, dan aku bangga sudah mulai.”",
  "targetDetik": 60,
  "berhasil": "Kamu bicara satu menit tanpa catatan dan tetap menyelesaikan kalimat terakhir."
 },
 {
  "teknik": "Tarik napas 4 hitungan, tahan 4, buang 4, tahan 4, seperti menggambar kotak. Lakukan dua putaran sebelum bicara.",
  "contoh": "“Aku tarik napas pelan. Aku buang napas pelan. Aku siap mulai.”",
  "targetDetik": 60,
  "berhasil": "Dua putaran napas kotak selesai dan bahu terasa lebih turun."
 },
 {
  "teknik": "Letakkan tangan di perut; saat menarik napas, perut mengembang, bukan dada yang naik. Napas perut memberi suara yang lebih stabil.",
  "contoh": "“Aku bernapas dari perut, lalu bicara dengan suara yang tenang.”",
  "targetDetik": 60,
  "berhasil": "Tangan di perut bergerak keluar saat menarik napas tiga kali berturut-turut."
 },
 {
  "teknik": "Berhenti bicara dua detik setelah kalimat penting. Jeda memberi penonton waktu paham dan memberimu waktu bernapas.",
  "contoh": "“Aku punya satu ide penting. (jeda) Kita mulai dari langkah paling kecil.”",
  "targetDetik": 60,
  "berhasil": "Ada jeda yang terasa jelas setelah kalimat penting, tanpa kata pengisi."
 },
 {
  "teknik": "Sebelum kata pertama, rasakan kedua kaki menempel di lantai dan longgarkan rahang. Tubuh yang sadar posisi membuat pikiran tidak lari.",
  "contoh": "“Selamat pagi. Aku senang bisa berbagi cerita hari ini.”",
  "targetDetik": 60,
  "berhasil": "Kamu mulai bicara setelah kaki, bahu, dan rahang terasa rileks."
 },
 {
  "teknik": "Buat ritual tetap dua menit: napas, minum air, baca kalimat pertama, lalu tersenyum. Ritual yang sama memberi sinyal aman ke otak.",
  "contoh": "“Kalimat pertamaku sederhana: terima kasih sudah datang.”",
  "targetDetik": 120,
  "berhasil": "Ritual dua menit selesai berurutan tanpa membuka ponsel untuk hal lain."
 },
 {
  "teknik": "Ucapkan dalam hati ‘aku bersemangat’ mengganti ‘aku takut’. Detak jantung yang cepat bisa dipakai sebagai tenaga, bukan tanda gagal.",
  "contoh": "“Aku bersemangat. Energi ini akan membantuku bicara lebih hidup.”",
  "targetDetik": 60,
  "berhasil": "Kamu mengganti label grogi menjadi semangat dan tetap mulai bicara."
 },
 {
  "teknik": "Pilih satu wajah ramah dan sampaikan satu kalimat ke orang itu, lalu pindah ke orang lain. Penonton besar terasa seperti obrolan kecil bergantian.",
  "contoh": "“Terima kasih sudah mendengarkan. Ide ini penting untuk kita semua.”",
  "targetDetik": 75,
  "berhasil": "Kamu menyelesaikan kalimat ke satu titik fokus sebelum berpindah."
 },
 {
  "teknik": "Siapkan kalimat penyelamat untuk saat pikiran kosong, lalu lanjutkan dari poin terakhir. Kalimat ini membeli waktu tanpa panik.",
  "contoh": "“Sebentar, aku rapikan dulu pikiranku. Poin terakhir tadi adalah mulai dari yang kecil.”",
  "targetDetik": 60,
  "berhasil": "Saat berhenti, kamu memakai kalimat penyelamat dan melanjutkan bicara."
 },
 {
  "teknik": "Latih bicara sambil membayangkan ruangan penuh dan jantung berdebar, lalu pakai napas dan jeda. Simulasi membuat grogi terasa lebih dikenal.",
  "contoh": "“Walaupun aku grogi, aku tetap bisa menyampaikan satu poin dengan jelas.”",
  "targetDetik": 90,
  "berhasil": "Kamu menyelesaikan bicara dalam simulasi tanpa berhenti total."
 },
 {
  "teknik": "Sampaikan cerita singkat ke satu teman dan minta ia hanya mendengarkan dulu. Pengalaman aman pertama membangun keberanian berikutnya.",
  "contoh": "“Aku mau cerita satu menit. Tolong dengarkan dulu, ya.”",
  "targetDetik": 90,
  "berhasil": "Kamu bicara ke teman sampai selesai dan menerima tanggapannya dengan tenang."
 },
 {
  "teknik": "Ucapkan A-I-U-E-O dengan mulut terbuka jelas, masing-masing dua detik. Vokal yang jelas membuat kata lebih mudah ditangkap telinga.",
  "contoh": "“A, I, U, E, O. Suaraku jelas dan mulutku terbuka.”",
  "targetDetik": 60,
  "berhasil": "Lima vokal terdengar berbeda dan tidak tertelan."
 },
 {
  "teknik": "Baca kalimat sulit pelan dulu, baru naikkan kecepatan sedikit. Kejelasan selalu menang melawan kecepatan.",
  "contoh": "“Kucing kecilku lincah melompat ke kursi kayu.”",
  "targetDetik": 60,
  "berhasil": "Kalimat sulit selesai tanpa kata yang hilang pada kecepatan pelan."
 },
 {
  "teknik": "Bayangkan bicara ke orang di baris belakang, bukan berteriak ke telinga orang dekat. Volume pas terasa penuh tapi tenggorokan tidak sakit.",
  "contoh": "“Halo semuanya, apakah suara saya terdengar jelas di belakang?”",
  "targetDetik": 60,
  "berhasil": "Suara terdengar dari jarak beberapa langkah tanpa berteriak."
 },
 {
  "teknik": "Bagi kalimat panjang menjadi potongan pendek dan berhenti di koma. Tempo yang terkendali membuat pendengar tidak tertinggal.",
  "contoh": "“Hari ini, kita belajar pelan-pelan, satu langkah, lalu langkah berikutnya.”",
  "targetDetik": 75,
  "berhasil": "Tidak ada kalimat yang diucapkan terburu-buru sampai kehabisan napas."
 },
 {
  "teknik": "Naikkan nada di kata tanya dan turunkan di akhir pernyataan. Intonasi memberi tanda apakah kamu bertanya atau menegaskan.",
  "contoh": "“Apakah kamu siap? Bagus, kita mulai sekarang.”",
  "targetDetik": 75,
  "berhasil": "Perbedaan nada tanya dan pernyataan terdengar jelas."
 },
 {
  "teknik": "Pilih satu kata kunci per kalimat dan ucapkan sedikit lebih kuat. Penekanan membantu pendengar menangkap inti tanpa kamu berteriak.",
  "contoh": "“Yang paling penting adalah MULAI, bukan menunggu sempurna.”",
  "targetDetik": 75,
  "berhasil": "Kata kunci terdengar menonjol dibanding kata lain."
 },
 {
  "teknik": "Setelah titik, diam satu napas pendek sebelum kalimat berikutnya. Jeda antar kalimat adalah spasi bagi telinga pendengar.",
  "contoh": "“Aku sudah mencoba. (jeda) Sekarang aku tahu langkah berikutnya.”",
  "targetDetik": 90,
  "berhasil": "Setiap kalimat terpisah jeda dan tidak menyambung terburu-buru."
 },
 {
  "teknik": "Baca berita seperti penyiar: tegak, tempo stabil, dan tekankan nama serta angka. Gaya ini melatih suara resmi yang tetap ramah.",
  "contoh": "“Pagi ini, pasar dibuka lebih awal dan warga datang dengan tertib.”",
  "targetDetik": 90,
  "berhasil": "Bacaan terdengar stabil dan angka atau nama terdengar jelas."
 },
 {
  "teknik": "Bayangkan suara bergetar dari perut, bukan terjepit di tenggorokan. Letakkan tangan di perut untuk merasakan getaran ringan.",
  "contoh": "“Suara saya datang dari perut, jadi terdengar lebih penuh.”",
  "targetDetik": 90,
  "berhasil": "Suara terasa lebih penuh tanpa tenggorokan tegang."
 },
 {
  "teknik": "Gabungkan volume, tempo, intonasi, dan jeda dalam cerita dua menit. Rekam untuk mengecek bagian yang masih ngebut.",
  "contoh": "“Dua menit ini aku bercerita tentang keberanian kecil yang mengubah hariku.”",
  "targetDetik": 120,
  "berhasil": "Bicara dua menit selesai dengan jeda dan kata kunci yang terdengar."
 },
 {
  "teknik": "Satu kalimat hanya membawa satu ide. Jika muncul kata ‘dan juga’ berkali-kali, pecah kalimatnya menjadi dua.",
  "contoh": "“Aku suka pagi hari. Udara pagi membuat pikiranku jernih.”",
  "targetDetik": 60,
  "berhasil": "Setiap kalimat berisi satu ide yang mudah diulang pendengar."
 },
 {
  "teknik": "Mulai dengan pembuka yang memberi arah, seperti ‘hari ini aku mau cerita tentang...’. Pendengar langsung tahu mereka akan dibawa ke mana.",
  "contoh": "“Hari ini aku mau cerita tentang cara mengatasi rasa malu.”",
  "targetDetik": 60,
  "berhasil": "Kalimat pertama menyebut topik dengan jelas."
 },
 {
  "teknik": "Pakai kata penghubung pertama, lalu, karena, dan jadi untuk menyambung ide. Kata kecil ini adalah jembatan antar pikiran.",
  "contoh": "“Pertama aku gugup, lalu aku bernapas, jadi suaraku lebih tenang.”",
  "targetDetik": 75,
  "berhasil": "Minimal tiga kata penghubung dipakai dengan urutan yang masuk akal."
 },
 {
  "teknik": "Ganti ‘eee’ dan ‘anu’ dengan diam dan napas. Diam singkat terdengar jauh lebih percaya diri daripada kata pengisi.",
  "contoh": "“Ide saya adalah... (diam) mulai dari latihan lima menit.”",
  "targetDetik": 75,
  "berhasil": "Kamu berhenti dengan diam, bukan kata pengisi, minimal tiga kali."
 },
 {
  "teknik": "Potong kalimat sampai terasa seperti pukulan kecil yang jelas. Kalimat pendek cocok untuk poin yang ingin diingat.",
  "contoh": "“Mulai sekarang. Langkah kecil. Setiap hari.”",
  "targetDetik": 60,
  "berhasil": "Ada tiga kalimat pendek yang masing-masing berdiri sendiri."
 },
 {
  "teknik": "Setelah menjelaskan ide, beri contoh nyata dari hidup sehari-hari. Contoh mengubah kata abstrak menjadi gambar di kepala pendengar.",
  "contoh": "“Latihan kecil itu misalnya membaca keras lima menit setelah sarapan.”",
  "targetDetik": 90,
  "berhasil": "Satu ide diikuti contoh konkret yang mudah dibayangkan."
 },
 {
  "teknik": "Sebut angka sederhana untuk membuat klaim terasa nyata, lalu jelaskan artinya. Angka tanpa arti hanya jadi hiasan.",
  "contoh": "“Cukup lima menit sehari. Dalam seminggu, itu tiga puluh lima menit latihan.”",
  "targetDetik": 90,
  "berhasil": "Angka disebutkan dan dijelaskan manfaatnya."
 },
 {
  "teknik": "Bandingkan hal sulit dengan benda yang dikenal semua orang. Perumpamaan yang dekat lebih kuat daripada yang rumit.",
  "contoh": "“Belajar bicara itu seperti naik tangga, satu anak tangga setiap hari.”",
  "targetDetik": 90,
  "berhasil": "Perumpamaan sederhana dipakai dan langsung nyambung dengan topik."
 },
 {
  "teknik": "Tutup bicaramu dengan satu kalimat yang merangkum semuanya. Jika pendengar hanya ingat satu kalimat, itulah kalimatnya.",
  "contoh": "“Intinya, keberanian tumbuh dari latihan kecil yang diulang.”",
  "targetDetik": 60,
  "berhasil": "Ringkasan satu kalimat menyebut inti tanpa info baru."
 },
 {
  "teknik": "Jelaskan topik favoritmu dengan pembuka, tiga kalimat isi, contoh, dan ringkasan. Struktur kecil ini membuat penjelasan terasa rapi.",
  "contoh": "“Topik favoritku adalah memasak. Aku suka karena hasilnya bisa dibagi ke keluarga.”",
  "targetDetik": 120,
  "berhasil": "Penjelasan punya pembuka, isi, contoh, dan penutup yang jelas."
 },
 {
  "teknik": "Awali dengan pertanyaan, fakta mengejutkan, atau kalimat berani dalam 10 detik pertama. Hook yang baik membuat orang berhenti dan mendengarkan.",
  "contoh": "“Pernahkah kamu takut bicara, padahal idemu bagus?”",
  "targetDetik": 60,
  "berhasil": "Kalimat pertama langsung menarik perhatian tanpa basa-basi panjang."
 },
 {
  "teknik": "Pakai PREP: poin, alasan, contoh, lalu ulangi poin. Struktur ini cocok untuk pendapat apa pun.",
  "contoh": "“Menurutku latihan pagi itu baik. Alasannya pikiran masih segar. Contohnya aku lebih fokus. Jadi, latihan pagi layak dicoba.”",
  "targetDetik": 90,
  "berhasil": "Empat bagian PREP muncul berurutan dan poin akhir mengulang poin awal."
 },
 {
  "teknik": "Ceritakan pengalaman pribadi dengan detail kecil yang jujur, bukan dibuat-buat. Detail nyata membuat cerita terasa hidup.",
  "contoh": "“Tanganku gemetar waktu pertama kali memegang mikrofon di acara kampung.”",
  "targetDetik": 120,
  "berhasil": "Cerita pribadi punya satu detail nyata dan satu pelajaran."
 },
 {
  "teknik": "Sebut masalahnya dulu, baru tawarkan jalan keluarnya. Pendengar peduli pada solusi setelah merasa masalahnya nyata.",
  "contoh": "“Banyak orang takut mulai. Solusinya, mulai dari bicara satu menit ke teman.”",
  "targetDetik": 120,
  "berhasil": "Masalah dan solusi terdengar berpasangan dengan jelas."
 },
 {
  "teknik": "Batasi isi menjadi tiga poin dan beri nomor saat menyebutnya. Tiga poin mudah diingat pembicara dan pendengar.",
  "contoh": "“Ada tiga hal: napas tenang, kalimat pendek, dan latihan rutin.”",
  "targetDetik": 120,
  "berhasil": "Tiga poin disebut dengan nomor dan tidak melebar ke poin keempat."
 },
 {
  "teknik": "Sambung antar poin dengan kalimat jembatan seperti ‘selain itu’ atau ‘karena itu’. Transisi halus mencegah bicara terasa meloncat.",
  "contoh": "“Selain napas yang tenang, kita juga butuh kalimat yang pendek.”",
  "targetDetik": 120,
  "berhasil": "Setiap perpindahan poin memakai kalimat jembatan."
 },
 {
  "teknik": "Akhiri dengan kalimat yang mengulang pesan utama dengan kata yang lebih berkesan. Penutup yang nempel tinggal di kepala setelah kamu selesai.",
  "contoh": "“Suara kecil yang berani hari ini bisa jadi suara besar esok hari.”",
  "targetDetik": 90,
  "berhasil": "Penutup mengulang pesan utama tanpa membuka topik baru."
 },
 {
  "teknik": "Minta pendengar melakukan satu tindakan kecil yang jelas. Ajakan yang spesifik lebih mudah dilakukan daripada ajakan umum.",
  "contoh": "“Malam ini, rekam suaramu satu menit dan dengarkan dengan baik hati.”",
  "targetDetik": 90,
  "berhasil": "Ajakan menyebut tindakan, waktu, dan cara yang konkret."
 },
 {
  "teknik": "Susun pidato tiga menit: hook, tiga poin, cerita singkat, penutup. Latih dengan timer agar tidak melebihi waktu.",
  "contoh": "“Selamat pagi. Pernahkah rasa takut membuat kita diam? Hari ini aku berbagi tiga cara untuk mulai bicara.”",
  "targetDetik": 180,
  "berhasil": "Pidato selesai mendekati tiga menit dengan struktur lengkap."
 },
 {
  "teknik": "Perluas pidato menjadi lima menit dengan contoh di tiap poin, bukan poin baru. Kedalaman lebih baik daripada menambah daftar.",
  "contoh": "“Poin pertama adalah keberanian. Aku belajar ini saat pertama kali bicara di depan kelas.”",
  "targetDetik": 300,
  "berhasil": "Pidato lima menit tetap pada tiga poin dengan contoh yang memperdalam."
 },
 {
  "teknik": "Berdiri dengan kaki selebar bahu, bahu turun, dagu sejajar lantai. Postur tegak santai membuat napas dan suara lebih bebas.",
  "contoh": "“Selamat datang. Saya senang bisa berdiri dan berbagi di sini.”",
  "targetDetik": 60,
  "berhasil": "Postur tegak tanpa kaku selama bicara, bahu tidak naik ke telinga."
 },
 {
  "teknik": "Tatap satu orang selama tiga detik atau satu kalimat pendek, lalu berpindah. Kontak mata singkat terasa hangat, bukan menatap tajam.",
  "contoh": "“Terima kasih sudah hadir. Kehadiran kalian membuat acara ini berarti.”",
  "targetDetik": 75,
  "berhasil": "Kamu berpindah tatapan tiap selesai satu kalimat."
 },
 {
  "teknik": "Senyum sebelum kata pertama, bukan setelahnya. Senyum pembuka menurunkan tegang di wajahmu dan di ruangan.",
  "contoh": "“Halo semuanya, senang sekali bertemu hari ini.”",
  "targetDetik": 60,
  "berhasil": "Senyum muncul sebelum mulai bicara dan suara terdengar ramah."
 },
 {
  "teknik": "Gerakkan tangan mengikuti kata: tunjuk angka dengan jari, buka telapak saat menawarkan ide. Tangan yang membantu kata membuat pesan lebih jelas.",
  "contoh": "“Ada dua pilihan: mulai hari ini, atau menunggu besok.”",
  "targetDetik": 90,
  "berhasil": "Gerak tangan sesuai dengan kata yang diucapkan, bukan bergerak acak."
 },
 {
  "teknik": "Jangan bersembunyi di balik meja, catatan, atau tangan di saku terus-menerus. Tubuh yang terlihat membuat pendengar merasa diajak bicara.",
  "contoh": "“Saya akan jelaskan dengan sederhana, langkah demi langkah.”",
  "targetDetik": 90,
  "berhasil": "Wajah dan tangan terlihat jelas selama bicara."
 },
 {
  "teknik": "Pindah posisi hanya saat berganti poin, lalu berhenti dan bicara. Gerak yang punya alasan terlihat percaya diri, mondar-mandir terlihat cemas.",
  "contoh": "“Poin pertama selesai. Sekarang kita masuk ke poin kedua.”",
  "targetDetik": 120,
  "berhasil": "Kamu berpindah posisi tepat saat ganti poin dan berhenti saat bicara."
 },
 {
  "teknik": "Biarkan wajah ikut bercerita: alis naik saat bertanya, senyum saat kabar baik. Wajah datar membuat kata bagus terdengar membosankan.",
  "contoh": "“Kabar baiknya, latihan kecil ini benar-benar bisa dilakukan siapa saja.”",
  "targetDetik": 90,
  "berhasil": "Ekspresi wajah berubah mengikuti isi kalimat."
 },
 {
  "teknik": "Tatap lensa kamera seperti menatap mata satu teman. Letakkan catatan tepat di bawah kamera agar mata tidak jauh melirik.",
  "contoh": "“Halo teman-teman yang menonton dari rumah, terima kasih sudah bergabung.”",
  "targetDetik": 120,
  "berhasil": "Tatapan ke kamera terasa langsung dan tidak sering melirik ke samping."
 },
 {
  "teknik": "Taruh catatan dan andalkan tiga kata kunci di kepala. Jika lupa, jeda dan ingat kata kunci berikutnya, bukan kalimat persisnya.",
  "contoh": "“Tiga kata kunciku: berani, tenang, dan rutin.”",
  "targetDetik": 150,
  "berhasil": "Kamu bicara tanpa membaca catatan dan tetap sampai ke penutup."
 },
 {
  "teknik": "Gabungkan postur, mata, senyum, tangan, dan gerak dalam satu penampilan utuh. Rekam video untuk melihat tubuhmu seperti pendengar melihatnya.",
  "contoh": "“Hari ini aku tampil dengan tubuh yang tenang dan suara yang jelas.”",
  "targetDetik": 180,
  "berhasil": "Video menunjukkan postur, kontak mata, dan gerak tangan bekerja bersama."
 },
 {
  "teknik": "Anggap bicara ke satu orang adalah obrolan, bukan pertunjukan. Tanya kabar dulu agar suasana cair sebelum masuk isi.",
  "contoh": "“Apa kabar? Aku mau cerita sedikit tentang pengalamanku minggu ini.”",
  "targetDetik": 90,
  "berhasil": "Obrolan satu lawan satu mengalir dan lawan bicara menanggapi."
 },
 {
  "teknik": "Bagi tatapan dan giliran bicara ke dua orang secara bergantian. Sebut nama mereka agar keduanya merasa dilibatkan.",
  "contoh": "“Rina, menurutmu bagaimana? Budi, kamu setuju dengan pendapat itu?”",
  "targetDetik": 90,
  "berhasil": "Kedua orang mendapat tatapan dan kesempatan menanggapi."
 },
 {
  "teknik": "Di kelompok kecil, mulai dengan pertanyaan ringan ke semua orang. Orang yang sudah bersuara sekali lebih mudah mendengarkan dan bertanya.",
  "contoh": "“Siapa di sini yang pernah grogi sebelum bicara? Saya juga pernah.”",
  "targetDetik": 120,
  "berhasil": "Minimal satu anggota kelompok menanggapi pertanyaan pembukamu."
 },
 {
  "teknik": "Di kelas atau kantor, sebut tujuan presentasi di kalimat kedua. Orang sibuk menghargai pembicara yang langsung jelas maksudnya.",
  "contoh": "“Selamat pagi. Tujuan saya hari ini adalah menjelaskan rencana minggu depan.”",
  "targetDetik": 150,
  "berhasil": "Tujuan presentasi jelas dalam 30 detik pertama."
 },
 {
  "teknik": "Perhatikan wajah pendengar: anggukan berarti lanjut, dahi berkerut berarti perlu contoh. Membaca reaksi membuatmu menyesuaikan, bukan sekadar membaca naskah.",
  "contoh": "“Saya lihat ada yang bingung. Saya beri contoh yang lebih sederhana, ya.”",
  "targetDetik": 150,
  "berhasil": "Kamu mengubah penjelasan berdasarkan reaksi yang terlihat."
 },
 {
  "teknik": "Jika lupa materi, jeda, minum air, lalu ringkas poin terakhir dan lanjut ke poin berikutnya. Pendengar jarang tahu kamu melewatkan sesuatu.",
  "contoh": "“Poin terakhir tadi adalah latihan rutin. Berikutnya, kita bahas cara menjaga semangat.”",
  "targetDetik": 120,
  "berhasil": "Kamu pulih dari lupa tanpa minta maaf berlebihan dan tetap lanjut."
 },
 {
  "teknik": "Penonton diam bukan berarti bosan; bisa jadi mereka sedang berpikir. Beri pertanyaan mudah agar satu orang berani menjawab.",
  "contoh": "“Coba angkat tangan, siapa yang sudah pernah mencoba cara ini?”",
  "targetDetik": 120,
  "berhasil": "Kamu mengajak penonton diam untuk merespons dengan cara yang ringan."
 },
 {
  "teknik": "Dengarkan pertanyaan sampai selesai, ulangi intinya, baru jawab. Mengulang pertanyaan memberi waktu berpikir dan membuat penanya merasa didengar.",
  "contoh": "“Pertanyaannya, bagaimana kalau masih malu? Jawabannya, mulai dari satu orang dulu.”",
  "targetDetik": 150,
  "berhasil": "Pertanyaan diulang intinya sebelum dijawab."
 },
 {
  "teknik": "Tampil tujuh menit dibangun bertahap: hari ini latih versi padatnya dengan tiga poin dan cerita. Stamina bicara tumbuh dari durasi yang naik pelan.",
  "contoh": "“Tujuh menit ke depan, kita akan berjalan dari rasa takut menuju keberanian.”",
  "targetDetik": 300,
  "berhasil": "Kamu bicara lima menit penuh tanpa kehilangan alur, siap naik ke tujuh menit."
 },
 {
  "teknik": "Cari panggung kecil nyata: acara keluarga, komunitas, atau kelas. Pengalaman nyata satu kali mengalahkan sepuluh kali membayangkan.",
  "contoh": "“Terima kasih atas kesempatan ini. Saya ingin berbagi cerita singkat.”",
  "targetDetik": 300,
  "berhasil": "Kamu tampil di depan orang sungguhan dan menyelesaikan penampilanmu."
 },
 {
  "teknik": "Tulis di slide hanya kata kunci besar, bukan kalimat lengkap. Slide adalah papan penunjuk, bukan naskah yang dibaca.",
  "contoh": "“Slide ini hanya berisi tiga kata: berani, tenang, rutin.”",
  "targetDetik": 120,
  "berhasil": "Slide berisi kata kunci dan kamu menjelaskan dengan kata-katamu sendiri."
 },
 {
  "teknik": "Satu slide membawa satu ide; jika ada ide kedua, buat slide baru. Pendengar tidak perlu memilih harus membaca yang mana.",
  "contoh": "“Slide ini khusus membahas napas. Slide berikutnya baru membahas suara.”",
  "targetDetik": 120,
  "berhasil": "Setiap slide punya satu ide yang bisa disebut dalam satu kalimat."
 },
 {
  "teknik": "Pilih gambar yang menunjukkan cerita, lalu jelaskan apa yang harus dilihat pendengar. Gambar tanpa arahan hanya jadi latar.",
  "contoh": "“Perhatikan foto ini. Di sinilah latihan pertama saya dimulai.”",
  "targetDetik": 150,
  "berhasil": "Kamu mengarahkan mata pendengar ke bagian penting gambar."
 },
 {
  "teknik": "Buka presentasi dengan masalah atau pertanyaan sebelum memperkenalkan diri panjang lebar. Rasa penasaran membuat orang bertahan.",
  "contoh": "“Berapa banyak ide bagus yang hilang karena kita takut bicara?”",
  "targetDetik": 120,
  "berhasil": "Pembuka presentasi menarik perhatian dalam 20 detik pertama."
 },
 {
  "teknik": "Jelaskan grafik dengan urutan judul, tren utama, lalu artinya bagi pendengar. Jangan membaca semua angka satu per satu.",
  "contoh": "“Grafik ini menunjukkan latihan naik tiap minggu. Artinya, kebiasaan kecil bekerja.”",
  "targetDetik": 180,
  "berhasil": "Grafik dijelaskan dari tren besar ke arti, bukan dibaca angka demi angka."
 },
 {
  "teknik": "Saat demo langsung, ucapkan apa yang akan kamu lakukan sebelum melakukannya. Narasi mencegah pendengar bingung melihat gerakanmu.",
  "contoh": "“Sekarang saya klik tombol ini, dan kita lihat hasilnya bersama.”",
  "targetDetik": 180,
  "berhasil": "Setiap langkah demo diucapkan sebelum atau saat dilakukan."
 },
 {
  "teknik": "Bagi waktu presentasi per bagian dan latih dengan timer. Bagian penutup harus tetap dapat waktu, bukan dikorbankan.",
  "contoh": "“Kita punya sepuluh menit: dua untuk pembuka, enam untuk isi, dua untuk penutup.”",
  "targetDetik": 180,
  "berhasil": "Presentasi selesai dalam waktu dengan penutup yang utuh."
 },
 {
  "teknik": "Siapkan ringkasan satu halaman berisi poin dan langkah tindak lanjut. Handout yang baik membuat pendengar tidak perlu mencatat semuanya.",
  "contoh": "“Ringkasan ini bisa dibawa pulang. Di dalamnya ada tiga langkah latihan.”",
  "targetDetik": 150,
  "berhasil": "Ringkasan satu halaman berisi poin utama dan langkah berikutnya."
 },
 {
  "teknik": "Presentasi sepuluh menit dilatih sebagai versi padat lima menit hari ini, dengan slide kata kunci. Naikkan durasi setelah alurnya kokoh.",
  "contoh": "“Dalam presentasi ini, kita bahas tiga hal yang membuat bicara terasa lebih mudah.”",
  "targetDetik": 300,
  "berhasil": "Presentasi padat selesai lima menit dengan slide yang mendukung, bukan menggantikan bicara."
 },
 {
  "teknik": "Tampil ala profesional berarti rapi, tepat waktu, dan siap menjawab pertanyaan. Kerapian kecil seperti cek alat sebelum mulai adalah bagian dari profesionalisme.",
  "contoh": "“Terima kasih. Saya siap menjawab pertanyaan tentang materi tadi.”",
  "targetDetik": 300,
  "berhasil": "Presentasi rapi, tepat waktu, dan ditutup dengan kesiapan menjawab pertanyaan."
 },
 {
  "teknik": "Ambil topik acak, pikir 10 detik, lalu bicara dengan satu poin dan satu contoh. Spontan bukan berarti tanpa arah.",
  "contoh": "“Topiknya hujan. Menurutku hujan mengajarkan kita untuk bersiap sebelum berangkat.”",
  "targetDetik": 60,
  "berhasil": "Kamu bicara satu menit tentang topik acak tanpa berhenti lama."
 },
 {
  "teknik": "Pakai PREP untuk menjawab spontan: poin cepat, alasan, contoh, ulangi poin. Struktur menyelamatkanmu saat waktu berpikir pendek.",
  "contoh": "“Saya setuju. Alasannya sederhana. Contohnya terlihat tiap hari. Jadi saya tetap setuju.”",
  "targetDetik": 90,
  "berhasil": "Jawaban spontan punya poin, alasan, dan contoh yang runtut."
 },
 {
  "teknik": "Saat pertanyaan datang, bernapas dulu, lalu jawab bagian yang paling kamu kuasai. Tenang tiga detik terasa lama bagimu, tapi biasa bagi pendengar.",
  "contoh": "“Pertanyaan bagus. Bagian yang saya kuasai adalah cara memulainya.”",
  "targetDetik": 90,
  "berhasil": "Kamu menjawab tanpa panik setelah jeda napas yang tenang."
 },
 {
  "teknik": "Mengaku tidak tahu itu jujur dan profesional, asal diikuti cara mencari jawabannya. Mengarang jawaban jauh lebih berbahaya.",
  "contoh": "“Saya belum tahu jawabannya. Saya akan cek dan sampaikan besok.”",
  "targetDetik": 60,
  "berhasil": "Kamu mengaku tidak tahu dengan tenang dan menawarkan tindak lanjut."
 },
 {
  "teknik": "Untuk pertanyaan sulit, pisahkan fakta dari pendapat dan jawab satu per satu. Memecah pertanyaan besar membuatnya bisa dijawab.",
  "contoh": "“Ada dua bagian di pertanyaan itu. Saya jawab bagian pertama dulu.”",
  "targetDetik": 150,
  "berhasil": "Pertanyaan sulit dipecah dan dijawab bagian demi bagian."
 },
 {
  "teknik": "Debat santai berarti menyerang ide, bukan orangnya. Awali dengan menghargai pendapat lawan sebelum menyampaikan perbedaanmu.",
  "contoh": "“Pendapatmu masuk akal. Saya melihatnya dari sisi lain, yaitu soal waktu latihan.”",
  "targetDetik": 180,
  "berhasil": "Kamu berbeda pendapat tanpa nada menyerang pribadi."
 },
 {
  "teknik": "Improv cerita: ambil benda di dekatmu dan jadikan awal cerita. Benda biasa bisa jadi pintu cerita yang tidak terduga.",
  "contoh": "“Sendok ini mengingatkanku pada dapur nenek di pagi hari.”",
  "targetDetik": 120,
  "berhasil": "Cerita improvisasi mengalir dari benda yang dipilih acak."
 },
 {
  "teknik": "MC dadakan cukup pegang tiga hal: sapa, sebut acara, undang pembicara berikutnya. Sisanya bisa menyusul sambil jalan.",
  "contoh": "“Selamat malam semuanya. Acara berikutnya adalah penampilan dari kelompok dua.”",
  "targetDetik": 120,
  "berhasil": "Kamu membuka acara dan mengundang pembicara berikutnya dengan jelas."
 },
 {
  "teknik": "Dalam wawancara, jawab dengan cerita singkat, bukan hanya ya atau tidak. Tambahkan contoh agar jawabanmu berkesan.",
  "contoh": "“Saya pernah grogi sekali. Waktu itu saya latihan napas, dan akhirnya berani tampil.”",
  "targetDetik": 180,
  "berhasil": "Jawaban wawancara berisi cerita dan pelajaran, bukan jawaban satu kata."
 },
 {
  "teknik": "Spontan tiga menit: pilih topik, buat tiga poin di kepala, lalu bicara sampai penutup. Ini ujian kecil kesiapanmu bicara kapan saja.",
  "contoh": "“Topik saya adalah keberanian. Ada tiga hal yang ingin saya sampaikan.”",
  "targetDetik": 180,
  "berhasil": "Bicara spontan tiga menit selesai dengan tiga poin dan penutup."
 },
 {
  "teknik": "Pidato inspiratif berangkat dari cerita nyata menuju pesan yang lebih besar. Orang terinspirasi oleh perjalanan, bukan slogan kosong.",
  "contoh": "“Dulu aku takut bersuara. Hari ini aku berdiri di sini untuk bercerita.”",
  "targetDetik": 240,
  "berhasil": "Pidato punya cerita nyata dan pesan besar yang nyambung."
 },
 {
  "teknik": "Cerita yang menggerakkan punya tokoh, rintangan, dan perubahan. Tunjukkan perubahan itu lewat adegan, bukan hanya dikatakan.",
  "contoh": "“Ia gemetar di pintu ruangan, lalu melangkah masuk dan mulai bicara.”",
  "targetDetik": 240,
  "berhasil": "Cerita menunjukkan perubahan tokoh lewat adegan yang jelas."
 },
 {
  "teknik": "Humor secukupnya lahir dari pengalaman sendiri yang ringan, bukan mengejek orang lain. Satu tawa kecil cukup untuk mencairkan ruangan.",
  "contoh": "“Dulu mikrofon terasa seperti benda asing. Sekarang kami sudah berteman.”",
  "targetDetik": 180,
  "berhasil": "Humor ringan membuat pendengar tersenyum tanpa menyinggung siapa pun."
 },
 {
  "teknik": "Kenali ciri khas suaramu: tempo, pilihan kata, atau cara bercerita. Suara khas yang jujur lebih diingat daripada meniru orang lain.",
  "contoh": "“Gaya saya sederhana: cerita dulu, baru pelajaran di akhir.”",
  "targetDetik": 180,
  "berhasil": "Kamu bisa menyebut ciri khas bicaramu dan menunjukkannya saat tampil."
 },
 {
  "teknik": "Panggung lebih besar hanya berarti jarak lebih jauh; tekniknya sama: napas, jeda, tatapan bergantian. Besarkan volume dan gerak sedikit, bukan kepribadianmu.",
  "contoh": "“Selamat malam semuanya. Terima kasih sudah hadir di ruangan besar ini.”",
  "targetDetik": 300,
  "berhasil": "Kamu tampil dengan volume dan gerak yang menjangkau baris belakang."
 },
 {
  "teknik": "Sesi tanya jawab penuh: dengarkan, ulangi inti, jawab singkat, tawarkan lanjut. Kendali ruangan ada di tangan yang tenang.",
  "contoh": "“Terima kasih pertanyaannya. Intinya tentang cara mulai, dan jawabannya adalah langkah kecil.”",
  "targetDetik": 300,
  "berhasil": "Beberapa pertanyaan dijawab runtut tanpa kehilangan kendali waktu."
 },
 {
  "teknik": "Rekam penampilan penuh dan nilai dengan daftar cek: suara, struktur, tubuh, waktu. Nilai dengan jujur tapi tetap baik hati ke diri sendiri.",
  "contoh": "“Dari rekaman ini, strukturku sudah rapi. Berikutnya aku perbaiki kontak mata.”",
  "targetDetik": 300,
  "berhasil": "Evaluasi total menghasilkan satu kekuatan dan satu hal untuk diperbaiki."
 },
 {
  "teknik": "Pilih satu kelemahan terbesar dan latih khusus selama beberapa hari. Memperbaiki satu hal tuntas lebih terasa daripada menyentuh semuanya.",
  "contoh": "“Kelemahanku adalah bicara terlalu cepat. Minggu ini aku latih jeda.”",
  "targetDetik": 180,
  "berhasil": "Satu kelemahan dipilih dan dilatih dengan cara yang spesifik."
 },
 {
  "teknik": "Gladi bersih berarti tampil persis seperti hari H: pakaian, alat, urutan, dan waktu. Kejutan kecil ditemukan saat gladi, bukan saat tampil.",
  "contoh": "“Kita mulai gladi dari awal, sama seperti acara sebenarnya.”",
  "targetDetik": 300,
  "berhasil": "Gladi selesai tanpa berhenti dan semua alat berfungsi."
 },
 {
  "teknik": "Di puncak gunung, tampilkan pidato terbaikmu dan rayakan perjalananmu. Setelah ini, gunung berikutnya adalah tampil lebih sering di dunia nyata.",
  "contoh": "“Aku mulai dari suara kecil yang gemetar. Hari ini aku bicara dengan berani.”",
  "targetDetik": 300,
  "berhasil": "Pidato puncak selesai dan kamu bisa menyebut perjalanan belajarmu dengan bangga."
 }
];

export const LEVELS: Level[] = CHAPTERS.flatMap((ch) =>
  ch.levels.map((title, i) => {
    const id = (ch.id - 1) * 10 + i + 1;
    const detail = LEVEL_DETAIL[id - 1]!;
    const minutes = Math.min(3 + Math.floor(id / 8), 15);
    const target = detail.targetDetik >= 60
      ? `${Math.round(detail.targetDetik / 60 * 10) / 10} menit`.replace(".0 ", " ")
      : `${detail.targetDetik} detik`;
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
      targetDetik: detail.targetDetik,
      mission: `${title}: ${ch.goal} Target bicara kali ini ±${target}.`,
      steps: [
        `Tekniknya: ${detail.teknik}`,
        `Contoh mulai: ${detail.contoh} Lalu lanjutkan dengan kata-katamu sendiri sampai ±${target}.`,
        fokus,
        `Tanda berhasil: ${detail.berhasil} Rekam di menu Latihan, dengarkan sekali, catat 1 hal bagus dan 1 hal diperbaiki.`,
      ],
    };
  }),
);

// 88 materi: id 1-44 materi lama (judul sama, isi ditulis ulang unik),
// id 45-88 materi baru Fase 2. ID lama dipertahankan agar progres
// "sudah dibaca" pengguna tidak hilang.
export const MATERIALS: Material[] = [
 {
  "id": 1,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Kenapa Grogi Itu Normal",
  "body": [
   "Grogi adalah reaksi alami tubuh saat merasa diperhatikan. Jantung berdebar, telapak tangan berkeringat, dan pikiran terasa kosong bukan tanda kamu tidak bisa bicara. Itu tanda tubuh sedang menyiapkan energi untuk menghadapi situasi penting.",
   "Saat grogi datang, beri nama perasaan itu dalam hati: 'Aku grogi, dan ini normal.' Lalu tarik napas pelan, rasakan kaki menempel di lantai, dan fokus pada satu kalimat pertama saja, bukan seluruh penampilan.",
   "Jebakannya adalah melawan grogi dengan memaksa diri harus tenang total. Itu justru membuat makin tegang. Solusinya, terima grogi sebagai teman, lalu tetap mulai bicara dengan kalimat pendek yang sudah kamu siapkan."
  ],
  "contoh": "'Jujur, saya agak grogi, tapi saya senang bisa berbagi cerita ini dengan teman-teman.'",
  "practice": "Selama 3 menit, berdiri dan ucapkan kalimat pembuka itu 5 kali dengan suara jelas. Setiap kali selesai, catat rasa grogimu dari skala 1 sampai 10."
 },
 {
  "id": 2,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Introvert Bisa Jadi Pembicara Hebat",
  "body": [
   "Introvert bukan berarti tidak bisa bicara di depan orang. Introvert biasanya lebih suka berpikir dulu sebelum bicara, dan itu justru kekuatan: kata-katamu lebih terpilih, pendengar merasa didengarkan, dan persiapanmu biasanya matang.",
   "Gunakan gaya introvertmu. Siapkan poin utama sebelum tampil, bicara dengan tenang tanpa perlu jadi ramai, dan sisipkan jeda untuk berpikir. Kamu tidak harus meniru pembicara yang heboh agar dianggap bagus.",
   "Jebakannya adalah membandingkan diri dengan orang ekstrovert yang luwes. Perbandingan itu membuatmu merasa kurang. Solusinya, bandingkan dirimu hari ini dengan dirimu minggu lalu, lalu lihat kemajuan kecilmu."
  ],
  "contoh": "'Saya bukan orang yang paling ramai, tapi hari ini saya ingin berbagi satu hal yang benar-benar saya yakini.'",
  "practice": "Tulis 3 kekuatan introvertmu, misalnya suka mendengar atau teliti. Lalu ucapkan satu kekuatan itu dengan lantang selama 3 menit bergantian dengan contoh nyatanya."
 },
 {
  "id": 3,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Mindset Bertumbuh",
  "body": [
   "Mindset bertumbuh artinya percaya kemampuan bicara bisa dilatih, bukan bakat lahir saja. Orang yang hari ini lancar dulunya juga pernah gugup, salah kata, dan lupa materi. Bedanya, mereka terus berlatih sedikit demi sedikit.",
   "Ubah kalimat di kepalamu. Ganti 'Aku memang tidak bisa bicara' menjadi 'Aku belum lancar, tapi aku sedang belajar.' Kata 'belum' membuka pintu untuk mencoba lagi tanpa menghakimi diri sendiri.",
   "Jebakannya adalah ingin langsung sempurna dalam sekali tampil. Sekali gagal lalu berhenti. Solusinya, anggap setiap tampil sebagai latihan, bukan ujian akhir. Nilai prosesnya, bukan hanya hasilnya."
  ],
  "contoh": "'Saya belum selancar yang saya mau, tapi setiap latihan membuat saya selangkah lebih berani.'",
  "practice": "Selama 5 menit, tulis satu kalimat negatif tentang bicaramu, lalu tulis ulang menjadi kalimat bertumbuh. Ucapkan kalimat baru itu 10 kali dengan suara yakin."
 },
 {
  "id": 4,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Target Kecil yang Menang",
  "body": [
   "Target besar seperti 'harus berani presentasi di depan 100 orang' terasa menakutkan dan mudah ditunda. Target kecil terasa ringan, jelas, dan memberi rasa menang yang membuatmu ingin lanjut lagi.",
   "Pecah targetmu jadi langkah mungil. Misalnya hari ini berani menyapa satu orang, besok bertanya satu kalimat di kelas, lusa bercerita 1 menit ke teman. Setiap langkah selesai, beri tanda centang dan rayakan.",
   "Jebakannya adalah membuat target kecil tapi terlalu banyak sekaligus. Akhirnya tidak ada yang selesai. Solusinya, pilih satu target saja per hari, yang bisa selesai dalam waktu kurang dari 5 menit."
  ],
  "contoh": "'Target saya hari ini sederhana: berani mengucapkan satu kalimat di depan tiga teman.'",
  "practice": "Pilih satu target kecil hari ini, lakukan dalam 5 menit, lalu tulis di catatan: apa yang kamu lakukan dan bagaimana rasanya setelah selesai."
 },
 {
  "id": 5,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Suara dan Gaya Alami Kamu",
  "body": [
   "Setiap orang punya suara dan gaya bicara alami. Ada yang lembut, ada yang tegas, ada yang pelan tapi jelas. Gaya alami itu bukan kekurangan, itu ciri khas yang membuat pendengar mengingatmu.",
   "Rekam suaramu saat membaca satu paragraf, lalu dengarkan tanpa menghakimi. Perhatikan tempo, nada, dan kata yang sering kamu pakai. Dari situ kamu tahu bagian mana yang sudah enak didengar dan mana yang perlu dilatih.",
   "Jebakannya adalah meniru suara orang lain sampai terasa palsu dan melelahkan. Solusinya, poles gaya aslimu saja: lebih jelas, lebih pelan, dan lebih yakin, tanpa mengubah jadi orang lain."
  ],
  "contoh": "'Suara saya memang pelan, jadi saya akan bicara lebih jelas dan memberi jeda agar mudah diikuti.'",
  "practice": "Rekam dirimu membaca teks apa saja selama 1 menit. Dengarkan, lalu tulis 2 hal yang kamu suka dari suaramu dan 1 hal yang ingin kamu perbaiki."
 },
 {
  "id": 6,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Kekuatan Cerita Pribadi",
  "body": [
   "Cerita pribadi adalah bahan bicara yang paling kuat karena hanya kamu yang mengalaminya. Pendengar lebih mudah percaya dan mengingat pesan yang datang dari pengalaman nyata, bukan teori kosong.",
   "Siapkan bank cerita kecil: pengalaman gagal, momen malu, pelajaran dari keluarga, atau hal lucu di perjalanan. Tulis awal, masalah, dan pelajaran dari tiap cerita dalam 3 kalimat saja agar mudah diingat.",
   "Jebakannya adalah bercerita terlalu panjang tanpa arah, sampai pendengar bingung intinya. Solusinya, sebelum bercerita tentukan satu pelajaran yang ingin disampaikan, lalu potong detail yang tidak mendukung pelajaran itu."
  ],
  "contoh": "'Dulu saya pernah lupa materi di depan kelas. Dari situ saya belajar, persiapan kecil jauh lebih menolong daripada hafalan panjang.'",
  "practice": "Selama 5 menit, tulis satu pengalaman pribadi dalam 3 kalimat: kejadian, masalah, pelajaran. Lalu ceritakan dengan suara lantang satu kali."
 },
 {
  "id": 7,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Zona Nyaman dan Peta Berani",
  "body": [
   "Zona nyaman adalah tempat kamu merasa aman, misalnya bicara dengan teman dekat. Di luar zona itu ada zona berani, tempat kamu sedikit gugup tapi masih bisa belajar. Di situlah kemampuanmu tumbuh.",
   "Buat peta berani dari yang paling ringan sampai paling menantang. Misalnya: bicara ke cermin, ke satu teman, ke kelompok kecil, lalu ke kelas. Naik satu tingkat saja setiap kali kamu sudah agak terbiasa.",
   "Jebakannya adalah melompat terlalu jauh, misalnya langsung tampil di panggung besar. Itu bisa membuat trauma dan kapok. Solusinya, naik tangga pelan-pelan, satu anak tangga dalam satu waktu."
  ],
  "contoh": "'Hari ini saya masih di zona nyaman, minggu ini saya coba satu langkah berani: bertanya di forum kecil.'",
  "practice": "Gambar tangga 5 tingkat di kertas. Isi tiap tingkat dengan situasi bicara dari paling mudah ke paling sulit. Lingkari tingkat yang akan kamu coba minggu ini."
 },
 {
  "id": 8,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Jurnal Bicara Harian",
  "body": [
   "Jurnal bicara adalah catatan singkat tentang pengalamanmu bicara setiap hari. Catatan ini membantumu melihat pola: kapan kamu berani, kapan kamu menghindar, dan apa yang membuatmu lebih tenang.",
   "Cukup tulis 3 hal setiap malam: satu momen bicara hari ini, perasaanmu saat itu, dan satu hal yang ingin dicoba besok. Tidak perlu panjang, yang penting jujur dan rutin.",
   "Jebakannya adalah menulis hanya saat gagal, sehingga jurnal terasa seperti daftar kesalahan. Solusinya, tulis juga keberhasilan kecilmu. Otak perlu bukti bahwa kamu sebenarnya bisa."
  ],
  "contoh": "'Hari ini saya berani menyapa tetangga lebih dulu. Rasanya canggung sebentar, tapi setelah itu lega. Besok saya coba bertanya kabar.'",
  "practice": "Selama 4 menit, tulis jurnal hari ini dengan format momen, perasaan, dan rencana besok. Baca ulang dengan suara pelan sebelum tidur."
 },
 {
  "id": 9,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Teknik Napas Kotak",
  "body": [
   "Napas kotak adalah teknik menenangkan diri dengan pola empat sisi yang sama panjang, seperti menggambar kotak dengan napas. Teknik ini dipakai banyak orang sebelum tampil karena sederhana dan cepat terasa efeknya.",
   "Caranya: tarik napas 4 hitungan, tahan 4 hitungan, hembuskan 4 hitungan, lalu tahan kosong 4 hitungan. Ulangi 4 putaran. Duduk tegak, bahu rileks, dan hitung dalam hati dengan tempo pelan.",
   "Jebakannya adalah menarik napas terlalu dalam sampai dada terasa sesak. Solusinya, tarik napas secukupnya saja, lembut dan tenang. Kalau pusing, berhenti dan bernapas biasa dulu."
  ],
  "contoh": "Dalam hati: 'Tarik... dua... tiga... empat. Tahan... dua... tiga... empat. Hembus... dua... tiga... empat.'",
  "practice": "Lakukan napas kotak 4 putaran selama sekitar 3 menit. Setelah selesai, ucapkan satu kalimat pembuka presentasimu dengan suara tenang."
 },
 {
  "id": 10,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Pernapasan Diafragma",
  "body": [
   "Pernapasan diafragma adalah bernapas memakai perut, bukan hanya dada. Napas ini lebih dalam dan stabil, membuat suara lebih kuat, tidak cepat habis, dan tubuh terasa lebih tenang saat bicara.",
   "Letakkan satu tangan di perut dan satu di dada. Tarik napas lewat hidung sampai tangan di perut terdorong keluar, sementara dada relatif diam. Hembuskan pelan lewat mulut sambil mengucapkan bunyi 'sss' panjang.",
   "Jebakannya adalah mengangkat bahu saat menarik napas, tanda napas masih dangkal di dada. Solusinya, turunkan bahu, longgarkan perut, dan bayangkan balon di perutmu mengembang pelan."
  ],
  "contoh": "'Saya tarik napas, perut mengembang, lalu saya bicara dengan suara yang keluar dari perut, bukan dari tenggorokan.'",
  "practice": "Latih napas diafragma 5 menit: 10 kali napas perut, lalu baca satu paragraf keras-keras sambil menjaga perut tetap aktif bergerak."
 },
 {
  "id": 11,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Relaksasi Sebelum Tampil",
  "body": [
   "Tubuh yang tegang membuat suara bergetar dan pikiran sulit fokus. Relaksasi singkat sebelum tampil membantu melepaskan ketegangan di bahu, rahang, tangan, dan kaki yang sering tidak disadari.",
   "Lakukan urutan ini: putar bahu 5 kali, goyangkan tangan, buka-tutup rahang pelan, lalu tegangkan seluruh tubuh 5 detik dan lepaskan. Rasakan bedanya. Akhiri dengan 3 napas pelan dan senyum kecil.",
   "Jebakannya adalah relaksasi sambil terus memikirkan kemungkinan gagal. Tubuh rileks tapi pikiran tetap tegang. Solusinya, fokuskan perhatian pada rasa di tubuh, misalnya hangatnya tangan atau beratnya kaki di lantai."
  ],
  "contoh": "'Bahu turun, rahang longgar, tangan santai. Saya siap mulai dengan tenang.'",
  "practice": "Lakukan rangkaian relaksasi di atas selama 4 menit, lalu berdiri dan ucapkan kalimat pertama materimu seolah penonton sudah di depanmu."
 },
 {
  "id": 12,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Mengubah Cemas Jadi Energi",
  "body": [
   "Rasa cemas dan rasa semangat sebenarnya mirip di tubuh: jantung berdebar dan energi naik. Bedanya ada pada label yang kita beri. Kalau dilabeli cemas, kita ingin kabur. Kalau dilabeli semangat, kita siap tampil.",
   "Saat jantung mulai berdebar, katakan dalam hati: 'Ini energi, aku bersemangat.' Lalu salurkan energi itu ke suara yang lebih hidup, gerakan tangan yang wajar, dan kontak mata ke pendengar.",
   "Jebakannya adalah berusaha menghilangkan debaran sampai habis sebelum mulai. Itu jarang berhasil dan membuang waktu. Solusinya, mulai saja sambil berdebar. Biasanya setelah 30 detik pertama, tubuh menyesuaikan sendiri."
  ],
  "contoh": "'Jantung saya berdebar karena saya peduli dengan materi ini. Energi ini akan saya pakai untuk bicara dengan semangat.'",
  "practice": "Selama 3 menit, jalan cepat di tempat sampai jantung berdebar, lalu langsung presentasikan pembuka materimu dengan energi itu. Rasakan bedanya."
 },
 {
  "id": 13,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Artikulasi dan Diksi",
  "body": [
   "Artikulasi adalah kejelasan bunyi setiap kata, sedangkan diksi adalah pilihan kata yang tepat. Suara yang keras belum tentu jelas. Pendengar lebih nyaman mendengar kata yang diucapkan tuntas, terutama huruf akhir seperti k, t, dan s.",
   "Latih dengan membaca keras-keras dan melebihkan gerakan bibir serta lidah. Ucapkan kalimat sulit pelan-pelan dulu, misalnya 'Kuku kaki kakakku kaku-kaku', baru naikkan kecepatan sedikit demi sedikit.",
   "Jebakannya adalah bicara cepat sambil menelan akhir kata, sehingga terdengar bergumam. Solusinya, pelankan tempo 20 persen dan pastikan kata terakhir tiap kalimat terdengar jelas sebelum lanjut."
  ],
  "contoh": "'Saya akan menjelaskan tiga langkah sederhana yang bisa langsung dipraktikkan hari ini.'",
  "practice": "Baca satu paragraf selama 3 menit dengan gerakan mulut dilebihkan. Rekam, lalu dengarkan apakah akhir tiap kata terdengar jelas."
 },
 {
  "id": 14,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Volume, Tempo, Ritme",
  "body": [
   "Volume adalah keras-lembut suara, tempo adalah cepat-lambatnya, dan ritme adalah pola naik-turunnya. Tiga hal ini membuat bicara terasa hidup. Suara yang datar dan monoton membuat pendengar cepat mengantuk, sebagus apa pun isinya.",
   "Atur volume agar orang di baris belakang mendengar tanpa kamu berteriak. Variasikan tempo: pelan saat poin penting, sedikit cepat saat bercerita seru. Beri jeda singkat di antara bagian agar pendengar bisa mencerna.",
   "Jebakannya adalah bicara dengan satu tempo kencang dari awal sampai akhir karena grogi. Solusinya, tandai naskahmu: garis bawah untuk kata penting yang diucapkan pelan, dan tanda jeda untuk berhenti sejenak."
  ],
  "contoh": "'Perhatikan ini... (jeda) satu kebiasaan kecil, yang kalau dilakukan setiap hari, hasilnya luar biasa.'",
  "practice": "Ambil 5 kalimat materimu. Ucapkan sekali dengan tempo biasa, sekali lebih pelan dan bervolume, lalu rekam dan bandingkan mana yang lebih enak didengar."
 },
 {
  "id": 15,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Intonasi dan Penekanan",
  "body": [
   "Intonasi adalah naik-turun nada suara, dan penekanan adalah memberi tekanan lebih pada kata kunci. Tanpa intonasi, kalimat penting dan kalimat biasa terdengar sama, sehingga pendengar tidak tahu mana yang harus diingat.",
   "Pilih satu atau dua kata kunci dalam tiap kalimat, lalu ucapkan kata itu sedikit lebih keras, lebih pelan, atau dengan nada naik. Misalnya pada kata 'berani' dalam kalimat 'Kamu hanya perlu berani memulai'.",
   "Jebakannya adalah menekankan semua kata, yang akhirnya sama saja dengan tidak menekankan apa pun. Solusinya, batasi penekanan hanya pada kata yang membawa pesan utama kalimat itu."
  ],
  "contoh": "'Yang paling penting bukan tampil sempurna, tapi berani memulai.'",
  "practice": "Tulis 5 kalimat, lingkari kata kuncinya, lalu ucapkan tiap kalimat 3 kali dengan penekanan pada kata itu. Total sekitar 4 menit."
 },
 {
  "id": 16,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Mengurangi Kata Pengisi",
  "body": [
   "Kata pengisi seperti 'eee', 'anu', 'kayak', dan 'jadi gitu' muncul saat otak mencari kata berikutnya. Sedikit itu wajar, tapi kalau terlalu banyak, pendengar jadi terganggu dan kamu terdengar kurang yakin.",
   "Ganti kata pengisi dengan jeda diam. Saat ingin berkata 'eee', tutup mulut, tarik napas, lalu lanjutkan. Diam 1 sampai 2 detik terasa lama bagimu, tapi bagi pendengar itu terdengar tenang dan percaya diri.",
   "Jebakannya adalah berusaha menghilangkan semua kata pengisi sekaligus sampai bicara jadi kaku. Solusinya, kurangi bertahap. Rekam bicaramu, hitung kata pengisinya, lalu targetkan berkurang separuh minggu depan."
  ],
  "contoh": "'Hari ini saya ingin berbagi... (jeda) tiga cara sederhana untuk mulai berani bicara.'",
  "practice": "Ceritakan kegiatanmu kemarin selama 2 menit dan rekam. Hitung kata pengisinya, lalu ulangi sekali lagi dengan mengganti kata pengisi menjadi jeda."
 },
 {
  "id": 17,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Menentukan Tujuan Bicara",
  "body": [
   "Setiap bicara yang baik punya tujuan jelas: pendengar mau diajak tahu, merasa, atau melakukan apa setelah mendengar. Tanpa tujuan, materi jadi melebar ke mana-mana dan pendengar pulang tanpa membawa apa-apa.",
   "Tulis tujuanmu dalam satu kalimat sebelum menyusun materi. Misalnya: 'Setelah mendengar ini, teman-teman berani mencoba latihan napas sebelum presentasi.' Semua isi sesudahnya harus mendukung kalimat itu.",
   "Jebakannya adalah tujuan terlalu banyak, ingin mengajar, menghibur, dan memotivasi sekaligus dalam 5 menit. Solusinya, pilih satu tujuan utama. Tujuan lain boleh jadi bumbu, bukan hidangan utama."
  ],
  "contoh": "'Tujuan saya hari ini satu: membuat teman-teman berani mengucapkan kalimat pertama tanpa takut dinilai.'",
  "practice": "Selama 4 menit, tulis tujuan bicara untuk satu topik pilihanmu dalam satu kalimat. Lalu tulis 3 poin yang mendukung tujuan itu, buang poin yang tidak mendukung."
 },
 {
  "id": 18,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Mengenal Penonton",
  "body": [
   "Materi yang sama perlu disampaikan berbeda untuk penonton yang berbeda. Anak sekolah, rekan kerja, dan orang tua punya bahasa, contoh, dan kebutuhan yang tidak sama. Mengenal penonton membuat pesanmu terasa 'ini untuk saya'.",
   "Sebelum tampil, jawab tiga pertanyaan: siapa penontonku, apa yang sudah mereka tahu, dan apa masalah atau keinginan mereka. Sesuaikan contoh dan kata-katamu dengan jawaban itu.",
   "Jebakannya adalah bicara memakai bahasa yang hanya kamu pahami, penuh istilah asing. Solusinya, ganti istilah sulit dengan kata sehari-hari dan contoh yang dekat dengan hidup penonton."
  ],
  "contoh": "'Buat teman-teman yang sering grogi saat presentasi di kelas, cara ini bisa langsung dicoba besok pagi.'",
  "practice": "Pilih satu topik, lalu tulis profil penontonmu dalam 5 menit: usia, kebutuhan, dan satu contoh yang dekat dengan mereka. Ucapkan pembuka yang menyapa kebutuhan itu."
 },
 {
  "id": 19,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Struktur PREP",
  "body": [
   "PREP adalah struktur bicara sederhana: Point atau poin utama, Reason atau alasan, Example atau contoh, lalu Point lagi sebagai penegasan. Struktur ini membuat bicaramu rapi dan mudah diikuti, bahkan saat ditanya mendadak.",
   "Mulai dengan poin: 'Latihan kecil itu penting.' Lanjut alasan: 'Karena keberanian tumbuh dari pengulangan.' Beri contoh: 'Saya dulu latihan menyapa satu orang per hari.' Tutup dengan poin lagi: 'Jadi, mulai dari latihan kecil.'",
   "Jebakannya adalah langsung memberi contoh panjang tanpa poin yang jelas, sehingga pendengar menebak-nebak maksudmu. Solusinya, sebutkan poinmu di awal dengan satu kalimat tegas, baru beri alasan dan contoh."
  ],
  "contoh": "'Menurut saya, persiapan singkat itu kunci. Alasannya, otak jadi punya pegangan. Contohnya, saya selalu menyiapkan kalimat pertama. Jadi, siapkan kalimat pertamamu.'",
  "practice": "Ambil satu pendapatmu, lalu susun dengan PREP dan ucapkan dalam 1 menit. Ulangi 3 kali dengan topik berbeda, total sekitar 5 menit."
 },
 {
  "id": 20,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Pembuka yang Menarik",
  "body": [
   "Pembuka menentukan apakah pendengar mau terus mendengarkan. Pembuka yang menarik bisa berupa pertanyaan, cerita singkat, fakta mengejutkan, atau kalimat yang menyentuh masalah penonton. Hindari pembuka bertele-tele.",
   "Siapkan satu kalimat pembuka dan hafalkan hanya kalimat itu. Misalnya pertanyaan: 'Siapa di sini yang pernah lupa materi saat presentasi?' Pertanyaan membuat penonton merasa terlibat sejak detik pertama.",
   "Jebakannya adalah membuka dengan minta maaf panjang, seperti 'Maaf saya tidak bisa bicara'. Itu menurunkan kepercayaan pendengar. Solusinya, ganti minta maaf dengan terima kasih dan langsung masuk ke topik."
  ],
  "contoh": "'Pernah tidak, jantung berdebar kencang padahal cuma mau memperkenalkan diri? Saya pernah, dan hari ini saya mau cerita caranya mengatasinya.'",
  "practice": "Tulis 3 pembuka berbeda untuk topikmu: pertanyaan, cerita, dan fakta. Ucapkan ketiganya keras-keras dan pilih yang paling terasa hidup."
 },
 {
  "id": 21,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Storytelling yang Nempel",
  "body": [
   "Cerita yang nempel di ingatan punya tokoh, masalah, dan perubahan. Pendengar mengingat cerita jauh lebih lama daripada daftar teori, karena cerita membuat mereka merasa ikut mengalami kejadian itu.",
   "Susun ceritamu dengan urutan sederhana: keadaan awal, masalah yang datang, usaha yang dilakukan, lalu hasil dan pelajarannya. Gunakan detail indra secukupnya, misalnya suara, tempat, atau perasaan saat itu.",
   "Jebakannya adalah bercerita tanpa masalah, sehingga datar dan tidak ada alasan untuk peduli. Solusinya, tonjolkan satu kesulitan nyata di tengah cerita, karena di situlah pendengar mulai berharap dan penasaran."
  ],
  "contoh": "'Dulu tangan saya gemetar setiap memegang mikrofon. Sampai suatu hari saya latihan 1 menit setiap pagi, dan gemetar itu perlahan hilang.'",
  "practice": "Ceritakan satu pengalamanmu dalam 2 menit dengan urutan awal, masalah, usaha, hasil. Rekam dan dengarkan apakah pelajarannya terdengar jelas."
 },
 {
  "id": 22,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Contoh dan Analogi",
  "body": [
   "Contoh membuat ide abstrak jadi nyata, dan analogi menghubungkan hal baru dengan hal yang sudah dikenal pendengar. Keduanya adalah jembatan antara 'saya paham kata-katanya' dan 'oh, maksudnya begitu'.",
   "Setelah menjelaskan satu ide, langsung beri contoh sehari-hari. Untuk analogi, cari kemiripan sederhana: belajar bicara seperti belajar naik sepeda, awalnya goyang, lama-lama seimbang karena sering latihan.",
   "Jebakannya adalah analogi yang terlalu rumit atau tidak dikenal penonton, sehingga malah membingungkan. Solusinya, pilih benda dan kegiatan yang semua orang pernah alami, seperti memasak, berjalan, atau menanam tanaman."
  ],
  "contoh": "'Keberanian itu seperti otot. Tidak langsung kuat, tapi makin sering dipakai, makin terasa ringan.'",
  "practice": "Ambil satu ide dari materimu, buat satu contoh nyata dan satu analogi sederhana. Ucapkan keduanya dalam waktu 4 menit sampai terdengar alami."
 },
 {
  "id": 23,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Data yang Bercerita",
  "body": [
   "Data dan angka memberi bukti, tapi angka mentah sulit diingat. Data yang bercerita adalah angka yang diterjemahkan menjadi gambaran yang bisa dibayangkan pendengar, sehingga terasa nyata dan penting.",
   "Jangan hanya sebut angka, bandingkan dengan sesuatu yang dikenal. Misalnya bukan sekadar '70 persen orang grogi bicara', tapi 'dari 10 orang di ruangan ini, 7 orang merasakan grogi yang sama'.",
   "Jebakannya adalah menumpuk terlalu banyak angka dalam satu bagian, membuat pendengar lelah dan lupa semuanya. Solusinya, pilih satu atau dua data terkuat saja, lalu beri waktu pendengar mencernanya dengan jeda."
  ],
  "contoh": "'Dari sepuluh orang, tujuh di antaranya grogi saat bicara di depan umum. Jadi kalau kamu grogi, kamu tidak sendirian.'",
  "practice": "Cari satu angka sederhana tentang topikmu, lalu ubah jadi perbandingan yang mudah dibayangkan. Latih mengucapkannya 5 kali dengan jeda setelah angka."
 },
 {
  "id": 24,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Penutup dan Ajakan",
  "body": [
   "Penutup yang kuat merangkum pesan utama dan mengajak pendengar melakukan satu langkah nyata. Tanpa penutup yang jelas, presentasi terasa berhenti tiba-tiba dan pesanmu mudah menguap begitu saja.",
   "Tutup dengan tiga langkah: ulangi pesan utama dalam satu kalimat, beri ajakan kecil yang bisa dilakukan hari ini, lalu ucapkan terima kasih dengan senyum dan kontak mata. Jangan menambah materi baru di penutup.",
   "Jebakannya adalah menutup dengan 'sekian, mohon maaf atas kekurangan' tanpa ajakan apa pun. Solusinya, ganti permintaan maaf itu dengan ajakan positif yang membuat pendengar pulang membawa tindakan."
  ],
  "contoh": "'Jadi ingat, berani itu dilatih dari langkah kecil. Mulai hari ini, sapa satu orang lebih dulu. Terima kasih sudah mendengarkan.'",
  "practice": "Tulis penutup untuk materimu berisi ringkasan satu kalimat dan ajakan satu langkah. Ucapkan 5 kali selama 3 menit sampai terdengar yakin."
 },
 {
  "body": [
   "Postur adalah pesan pertama sebelum kamu bicara. Badan tegak tapi rileks membuatmu terlihat siap, dan napasmu juga lebih lega. Penonton lebih mudah percaya pada orang yang berdiri stabil.",
   "Caranya: kaki selebar bahu, berat badan rata di dua kaki, bahu turun dan terbuka, dagu sejajar lantai. Bayangkan ada tali lembut menarik ubun-ubunmu ke atas. Tahan posisi ini sambil bicara pelan.",
   "Jebakan umum adalah badan kaku seperti robot atau membungkuk karena malu. Solusinya bukan memaksa tegak, tapi goyangkan bahu sebentar, tarik napas, lalu kembali ke posisi stabil tadi."
  ],
  "contoh": "Berdiri, tarik napas, lalu ucapkan: 'Selamat pagi, saya senang bisa berbagi hari ini.'",
  "id": 25,
  "practice": "Latihan 3 menit: berdiri di depan cermin, atur kaki dan bahu, lalu perkenalkan dirimu 5 kali dengan postur yang sama. Rekam satu kali dan lihat apakah badanmu goyang.",
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Postur dan Kehadiran"
 },
 {
  "body": [
   "Kontak mata membuat penonton merasa diajak bicara, bukan diceramahi. Kamu tidak perlu menatap satu orang terus-menerus. Yang penting pandanganmu berpindah dengan tenang.",
   "Bagi ruangan jadi kiri, tengah, dan kanan. Tatap satu orang atau satu titik selama satu kalimat penuh, lalu pindah. Jika gugup, tatap dahi atau hidungnya, terlihat tetap seperti kontak mata.",
   "Jebakannya adalah melihat lantai, langit-langit, atau slide terus. Solusinya, pilih tiga titik aman sebelum mulai, lalu latih berpindah titik setiap selesai satu ide."
  ],
  "contoh": "'Ada tiga hal penting hari ini.' (tatap kiri) 'Pertama...' (tatap tengah) 'Kedua...' (tatap kanan)",
  "id": 26,
  "practice": "Latihan 4 menit: letakkan 3 benda di kiri, tengah, kanan. Bicara 1 menit tentang harimu, pindah tatapan ke benda lain tiap kalimat. Ulangi 3 kali.",
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Kontak Mata"
 },
 {
  "body": [
   "Tangan yang bergerak wajar membantu menjelaskan kata. Gestur membuat angka, ukuran, dan urutan jadi lebih jelas. Tangan yang disembunyikan justru membuat penonton ikut tegang.",
   "Gunakan gerakan dari siku, bukan hanya pergelangan. Tangan terbuka saat menjelaskan, tunjukkan angka dengan jari, dan gerakkan tangan menjauh saat bicara tentang sesuatu yang besar atau jauh.",
   "Jebakannya adalah tangan berputar tanpa arah, memainkan pulpen, atau masuk kantong terus. Solusinya, pegang satu benda kecil dengan tenang atau biarkan tangan istirahat di depan perut saat tidak bergerak."
  ],
  "contoh": "Sambil mengangkat tiga jari: 'Ada tiga langkah mudah: dengar, catat, lalu coba.'",
  "id": 27,
  "practice": "Latihan 3 menit: jelaskan cara membuat teh sambil memakai tangan untuk menunjukkan urutan. Rekam, lalu tonton apakah gerakanmu membantu atau mengganggu.",
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Gestur Tangan"
 },
 {
  "body": [
   "Wajahmu memberi tahu penonton perasaanmu. Senyum kecil di awal membuat suasana hangat. Ekspresi yang sesuai isi juga membuat cerita terasa hidup, bukan datar.",
   "Senyum saat menyapa dan saat selesai satu bagian penting. Naikkan alis saat bertanya, buat wajah serius secukupnya saat menyampaikan hal penting. Biarkan wajah mengikuti makna, tidak perlu dibuat-buat.",
   "Jebakannya adalah senyum terus walau isi sedih, atau wajah tegang sepanjang waktu. Solusinya, sebelum mulai, lemaskan rahang dan pipi, lalu ingat satu hal menyenangkan agar senyum muncul alami."
  ],
  "contoh": "Tersenyum: 'Terima kasih sudah datang.' Lalu wajah lebih serius: 'Topik ini penting untuk kita semua.'",
  "id": 28,
  "practice": "Latihan 3 menit di cermin: ucapkan kalimat sapaan, kalimat serius, dan kalimat gembira bergantian. Perhatikan apakah wajahmu berubah mengikuti isi.",
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Ekspresi dan Senyum"
 },
 {
  "body": [
   "Rekaman adalah cermin yang jujur. Kamu bisa mendengar kecepatan bicara, kata pengisi seperti 'eee', dan bagian yang membingungkan. Tanpa rekaman, kita sering merasa sudah jelas padahal belum.",
   "Rekam presentasimu dengan ponsel, cukup suara saja dulu. Dengarkan sekali tanpa menghakimi, catat satu hal baik dan satu hal yang mau diperbaiki. Perbaiki satu hal itu saja, lalu rekam lagi.",
   "Jebakannya adalah menonton rekaman lalu fokus ke semua kekurangan sampai minder. Solusinya, batasi: satu kekuatan, satu perbaikan, lalu berhenti dan latihan lagi."
  ],
  "contoh": "Setelah mendengar rekaman: 'Bagian pembuka sudah jelas. Besok saya kurangi kata eee di tengah.'",
  "id": 29,
  "practice": "Latihan 5 menit: rekam bicara 1 menit, dengarkan, tulis 1 hal baik dan 1 perbaikan, lalu rekam ulang 1 menit dengan perbaikan itu.",
  "stage": 8,
  "stageTitle": "Presentasi dan Slide",
  "title": "Latihan Rekam dan Review"
 },
 {
  "body": [
   "Cermin membantu melihat postur, wajah, dan gerakan tangan saat bicara. Ini latihan murah dan aman untuk pemula yang masih cemas tampil di depan orang.",
   "Berdiri sejauh satu langkah dari cermin. Sampaikan pembuka presentasimu sambil melihat matamu sendiri sesekali. Perhatikan bahu, tangan, dan apakah kamu sering menunduk.",
   "Jebakannya adalah terlalu fokus pada penampilan sampai lupa isi. Solusinya, pakai cermin hanya untuk satu target per sesi, misalnya hari ini hanya postur, besok hanya senyum."
  ],
  "contoh": "Di depan cermin: 'Halo, nama saya Raka. Hari ini saya akan cerita tentang pengalaman pertama saya presentasi.'",
  "id": 30,
  "practice": "Latihan 4 menit: sampaikan perkenalan 30 detik di depan cermin sebanyak 4 kali. Tiap kali perbaiki satu hal kecil saja.",
  "stage": 8,
  "stageTitle": "Presentasi dan Slide",
  "title": "Latihan di Depan Cermin"
 },
 {
  "body": [
   "Simulasi bertahap artinya naik level pelan-pelan, bukan langsung ke panggung besar. Otak belajar bahwa bicara di depan orang itu aman karena kamu berhasil di level kecil dulu.",
   "Mulai bicara sendiri, lalu rekam, lalu ke satu teman, lalu ke tiga orang, baru ke kelompok. Naik level hanya jika level sebelumnya sudah terasa cukup nyaman, tidak harus sempurna.",
   "Jebakannya adalah melompat terlalu jauh lalu kapok karena panik. Solusinya, turun satu level tanpa malu dan ulangi sampai tenang, itu tetap kemajuan."
  ],
  "contoh": "'Minggu ini saya latihan ke satu teman dulu. Minggu depan baru coba ke tiga teman.'",
  "id": 31,
  "practice": "Latihan 5 menit: buat tangga 4 level untuk presentasimu, lalu lakukan level pertama sekarang dengan bicara 2 menit sendirian.",
  "stage": 8,
  "stageTitle": "Presentasi dan Slide",
  "title": "Simulasi Bertahap"
 },
 {
  "body": [
   "Umpan balik yang baik mempercepat perbaikan karena orang lain mendengar hal yang tidak kamu sadari. Tapi pertanyaan yang terlalu umum biasanya menghasilkan jawaban umum juga.",
   "Tanyakan hal spesifik: bagian mana paling jelas, di mana mulai bosan, dan satu saran kecil. Dengarkan tanpa membela diri, catat, lalu ucapkan terima kasih. Pilih satu saran untuk dicoba.",
   "Jebakannya adalah meminta kritik ke orang yang kasar atau menerima semua saran sekaligus. Solusinya, pilih orang yang jujur dan baik, dan terapkan satu saran dalam satu waktu."
  ],
  "contoh": "'Menurutmu, bagian mana yang paling jelas? Di bagian mana kamu mulai bingung? Satu saran kecil untuk saya apa?'",
  "id": 32,
  "practice": "Latihan 5 menit: presentasi 2 menit ke teman atau rekaman, lalu minta jawaban tiga pertanyaan spesifik di atas dan tulis satu yang akan kamu coba.",
  "stage": 8,
  "stageTitle": "Presentasi dan Slide",
  "title": "Minta Umpan Balik"
 },
 {
  "body": [
   "Slide yang baik adalah pendukung, bukan naskah yang dibaca. Penonton datang mendengarkan kamu, bukan membaca layar penuh tulisan. Slide cukup memberi gambar besar.",
   "Satu slide satu ide. Pakai kata kunci besar, gambar atau angka penting, dan huruf yang terbaca dari jauh. Jika tulisanmu banyak, pindahkan ke catatan pembicara, bukan ke layar.",
   "Jebakannya adalah slide penuh paragraf sehingga kamu membelakangi penonton untuk membaca. Solusinya, potong tulisan sampai tinggal judul dan tiga kata kunci, lalu jelaskan dengan bahasamu."
  ],
  "contoh": "Slide hanya bertuliskan: '3 Langkah Mudah' dengan gambar besar, lalu kamu yang menjelaskan tiap langkah.",
  "id": 33,
  "practice": "Latihan 5 menit: ambil satu slide penuh tulisan, ubah jadi satu judul dan tiga kata kunci. Latih menjelaskan slide baru itu dalam 1 menit.",
  "stage": 9,
  "stageTitle": "Spontan dan Q&A",
  "title": "Slide yang Membantu, Bukan Mengganggu"
 },
 {
  "body": [
   "Pembuka menentukan apakah penonton mau mendengarkan. Tiga puluh detik pertama cukup untuk membuat mereka penasaran dan tahu manfaatnya bagi mereka.",
   "Mulai dengan pertanyaan, cerita pendek, atau fakta mengejutkan, lalu sebut tujuanmu. Hindari mulai dengan minta maaf atau membaca daftar isi yang panjang. Sapa, kaitkan, lalu janji manfaat.",
   "Jebakannya adalah pembuka bertele-tele sampai penonton membuka ponsel. Solusinya, tulis pembuka maksimal tiga kalimat dan latih sampai hafal alurnya."
  ],
  "contoh": "'Pernah gugup saat harus bicara di depan kelas? Hari ini kita belajar cara tetap tenang dalam tiga langkah.'",
  "id": 34,
  "practice": "Latihan 4 menit: tulis pembuka tiga kalimat, ucapkan keras-keras 5 kali, rekam yang terakhir dan dengarkan energinya.",
  "stage": 9,
  "stageTitle": "Spontan dan Q&A",
  "title": "Membuka Presentasi"
 },
 {
  "body": [
   "Grafik dan gambar tidak menjelaskan dirinya sendiri. Tugasmu memandu mata penonton: apa ini, apa yang penting, dan apa artinya bagi mereka.",
   "Pakai urutan: sebut judul visual, tunjuk bagian penting, lalu beri kesimpulan satu kalimat. Beri jeda dua detik agar penonton sempat melihat sebelum kamu lanjut bicara.",
   "Jebakannya adalah membaca semua angka di grafik sampai membosankan. Solusinya, pilih satu angka paling penting dan jelaskan kenapa angka itu berarti."
  ],
  "contoh": "'Grafik ini menunjukkan penjualan naik. Lihat batang bulan Juni, paling tinggi. Artinya promo bulan itu berhasil.'",
  "id": 35,
  "practice": "Latihan 4 menit: ambil satu gambar atau grafik dari ponsel, jelaskan dengan urutan judul, bagian penting, kesimpulan. Ulangi 3 kali.",
  "stage": 9,
  "stageTitle": "Spontan dan Q&A",
  "title": "Menjelaskan Visual"
 },
 {
  "body": [
   "Mengatur waktu adalah menghargai penonton dan panitia. Presentasi yang kepanjangan membuat bagian akhir terburu-buru dan pesan utama hilang.",
   "Bagi waktu jadi pembuka, isi, dan penutup. Latihan dengan timer dan sisakan satu menit cadangan. Tandai bagian yang boleh dipotong jika waktu mepet, agar kamu tidak panik.",
   "Jebakannya adalah menghabiskan separuh waktu di awal. Solusinya, cek jam di titik tengah; jika terlambat, langsung lompat ke poin terpenting berikutnya."
  ],
  "contoh": "'Karena waktu kita terbatas, saya langsung ke poin paling penting, yaitu cara memulainya.'",
  "id": 36,
  "practice": "Latihan 5 menit: presentasikan topikmu dengan timer 3 menit. Catat di menit berapa kamu sampai di tengah, lalu ulangi lebih ringkas.",
  "stage": 9,
  "stageTitle": "Spontan dan Q&A",
  "title": "Mengatur Waktu"
 },
 {
  "body": [
   "PREP adalah kerangka jawaban spontan: Point, Reason, Example, Point lagi. Dengan kerangka ini, kamu tidak perlu menunggu ide sempurna untuk mulai bicara.",
   "Sebut pendapatmu dulu, beri satu alasan, beri contoh nyata, lalu ulangi pendapatmu sebagai penutup. Empat langkah ini membuat jawaban singkat tapi lengkap dan mudah diikuti.",
   "Jebakannya adalah berputar-putar mencari kata pembuka. Solusinya, mulai saja dengan kalimat pendapat sederhana, alasan dan contoh biasanya muncul setelahnya."
  ],
  "contoh": "'Saya suka belajar pagi hari (point), karena pikiran segar (reason). Kemarin saya hafal 10 kata sebelum sarapan (example). Jadi pagi memang waktu terbaik untuk saya (point).'",
  "id": 37,
  "practice": "Latihan 5 menit: pilih 3 pertanyaan acak, jawab tiap pertanyaan 1 menit memakai PREP. Rekam dan cek apakah empat langkahnya ada.",
  "stage": 10,
  "stageTitle": "Latihan Efektif",
  "title": "Berpikir Cepat dengan PREP"
 },
 {
  "body": [
   "Pertanyaan penonton bukan serangan, itu tanda mereka mendengarkan. Kamu boleh berhenti sebentar untuk berpikir; jeda tenang terlihat jauh lebih baik daripada panik.",
   "Dengarkan sampai selesai, ulangi inti pertanyaan dengan singkat, lalu jawab seperlunya. Jika tidak tahu, jujur saja dan tawarkan mencari tahu. Tutup dengan menanyakan apakah jawabanmu membantu.",
   "Jebakannya adalah mengarang jawaban agar terlihat pintar. Solusinya, katakan batas pengetahuanmu dengan tenang, itu justru membangun kepercayaan."
  ],
  "contoh": "'Pertanyaan bagus tentang biayanya. Sejujurnya saya belum punya angka pastinya, saya cek dulu dan kabari besok.'",
  "id": 38,
  "practice": "Latihan 5 menit: minta teman memberi 3 pertanyaan sulit. Latih jeda, ulangi pertanyaan, lalu jawab atau akui belum tahu dengan tenang.",
  "stage": 10,
  "stageTitle": "Latihan Efektif",
  "title": "Menjawab Pertanyaan"
 },
 {
  "body": [
   "Interupsi bisa membuat pembicara pemula kehilangan alur. Kuncinya tetap sopan tapi tegas menjaga giliran bicara, tanpa membalas dengan emosi.",
   "Tersenyum, akui poinnya singkat, lalu janjikan membahasnya di sesi tanya jawab. Jika interupsi penting dan singkat, jawab cepat lalu kembali ke alur dengan kalimat penghubung.",
   "Jebakannya adalah berdebat di tengah presentasi sampai waktu habis. Solusinya, parkir topik itu: catat di papan atau kertas, lalu lanjutkan presentasimu."
  ],
  "contoh": "'Terima kasih, itu poin penting. Saya catat dulu ya, kita bahas khusus di sesi tanya jawab nanti.'",
  "id": 39,
  "practice": "Latihan 4 menit: presentasi 2 menit sementara teman menyela dua kali. Latih kalimat parkir topik lalu kembali ke alur tanpa marah.",
  "stage": 10,
  "stageTitle": "Latihan Efektif",
  "title": "Menghadapi Interupsi"
 },
 {
  "body": [
   "Improvisasi bukan bakat lahir, tapi hasil latihan kecil yang sering. Semakin sering bicara tanpa naskah, semakin tenang otakmu saat harus spontan.",
   "Latih bicara satu menit tentang benda acak di sekitarmu. Pakai kerangka sederhana: apa bendanya, kegunaannya, dan cerita kecil tentangnya. Tidak perlu lucu, yang penting terus mengalir.",
   "Jebakannya adalah berhenti total saat kehabisan kata. Solusinya, pakai kalimat jembatan seperti 'yang menarik dari hal ini adalah...' untuk memberi waktu berpikir."
  ],
  "contoh": "'Benda ini adalah botol minum. Kegunaannya sederhana, tapi botol ini menemani saya latihan lari setiap pagi.'",
  "id": 40,
  "practice": "Latihan 5 menit: ambil 3 benda acak, bicara 1 menit tentang tiap benda tanpa berhenti. Jika macet, pakai kalimat jembatan.",
  "stage": 10,
  "stageTitle": "Latihan Efektif",
  "title": "Improvisasi Terlatih"
 },
 {
  "body": [
   "Ciri khas membuatmu diingat: cara membuka, gaya cerita, atau kalimat penutup andalan. Ciri khas yang baik tumbuh dari kebiasaanmu sendiri, bukan meniru orang lain mentah-mentah.",
   "Perhatikan momen saat penonton paling antusias padamu, misalnya saat bercerita atau memberi contoh lucu. Ulangi pola itu dengan sadar sampai jadi gaya khasmu yang alami.",
   "Jebakannya adalah memaksa jadi orang lain sampai terlihat palsu. Solusinya, ambil inspirasi secukupnya, lalu sesuaikan dengan kepribadian dan nilai yang kamu pegang."
  ],
  "contoh": "'Saya selalu menutup dengan satu kalimat: mulai kecil, tapi mulai hari ini.'",
  "id": 41,
  "practice": "Latihan 5 menit: tulis 3 momen presentasi terbaikmu, lingkari pola yang sama, lalu buat satu kalimat penutup khas dan latih mengucapkannya.",
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Membangun Ciri Khas"
 },
 {
  "body": [
   "Acara nyata berbeda dari latihan: ada mic, lampu, dan penonton yang tidak kamu kenal. Persiapan teknis sama pentingnya dengan isi materi agar kamu tidak kaget di tempat.",
   "Datang lebih awal, cek mic dan slide, berdiri di titik bicara, dan kenali panitia. Siapkan rencana cadangan: materi di ponsel dan versi presentasi tanpa slide jika alat bermasalah.",
   "Jebakannya adalah datang mepet lalu panik karena file tidak terbuka. Solusinya, simpan file di dua tempat dan uji semuanya sebelum penonton masuk."
  ],
  "contoh": "Kepada panitia: 'Halo, saya pembicara sesi kedua. Boleh saya cek mic dan slide sebentar sebelum mulai?'",
  "id": 42,
  "practice": "Latihan 5 menit: buat daftar cek acara nyata (file cadangan, air minum, cek mic, datang awal) dan simulasikan membuka presentasi di ruangan kosong.",
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Panggung dan Acara Nyata"
 },
 {
  "body": [
   "Pembicara handal bukan yang tidak pernah salah, tapi yang selalu belajar dari tiap tampil. Evaluasi singkat setelah acara mengubah pengalaman jadi kemajuan nyata.",
   "Dalam sehari setelah tampil, tulis tiga hal: yang berhasil, yang kurang, dan satu perbaikan untuk berikutnya. Minta satu masukan dari penonton atau panitia jika memungkinkan.",
   "Jebakannya adalah hanya mengingat kesalahan sampai takut tampil lagi. Solusinya, selalu tulis yang berhasil lebih dulu dan batasi perbaikan jadi satu fokus."
  ],
  "contoh": "'Yang berhasil: pembuka. Yang kurang: terlalu cepat di tengah. Perbaikan berikutnya: beri jeda tiap poin.'",
  "id": 43,
  "practice": "Latihan 4 menit: ingat penampilan terakhirmu, tulis berhasil, kurang, dan satu perbaikan. Tempel catatan itu di tempat latihanmu.",
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Evaluasi dan Perbaikan Terus"
 },
 {
  "body": [
   "Sembilan puluh hari cukup untuk berubah nyata jika latihanmu kecil tapi rutin. Rencana yang jelas mengalahkan semangat besar yang hanya bertahan seminggu.",
   "Bagi jadi tiga bulan: bulan pertama dasar dan rekaman mingguan, bulan kedua tampil ke kelompok kecil, bulan ketiga satu acara nyata dan evaluasi. Jadwalkan latihan 15 menit, tiga kali seminggu.",
   "Jebakannya adalah rencana terlalu berat sampai berhenti di tengah. Solusinya, buat target minimum yang sangat mudah, misalnya bicara dua menit, agar rantai latihan tidak putus."
  ],
  "contoh": "'Bulan ini saya rekam presentasi tiap Jumat. Bulan depan saya tampil di depan lima teman.'",
  "id": 44,
  "practice": "Latihan 5 menit: tulis rencana 90 harimu dalam tiga baris bulan, lalu jadwalkan tiga sesi latihan minggu ini di kalendermu.",
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Rencana 90 Hari ke Depan"
 },
 {
  "id": 45,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Mitos Pembicara yang Harus Sempurna",
  "body": [
   "Banyak pemula percaya pembicara hebat tidak pernah salah kata, tidak pernah lupa, dan selalu lancar. Kenyataannya, pembicara berpengalaman pun kadang tersendat. Bedanya, mereka tetap lanjut tanpa panik dan tanpa minta maaf berlebihan.",
   "Latih sikap lanjut terus. Kalau salah kata, betulkan singkat lalu jalan lagi. Kalau lupa, lihat catatan, tarik napas, lalu sambung. Pendengar jauh lebih memaafkan kesalahan kecil daripada yang kamu bayangkan.",
   "Jebakannya adalah berhenti total dan mengulang dari awal setiap kali salah, sehingga makin gugup. Solusinya, anggap kesalahan sebagai batu kecil di jalan: lewati saja, tujuanmu tetap sampai di akhir pesan."
  ],
  "contoh": "'Maksud saya, langkah pertama adalah... ya, langkah pertama adalah berani mulai.'",
  "practice": "Baca satu paragraf keras-keras selama 3 menit. Setiap kali salah, jangan berhenti, betulkan singkat dan lanjutkan sampai selesai."
 },
 {
  "id": 46,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Berani Bicara 10 Detik Pertama",
  "body": [
   "Bagian tersulit dari tampil biasanya 10 detik pertama. Setelah kalimat pertama keluar, tubuh mulai menyesuaikan dan bicara terasa lebih ringan. Jadi keberanianmu cukup difokuskan untuk melewati awal itu saja.",
   "Siapkan dan hafalkan satu kalimat pertama yang pendek. Saat giliranmu tiba, berdiri tegak, senyum, tatap satu wajah ramah, lalu ucapkan kalimat itu pelan-pelan. Jangan pikirkan kalimat kedua sebelum yang pertama selesai.",
   "Jebakannya adalah menyiapkan seluruh naskah hafalan kata per kata, sehingga satu kata lupa membuat semuanya runtuh. Solusinya, hafalkan kalimat pertama saja, sisanya cukup poin-poin utama."
  ],
  "contoh": "'Selamat pagi, terima kasih sudah hadir. Hari ini saya ingin berbagi satu cerita singkat.'",
  "practice": "Latih kalimat pertamamu 10 kali selama 4 menit, seolah baru dipanggil ke depan. Berdiri setiap kali mengucapkannya."
 },
 {
  "id": 47,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Menghadapi Tatapan Penonton",
  "body": [
   "Ditata banyak mata terasa menegangkan, seolah semua orang menilai. Padahal kebanyakan penonton sebenarnya mendukung dan sibuk dengan pikirannya sendiri. Tatapan mereka bukan serangan, itu tanda mereka mendengarkan.",
   "Bagi ruangan jadi tiga titik: kiri, tengah, kanan. Tatap satu orang ramah di tiap titik selama satu kalimat, lalu pindah. Cara ini membuat kontak mata terasa ringan dan seluruh ruangan merasa disapa.",
   "Jebakannya adalah menatap lantai, langit-langit, atau satu titik kosong terus-menerus, sehingga terlihat menghindar. Solusinya, kalau belum berani menatap mata, tatap dahi atau hidung penonton, dari jauh terlihat sama."
  ],
  "contoh": "'Saya akan menyapa teman-teman di sebelah kiri, tengah, dan kanan. Terima kasih sudah mendengarkan.'",
  "practice": "Tempel 3 kertas di dinding sebagai penonton kiri, tengah, kanan. Bicara 3 menit sambil memindahkan tatapan tiap selesai satu kalimat."
 },
 {
  "id": 48,
  "stage": 1,
  "stageTitle": "Fondasi Berani",
  "title": "Merayakan Kemajuan Sekecil Apa Pun",
  "body": [
   "Otak belajar dari hadiah. Kalau setiap usaha kecil dirayakan, otak mengaitkan bicara dengan rasa senang, bukan rasa takut. Perayaan tidak harus besar, cukup pengakuan jujur bahwa kamu sudah berani mencoba.",
   "Setelah tampil atau latihan, ucapkan satu kalimat apresiasi untuk dirimu, tandai kalender, atau ceritakan keberhasilan kecil itu ke teman. Catat juga di jurnal agar buktinya terkumpul dari hari ke hari.",
   "Jebakannya adalah hanya merayakan hasil besar dan mengabaikan proses, sehingga semangat cepat habis. Solusinya, rayakan usaha, bukan hanya hasil. Berani mulai saja sudah layak dirayakan."
  ],
  "contoh": "'Hari ini saya berani bertanya di kelas. Kecil, tapi ini kemajuan saya, dan saya bangga.'",
  "practice": "Selama 3 menit, tulis 5 kemajuan bicara kecilmu bulan ini. Baca keras-keras satu per satu dan beri tanda bintang di sampingnya."
 },
 {
  "id": 49,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Mengenal Pemicu Grogi Kamu",
  "body": [
   "Setiap orang punya pemicu grogi yang berbeda. Ada yang gugup karena ditatap, ada yang karena takut salah, ada yang karena belum siap materi. Mengenali pemicumu membuat grogi terasa bisa diatasi, bukan misteri menakutkan.",
   "Ingat tiga pengalaman grogi terakhirmu, lalu tulis apa yang terjadi sebelum grogi muncul. Dari pola itu, siapkan penangkalnya: kalau pemicunya lupa materi, siapkan catatan poin. Kalau takut dinilai, ingat penonton juga manusia biasa.",
   "Jebakannya adalah menyalahkan diri secara umum, seperti 'aku memang penakut', tanpa tahu sebab pastinya. Solusinya, sebutkan pemicunya secara spesifik. Masalah yang spesifik punya solusi yang spesifik juga."
  ],
  "contoh": "'Pemicu saya adalah takut lupa. Jadi saya selalu membawa kartu kecil berisi poin utama, dan itu membuat saya jauh lebih tenang.'",
  "practice": "Tulis 3 pemicu grogimu dan satu penangkal untuk tiap pemicu. Baca daftar itu keras-keras selama 4 menit sampai terasa masuk akal."
 },
 {
  "id": 50,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Nilai dan Pesan yang Kamu Pegang",
  "body": [
   "Pembicara yang berkesan biasanya bicara tentang hal yang benar-benar ia yakini. Nilai yang kamu pegang, misalnya kejujuran, keluarga, atau kerja keras, adalah sumber pesan yang tidak akan habis dan terdengar tulus.",
   "Tulis tiga nilai terpenting dalam hidupmu, lalu untuk tiap nilai tulis satu pengalaman yang membuktikannya. Bahan ini bisa jadi isi presentasi, cerita pembuka, atau jawaban saat ditanya pendapatmu.",
   "Jebakannya adalah memilih topik hanya karena sedang tren, padahal kamu tidak peduli. Suaramu akan terdengar datar. Solusinya, kaitkan topik apa pun dengan nilai yang kamu pegang, agar ada api di dalamnya."
  ],
  "contoh": "'Saya percaya kerja keras yang jujur selalu ada hasilnya, karena saya melihatnya sendiri dari orang tua saya.'",
  "practice": "Selama 5 menit, tulis 3 nilaimu dan ucapkan satu kalimat tentang tiap nilai, lengkap dengan contoh pengalamannya."
 },
 {
  "id": 51,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Bahasa Tubuh Alami Kamu",
  "body": [
   "Bahasa tubuh menyampaikan pesan sebelum kata pertama keluar. Postur tegak, bahu rileks, dan tangan yang bergerak wajar membuatmu terlihat yakin. Sebaliknya, tubuh membungkuk dan tangan bersembunyi membuat pesanmu terasa ragu.",
   "Rekam dirimu bicara 1 menit, lalu tonton tanpa suara. Perhatikan postur, gerakan tangan, dan ekspresi wajahmu. Pilih satu hal untuk diperbaiki, misalnya membuka telapak tangan saat menjelaskan poin penting.",
   "Jebakannya adalah gerakan berlebihan yang dibuat-buat, seperti mengayun tangan terus tanpa arti. Solusinya, biarkan tangan bergerak mengikuti kata, lalu kembali diam dengan tenang di sisi tubuh atau di depan perut."
  ],
  "contoh": "'Saat saya menjelaskan tiga langkah, tangan saya ikut menghitung satu, dua, tiga. Gerakan kecil, tapi membantu pendengar mengikuti.'",
  "practice": "Rekam bicara 2 menit, tonton tanpa suara, lalu ulangi sekali lagi dengan postur lebih tegak dan tangan lebih terbuka. Bandingkan rasanya."
 },
 {
  "id": 52,
  "stage": 2,
  "stageTitle": "Mengenal Diri",
  "title": "Memilih Topik yang Kamu Kuasai",
  "body": [
   "Berani bicara jauh lebih mudah saat topiknya kamu kuasai atau kamu sukai. Pengetahuan dan kesukaan memberi bahan yang mengalir, sehingga kamu tidak sibuk mencari kata dan bisa fokus ke pendengar.",
   "Buat daftar 10 hal yang kamu tahu atau sukai, dari hobi, pekerjaan, sampai pengalaman hidup. Untuk tiap topik, tulis 3 hal yang bisa kamu ceritakan. Daftar ini adalah gudang bahan bicaramu.",
   "Jebakannya adalah memaksakan topik yang sama sekali asing demi terlihat pintar. Itu membuat grogi berlipat. Solusinya, kalau harus bicara topik asing, persempit ke satu sudut yang bisa kamu pelajari dan ceritakan dengan jujur."
  ],
  "contoh": "'Saya suka berkebun, jadi hari ini saya cerita tiga pelajaran dari menanam cabai di halaman rumah.'",
  "practice": "Selama 5 menit, tulis 10 topik yang kamu kuasai atau sukai. Pilih satu, lalu bicarakan selama 1 menit tanpa berhenti."
 },
 {
  "id": 53,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Teknik Napas 4-7-8",
  "body": [
   "Napas 4-7-8 adalah teknik menenangkan yang menekankan hembusan panjang. Hembusan yang lebih lama dari tarikan memberi sinyal ke tubuh bahwa keadaan aman, sehingga detak jantung melambat dan pikiran lebih jernih.",
   "Caranya: tarik napas lewat hidung 4 hitungan, tahan 7 hitungan, lalu hembuskan pelan lewat mulut 8 hitungan sampai terasa habis. Ulangi 3 sampai 4 putaran saja, tidak perlu banyak.",
   "Jebakannya adalah menahan napas sambil menegangkan bahu dan wajah. Solusinya, longgarkan bahu saat menahan, dan kalau terasa tidak nyaman, pendekkan hitungannya dengan perbandingan yang sama, misalnya 2-3-4."
  ],
  "contoh": "Dalam hati: 'Tarik empat... tahan tujuh... hembus delapan... badan terasa lebih ringan.'",
  "practice": "Lakukan napas 4-7-8 sebanyak 4 putaran selama sekitar 3 menit sebelum latihan bicara. Catat rasa tenangmu sebelum dan sesudahnya."
 },
 {
  "id": 54,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Grounding 5-4-3-2-1 Saat Panik",
  "body": [
   "Saat panik, pikiran melompat ke ketakutan yang belum tentu terjadi. Teknik grounding 5-4-3-2-1 menarik perhatianmu kembali ke saat ini lewat pancaindra, sehingga otak berhenti berputar di bayangan buruk.",
   "Sebutkan dalam hati: 5 hal yang kamu lihat, 4 hal yang bisa kamu sentuh, 3 suara yang kamu dengar, 2 bau yang kamu cium, dan 1 rasa di mulutmu. Lakukan pelan-pelan sambil bernapas biasa.",
   "Jebakannya adalah melakukan grounding terburu-buru seperti lomba, sehingga tidak terasa efeknya. Solusinya, beri jeda napas di tiap langkah dan benar-benar rasakan benda yang kamu sebutkan."
  ],
  "contoh": "'Saya lihat meja, jendela, teman, papan, lampu. Saya sentuh kursi, baju, kertas, dan lantai dengan kaki saya.'",
  "practice": "Latih grounding 5-4-3-2-1 satu putaran penuh selama 4 menit di tempatmu sekarang. Ucapkan dengan suara pelan agar terasa nyata."
 },
 {
  "id": 55,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Mengendurkan Rahang, Bahu, dan Tangan",
  "body": [
   "Ketegangan sering bersembunyi di tiga tempat: rahang yang mengatup keras, bahu yang naik ke telinga, dan tangan yang mengepal. Tiga ketegangan ini membuat suara tercekik dan bicara terasa berat.",
   "Lakukan cek cepat: buka mulut lebar lalu tutup pelan, naikkan bahu ke telinga 5 detik lalu jatuhkan, kepalkan tangan kuat-kuat lalu buka lebar. Ulangi dua kali dan rasakan longgarnya.",
   "Jebakannya adalah hanya fokus menenangkan pikiran, lupa tubuhnya masih tegang. Solusinya, selalu mulai dari tubuh. Tubuh yang longgar mengirim pesan tenang ke pikiran, bukan sebaliknya."
  ],
  "contoh": "'Rahang longgar, bahu turun, tangan terbuka. Suara saya sekarang keluar lebih bebas.'",
  "practice": "Lakukan rangkaian kendur rahang, bahu, dan tangan selama 3 menit, lalu baca satu paragraf dan perhatikan apakah suaramu terasa lebih ringan."
 },
 {
  "id": 56,
  "stage": 3,
  "stageTitle": "Napas dan Ketenangan",
  "title": "Rutinitas 10 Menit Sebelum Tampil",
  "body": [
   "Menit-menit sebelum tampil menentukan rasa percaya dirimu. Rutinitas tetap membuat tubuh merasa 'ini sudah biasa', sehingga grogi tidak melonjak. Kuncinya bukan menambah hafalan, tapi menenangkan dan menghangatkan diri.",
   "Susun rutinitasmu: menit 1-3 napas pelan, menit 4-5 gerakkan badan dan kendurkan bahu, menit 6-7 baca poin utama, menit 8-9 ucapkan kalimat pertama, menit 10 senyum dan bayangkan tampil dengan lancar.",
   "Jebakannya adalah menghabiskan 10 menit terakhir untuk menghafal ulang dengan panik. Itu menaikkan cemas. Solusinya, percaya pada persiapanmu. Menit terakhir untuk tenang, bukan untuk belajar baru."
  ],
  "contoh": "'Sepuluh menit sebelum tampil: napas, gerak, lihat poin, ucapkan pembuka, lalu senyum. Saya siap.'",
  "practice": "Tulis rutinitas 10 menit versimu, lalu praktikkan versi singkatnya selama 5 menit seolah kamu akan tampil setelah ini."
 },
 {
  "id": 57,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Pemanasan Suara Sebelum Bicara",
  "body": [
   "Suara juga butuh pemanasan seperti otot sebelum olahraga. Tanpa pemanasan, suara mudah serak, kecil, dan cepat lelah, apalagi kalau kamu baru bangun atau lama diam sebelum tampil.",
   "Mulai dengan bergumam 'mmm' pelan sambil merasakan getaran di bibir, lalu ucapkan vokal a-i-u-e-o dengan mulut terbuka lebar. Lanjut baca satu kalimat dengan suara makin keras bertahap, tanpa berteriak.",
   "Jebakannya adalah pemanasan dengan berteriak atau memaksa nada tinggi, yang justru melukai pita suara. Solusinya, pemanasan selalu lembut dan bertahap, seperti jalan santai sebelum lari."
  ],
  "contoh": "'Mmm... a... i... u... e... o... Selamat pagi semuanya, suara saya siap.'",
  "practice": "Lakukan pemanasan suara 4 menit: gumam 1 menit, vokal 1 menit, lalu baca pembuka materimu 3 kali dengan volume naik bertahap."
 },
 {
  "id": 58,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Jeda yang Membuat Kata Lebih Kuat",
  "body": [
   "Jeda adalah diam singkat yang disengaja di tengah bicara. Jeda memberi pendengar waktu mencerna, memberi kamu waktu bernapas, dan membuat kalimat berikutnya terdengar lebih penting. Diam yang tepat adalah bagian dari bicara.",
   "Letakkan jeda di tiga tempat: setelah kalimat pembuka, sebelum poin penting, dan setelah pertanyaan. Hitung dalam hati 'satu, dua' sebelum lanjut. Awalnya terasa lama, tapi pendengar merasakannya pas.",
   "Jebakannya adalah takut diam lalu mengisi semua celah dengan kata pengisi. Solusinya, latih keberanian diam. Ingat, jeda menunjukkan kamu menguasai ruangan, bukan kehilangan kata."
  ],
  "contoh": "'Ada satu hal yang mengubah cara saya bicara... (jeda) yaitu keberanian untuk berhenti sejenak.'",
  "practice": "Ambil 5 kalimat materimu, beri tanda jeda, lalu ucapkan dengan jeda 2 detik di tiap tanda. Ulangi 3 putaran selama 4 menit."
 },
 {
  "id": 59,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Bicara Jelas Tanpa Berteriak",
  "body": [
   "Banyak pemula mengira suara harus keras agar didengar, lalu berteriak sampai tenggorokan sakit. Padahal yang membuat suara sampai ke belakang adalah napas perut dan artikulasi jelas, bukan teriakan.",
   "Bayangkan suaramu diarahkan ke orang paling belakang, bukan ke orang di depanmu. Buka mulut lebih lebar, gunakan napas diafragma, dan ucapkan akhir kata dengan tuntas. Volume akan naik alami tanpa memaksa.",
   "Jebakannya adalah bicara ke arah lantai atau ke catatan, sehingga suara tertahan. Solusinya, angkat wajah, arahkan suara ke penonton, dan cek dengan bertanya apakah baris belakang mendengar."
  ],
  "contoh": "'Teman-teman di belakang, suara saya terdengar jelas? Bagus, kita mulai.'",
  "practice": "Berdiri di ujung ruangan, ucapkan 5 kalimat ke arah dinding seberang selama 3 menit. Fokus pada mulut terbuka dan napas perut, bukan teriakan."
 },
 {
  "id": 60,
  "stage": 4,
  "stageTitle": "Suara dan Artikulasi",
  "title": "Melatih Pengucapan Kata Sulit",
  "body": [
   "Setiap materi punya kata yang rawan tersandung, misalnya istilah asing, nama orang, atau kata panjang. Kata-kata itu yang sering membuat pembicara berhenti mendadak dan kehilangan alur.",
   "Lingkari kata sulit di materimu, lalu latih kata itu sendiri pelan-pelan, pecah per suku kata. Setelah lancar, masukkan kembali ke kalimat utuh dan ucapkan beberapa kali sampai mulut terbiasa.",
   "Jebakannya adalah menghindari kata sulit dengan menggantinya diam-diam saat tampil, yang malah membuat kalimat berantakan. Solusinya, latih kata itu sebelum tampil, atau ganti sejak awal dengan kata sederhana yang maknanya sama."
  ],
  "contoh": "'Komunikasi... ko-mu-ni-ka-si... komunikasi yang baik dimulai dari mendengarkan.'",
  "practice": "Pilih 5 kata sulit dari materimu. Latih tiap kata per suku kata lalu dalam kalimat, total 5 menit sampai tidak tersandung."
 },
 {
  "id": 61,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Satu Pesan Utama yang Jelas",
  "body": [
   "Presentasi yang diingat biasanya punya satu pesan utama yang bisa diulang pendengar dengan kata mereka sendiri. Kalau pesanmu ada lima dan semuanya penting, pendengar justru tidak mengingat satu pun dengan jelas.",
   "Rumuskan pesan utamamu dalam satu kalimat pendek sebelum membuat isi. Setiap poin, contoh, dan cerita harus menjawab pertanyaan: apakah ini mendukung pesan utama? Kalau tidak, simpan untuk kesempatan lain.",
   "Jebakannya adalah sayang membuang materi yang sudah disiapkan, sehingga semua dimasukkan. Solusinya, ingat bahwa memotong materi adalah tanda menghargai waktu pendengar, bukan tanda kurang pintar."
  ],
  "contoh": "'Pesan saya hari ini satu saja: berani bicara itu bisa dilatih, mulai dari langkah paling kecil.'",
  "practice": "Selama 4 menit, tulis pesan utama topikmu dalam satu kalimat. Lalu periksa poin-poinmu dan coret yang tidak mendukung kalimat itu."
 },
 {
  "id": 62,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Transisi yang Mengalir Antar Bagian",
  "body": [
   "Transisi adalah kalimat penghubung antar bagian materi. Tanpa transisi, presentasi terasa melompat-lompat dan pendengar harus bekerja keras mengikuti alur. Dengan transisi, bicaramu terasa mengalir seperti cerita.",
   "Gunakan penghubung sederhana: 'Setelah tahu alasannya, sekarang caranya', 'Contohnya begini', atau 'Terakhir, yang paling penting'. Transisi juga bisa berupa ringkasan singkat sebelum masuk bagian baru.",
   "Jebakannya adalah memakai kata 'terus... terus... terus' untuk semua perpindahan. Solusinya, siapkan 4 kata transisi andalan dan latih sampai keluar alami: pertama, selain itu, contohnya, dan sebagai penutup."
  ],
  "contoh": "'Kita sudah bahas kenapa grogi itu normal. Sekarang, bagaimana cara menenangkannya? Ada tiga cara sederhana.'",
  "practice": "Tulis transisi untuk 3 perpindahan dalam materimu, lalu ucapkan seluruh alurnya selama 4 menit dengan transisi itu."
 },
 {
  "id": 63,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Humor Pembuka yang Aman",
  "body": [
   "Humor ringan di pembuka mencairkan suasana dan membuat pendengar tersenyum, sehingga grogimu ikut turun. Humor yang aman adalah yang menertawakan diri sendiri atau situasi umum, bukan mengejek orang lain.",
   "Siapkan humor pendek yang berhubungan dengan topik atau pengalamanmu. Misalnya mengakui grogi dengan cara lucu. Ucapkan dengan santai, beri jeda untuk tawa, lalu lanjut ke materi. Tidak perlu memaksakan lucu.",
   "Jebakannya adalah humor yang menyinggung suku, agama, fisik, atau penonton tertentu. Sekali tersinggung, suasana rusak. Solusinya, kalau ragu apakah humor itu aman, jangan pakai. Senyum ramah sudah cukup."
  ],
  "contoh": "'Saya sudah latihan presentasi ini di depan cermin. Kabar baiknya, cerminnya tidak protes sama sekali.'",
  "practice": "Tulis 2 humor pembuka aman tentang dirimu atau topikmu. Latih mengucapkannya dengan jeda senyum, masing-masing 3 kali, total 4 menit."
 },
 {
  "id": 64,
  "stage": 5,
  "stageTitle": "Menyusun Materi",
  "title": "Menjawab Pertanyaan Tanpa Panik",
  "body": [
   "Sesi tanya jawab sering lebih menakutkan daripada presentasinya, karena pertanyaannya tidak bisa ditebak. Padahal pendengar biasanya bertanya karena tertarik, bukan untuk menjebak atau mempermalukanmu.",
   "Gunakan urutan ini: dengarkan sampai selesai, ulangi inti pertanyaan dengan kata-katamu, beri jeda napas, lalu jawab singkat dengan struktur PREP. Kalau tidak tahu, akui jujur dan tawarkan mencari tahu setelahnya.",
   "Jebakannya adalah menjawab terburu-buru sebelum pertanyaan selesai, atau mengarang jawaban yang salah. Solusinya, kalimat 'Pertanyaan bagus, saya belum tahu jawabannya, nanti saya cari tahu' selalu lebih dihargai daripada karangan."
  ],
  "contoh": "'Terima kasih pertanyaannya. Jadi maksudnya, bagaimana kalau grogi di tengah jalan? Cara saya, berhenti, napas, lihat poin, lalu lanjut.'",
  "practice": "Minta teman atau bayangkan 3 pertanyaan tentang topikmu. Latih menjawab tiap pertanyaan dengan urutan dengar, ulangi, jeda, jawab, total 5 menit."
 },
 {
  "id": 65,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Detail Kecil yang Menghidupkan Cerita",
  "body": [
   "Cerita terasa hidup karena detail kecil yang bisa dibayangkan: bunyi hujan di atap, tangan yang gemetar memegang kertas, atau bau kopi di pagi hari. Detail membuat pendengar merasa berada di tempat kejadian.",
   "Pilih dua atau tiga detail indra untuk tiap cerita: apa yang terlihat, terdengar, atau terasa. Letakkan detail itu di momen penting cerita, bukan di semua bagian, agar efeknya kuat.",
   "Jebakannya adalah menumpuk detail sampai cerita jadi lambat dan inti pesannya tenggelam. Solusinya, detail secukupnya saja. Kalau detail tidak membuat cerita lebih terasa, potong."
  ],
  "contoh": "'Kertas di tangan saya bergetar sampai bunyinya terdengar. Di situlah saya sadar, saya harus berhenti dan bernapas dulu.'",
  "practice": "Ambil satu ceritamu, tambahkan 3 detail indra, lalu ceritakan dalam 2 menit. Ulangi sekali lagi dan rasakan bedanya."
 },
 {
  "id": 66,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Cerita Gagal yang Menguatkan Pesan",
  "body": [
   "Cerita gagal yang jujur membuat pendengar merasa dekat, karena semua orang pernah gagal. Pembicara yang berani mengakui kegagalan terlihat manusiawi dan pesannya tentang bangkit jadi jauh lebih dipercaya.",
   "Ceritakan kegagalanmu dengan urutan: apa yang terjadi, apa rasanya, apa yang kamu pelajari, dan apa yang berubah setelahnya. Akhiri dengan pelajaran, bukan dengan keluhan, agar pendengar pulang membawa harapan.",
   "Jebakannya adalah bercerita gagal terlalu lama dengan nada menyalahkan orang lain. Solusinya, ambil tanggung jawab atas bagianmu dan fokus pada pelajaran. Itu yang membuat cerita gagal jadi menguatkan."
  ],
  "contoh": "'Presentasi pertama saya berantakan, saya lupa semua materi. Tapi dari situ saya belajar menyiapkan poin, dan presentasi berikutnya jauh lebih tenang.'",
  "practice": "Tulis cerita gagalmu dalam 4 kalimat: kejadian, rasa, pelajaran, perubahan. Ceritakan keras-keras 2 kali selama 4 menit."
 },
 {
  "id": 67,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Kutipan dan Perbandingan yang Tepat",
  "body": [
   "Kutipan dari tokoh yang dikenal bisa memperkuat pesanmu, dan perbandingan membantu pendengar melihat ukuran sesuatu. Keduanya bagus sebagai pendukung, asal tidak menggantikan suara dan pengalamanmu sendiri.",
   "Pilih kutipan pendek yang benar-benar berhubungan dengan pesanmu, sebutkan sumbernya, lalu jelaskan artinya dengan kata-katamu. Untuk perbandingan, sandingkan dua hal yang kontras, misalnya dulu dan sekarang, atau cara lama dan cara baru.",
   "Jebakannya adalah menumpuk kutipan orang terkenal sampai presentasi terasa bukan milikmu. Solusinya, cukup satu kutipan dalam satu presentasi, dan pastikan setelahnya kamu bicara dengan pengalamanmu sendiri."
  ],
  "contoh": "'Ada pepatah, lancar karena biasa. Saya merasakannya sendiri: menyapa orang yang dulu menakutkan, sekarang terasa biasa saja.'",
  "practice": "Pilih satu kutipan atau pepatah yang cocok dengan topikmu. Latih mengucapkannya plus penjelasanmu sendiri, 5 kali selama 3 menit."
 },
 {
  "id": 68,
  "stage": 6,
  "stageTitle": "Cerita dan Contoh",
  "title": "Mengulang Pesan Utama di Akhir",
  "body": [
   "Pendengar paling mengingat bagian awal dan akhir presentasi. Mengulang pesan utama di akhir, dengan kata yang sama atau mirip seperti di awal, membuat pesan itu menempel dan presentasimu terasa utuh melingkar.",
   "Di penutup, ucapkan kembali pesan utamamu, lalu sambungkan dengan ajakan kecil. Kalau di awal kamu berkata 'berani itu dilatih', di akhir katakan lagi kalimat yang sama dengan nada lebih yakin.",
   "Jebakannya adalah menutup dengan pesan yang sama sekali baru, sehingga pendengar bingung mana yang harus diingat. Solusinya, akhir adalah tempat menegaskan, bukan memperkenalkan. Simpan ide baru untuk presentasi berikutnya."
  ],
  "contoh": "'Jadi sekali lagi, berani bicara itu dilatih, bukan ditunggu. Mulai dari satu langkah kecil hari ini. Terima kasih.'",
  "practice": "Tulis pesan utamamu, ucapkan sebagai pembuka dan penutup materimu bergantian 5 kali selama 4 menit sampai terasa mantap."
 },
 {
  "body": [
   "Bergerak di panggung bisa menandai pindah topik dan menjaga perhatian. Gerakan yang punya tujuan terlihat percaya diri, gerakan mondar-mandir tanpa sadar terlihat gelisah.",
   "Berdiri di satu titik untuk satu ide, lalu melangkah tenang ke titik lain saat ganti poin. Berhenti, hadap penonton, baru bicara lagi. Tiga titik cukup: kiri, tengah, kanan.",
   "Jebakannya adalah berjalan terus sambil bicara sampai penonton pusing. Solusinya, ingat aturan sederhana: jalan saat jeda, bicara saat berhenti."
  ],
  "contoh": "Melangkah ke kanan, berhenti: 'Sekarang kita masuk ke poin kedua.'",
  "id": 69,
  "practice": "Latihan 4 menit: tandai 3 titik di lantai. Sampaikan 3 poin, pindah titik tiap poin, dan berhenti sebelum bicara.",
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Berpindah Posisi dengan Tujuan"
 },
 {
  "body": [
   "Bicara ke kamera terasa aneh karena tidak ada wajah yang membalas. Padahal penonton video menilai kehadiranmu dari tatapan ke lensa dan energi suaramu.",
   "Tatap lensa kamera seperti menatap satu teman. Letakkan kamera setinggi mata, beri jarak agar bahu terlihat, dan senyum sebelum mulai bicara. Cek cahaya menghadap wajahmu.",
   "Jebakannya adalah melihat gambar diri sendiri di layar terus. Solusinya, tempel stiker kecil di dekat lensa sebagai pengingat titik tatap."
  ],
  "contoh": "Menatap lensa: 'Halo, terima kasih sudah menonton. Hari ini kita belajar satu trik sederhana.'",
  "id": 70,
  "practice": "Latihan 4 menit: rekam video perkenalan 1 menit menatap lensa. Tonton dan cek apakah tatapanmu terasa menyapa penonton.",
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Menghadapi Kamera"
 },
 {
  "body": [
   "Diam sejenak bukan kesalahan, itu alat. Jeda memberi penonton waktu mencerna dan membuat kalimat penting terasa lebih berat. Pembicara yang berani diam terlihat menguasai ruangan.",
   "Berhenti dua detik setelah kalimat kunci dan sebelum poin baru. Tarik napas, tatap penonton, lalu lanjut. Jeda juga menggantikan kata pengisi seperti 'eee' dan 'anu'.",
   "Jebakannya adalah takut diam lalu bicara makin cepat. Solusinya, latih menghitung diam-diam 'satu, dua' di kepala setiap selesai satu ide."
  ],
  "contoh": "'Keberanian itu dilatih.' (diam dua detik) 'Dan latihannya bisa mulai hari ini.'",
  "id": 71,
  "practice": "Latihan 3 menit: baca keras 5 kalimat penting, beri jeda dua detik di antara kalimat. Rekam dan rasakan bedanya.",
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Jeda dan Diam yang Kuat"
 },
 {
  "body": [
   "Penampilan yang rapi dan nyaman membantumu fokus pada isi, bukan pada baju yang mengganggu. Penonton juga lebih mudah fokus jika tidak ada yang mencolok berlebihan.",
   "Pilih pakaian bersih, pas badan, dan sudah pernah kamu pakai. Coba gerakan tangan dan duduk-berdiri sebelum acara. Siapkan cadangan sederhana jika cuaca berubah.",
   "Jebakannya adalah memakai pakaian baru yang sempit atau sepatu yang sakit demi gaya. Solusinya, uji pakaian lengkap saat latihan gladi, bukan di hari acara."
  ],
  "contoh": "'Saya pilih kemeja yang biasa saya pakai latihan, jadi badan terasa bebas bergerak.'",
  "id": 72,
  "practice": "Latihan 3 menit: coba pakaian presentasimu, angkat tangan, jalan, dan bicara 1 menit. Pastikan tidak ada yang mengganggu.",
  "stage": 7,
  "stageTitle": "Bahasa Tubuh",
  "title": "Pakaian dan Penampilan yang Nyaman"
 },
 {
  "body": [
   "Demo membuat penonton percaya karena mereka melihat buktinya. Tapi demo juga berisiko gagal teknis, jadi persiapan dan rencana cadangan adalah kuncinya.",
   "Latih demo persis seperti urutan aslinya, siapkan data contoh, dan buat tangkapan layar tiap langkah sebagai cadangan. Ceritakan apa yang penonton lihat sambil kamu melakukannya.",
   "Jebakannya adalah demo terlalu lama dan penonton menunggu dalam diam. Solusinya, potong langkah tidak penting dan tetap bicara menjelaskan selama proses berjalan."
  ],
  "contoh": "'Saya klik tombol ini, dan lihat, hasilnya langsung muncul di sini.'",
  "id": 73,
  "practice": "Latihan 5 menit: lakukan demo singkatmu sekali penuh dengan timer. Siapkan satu gambar cadangan untuk langkah paling rawan gagal.",
  "stage": 8,
  "stageTitle": "Presentasi dan Slide",
  "title": "Demo Langsung Tanpa Panik"
 },
 {
  "body": [
   "Handout membantu penonton mengingat setelah acara selesai. Handout yang baik ringkas dan bisa dipakai, bukan salinan semua slide yang akhirnya dibuang.",
   "Isi handout dengan poin utama, langkah praktik, dan ruang kosong untuk catatan. Bagikan di akhir jika kamu tidak ingin penonton membaca saat kamu bicara, atau di awal jika perlu diikuti.",
   "Jebakannya adalah handout puluhan halaman yang tidak dibaca siapa pun. Solusinya, batasi satu sampai dua halaman yang paling berguna."
  ],
  "contoh": "'Di handout halaman pertama ada tiga langkah yang tadi kita bahas, silakan dipakai untuk latihan di rumah.'",
  "id": 74,
  "practice": "Latihan 5 menit: buat handout satu halaman dari presentasimu berisi 3 poin utama dan 1 latihan. Minta teman membacanya dalam 1 menit.",
  "stage": 8,
  "stageTitle": "Presentasi dan Slide",
  "title": "Handout yang Benar-Benar Dipakai"
 },
 {
  "body": [
   "Cerita membuat data yang kering jadi mudah diingat. Otak manusia mengingat tokoh dan kejadian jauh lebih baik daripada daftar angka.",
   "Pakai pola sederhana: situasi awal, masalah, usaha, hasil, pelajaran. Cerita cukup satu sampai dua menit dan harus mendukung poinmu, bukan sekadar hiburan lepas.",
   "Jebakannya adalah cerita kepanjangan sampai poin utama hilang. Solusinya, tulis pelajaran ceritamu dalam satu kalimat dulu, lalu potong detail yang tidak menuju ke sana."
  ],
  "contoh": "'Dulu saya gemetar tiap disuruh bicara. Saya mulai latihan dua menit sehari, dan bulan lalu saya berani presentasi di kantor.'",
  "id": 75,
  "practice": "Latihan 5 menit: ceritakan pengalamanmu dalam pola situasi, masalah, usaha, hasil, pelajaran. Rekam dan potong jadi di bawah 2 menit.",
  "stage": 8,
  "stageTitle": "Presentasi dan Slide",
  "title": "Bercerita dalam Presentasi"
 },
 {
  "body": [
   "Penutup adalah hal terakhir yang diingat penonton. Penutup yang kuat merangkum pesan dan mengajak penonton melakukan satu tindakan jelas.",
   "Ulangi pesan utama dengan kalimat berbeda, beri ajakan konkret yang mudah, lalu ucapkan terima kasih. Hindari menambah materi baru di penutup dan hindari berakhir dengan 'sekian' yang lemah.",
   "Jebakannya adalah penutup berputar-putar karena tidak tahu cara berhenti. Solusinya, hafalkan kalimat penutupmu persis seperti pembuka."
  ],
  "contoh": "'Jadi ingat, mulai kecil tapi mulai hari ini. Coba latihan dua menit malam ini. Terima kasih.'",
  "id": 76,
  "practice": "Latihan 4 menit: tulis penutup tiga kalimat, ucapkan 5 kali dengan senyum dan kontak mata, rekam yang terakhir.",
  "stage": 8,
  "stageTitle": "Presentasi dan Slide",
  "title": "Menutup Presentasi dengan Berkesan"
 },
 {
  "body": [
   "Debat santai melatihmu mempertahankan pendapat sambil tetap menghargai lawan bicara. Tujuannya bertukar alasan, bukan memenangkan pertengkaran.",
   "Dengarkan argumen lawan sampai selesai, akui bagian yang masuk akal, lalu sampaikan alasanmu dengan contoh. Serang idenya, jangan serang orangnya.",
   "Jebakannya adalah suara makin keras dan topik melebar. Solusinya, kembali ke satu pertanyaan utama dan turunkan tempo bicaramu dengan sengaja."
  ],
  "contoh": "'Saya paham maksudmu soal biaya. Menurut saya tetap layak, karena manfaatnya terasa tiap hari.'",
  "id": 77,
  "practice": "Latihan 5 menit: debat ringan dengan teman soal topik sepele, misalnya teh atau kopi. Tiap orang bicara 1 menit bergantian tanpa menyela.",
  "stage": 9,
  "stageTitle": "Spontan dan Q&A",
  "title": "Debat Santai Tanpa Emosi"
 },
 {
  "body": [
   "MC dadakan sering diminta tiba-tiba di acara kecil. Tugasmu sederhana: menyapa, menjelaskan urutan acara, dan memperkenalkan pembicara berikutnya dengan hangat.",
   "Siapkan pola tetap: salam, sambutan singkat, sebut acara berikutnya, tepuk tangan. Catat nama dan urutan acara di kertas kecil agar tidak tertukar.",
   "Jebakannya adalah bicara terlalu lama sampai acara molor. Solusinya, MC yang baik singkat dan jelas, bintang acaranya bukan MC."
  ],
  "contoh": "'Selamat datang semuanya. Acara berikutnya sambutan dari Bapak Ketua, kami persilakan.'",
  "id": 78,
  "practice": "Latihan 4 menit: buat urutan acara khayalan 4 item, latih membawanya sebagai MC dari pembuka sampai penutup.",
  "stage": 9,
  "stageTitle": "Spontan dan Q&A",
  "title": "Jadi MC Dadakan"
 },
 {
  "body": [
   "Wawancara, baik kerja maupun media, menilai kejelasan dan kejujuranmu. Jawaban yang terstruktur membuatmu terdengar siap walau pertanyaannya tidak terduga.",
   "Pakai pola: jawaban singkat dulu, contoh nyata, lalu pelajaran atau hasil. Jaga jawaban satu sampai dua menit. Jika pertanyaan tidak jelas, minta diulang dengan sopan.",
   "Jebakannya adalah bercerita terlalu panjang tanpa arah. Solusinya, ingat pertanyaan awalnya dan tutup jawaban dengan kembali ke pertanyaan itu."
  ],
  "contoh": "'Kekuatan saya ketekunan. Contohnya saya latihan presentasi tiap hari selama sebulan sampai berani tampil.'",
  "id": 79,
  "practice": "Latihan 5 menit: jawab 3 pertanyaan wawancara umum dengan pola jawaban, contoh, hasil. Rekam dan cek durasi tiap jawaban.",
  "stage": 9,
  "stageTitle": "Spontan dan Q&A",
  "title": "Menjawab Wawancara"
 },
 {
  "body": [
   "Pikiran kosong sesaat itu wajar dan hampir semua pembicara pernah mengalaminya. Penonton biasanya tidak sekeras yang kamu kira, mereka menunggu dengan sabar.",
   "Berhenti, tarik napas, minum seteguk air, lalu ulangi kalimat terakhirmu dengan kata berbeda. Melihat catatan kecil juga boleh, itu bukan kegagalan.",
   "Jebakannya adalah panik, bicara makin cepat, lalu minta maaf berulang kali. Solusinya, jeda tenang dan kalimat jembatan untuk kembali ke poin utama."
  ],
  "contoh": "'Sebentar, saya kembali ke poin utama tadi, yaitu pentingnya latihan kecil setiap hari.'",
  "id": 80,
  "practice": "Latihan 4 menit: bicara 2 menit, sengaja berhenti di tengah, tarik napas, lalu lanjut dengan kalimat jembatan. Ulangi 3 kali.",
  "stage": 9,
  "stageTitle": "Spontan dan Q&A",
  "title": "Saat Pikiran Kosong di Tengah Bicara"
 },
 {
  "body": [
   "Gladi bersih adalah latihan terakhir dengan kondisi semirip mungkin acara asli: pakaian, alat, urutan, dan waktu yang sama. Ini mengurangi kejutan di hari tampil.",
   "Jalankan presentasi penuh tanpa berhenti walau ada salah kecil. Catat masalah teknis dan bagian yang kepanjangan setelah selesai, bukan di tengah jalan.",
   "Jebakannya adalah gladi sambil terus berhenti memperbaiki kalimat. Solusinya, pisahkan sesi perbaikan dan sesi gladi penuh yang mengalir sampai selesai."
  ],
  "contoh": "'Kita gladi sekali penuh tanpa berhenti ya, catatan perbaikan dibahas setelah selesai.'",
  "id": 81,
  "practice": "Latihan 5 menit: jalankan versi ringkas presentasimu penuh dengan timer dan alat aslinya, tanpa berhenti, lalu catat 2 perbaikan.",
  "stage": 10,
  "stageTitle": "Latihan Efektif",
  "title": "Gladi Bersih Seperti Aslinya"
 },
 {
  "body": [
   "Kemampuan bicara menurun jika tidak dipakai, seperti otot. Review berkala menjaga materi dan keberanianmu tetap segar tanpa latihan berat setiap hari.",
   "Tetapkan jadwal ringan: rekam satu menit tiap minggu, tampil kecil tiap bulan, dan evaluasi catatan lama tiap tiga bulan. Lihat rekaman lama untuk menyadari kemajuanmu.",
   "Jebakannya adalah hanya latihan saat ada acara mendadak. Solusinya, pasang pengingat tetap dan buat sesi review sangat singkat agar mudah dijaga."
  ],
  "contoh": "'Setiap Jumat saya rekam satu menit. Setiap akhir bulan saya tonton rekaman pertama dan terakhir untuk membandingkan.'",
  "id": 82,
  "practice": "Latihan 3 menit: pasang pengingat review mingguan di ponsel dan rekam bicara 1 menit hari ini sebagai titik awal.",
  "stage": 10,
  "stageTitle": "Latihan Efektif",
  "title": "Jadwal Review Berkala"
 },
 {
  "body": [
   "Batasan membuat latihan spontan jadi permainan, bukan beban. Misalnya bicara tanpa kata tertentu, atau menjelaskan topik sulit dengan bahasa anak kecil.",
   "Coba tantangan: satu menit tanpa kata 'jadi', menjelaskan ponsel ke nenek, atau bicara hanya dengan kalimat pendek. Batasan memaksa otak mencari jalan baru.",
   "Jebakannya adalah tantangan terlalu sulit sampai frustrasi. Solusinya, mulai dari batasan ringan dan rayakan keberhasilan kecilnya."
  ],
  "contoh": "Menjelaskan internet ke anak: 'Internet itu seperti jalan besar tempat pesan berjalan sangat cepat.'",
  "id": 83,
  "practice": "Latihan 5 menit: pilih 2 tantangan batasan, lakukan masing-masing 1 menit, lalu ulangi yang paling seru sekali lagi.",
  "stage": 10,
  "stageTitle": "Latihan Efektif",
  "title": "Latihan dengan Batasan Seru"
 },
 {
  "body": [
   "Menonton pembicara baik adalah latihan mata dan telinga. Kamu belajar pola pembuka, jeda, dan cara mereka menangani pertanyaan tanpa harus meniru semuanya.",
   "Tonton video pendek dan catat satu teknik saja, misalnya cara mereka membuka atau memakai cerita. Coba teknik itu di latihanmu berikutnya dengan gayamu sendiri.",
   "Jebakannya adalah membandingkan diri sampai minder. Solusinya, ingat mereka juga berlatih bertahun-tahun, ambil satu teknik kecil lalu praktikkan."
  ],
  "contoh": "'Saya suka cara dia membuka dengan pertanyaan. Besok saya coba buka presentasi saya dengan pertanyaan juga.'",
  "id": 84,
  "practice": "Latihan 5 menit: tonton video pembicara 2 menit, catat 1 teknik, lalu latih teknik itu 2 menit dengan materimu sendiri.",
  "stage": 10,
  "stageTitle": "Latihan Efektif",
  "title": "Belajar dari Pembicara Lain"
 },
 {
  "body": [
   "Humor ringan mencairkan suasana dan membuat penonton dekat denganmu. Humor yang aman biasanya tentang dirimu sendiri atau situasi umum, bukan mengejek orang lain.",
   "Selipkan humor di pembuka atau setelah bagian berat, lalu beri jeda agar penonton sempat tertawa. Jika tidak ada yang tertawa, senyum dan lanjut saja tanpa mengulang leluconnya.",
   "Jebakannya adalah memaksa lucu terus atau bercanda soal hal sensitif. Solusinya, uji humor ke teman dulu dan siapkan kalimat lanjut jika suasana datar."
  ],
  "contoh": "'Saya dulu takut bicara di depan umum. Sekarang takutnya masih ada, tapi sudah saya ajak kerja sama.'",
  "id": 85,
  "practice": "Latihan 4 menit: tulis 2 humor ringan tentang dirimu, ucapkan ke teman atau rekaman, simpan yang terasa alami.",
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Humor Secukupnya"
 },
 {
  "body": [
   "Pidato inspiratif menggerakkan perasaan dan tindakan. Kekuatannya bukan kata besar, tapi cerita jujur dan ajakan yang terasa mungkin dilakukan penonton.",
   "Mulai dari masalah yang dirasakan bersama, ceritakan perjuangan nyata, tunjukkan perubahan, lalu ajak satu langkah kecil. Bicara lebih pelan dan beri jeda di kalimat penting.",
   "Jebakannya adalah janji muluk tanpa langkah nyata. Solusinya, tutup dengan tindakan kecil yang bisa dilakukan hari ini juga."
  ],
  "contoh": "'Kita tidak harus langsung berani besar. Cukup berani satu menit hari ini, lalu ulangi besok.'",
  "id": 86,
  "practice": "Latihan 5 menit: susun pidato 2 menit pola masalah, cerita, perubahan, ajakan kecil. Rekam dan dengarkan ketulusannya.",
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Pidato Inspiratif yang Tulus"
 },
 {
  "body": [
   "Sesi tanya jawab penuh menuntutmu adil membagi giliran dan menjaga waktu. Penonton menilai kepemimpinanmu dari cara kamu mengelola ruangan, bukan hanya jawabanmu.",
   "Ulangi tiap pertanyaan agar semua dengar, jawab ringkas, dan batasi satu pertanyaan per orang dulu. Siapkan pertanyaan pembuka sendiri jika ruangan masih diam.",
   "Jebakannya adalah satu orang menguasai sesi dengan curhat panjang. Solusinya, terima kasih, ringkas poinnya, lalu beri giliran ke penanya lain dengan sopan."
  ],
  "contoh": "'Terima kasih pertanyaannya. Ada yang mau bertanya dari sisi sebelah sini?'",
  "id": 87,
  "practice": "Latihan 5 menit: simulasikan sesi tanya jawab dengan teman, latih mengulang pertanyaan dan membagi giliran ke tiga penanya.",
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Memimpin Sesi Tanya Jawab Penuh"
 },
 {
  "body": [
   "Penonton sulit bisa berupa yang terus menyela, bermain ponsel, atau menguji dengan pertanyaan jebakan. Tetap tenang adalah kunci, karena ruangan menilai reaksimu.",
   "Akui dengan sopan, jawab seperlunya, dan kembali ke materi. Untuk yang mengganggu, dekati sambil bicara atau minta bantuan panitia saat jeda. Jangan mempermalukan siapa pun di depan umum.",
   "Jebakannya adalah membalas sinis sampai suasana rusak untuk semua orang. Solusinya, jaga nada tetap ramah dan tegas, fokus pada mayoritas penonton yang mendukungmu."
  ],
  "contoh": "'Saya dengar keberatan Anda, terima kasih. Agar adil untuk semua, kita lanjut dulu dan bahas ini setelah sesi ya.'",
  "id": 88,
  "practice": "Latihan 5 menit: minta teman berperan jadi penonton menyela. Latih tiga kalimat tenang untuk mengakui, membatasi, dan kembali ke materi.",
  "stage": 11,
  "stageTitle": "Jadi Pembicara Handal",
  "title": "Mengelola Penonton yang Sulit"
 }
];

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

// Bank topik latihan: 120 topik dalam 10 kategori, target durasi
// bertahap, contoh pembuka, dan panduan 3 langkah isi bicara.
export const TOPIC_BANK: PracticeTopic[] = [
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Perkenalkan dirimu dalam tiga kalimat",
  "targetDetik": 30,
  "pembuka": "“Halo, namaku... Aku tinggal di...”",
  "panduan": [
   "Sebut nama dan asalmu",
   "Ceritakan kegiatanmu sehari-hari",
   "Tutup dengan satu hal yang kamu suka"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Satu kata yang menggambarkan dirimu",
  "targetDetik": 30,
  "pembuka": "“Satu kata untuk diriku adalah tekun.”",
  "panduan": [
   "Sebut kata pilihanmu",
   "Beri contoh dari hidupmu",
   "Jelaskan kenapa kata itu penting"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Hobi yang paling kamu sukai",
  "targetDetik": 45,
  "pembuka": "“Hobi favoritku adalah...”",
  "panduan": [
   "Sebut hobimu dan sejak kapan",
   "Ceritakan momen paling seru",
   "Ajak pendengar mencoba"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Keluarga kecilku",
  "targetDetik": 45,
  "pembuka": "“Aku ingin bercerita tentang keluargaku.”",
  "panduan": [
   "Sebut siapa saja di rumah",
   "Ceritakan kebiasaan bersama",
   "Sebut hal yang kamu syukuri"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Pekerjaan atau sekolahku",
  "targetDetik": 60,
  "pembuka": "“Sehari-hari, aku bekerja sebagai...”",
  "panduan": [
   "Jelaskan tugas utamamu",
   "Ceritakan bagian yang menyenangkan",
   "Sebut tantangan kecilnya"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Makanan favorit dan alasannya",
  "targetDetik": 60,
  "pembuka": "“Kalau ditanya makanan favorit, jawabanku...”",
  "panduan": [
   "Sebut makanannya",
   "Ceritakan rasanya",
   "Kenang momen makan bersama siapa"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Tempat tinggal yang kamu cintai",
  "targetDetik": 75,
  "pembuka": "“Tempat tinggalku sederhana, tapi aku suka karena...”",
  "panduan": [
   "Gambarkan suasananya",
   "Sebut sudut favoritmu",
   "Jelaskan rasa nyamanmu"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Kelebihan yang sedang kamu latih",
  "targetDetik": 75,
  "pembuka": "“Aku sedang melatih keberanianku untuk bicara.”",
  "panduan": [
   "Sebut kelebihan yang dilatih",
   "Ceritakan cara melatihnya",
   "Sebut kemajuan kecilmu"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Mimpi lima tahun ke depan",
  "targetDetik": 90,
  "pembuka": "“Lima tahun lagi, aku ingin...”",
  "panduan": [
   "Sebut mimpimu dengan jelas",
   "Jelaskan langkah pertamamu",
   "Tutup dengan harapanmu"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Hal yang orang jarang tahu tentangku",
  "targetDetik": 90,
  "pembuka": "“Ada satu hal tentang aku yang jarang orang tahu.”",
  "panduan": [
   "Ungkap hal unikmu",
   "Ceritakan asal-usulnya",
   "Hubungkan dengan dirimu sekarang"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Perjalanan hidupku sampai hari ini",
  "targetDetik": 150,
  "pembuka": "“Perjalananku dimulai dari kampung halaman...”",
  "panduan": [
   "Ceritakan masa kecil singkat",
   "Sebut titik balik penting",
   "Tutup dengan keadaanmu sekarang"
  ]
 },
 {
  "kategori": "Perkenalan & Cerita Diri",
  "topik": "Surat untuk diriku di masa depan",
  "targetDetik": 180,
  "pembuka": "“Untuk diriku di masa depan, ingatlah hari ini...”",
  "panduan": [
   "Sapa dirimu di masa depan",
   "Ingatkan perjuangan hari ini",
   "Titipkan harapan dan janji"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Pengalaman pertama naik kendaraan umum sendiri",
  "targetDetik": 30,
  "pembuka": "“Pertama kali naik bus sendiri, aku deg-degan.”",
  "panduan": [
   "Ceritakan awal perjalanan",
   "Sebut kejadian tak terduga",
   "Tutup dengan pelajaranmu"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Hari yang membuatmu tertawa",
  "targetDetik": 45,
  "pembuka": "“Ada satu hari yang selalu membuatku tertawa.”",
  "panduan": [
   "Ceritakan situasinya",
   "Sebut bagian paling lucu",
   "Jelaskan kenapa berkesan"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Pengalaman memalukan yang sekarang lucu",
  "targetDetik": 45,
  "pembuka": "“Dulu ini memalukan, sekarang jadi bahan tertawa.”",
  "panduan": [
   "Ceritakan kejadiannya",
   "Sebut reaksimu waktu itu",
   "Tutup dengan tawa sekarang"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Pertama kali tampil di depan orang",
  "targetDetik": 60,
  "pembuka": "“Tanganku gemetar waktu pertama kali tampil.”",
  "panduan": [
   "Gambarkan rasa grogimu",
   "Ceritakan apa yang terjadi",
   "Sebut yang kamu pelajari"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Perjalanan paling berkesan",
  "targetDetik": 60,
  "pembuka": "“Perjalanan paling berkesan bagiku adalah ke...”",
  "panduan": [
   "Sebut tujuan dan teman perjalanan",
   "Ceritakan momen terbaik",
   "Jelaskan kenapa tak terlupakan"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Pengalaman membantu orang lain",
  "targetDetik": 75,
  "pembuka": "“Suatu hari, aku berkesempatan membantu seseorang.”",
  "panduan": [
   "Ceritakan siapa dan situasinya",
   "Jelaskan bantuanmu",
   "Sebut perasaan setelahnya"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Kegagalan yang mengajarkan sesuatu",
  "targetDetik": 90,
  "pembuka": "“Aku pernah gagal, dan itu mengubah caraku berpikir.”",
  "panduan": [
   "Ceritakan kegagalannya jujur",
   "Sebut penyebabnya",
   "Jelaskan pelajaran yang diambil"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Pengalaman belajar hal baru",
  "targetDetik": 90,
  "pembuka": "“Belajar hal baru di usia dewasa itu menantang.”",
  "panduan": [
   "Sebut hal yang dipelajari",
   "Ceritakan kesulitan awal",
   "Sebut kemajuan yang terasa"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Hari terberat yang berhasil dilewati",
  "targetDetik": 120,
  "pembuka": "“Ada hari yang terasa sangat berat bagiku.”",
  "panduan": [
   "Gambarkan harinya",
   "Ceritakan cara bertahan",
   "Tutup dengan rasa syukur"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Pertemuan dengan orang yang menginspirasi",
  "targetDetik": 120,
  "pembuka": "“Aku pernah bertemu seseorang yang mengubah pandanganku.”",
  "panduan": [
   "Perkenalkan orangnya",
   "Ceritakan kata atau sikapnya",
   "Jelaskan pengaruhnya padamu"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Pengalaman masa kecil di kampung halaman",
  "targetDetik": 150,
  "pembuka": "“Masa kecilku penuh cerita sederhana.”",
  "panduan": [
   "Gambarkan kampungmu",
   "Ceritakan permainan favorit",
   "Hubungkan dengan dirimu sekarang"
  ]
 },
 {
  "kategori": "Cerita Pengalaman",
  "topik": "Pengalaman yang mengubah hidupmu",
  "targetDetik": 180,
  "pembuka": "“Satu pengalaman mengubah arah hidupku.”",
  "panduan": [
   "Ceritakan keadaan sebelum",
   "Sebut momen perubahannya",
   "Jelaskan hidupmu sesudahnya"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Lebih baik bangun pagi atau begadang?",
  "targetDetik": 30,
  "pembuka": "“Menurutku, bangun pagi jauh lebih baik.”",
  "panduan": [
   "Sebut pilihanmu",
   "Beri satu alasan kuat",
   "Tutup dengan kesimpulan"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Ponsel membantu atau mengganggu?",
  "targetDetik": 45,
  "pembuka": "“Ponsel itu membantu, asal kita yang mengendalikan.”",
  "panduan": [
   "Sebut pendapatmu",
   "Beri contoh manfaat dan gangguannya",
   "Tutup dengan sikapmu"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Belajar sendiri atau berkelompok?",
  "targetDetik": 45,
  "pembuka": "“Aku lebih suka belajar berkelompok karena...”",
  "panduan": [
   "Sebut pilihanmu",
   "Beri dua alasan",
   "Ajak pendengar memilih"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Uang atau waktu yang lebih berharga?",
  "targetDetik": 60,
  "pembuka": "“Bagiku, waktu lebih berharga daripada uang.”",
  "panduan": [
   "Sebut pilihanmu",
   "Jelaskan alasannya",
   "Beri contoh nyata"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Tinggal di desa atau di kota?",
  "targetDetik": 60,
  "pembuka": "“Aku memilih tinggal di desa karena udaranya...”",
  "panduan": [
   "Sebut pilihanmu",
   "Bandingkan keduanya singkat",
   "Tutup dengan alasan terkuat"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Anak perlu gawai sejak kecil?",
  "targetDetik": 75,
  "pembuka": "“Menurutku, anak perlu batas yang jelas soal gawai.”",
  "panduan": [
   "Sebut pendapatmu",
   "Beri alasan dan contoh",
   "Tawarkan jalan tengah"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Kerja tetap atau usaha sendiri?",
  "targetDetik": 90,
  "pembuka": "“Usaha sendiri itu bebas, tapi tidak selalu mudah.”",
  "panduan": [
   "Sebut kecenderunganmu",
   "Bandingkan risiko dan enaknya",
   "Tutup dengan kesimpulan"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Pentingnya membaca buku di zaman video",
  "targetDetik": 90,
  "pembuka": "“Video itu cepat, tapi buku memberi kedalaman.”",
  "panduan": [
   "Sebut pendapatmu",
   "Beri contoh manfaat buku",
   "Ajak mulai dari buku tipis"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Media sosial perlu dibatasi?",
  "targetDetik": 120,
  "pembuka": "“Media sosial perlu dibatasi, bukan ditakuti.”",
  "panduan": [
   "Sebut pendapatmu",
   "Beri alasan dengan contoh",
   "Usulkan cara membatasi"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Pendidikan karakter di sekolah",
  "targetDetik": 120,
  "pembuka": "“Nilai bagus penting, tapi karakter lebih menentukan.”",
  "panduan": [
   "Sebut pendapatmu",
   "Beri contoh di sekolah",
   "Tutup dengan harapan"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Bekerja dari rumah atau di kantor?",
  "targetDetik": 150,
  "pembuka": "“Bekerja dari rumah itu hemat, tapi butuh disiplin.”",
  "panduan": [
   "Sebut pilihanmu",
   "Bandingkan kelebihan kekurangannya",
   "Tutup dengan kondisi idealmu"
  ]
 },
 {
  "kategori": "Pendapat & Alasan",
  "topik": "Apa arti sukses menurutmu?",
  "targetDetik": 180,
  "pembuka": "“Sukses bagiku bukan hanya soal harta.”",
  "panduan": [
   "Definisikan sukses versimu",
   "Beri contoh orang atau pengalaman",
   "Tutup dengan pesan untuk pendengar"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara menyeduh teh yang enak",
  "targetDetik": 30,
  "pembuka": "“Teh yang enak dimulai dari air yang tepat.”",
  "panduan": [
   "Siapkan bahan dan alat",
   "Jelaskan langkah menyeduh",
   "Sebut tips rasa terbaik"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara merapikan kamar dalam 10 menit",
  "targetDetik": 45,
  "pembuka": "“Kamar rapi dalam 10 menit itu bisa.”",
  "panduan": [
   "Mulai dari sampah dan pakaian",
   "Rapikan permukaan meja dan kasur",
   "Tutup dengan sapu cepat"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara menghemat uang jajan",
  "targetDetik": 45,
  "pembuka": "“Menghemat itu mulai dari mencatat.”",
  "panduan": [
   "Catat pengeluaran harian",
   "Pisahkan kebutuhan dan keinginan",
   "Tentukan target tabungan kecil"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara membuat nasi goreng sederhana",
  "targetDetik": 60,
  "pembuka": "“Nasi goreng enak tidak perlu bumbu rumit.”",
  "panduan": [
   "Sebut bahan-bahannya",
   "Jelaskan urutan memasak",
   "Sebut tips agar tidak lengket"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara belajar bahasa Inggris dari nol",
  "targetDetik": 60,
  "pembuka": "“Belajar bahasa Inggris mulai dari kata sehari-hari.”",
  "panduan": [
   "Mulai dari kosakata dasar",
   "Latih bicara sedikit tiap hari",
   "Gunakan aplikasi atau teman latihan"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara mengatasi rasa grogi",
  "targetDetik": 75,
  "pembuka": "“Grogi itu wajar, dan bisa dikelola.”",
  "panduan": [
   "Atur napas sebelum mulai",
   "Siapkan kalimat pertama",
   "Fokus ke satu pendengar"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara menanam cabai di pot",
  "targetDetik": 90,
  "pembuka": "“Cabai di pot cocok untuk halaman sempit.”",
  "panduan": [
   "Siapkan pot dan tanah",
   "Tanam bibit dan siram teratur",
   "Rawat dari hama dan beri pupuk"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara membuat jadwal belajar yang patuh",
  "targetDetik": 90,
  "pembuka": "“Jadwal yang baik adalah yang bisa dijalani.”",
  "panduan": [
   "Tentukan waktu tetap harian",
   "Bagi materi jadi potongan kecil",
   "Beri hadiah kecil setelah selesai"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara memperbaiki keran bocor sederhana",
  "targetDetik": 120,
  "pembuka": "“Keran bocor sering cuma soal karet yang aus.”",
  "panduan": [
   "Matikan aliran air dulu",
   "Buka dan ganti karetnya",
   "Pasang kembali dan uji bocor"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara menyiapkan presentasi yang rapi",
  "targetDetik": 120,
  "pembuka": "“Presentasi rapi dimulai dari satu pesan utama.”",
  "panduan": [
   "Tentukan pesan utama",
   "Susun tiga poin pendukung",
   "Latih dengan timer"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara memulai usaha kecil dari rumah",
  "targetDetik": 150,
  "pembuka": "“Usaha kecil bisa dimulai dari dapur sendiri.”",
  "panduan": [
   "Pilih produk yang dikuasai",
   "Hitung modal dan harga jual",
   "Promosikan ke tetangga dan media sosial"
  ]
 },
 {
  "kategori": "Jelaskan Cara",
  "topik": "Cara menjaga kesehatan di musim hujan",
  "targetDetik": 180,
  "pembuka": "“Musim hujan datang, badan harus lebih dijaga.”",
  "panduan": [
   "Jaga makan dan istirahat",
   "Hindari kehujanan dan air kotor",
   "Siapkan obat dasar di rumah"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Jualkan pulpen ini ke temanmu",
  "targetDetik": 30,
  "pembuka": "“Pulpen ini kecil, tapi tulisannya sangat halus.”",
  "panduan": [
   "Sebut keunggulan utamanya",
   "Beri contoh pemakaian",
   "Ajak mencoba menulis"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Promosikan warung makan favoritmu",
  "targetDetik": 45,
  "pembuka": "“Warung ini sederhana, tapi rasanya juara.”",
  "panduan": [
   "Sebut menu andalannya",
   "Ceritakan harga dan suasananya",
   "Ajak pendengar datang"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Presentasikan ide acara kampung",
  "targetDetik": 60,
  "pembuka": "“Saya usulkan acara gotong royong bulan ini.”",
  "panduan": [
   "Sebut idenya dengan jelas",
   "Jelaskan manfaatnya",
   "Sebut kebutuhan dan jadwal"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Jualkan produk buatan tanganmu",
  "targetDetik": 60,
  "pembuka": "“Produk ini saya buat sendiri dengan bahan pilihan.”",
  "panduan": [
   "Ceritakan proses buatnya",
   "Sebut keunggulan bahannya",
   "Sebut harga dan cara pesan"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Presentasikan rencana liburan keluarga",
  "targetDetik": 75,
  "pembuka": "“Liburan kali ini kita ke tempat yang dekat dan hemat.”",
  "panduan": [
   "Sebut tujuan dan alasan",
   "Jelaskan rencana harinya",
   "Sebut perkiraan biaya"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Promosikan jasa yang bisa kamu tawarkan",
  "targetDetik": 90,
  "pembuka": "“Saya bisa membantu membuat desain sederhana untuk usaha Anda.”",
  "panduan": [
   "Sebut jasamu dengan jelas",
   "Beri contoh hasil kerja",
   "Sebut harga dan cara hubungi"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Presentasikan hasil kerja timmu",
  "targetDetik": 90,
  "pembuka": "“Tim kami menyelesaikan tugas ini dalam dua minggu.”",
  "panduan": [
   "Sebut tujuan awal",
   "Ceritakan hasil dan prosesnya",
   "Tutup dengan rencana berikutnya"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Jualkan rumah impian dalam iklan lisan",
  "targetDetik": 120,
  "pembuka": "“Bayangkan bangun pagi dengan udara segar di rumah ini.”",
  "panduan": [
   "Gambarkan suasananya",
   "Sebut fasilitas utama",
   "Ajak survei langsung"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Presentasikan proposal kegiatan sekolah/kantor",
  "targetDetik": 120,
  "pembuka": "“Proposal ini kami susun untuk kegiatan bulan depan.”",
  "panduan": [
   "Sebut latar belakang",
   "Jelaskan rencana dan anggaran",
   "Minta persetujuan dengan sopan"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Promosikan aplikasi belajar favoritmu",
  "targetDetik": 150,
  "pembuka": "“Aplikasi ini membuat belajar terasa seperti bermain.”",
  "panduan": [
   "Sebut fitur utamanya",
   "Ceritakan pengalamanmu memakai",
   "Ajak mengunduh dan mencoba"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Presentasikan produk baru ke calon pembeli",
  "targetDetik": 180,
  "pembuka": "“Produk baru ini lahir dari keluhan pelanggan.”",
  "panduan": [
   "Sebut masalah yang diselesaikan",
   "Tunjukkan cara pakainya",
   "Tutup dengan penawaran khusus"
  ]
 },
 {
  "kategori": "Presentasi & Jualan",
  "topik": "Presentasi bisnis lengkap untuk investor",
  "targetDetik": 300,
  "pembuka": "“Usaha kami tumbuh dari kebutuhan nyata di lingkungan.”",
  "panduan": [
   "Ceritakan masalah dan solusi",
   "Sebut pasar dan rencana tumbuh",
   "Minta dukungan dengan angka jelas"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato terima kasih untuk guru",
  "targetDetik": 30,
  "pembuka": "“Terima kasih, Bapak dan Ibu Guru, atas bimbingannya.”",
  "panduan": [
   "Sapa dan ucapkan terima kasih",
   "Sebut jasa yang berkesan",
   "Tutup dengan doa baik"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Sambutan pembuka acara keluarga",
  "targetDetik": 45,
  "pembuka": "“Selamat datang di acara keluarga kita hari ini.”",
  "panduan": [
   "Sapa hadirin dengan hangat",
   "Sebut tujuan acara",
   "Ajak menikmati acara"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato tentang pentingnya kebersihan",
  "targetDetik": 60,
  "pembuka": "“Kebersihan adalah awal dari kesehatan.”",
  "panduan": [
   "Sebut masalah kotor di sekitar",
   "Beri contoh akibatnya",
   "Ajak menjaga bersama"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato perpisahan untuk teman pindah",
  "targetDetik": 60,
  "pembuka": "“Hari ini kita melepas teman yang kita sayangi.”",
  "panduan": [
   "Kenang kebersamaan",
   "Ucapkan terima kasih",
   "Sampaikan doa perpisahan"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato Hari Kemerdekaan versi singkat",
  "targetDetik": 75,
  "pembuka": "“Kemerdekaan adalah hadiah yang harus dijaga.”",
  "panduan": [
   "Kenang perjuangan pahlawan",
   "Hubungkan dengan tugas kita",
   "Tutup dengan semangat persatuan"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato tentang menjaga lingkungan",
  "targetDetik": 90,
  "pembuka": "“Bumi ini rumah kita satu-satunya.”",
  "panduan": [
   "Sebut kerusakan yang terlihat",
   "Beri contoh tindakan kecil",
   "Ajak mulai hari ini"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato motivasi untuk pelajar",
  "targetDetik": 90,
  "pembuka": "“Nilai bukan segalanya, tapi usaha adalah segalanya.”",
  "panduan": [
   "Sapa pelajar dengan semangat",
   "Ceritakan contoh perjuangan",
   "Tutup dengan ajakan belajar"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato sambutan ketua panitia",
  "targetDetik": 120,
  "pembuka": "“Puji syukur, acara ini akhirnya terlaksana.”",
  "panduan": [
   "Ucapkan syukur dan terima kasih",
   "Sebut tujuan acara",
   "Mohon maaf atas kekurangan"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato tentang bahaya hoaks",
  "targetDetik": 120,
  "pembuka": "“Satu hoaks bisa merusak kepercayaan banyak orang.”",
  "panduan": [
   "Beri contoh hoaks yang beredar",
   "Jelaskan cara mengecek berita",
   "Ajak saring sebelum sharing"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato inspiratif tentang keberanian",
  "targetDetik": 150,
  "pembuka": "“Keberanian bukan berarti tidak takut.”",
  "panduan": [
   "Ceritakan rasa takutmu dulu",
   "Sebut langkah berani pertama",
   "Ajak pendengar berani mulai"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato kelulusan untuk teman seangkatan",
  "targetDetik": 180,
  "pembuka": "“Hari ini kita lulus, tapi perjalanan baru dimulai.”",
  "panduan": [
   "Kenang masa belajar bersama",
   "Ucapkan terima kasih ke guru dan orang tua",
   "Tutup dengan harapan masa depan"
  ]
 },
 {
  "kategori": "Pidato Singkat",
  "topik": "Pidato utama acara besar komunitas",
  "targetDetik": 300,
  "pembuka": "“Komunitas ini kuat karena kita saling menjaga.”",
  "panduan": [
   "Sapa dan sebut tema acara",
   "Sampaikan tiga pesan utama",
   "Tutup dengan ajakan bertindak bersama"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Bicara tentang sendok selama satu menit",
  "targetDetik": 30,
  "pembuka": "“Sendok ini terlihat biasa, tapi jasanya besar.”",
  "panduan": [
   "Sebut kegunaannya",
   "Ceritakan kenangan terkait",
   "Tutup dengan kesimpulan lucu"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Topik acak: hujan",
  "targetDetik": 30,
  "pembuka": "“Hujan selalu membawa cerita.”",
  "panduan": [
   "Gambarkan suasana hujan",
   "Ceritakan pengalamanmu",
   "Sebut pelajaran dari hujan"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Topik acak: sepeda",
  "targetDetik": 45,
  "pembuka": "“Sepeda mengajarkan keseimbangan.”",
  "panduan": [
   "Ceritakan pengalaman naik sepeda",
   "Hubungkan dengan hidup",
   "Tutup dengan pesan singkat"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Benda di dekatmu jadi cerita",
  "targetDetik": 45,
  "pembuka": "“Benda ini mengingatkanku pada sesuatu.”",
  "panduan": [
   "Pilih dan perkenalkan benda",
   "Ceritakan kenangannya",
   "Tutup dengan makna benda itu"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Topik acak: pasar pagi",
  "targetDetik": 60,
  "pembuka": "“Pasar pagi adalah panggung kehidupan.”",
  "panduan": [
   "Gambarkan suasana pasar",
   "Sebut orang-orangnya",
   "Ceritakan pengalaman belanjamu"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Kata acak: berani",
  "targetDetik": 60,
  "pembuka": "“Berani itu bukan tanpa takut.”",
  "panduan": [
   "Definisikan berani versimu",
   "Beri contoh nyata",
   "Ajak pendengar berani"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Topik acak: kopi atau teh",
  "targetDetik": 75,
  "pembuka": "“Pagi tanpa minuman hangat terasa kurang.”",
  "panduan": [
   "Sebut pilihanmu",
   "Ceritakan ritual pagimu",
   "Bandingkan dengan pilihan lain"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Ceritakan warna favoritmu spontan",
  "targetDetik": 75,
  "pembuka": "“Warna favoritku adalah biru.”",
  "panduan": [
   "Sebut warnanya",
   "Jelaskan rasa yang ditimbulkan",
   "Ceritakan benda berwarna itu"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Topik acak: perjalanan jauh",
  "targetDetik": 90,
  "pembuka": "“Perjalanan jauh selalu mengubah kita sedikit.”",
  "panduan": [
   "Bayangkan tujuannya",
   "Ceritakan persiapanmu",
   "Sebut harapan di perjalanan"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Kata acak: waktu",
  "targetDetik": 90,
  "pembuka": "“Waktu tidak pernah menunggu siapa pun.”",
  "panduan": [
   "Renungkan arti waktu",
   "Beri contoh penyesalan atau syukur",
   "Tutup dengan ajakan menghargai waktu"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Dua topik sekaligus: gunung dan laut",
  "targetDetik": 120,
  "pembuka": "“Gunung dan laut sama-sama mengajarkan rendah hati.”",
  "panduan": [
   "Bandingkan keduanya",
   "Ceritakan pengalamanmu",
   "Tutup dengan kesimpulan"
  ]
 },
 {
  "kategori": "Spontan",
  "topik": "Spontan tiga menit: masa depan",
  "targetDetik": 180,
  "pembuka": "“Masa depan dimulai dari keputusan hari ini.”",
  "panduan": [
   "Gambarkan harapanmu",
   "Sebut langkah yang disiapkan",
   "Tutup dengan semangat"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "Buka acara arisan keluarga",
  "targetDetik": 30,
  "pembuka": "“Selamat sore, keluarga besar yang saya sayangi.”",
  "panduan": [
   "Sapa hadirin",
   "Sebut acara hari ini",
   "Undang tuan rumah bicara"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "Sambut tamu di acara pengajian",
  "targetDetik": 45,
  "pembuka": "“Selamat datang Bapak dan Ibu di pengajian malam ini.”",
  "panduan": [
   "Sapa dengan hormat",
   "Sebut susunan acara singkat",
   "Undang pembicara utama"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "MC lomba anak-anak di kampung",
  "targetDetik": 45,
  "pembuka": "“Halo adik-adik yang hebat, siap lomba?”",
  "panduan": [
   "Sapa anak-anak dengan semangat",
   "Jelaskan lomba pertama",
   "Panggil peserta pertama"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "Buka acara ulang tahun teman",
  "targetDetik": 60,
  "pembuka": "“Hari ini kita merayakan hari istimewa sahabat kita.”",
  "panduan": [
   "Sapa tamu undangan",
   "Sebut yang berulang tahun",
   "Undang tiup lilin bersama"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "MC acara perpisahan sekolah",
  "targetDetik": 60,
  "pembuka": "“Selamat pagi, Bapak Ibu guru dan teman-teman.”",
  "panduan": [
   "Sapa hadirin resmi",
   "Sebut tujuan acara",
   "Undang kepala sekolah sambutan"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "Panduan acara gotong royong",
  "targetDetik": 75,
  "pembuka": "“Pagi ini kita bergotong royong membersihkan lingkungan.”",
  "panduan": [
   "Sapa warga",
   "Bagi tugas per kelompok",
   "Sebut waktu istirahat dan selesai"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "MC pentas seni desa",
  "targetDetik": 90,
  "pembuka": "“Selamat malam, warga desa yang berbahagia.”",
  "panduan": [
   "Sapa dan bangun suasana",
   "Perkenalkan penampilan pertama",
   "Jaga alur antar penampilan"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "Buka seminar kecil di kantor",
  "targetDetik": 90,
  "pembuka": "“Selamat datang di seminar kita pagi ini.”",
  "panduan": [
   "Sapa peserta",
   "Perkenalkan pembicara",
   "Sebut aturan tanya jawab"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "MC acara lamaran keluarga",
  "targetDetik": 120,
  "pembuka": "“Dengan hormat, kami sambut keluarga besar calon mempelai.”",
  "panduan": [
   "Sapa kedua keluarga",
   "Sebut maksud kedatangan",
   "Undang perwakilan bicara"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "Panduan acara wisuda sederhana",
  "targetDetik": 120,
  "pembuka": "“Hadirin yang berbahagia, wisuda akan segera dimulai.”",
  "panduan": [
   "Sapa hadirin dan wisudawan",
   "Sebut urutan acara",
   "Panggil wisudawan satu per satu"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "MC festival kuliner kampung",
  "targetDetik": 150,
  "pembuka": "“Selamat datang di festival kuliner kampung kita!”",
  "panduan": [
   "Sapa pengunjung dengan semangat",
   "Perkenalkan stan unggulan",
   "Umumkan lomba dan hadiah"
  ]
 },
 {
  "kategori": "MC & Acara",
  "topik": "MC acara besar dengan banyak pengisi",
  "targetDetik": 300,
  "pembuka": "“Selamat malam dan selamat datang di acara puncak kita.”",
  "panduan": [
   "Buka dengan hook menarik",
   "Perkenalkan pengisi bergantian",
   "Tutup acara dengan terima kasih"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Perkenalkan dirimu untuk wawancara kerja",
  "targetDetik": 30,
  "pembuka": "“Perkenalkan, nama saya... dan saya siap belajar.”",
  "panduan": [
   "Sebut nama dan latar belakang",
   "Sebut keahlian utama",
   "Tutup dengan kesiapan bekerja"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Kenapa kamu ingin pekerjaan ini?",
  "targetDetik": 45,
  "pembuka": "“Saya ingin pekerjaan ini karena sesuai dengan minat saya.”",
  "panduan": [
   "Sebut alasan utama",
   "Hubungkan dengan pengalamanmu",
   "Tutup dengan komitmen"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Apa kelebihan dan kekuranganmu?",
  "targetDetik": 60,
  "pembuka": "“Kelebihan saya adalah teliti dalam bekerja.”",
  "panduan": [
   "Sebut kelebihan dengan contoh",
   "Sebut kekurangan yang sedang diperbaiki",
   "Tutup dengan sikap positif"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Ceritakan pengalaman kerja terberatmu",
  "targetDetik": 60,
  "pembuka": "“Pengalaman terberat saya adalah saat...”",
  "panduan": [
   "Ceritakan situasinya",
   "Jelaskan cara mengatasinya",
   "Sebut hasil dan pelajaran"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Di mana kamu melihat dirimu lima tahun lagi?",
  "targetDetik": 75,
  "pembuka": "“Lima tahun lagi, saya ingin lebih ahli di bidang ini.”",
  "panduan": [
   "Sebut target kariermu",
   "Jelaskan langkah mencapainya",
   "Hubungkan dengan perusahaan ini"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Wawancara sebagai narasumber hobi",
  "targetDetik": 75,
  "pembuka": "“Hobi ini saya mulai sejak kecil.”",
  "panduan": [
   "Ceritakan awal hobimu",
   "Sebut pencapaian atau momen seru",
   "Beri tips untuk pemula"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Bagaimana kamu menghadapi tekanan?",
  "targetDetik": 90,
  "pembuka": "“Saat tertekan, saya berhenti sejenak dan mengatur napas.”",
  "panduan": [
   "Ceritakan contoh tekanan",
   "Jelaskan caramu mengatasinya",
   "Sebut hasilnya"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Wawancara tentang usaha kecilmu",
  "targetDetik": 90,
  "pembuka": "“Usaha ini saya mulai dari modal kecil.”",
  "panduan": [
   "Ceritakan awal usaha",
   "Sebut tantangan terbesar",
   "Sebut rencana berkembang"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Pertanyaan sulit: kenapa kami harus memilihmu?",
  "targetDetik": 120,
  "pembuka": "“Saya membawa ketekunan dan kemauan belajar.”",
  "panduan": [
   "Sebut nilai unikmu",
   "Beri bukti pengalaman",
   "Tutup dengan janji kerja nyata"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Wawancara tokoh inspiratif di kampungmu",
  "targetDetik": 120,
  "pembuka": "“Beliau adalah sosok yang dihormati di kampung kami.”",
  "panduan": [
   "Perkenalkan tokohnya",
   "Ceritakan perjuangannya",
   "Sebut pelajaran untuk warga"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Simulasi wawancara beasiswa",
  "targetDetik": 150,
  "pembuka": "“Beasiswa ini akan membantu saya melanjutkan pendidikan.”",
  "panduan": [
   "Sebut latar belakangmu",
   "Jelaskan rencana studimu",
   "Sebut kontribusi setelah lulus"
  ]
 },
 {
  "kategori": "Wawancara",
  "topik": "Wawancara lengkap sebagai pembicara tamu",
  "targetDetik": 180,
  "pembuka": "“Terima kasih sudah mengundang saya berbagi hari ini.”",
  "panduan": [
   "Perkenalkan diri dan topik",
   "Jawab dengan cerita dan contoh",
   "Tutup dengan pesan untuk pendengar"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Mandi pagi itu wajib atau pilihan?",
  "targetDetik": 30,
  "pembuka": "“Menurutku mandi pagi itu wajib biar segar.”",
  "panduan": [
   "Sebut posisimu",
   "Beri alasan ringan",
   "Tutup dengan ajakan santai"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Nasi atau roti untuk sarapan?",
  "targetDetik": 45,
  "pembuka": "“Sarapan nasi membuatku kenyang lebih lama.”",
  "panduan": [
   "Sebut pilihanmu",
   "Bandingkan keduanya",
   "Tutup dengan kesimpulan"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Belajar pakai buku atau video?",
  "targetDetik": 45,
  "pembuka": "“Video lebih mudah diikuti untuk pemula.”",
  "panduan": [
   "Sebut pilihanmu",
   "Beri contoh kelebihannya",
   "Akui kelebihan lawan dengan santai"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Hujan itu berkah atau gangguan?",
  "targetDetik": 60,
  "pembuka": "“Hujan adalah berkah, meski kadang mengganggu.”",
  "panduan": [
   "Sebut posisimu",
   "Beri contoh dua sisi",
   "Tutup dengan sikap seimbang"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Anak kos masak sendiri atau beli?",
  "targetDetik": 60,
  "pembuka": "“Masak sendiri jauh lebih hemat.”",
  "panduan": [
   "Sebut pilihanmu",
   "Hitung perbandingannya singkat",
   "Tutup dengan tips praktis"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Olahraga pagi atau sore?",
  "targetDetik": 75,
  "pembuka": "“Olahraga pagi membuat hari lebih bersemangat.”",
  "panduan": [
   "Sebut pilihanmu",
   "Jelaskan manfaatnya",
   "Tanggapi pendapat lawan dengan hormat"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Kerja di kota atau di kampung halaman?",
  "targetDetik": 90,
  "pembuka": "“Kampung halaman memberi ketenangan yang mahal.”",
  "panduan": [
   "Sebut pilihanmu",
   "Bandingkan peluang dan biaya",
   "Tutup dengan kesimpulan pribadi"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Sekolah negeri atau swasta?",
  "targetDetik": 90,
  "pembuka": "“Yang penting bukan labelnya, tapi kualitas gurunya.”",
  "panduan": [
   "Sebut posisimu",
   "Beri alasan dan contoh",
   "Tawarkan pandangan seimbang"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Gawai untuk anak: dibatasi ketat atau bebas?",
  "targetDetik": 120,
  "pembuka": "“Dibatasi dengan aturan jelas adalah jalan tengah.”",
  "panduan": [
   "Sebut posisimu",
   "Beri alasan keamanan dan belajar",
   "Usulkan aturan praktis"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Transportasi umum atau kendaraan pribadi?",
  "targetDetik": 120,
  "pembuka": "“Transportasi umum mengurangi macet untuk semua.”",
  "panduan": [
   "Sebut pilihanmu",
   "Bandingkan biaya dan kenyamanan",
   "Tutup dengan ajakan mencoba"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Bekerja sesuai passion atau gaji besar?",
  "targetDetik": 150,
  "pembuka": "“Passion membuat kita bertahan lama.”",
  "panduan": [
   "Sebut pilihanmu",
   "Ceritakan contoh nyata",
   "Akui kebutuhan gaji dengan bijak"
  ]
 },
 {
  "kategori": "Debat Santai",
  "topik": "Teknologi membuat manusia lebih dekat atau jauh?",
  "targetDetik": 180,
  "pembuka": "“Teknologi mendekatkan yang jauh, tapi bisa menjauhkan yang dekat.”",
  "panduan": [
   "Sebut posisimu",
   "Beri contoh dua sisi",
   "Tutup dengan ajakan bijak memakai teknologi"
  ]
 }
];

export const TOPIC_CATEGORIES: string[] = [...new Set(TOPIC_BANK.map((t) => t.kategori))];

// Kompatibilitas: daftar judul topik saja.
export const TOPICS: string[] = TOPIC_BANK.map((t) => t.topik);
