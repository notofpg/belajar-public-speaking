// Kurikulum akademik Belajar Public Speaking — lapisan kuliah di atas
// 100 pertemuan: capaian belajar per mata kuliah, standar kompetensi
// bertingkat, teori mikro pertemuan 1–16 (KOM101 + KOM102 orang terdekat +
// awal KOM201 transaksi), latihan mendengar, tangga pendengar, checkpoint performa,
// empat benang spiral (Teori, Mendengar, Etika/Literasi,
// Riset/Portofolio) untuk 13 mata kuliah, dan jalur akademik Ilmu
// Komunikasi. Modul ini hanya dimuat malas (pertemuan, Perpustakaan,
// Profil) supaya Beranda tetap ringan di HP lemah.
//
// Label jujur: ini setara mutu belajar yang dituju, bukan ijazah dan
// bukan akreditasi. Bacaan disebut penulis/lembaga + judul saja
// supaya bisa dicek; tidak ada URL karangan.

/* ---------- Standar kompetensi bertingkat ---------- */
export interface StandarKompetensi {
  tingkat: string;
  arti: string;
  bukti: string;
}

export const STANDAR_KOMPETENSI: StandarKompetensi[] = [
  {
    tingkat: "Pemula",
    arti: "Berani bersuara sendiri, napas tenang, jeda menggantikan sebagian kata pengisi.",
    bukti: "Rekaman suara 60 detik + menyebut grogi sebelum/sesudah dan satu perbaikan.",
  },
  {
    tingkat: "Bisa bicara",
    arti: "Menyapa, menyampaikan kebutuhan spesifik, bertanya, dan ngobrol dengan orang nyata.",
    bukti: "Simulasi/misi transaksi dan obrolan + refleksi terstruktur.",
  },
  {
    tingkat: "Bisa presentasi",
    arti: "Bicara terstruktur 3–7 menit: satu ide inti, bukti, penutup, tepat waktu, menjawab pertanyaan.",
    bukti: "Rekaman presentasi jeda mata kuliah yang dinilai rubrik/manusia/AI.",
  },
  {
    tingkat: "Bisa membujuk",
    arti: "Menggali kebutuhan, bernegosiasi, menjual dengan jujur, menangani keberatan tanpa memaksa.",
    bukti: "Performa jualan/negosiasi utuh + portofolio dan proyek akhir yang dipertahankan.",
  },
];

/* ---------- Capaian + spiral per mata kuliah ---------- */
export interface CapaianMk {
  chapterId: number;
  standar: string; // tingkat kompetensi yang dituju MK ini
  capaian: string[]; // yang bisa dilakukan sesudahnya, teramati
  spiral: {
    teori: string;
    mendengar: string;
    etika: string;
    riset: string; // artefak portofolio kecil
  };
}

export const CAPAIAN_MK: CapaianMk[] = [
  {
    chapterId: 1, standar: "Pemula",
    capaian: [
      "Bicara sendiri 60 detik dengan tempo yang bisa diikuti",
      "Jeda diam menggantikan sebagian kata pengisi “eee/anu”",
      "Menangkap urutan instruksi yang didengar dan mengulang intinya",
      "Menyebut rasa grogi sebelum/sesudah latihan dan satu perbaikan",
    ],
    spiral: {
      teori: "Proses komunikasi (pesan–saluran–gangguan–umpan balik), persepsi diri, kecemasan komunikasi, verbal/nonverbal.",
      mendengar: "Tangkap urutan dan inti instruksi pendek, lalu parafrase sebelum menjawab.",
      etika: "Jujur pada bukti sendiri: mencoba, merekam, dan mengklaim adalah tiga hal berbeda.",
      riset: "Artefak: rekaman suara pertama + catatan grogi sebelum/sesudah.",
    },
  },
  {
    chapterId: 2, standar: "Pemula → Bisa bicara",
    capaian: [
      "Memilih satu orang aman dan menyepakati aturan masukan (satu pujian, satu saran)",
      "Mengirim pesan suara di bawah 1 menit ke orang aman, atau rekaman setara bila belum ada",
      "Mendengar cerita teman/keluarga lalu memparafrase intinya sebelum menanggapi",
      "Ngobrol nyata 3–5 menit dengan teman/keluarga: pembuka, pertanyaan terbuka, penutup sopan",
    ],
    spiral: {
      teori: "Komunikasi interpersonal: pengungkapan diri bertahap dan paparan bertahap membangun keberanian yang aman.",
      mendengar: "Parafrase isi dan rasa cerita orang terdekat sebelum memberi pendapat.",
      etika: "Hormati batas orang amanmu; masukan yang diminta, bukan dihakimi. Jaga cerita orang lain.",
      riset: "Artefak: catatan satu obrolan nyata dengan orang terdekat — pembuka dan pertanyaan terbuka yang berhasil.",
    },
  },
  {
    chapterId: 3, standar: "Bisa bicara",
    capaian: [
      "Menyapa penjual dikenal dan menyampaikan kebutuhan spesifik dalam satu kalimat (apa, berapa, untuk siapa)",
      "Mendengar harga/nomor lalu mengulang intinya dengan benar",
      "Menjawab perubahan kecil (harga beda, stok kosong, kembalian kurang) tanpa membeku",
      "Satu transaksi nyata selesai sendiri di warung, mulai dari penjual langganan",
    ],
    spiral: {
      teori: "Komunikasi interpersonal transaksional: konteks dan norma menentukan kalimat yang tepat.",
      mendengar: "Konfirmasi harga, jumlah, dan kembalian dengan mengulang intinya.",
      etika: "Bertanya harga dan komplain sopan adalah hak pembeli, bukan beban.",
      riset: "Artefak: catatan tiga transaksi nyata — kalimat yang dipakai dan respons penjual.",
    },
  },
  {
    chapterId: 4, standar: "Bisa bicara",
    capaian: [
      "Bertanya ke orang asing dengan rumus permisi–pertanyaan–ulangi inti–terima kasih",
      "Minta tolong spesifik dan komplain fakta–dampak–permintaan ke petugas",
      "Perkenalan 20 detik, pembuka pengamatan bersama, dan dua pertanyaan terbuka ke orang baru",
      "Berbagi cerita kecil secukupnya dan menutup obrolan dengan sopan",
    ],
    spiral: {
      teori: "Asertivitas, relasi kuasa, dan komunikasi antarbudaya dalam pertemuan dengan orang baru.",
      mendengar: "Dengarkan jawaban sampai selesai; parafrase sebelum menanggapi.",
      etika: "Hormati waktu dan batas orang asing; “tidak” yang jelas lebih sopan daripada janji kosong.",
      riset: "Artefak: dua pertanyaan nyata tercatat kalimat persisnya + responsnya.",
    },
  },
  {
    chapterId: 5, standar: "Bisa bicara",
    capaian: [
      "Pesan suara di bawah 1 menit terkirim tanpa mengulang berkali-kali",
      "Telepon resmi dengan tiga baris persiapan dan konfirmasi ulang",
      "Follow-up sopan yang memberi pilihan mudah",
    ],
    spiral: {
      teori: "Komunikasi digital termediasi: tanpa wajah, struktur dan konfirmasi adalah pegangan.",
      mendengar: "Tangkap nama, angka, dan waktu; ulangi untuk memastikan.",
      etika: "Privasi dan persetujuan rekam: jangan merekam/menyebar suara orang tanpa izin; sadari jejak digital.",
      riset: "Artefak: tiga baris persiapan satu telepon nyata + hasilnya.",
    },
  },
  {
    chapterId: 6, standar: "Bisa presentasi",
    capaian: [
      "Satu ide inti yang bisa disebut kembali oleh pendengar",
      "Bicara 3 menit dengan PREP atau cerita tokoh–masalah–perubahan",
      "Pembuka mengait dan penutup satu ajakan konkret",
    ],
    spiral: {
      teori: "Retorika: ethos (kepercayaan), pathos (rasa), logos (alasan) — dipilih sesuai audiens.",
      mendengar: "Dengarkan apakah pendengar menangkap pesan intimu; itu umpan balik sebenarnya.",
      etika: "Argumen memakai bukti yang jujur, bukan cerita karangan.",
      riset: "Artefak: naskah kartu poin bicara 3 menit + pesan inti satu kalimat.",
    },
  },
  {
    chapterId: 7, standar: "Bisa presentasi",
    capaian: [
      "Presentasi 5–7 menit kesimpulan dulu (BLUF), tepat waktu",
      "Slide satu pesan; data disampaikan angka–arti–tindakan",
      "Menjawab pertanyaan tanpa mengarang",
    ],
    spiral: {
      teori: "Komunikasi kelompok dan organisasi: rapat, peran, dan keputusan bersama.",
      mendengar: "Tangkap pertanyaan sebenarnya di balik pertanyaan rapat.",
      etika: "Visualisasi data yang jujur: skala dan konteks tidak dimanipulasi.",
      riset: "Artefak: kerangka 5 slide + satu data dengan arti dan tindakannya.",
    },
  },
  {
    chapterId: 8, standar: "Bisa presentasi",
    capaian: [
      "Perkenalan wawancara 1 menit sekarang–dulu–berikutnya",
      "Dua cerita STAR dan kelemahan jujur dengan bukti perbaikan",
      "Membicarakan gaji dan bertanya balik dengan tenang",
    ],
    spiral: {
      teori: "Komunikasi organisasi dan identitas profesional: kamu dinilai sebagai calon rekan kerja.",
      mendengar: "Dengarkan kebutuhan perusahaan di balik tiap pertanyaan.",
      etika: "Jujur soal pengalaman dan gaji; jangan melebih-lebihkan.",
      riset: "Artefak: riset satu perusahaan nyata — tiga hal yang mereka butuhkan.",
    },
  },
  {
    chapterId: 9, standar: "Bisa membujuk",
    capaian: [
      "Menggali kepentingan di balik posisi sebelum menawar",
      "Konsesi bertahap dan bersyarat; diam sesudah menyebut angka",
      "Menolak tanpa musuh dan merangkum kesepakatan",
    ],
    spiral: {
      teori: "Konflik dan kepentingan: BATNA dan ZOPA menentukan batas yang sehat.",
      mendengar: "Dengarkan kekhawatiran sebenarnya, bukan hanya angka pertama.",
      etika: "Kesepakatan yang adil dan bisa ditepati; jangan menang dengan menipu.",
      riset: "Artefak: catatan satu negosiasi — BATNA, konsesi diberi/diterima.",
    },
  },
  {
    chapterId: 10, standar: "Bisa membujuk",
    capaian: [
      "Menggali kebutuhan (SPIN) lebih banyak daripada bicara",
      "Fitur selalu jadi manfaat; keberatan digali, bukan dilawan",
      "Closing dua pilihan lalu diam; follow-up bernilai",
    ],
    spiral: {
      teori: "Persuasi dan pemasaran: orang membeli perubahan, bukan barang.",
      mendengar: "Kebutuhan pembeli didengar dulu; demo menjawab hidupnya.",
      etika: "Klaim iklan harus benar; perlindungan konsumen adalah batas jualan jujur.",
      riset: "Artefak: catatan lima percakapan gali kebutuhan + jadwal follow-up.",
    },
  },
  {
    chapterId: 11, standar: "Bisa membujuk",
    capaian: [
      "Kualifikasi BANT dan motif beli dominan seperti ngobrol",
      "Walkaround dan ajakan test drive menjawab kebutuhan pembeli",
      "Harga/kredit transparan dua pilihan; pipeline mingguan tertulis",
    ],
    spiral: {
      teori: "Organisasi sales: CRM dan pipeline mengubah semangat jadi sistem.",
      mendengar: "Motif beli dominan didengar dari cerita pembeli, bukan ditebak.",
      etika: "Literasi kredit: total biaya dijelaskan, tidak disembunyikan.",
      riset: "Artefak: daftar prospek dan hitungan konversimu sendiri dari catatan nyata.",
    },
  },
  {
    chapterId: 12, standar: "Bisa presentasi → Bisa membujuk",
    capaian: [
      "Sambutan/MC hangat, singkat, tepat waktu",
      "Pidato 5–7 menit di depan orang nyata dengan jeda berani",
      "Pulih tenang saat gangguan teknis",
    ],
    spiral: {
      teori: "Komunikasi publik dan massa: satu pesan untuk audiens besar yang beragam.",
      mendengar: "Baca ruangan: energi, kebingungan, dan waktu adalah umpan balik.",
      etika: "Retorika seremonial menghormati acara dan hadirin, bukan pamer diri.",
      riset: "Artefak: naskah pidato 7 menit + catatan gladi satu perbaikan.",
    },
  },
  {
    chapterId: 13, standar: "Bisa membujuk",
    capaian: [
      "Tanya-jawab sulit dengan dengar–ulangi–jawab singkat",
      "Keynote satu gagasan besar 10–15 menit",
      "Mengajar satu orang berani bicara; rencana 90 hari tertulis",
    ],
    spiral: {
      teori: "Kritik retorika: menilai argumen, bukti, dan etika pembicara lain.",
      mendengar: "Debat santun: ulangi pendapat lawan dengan adil sebelum menjawab.",
      etika: "Etika publik: pisahkan fakta dari tuduhan, hormati orangnya.",
      riset: "Artefak: proyek akhir mini + presentasi/pertahanan dan portofolio lengkap.",
    },
  },
];

export function capaianOf(chapterId: number): CapaianMk {
  return CAPAIAN_MK.find((c) => c.chapterId === chapterId) ?? CAPAIAN_MK[0]!;
}

/* ---------- Teori mikro pertemuan 1–16 ----------
   Satu konsep per pertemuan, teori sebelum praktik: penjelasan
   sederhana, kenapa tekniknya bekerja, kesalahan umum. Contoh
   naskah bagus tetap di langkah Contoh Siap Ucap pertemuan itu. */
export interface TeoriMikro {
  day: number;
  konsep: string;
  penjelasan: string;
  kenapa: string;
  kesalahan: string;
}

export const TEORI_MIKRO: TeoriMikro[] = [
  {
    day: 1, konsep: "Proses komunikasi: pesan–saluran–gangguan–umpan balik",
    penjelasan: "Bicara adalah mengirim pesan lewat saluran (suara, wajah, tulisan). Di tengah jalan ada gangguan: suara bising, grogi, kata yang kabur. Pendengar memberi umpan balik: anggukan, wajah bingung, pertanyaan. Pembicara yang baik bukan yang tanpa gangguan, tapi yang membaca umpan balik dan menyesuaikan.",
    kenapa: "Kalau kamu tahu grogi itu “gangguan” yang normal, bukan bukti kamu tidak bisa, kamu berhenti menghakimi diri dan mulai memperbaiki salurannya: napas, tempo, kejelasan.",
    kesalahan: "Menganggap satu kalimat yang macet berarti seluruh bicara gagal.",
  },
  {
    day: 2, konsep: "Persepsi diri: suara sendiri terdengar aneh bagi semua orang",
    penjelasan: "Kamu mendengar suaramu lewat tulang kepala, orang lain lewat udara — jadi rekaman selalu terdengar asing. Persepsi diri yang keras (“suaraku jelek”) adalah penilaian, bukan fakta. Yang bisa dinilai orang lain hanya: jelas atau tidak, selesai atau tidak.",
    kenapa: "Memisahkan rasa aneh dari kualitas membuatmu berani mengulang. Pengulanganlah yang membuat suara terasa biasa.",
    kesalahan: "Menunggu suara terasa enak dulu baru berani bicara ke orang.",
  },
  {
    day: 3, konsep: "Kecemasan komunikasi bukan introvert; paparan bertahap",
    penjelasan: "Introvert adalah soal energi: kamu mengisi tenaga saat sendiri. Kecemasan komunikasi adalah rasa takut dinilai saat bicara — dua hal berbeda, dan yang kedua bisa dilatih. Caranya paparan bertahap: langkah kecil yang aman, diulang sampai terasa biasa, baru naik satu anak tangga.",
    kenapa: "Otak belajar “ini aman” dari pengalaman selesai, bukan dari ceramah. Napas hembusan panjang membantu tubuh tenang selama paparan itu.",
    kesalahan: "Melompat langsung ke situasi paling menakutkan, lalu menyimpulkan “aku memang tidak bisa”.",
  },
  {
    day: 4, konsep: "Verbal & nonverbal: artikulasi, tempo, jeda",
    penjelasan: "Kata-kata (verbal) hanya sebagian pesan. Tempo, jeda, volume, dan wajah (nonverbal) menentukan apakah kata itu dipercaya dan dipahami. Artikulasi jelas = mulut dibuka, akhir kata dituntaskan. Tempo sedikit pelan terdengar yakin; jeda memberi pendengar waktu mencerna.",
    kenapa: "Pendengar yang paham pada kalimat pertama tidak perlu minta diulang — dan itu menurunkan grogimu di kalimat berikutnya.",
    kesalahan: "Bicara makin cepat saat grogi, sehingga makin sulit dipahami.",
  },
  {
    day: 5, konsep: "Umpan balik & giliran bicara: parafrase sebelum menjawab",
    penjelasan: "Percakapan berjalan bergiliran. Tanda kamu benar-benar mendengar adalah parafrase: mengulang inti kata orang dengan kalimatmu sendiri (“Jadi maksudmu…”). Parafrase memberi otakmu waktu, dan memberi lawan bicara rasa dipahami.",
    kenapa: "Diam 2 detik dan parafrase menggantikan “eee…” dengan sesuatu yang berguna: kepastian bahwa kamu paham.",
    kesalahan: "Menyiapkan jawaban selagi orang masih bicara, lalu menjawab hal yang tidak ditanyakan.",
  },
  {
    day: 6, konsep: "Kompetensi komunikasi: tepat konteks dan efektif",
    penjelasan: "Kompeten bukan berarti paling lancar. Kompeten berarti tepat untuk konteksnya (ke siapa, di mana, untuk apa) dan efektif mencapai tujuan (pesan sampai, hubungan tetap baik). Satu menit tenang di kamar adalah kompetensi yang nyata untuk tahap ini.",
    kenapa: "Standar yang jelas dan kecil membuatmu bisa menilai kemajuan dengan jujur, bukan membandingkan diri dengan pembicara panggung.",
    kesalahan: "Menilai latihan pertama dengan standar pidato orang yang sudah bertahun-tahun tampil.",
  },
  {
    day: 7, konsep: "Tangga pendengar: paparan bertahap yang manusiawi",
    penjelasan: "Keberanian bicara dibangun per anak tangga pendengar: sendiri, rekaman suara, satu orang aman, teman/keluarga, penjual dikenal, penjual baru, orang asing, lalu kelompok dan panggung. Tiap anak tangga diulang sampai terasa biasa sebelum naik. Melompat langsung ke warung atau orang asing bukan berani — itu resep membeku lalu menyimpulkan “aku memang tidak bisa”.",
    kenapa: "Otak belajar “ini aman” dari pengalaman selesai di tingkat yang sanggup kamu lewati. Satu orang aman memberi pengalaman selesai itu dengan risiko sosial paling kecil.",
    kesalahan: "Menganggap latihan ke orang terdekat “belum sungguhan”, lalu memaksa diri ke situasi paling menakutkan.",
  },
  {
    day: 8, konsep: "Komunikasi termediasi: pesan suara sebagai jembatan",
    penjelasan: "Pesan suara menghilangkan tatap muka tapi mempertahankan pendengar nyata. Dalam ilmu komunikasi ini komunikasi termediasi: saluran berubah, keberaniannya tetap dilatih. Karena kamu memilih waktu dan bisa merekam sekali dengan tenang, bebannya lebih ringan daripada bicara langsung — tepat untuk anak tangga pertama menuju orang lain.",
    kenapa: "Didengar orang lain tanpa melihat reaksinya memutus lingkaran takut dinilai, sambil tetap membuktikan suaramu sampai ke manusia sungguhan.",
    kesalahan: "Merekam ulang belasan kali mengejar sempurna, sampai pesan tidak pernah terkirim.",
  },
  {
    day: 9, konsep: "Pengungkapan diri bertahap membangun relasi",
    penjelasan: "Orang merasa dekat bukan karena satu pengakuan besar, tapi karena cerita kecil yang bertukar sedikit demi sedikit. Pengungkapan diri bertahap: kamu cerita sedikit, dia menanggapi, kepercayaan tumbuh. Cerita 1 menit ke orang aman melatih persis itu — berbagi secukupnya, lalu mendengar tanggapannya.",
    kenapa: "Kalau pendengarmu bisa menyebut satu hal yang dia ingat dari ceritamu, pesanmu terbukti sampai. Itu ukuran berhasil yang nyata, bukan rasa grogimu.",
    kesalahan: "Menunggu cerita yang hebat dulu, padahal cerita hari ini yang sederhana justru paling mudah didengar.",
  },
  {
    day: 10, konsep: "Mendengar empatik: parafrase isi dan rasa",
    penjelasan: "Mendengar aktif punya dua lapis: isi (apa yang terjadi) dan rasa (bagaimana perasaan orangnya). Parafrase yang baik menyebut keduanya: “Jadi perjalanan pulangnya yang paling capek, dan kamu kesal karena selalu begitu.” Orang yang merasa dipahami akan bercerita lebih jujur dan mendengarkanmu balik.",
    kenapa: "Parafrase sebelum menanggapi mencegah salah paham dan memberi otakmu waktu menyusun jawaban — keterampilan inti ngobrol, wawancara, sampai jualan.",
    kesalahan: "Menyiapkan cerita balasan selagi orang masih bicara, lalu menjawab hal yang tidak dia katakan.",
  },
  {
    day: 11, konsep: "Pertanyaan terbuka dan pengamatan bersama",
    penjelasan: "Obrolan ringan dibuka dari hal yang sama-sama kalian alami: tempat, makanan, acara, cuaca. Sesudah itu pertanyaan terbuka (apa, bagaimana, ceritakan) mengundang cerita, sedangkan pertanyaan ya/tidak menutupnya. Ke teman/keluarga kamu melatih pola ini di tempat paling santai sebelum memakainya ke orang baru.",
    kenapa: "Pendengar yang bertanya dengan tulus tidak perlu bekerja keras menghibur; lawan bicara yang bercerita merasa dihargai.",
    kesalahan: "Membuka dengan pertanyaan pribadi atau pujian berlebihan yang membuat orang waspada.",
  },
  {
    day: 12, konsep: "Asertivitas ke orang dekat: jelas dan menghormati",
    penjelasan: "Asertif berarti menyampaikan kebutuhan dengan jelas sambil menghormati orang lain — bukan agresif menuntut, bukan pasif memendam. Permintaan spesifik (apa, kapan, berapa lama) mudah dikabulkan; penolakan jelas dengan alasan singkat menjaga hubungan. Ke orang dekat, dua-duanya aman dilatih karena relasinya sudah kuat.",
    kenapa: "Kalimat asertif yang sudah jadi kebiasaan ke orang dekat akan keluar sendiri nanti ke penjual, petugas, dan atasan.",
    kesalahan: "Alasan penolakan yang panjang berputar-putar, yang justru membuka tawar-menawar dan rasa bersalah.",
  },
  {
    day: 13, konsep: "Kompetensi interpersonal: tepat konteks, efektif tujuan",
    penjelasan: "Ngobrol 3–5 menit dengan teman/keluarga menggabungkan semua bekal semester ini: pembuka, pertanyaan terbuka, mendengar, parafrase, cerita kecil, penutup sopan. Kompeten bukan berarti tanpa canggung; kompeten berarti tepat untuk konteksnya dan tujuannya tercapai — kalian benar-benar bertukar cerita.",
    kenapa: "Bukti ngobrol nyata dengan orang terdekat adalah fondasi sebelum penjual dan orang asing. Anak tangga berikutnya berdiri di atas pengalaman selesai ini.",
    kesalahan: "Menilai obrolan pertama dengan standar pembawa acara, lalu menganggap canggung sesekali sebagai kegagalan.",
  },
  {
    day: 14, konsep: "Konteks & norma interpersonal: sapaan membuka pintu",
    penjelasan: "Setiap tempat punya norma tak tertulis. Di warung Indonesia, sapaan (“Permisi, Bu”) dan senyum singkat adalah tanda hormat yang membuat transaksi berikutnya lancar. Norma bukan basa-basi kosong; itu cara menunjukkan kamu menghargai orangnya sebelum meminta sesuatu. Mulai dari penjual yang sudah kamu kenal wajahnya.",
    kenapa: "Tiga detik pertama yang hangat menurunkan ketegangan dua pihak — penjual lebih sabar, kamu lebih tenang.",
    kesalahan: "Langsung menyebut pesanan tanpa menyapa, atau berdiri lama tanpa bicara berharap ditebak.",
  },
  {
    day: 15, konsep: "Pesan spesifik: apa, berapa, untuk siapa",
    penjelasan: "Pesan yang spesifik menjawab tiga hal dalam satu kalimat: apa yang diminta, berapa/jenisnya, untuk siapa atau nomor mana. “Beli kuota Telkomsel 10 giga, nomornya 0812…” selesai dalam satu napas. Permintaan kabur memaksa penjual bertanya balik, dan di situlah panik biasanya datang.",
    kenapa: "Otak yang sudah hafal satu kalimat lengkap tidak perlu mengarang di depan etalase.",
    kesalahan: "Minta maaf berlapis (“maaf, anu, kalau boleh…”) sehingga kebutuhanmu sendiri tidak terdengar.",
  },
  {
    day: 16, konsep: "Etika & hak bertanya: asertif, bukan memohon",
    penjelasan: "Bertanya harga adalah hak pembeli. Asertif yang kamu latih ke orang dekat sekarang dipakai ke penjual: jelas, ramah, tanpa memohon. Penjual menjawab harga ratusan kali sehari; pertanyaanmu bukan beban. Konfirmasi jawaban dengan mengulang intinya supaya tidak salah dengar.",
    kenapa: "Kalau bertanya terasa sebagai hak, bukan keberanian luar biasa, kamu berhenti menghindar dan mulai mendapat informasi untuk memutuskan.",
    kesalahan: "Langsung membayar berapa pun harganya karena malu bertanya, lalu menyesal di rumah.",
  },
];

export function teoriMikroOf(day: number): TeoriMikro | null {
  return TEORI_MIKRO.find((t) => t.day === day) ?? null;
}

/* ---------- Latihan mendengar ----------
   Mendengar dilatih sejak pertemuan 1: tangkap urutan, harga,
   nomor, inti; parafrase sebelum menjawab. Teks di bawah dibacakan
   suara perangkat bila tersedia; bila tidak, dibaca lalu ditutup —
   jujur apa adanya, tidak diklaim sebagai dengar sungguhan. */
export interface LatihanMendengar {
  /** Teks yang didengar (dibacakan suara perangkat). */
  dengar: string;
  pertanyaan: string;
  options: string[];
  correct: number;
  why: string;
}

export const MENDENGAR_PER_PERTEMUAN: Record<number, LatihanMendengar> = {
  1: {
    dengar: "Tarik napas empat hitungan, tahan dua hitungan, lalu hembuskan enam hitungan. Ulangi tiga putaran.",
    pertanyaan: "Urutan yang benar dari instruksi tadi?",
    options: ["Tarik 4, tahan 2, hembuskan 6, tiga putaran", "Tarik 6, tahan 4, hembuskan 2, satu putaran", "Hembuskan dulu, baru tarik napas sekuatnya"],
    correct: 0,
    why: "Menangkap urutan adalah latihan mendengar pertama: angka dan urutannya, bukan kesan umumnya.",
  },
  2: {
    dengar: "Hari ini saya bangun pagi, lalu membantu ibu di dapur. Sekarang saya sedang belajar berani bicara.",
    pertanyaan: "Inti cerita tadi, dengan urutan yang benar?",
    options: ["Bangun pagi, bantu ibu, sekarang belajar bicara", "Belajar bicara, bangun pagi, bantu ibu", "Bantu ibu semalaman, lalu tidur lagi"],
    correct: 0,
    why: "Parafrase yang benar menjaga urutan pagi → lalu → sekarang.",
  },
  3: {
    dengar: "Grogi itu normal. Yang dilatih bukan menghilangkan grogi, tapi tetap bicara pelan-pelan walau grogi masih ada.",
    pertanyaan: "Pesan inti kalimat tadi?",
    options: ["Grogi boleh tetap ada; tetap bicara pelan-pelan", "Grogi harus hilang total sebelum bicara", "Orang grogi sebaiknya tidak bicara ke siapa pun"],
    correct: 0,
    why: "Mendengar inti berarti menangkap maksudnya, bukan menghafal kata per kata.",
  },
  4: {
    dengar: "Permisi, saya mau tanya. Kuota yang sepuluh giga berapa, ya?",
    pertanyaan: "Apa yang ditanyakan pembicara?",
    options: ["Harga kuota 10 giga", "Harga pulsa 10 ribu", "Nomor HP penjualnya"],
    correct: 0,
    why: "Angka dan satuannya (10 giga) adalah detail yang menentukan jawaban penjual.",
  },
  5: {
    dengar: "Saya mau yang sepuluh giga saja. Nomornya kosong delapan satu dua, tiga empat lima enam.",
    pertanyaan: "Nomor yang disebut tadi?",
    options: ["0812 3456", "0812 6543", "0821 3456"],
    correct: 0,
    why: "Menangkap nomor persis adalah keterampilan mendengar transaksi yang nyata.",
  },
  6: {
    dengar: "Halo, nama saya Raka. Saya sedang belajar berani bicara. Dulu saya malu, sekarang saya latihan pelan-pelan.",
    pertanyaan: "Parafrase yang paling tepat?",
    options: ["Raka dulu malu bicara, sekarang berlatih pelan-pelan", "Raka sudah mahir pidato di panggung besar", "Raka berhenti belajar karena malu"],
    correct: 0,
    why: "Parafrase menjaga makna tanpa menambah klaim yang tidak dikatakan.",
  },
  7: {
    dengar: "Boleh, latihan saja ke aku. Satu pujian dulu, baru satu saran. Tidak lebih dari itu.",
    pertanyaan: "Aturan masukan yang disepakati tadi?",
    options: ["Satu pujian dulu, baru satu saran", "Semua kekurangan disebut sekaligus", "Tidak boleh ada masukan sama sekali"],
    correct: 0,
    why: "Aturan masukan yang jelas membuat latihan ke orang aman terasa aman sungguhan.",
  },
  8: {
    dengar: "Halo, ini aku. Besok jadi ketemu jam sembilan di warung kopi dekat rumah. Kabari ya.",
    pertanyaan: "Maksud pesan suara tadi?",
    options: ["Konfirmasi ketemu besok jam 9 di warung kopi dekat rumah", "Membatalkan pertemuan besok", "Meminta dibelikan kopi sekarang"],
    correct: 0,
    why: "Pesan suara yang baik: sapa, maksud spesifik, satu penutup yang mudah dibalas.",
  },
  9: {
    dengar: "Tadi pagi aku berangkat lebih awal, lalu di jalan motorku mogok sebentar. Sekarang sudah sampai dan lagi istirahat.",
    pertanyaan: "Parafrase cerita tadi yang paling tepat?",
    options: ["Berangkat awal, motor mogok sebentar, sekarang sudah sampai dan istirahat", "Motor rusak parah dan tidak jadi berangkat", "Berangkat terlambat karena bangun kesiangan"],
    correct: 0,
    why: "Parafrase menjaga urutan dan makna tanpa menambah klaim yang tidak dikatakan.",
  },
};

/** Latihan mendengar di pertemuan pertama tiap mata kuliah lanjutan. */
export const MENDENGAR_PER_MK: Record<number, LatihanMendengar> = {
  3: {
    dengar: "Kuota yang sepuluh giga harganya dua puluh lima ribu. Yang lima giga lima belas ribu.",
    pertanyaan: "Konfirmasi harga yang benar untuk yang 10 giga?",
    options: ["“Yang 10 giga dua puluh lima ribu, betul ya, Bu?”", "“Yang 10 giga lima belas ribu, betul ya, Bu?”", "“Semuanya lima puluh ribu, betul ya, Bu?”"],
    correct: 0,
    why: "Konfirmasi angka dengan mengulang intinya membunuh salah dengar transaksi.",
  },
  4: {
    dengar: "Jalan ke pasar lurus saja, lalu belok kiri di pertigaan kedua. Pasar ada di sebelah kanan.",
    pertanyaan: "Parafrase arah yang benar?",
    options: ["Lurus, belok kiri di pertigaan kedua, pasar di kanan", "Belok kanan dulu, lalu lurus sampai pasar di kiri", "Putar balik, pasar ada di belakang"],
    correct: 0,
    why: "Mengulang inti arah memastikan kamu paham dan terlihat sopan.",
  },
  5: {
    dengar: "Servis motor bisa besok jam sembilan pagi. Bawa buku servisnya, ya. Biayanya sekitar seratus lima puluh ribu.",
    pertanyaan: "Konfirmasi ulang yang benar?",
    options: ["“Besok jam 9, bawa buku servis, sekitar 150 ribu. Betul?”", "“Hari ini jam 9, tanpa buku, 15 ribu. Betul?”", "“Minggu depan, gratis. Betul?”"],
    correct: 0,
    why: "Read-back nama, waktu, dan angka membunuh salah paham telepon.",
  },
  6: {
    dengar: "Menurut saya latihan kecil tiap hari lebih kuat daripada latihan besar sekali-sekali, karena keberanian tumbuh dari pengulangan yang selesai.",
    pertanyaan: "Ide inti kalimat tadi?",
    options: ["Latihan kecil harian mengalahkan latihan besar sesekali", "Latihan harus besar supaya cepat mahir", "Keberanian tidak bisa dilatih"],
    correct: 0,
    why: "Satu ide inti adalah benang merah; sisanya pendukung.",
  },
  7: {
    dengar: "Usul saya mulai bulan depan. Alasannya: tim sudah siap, anggaran tersedia, dan pelanggan sudah menunggu.",
    pertanyaan: "Struktur bicara tadi?",
    options: ["Kesimpulan dulu, lalu tiga alasan", "Cerita panjang, kesimpulan di akhir", "Permintaan maaf, lalu biodata"],
    correct: 0,
    why: "BLUF: orang sibuk menilai kejelasan dalam 30 detik pertama.",
  },
  8: {
    dengar: "Kami mencari orang yang rapi mencatat stok dan berani bicara dengan pelanggan. Pengalaman tidak harus lama, yang penting jujur dan mau belajar.",
    pertanyaan: "Kebutuhan perusahaan yang paling ditekankan?",
    options: ["Rapi mencatat, berani bicara, jujur, mau belajar", "Pengalaman sepuluh tahun di perusahaan besar", "Bisa semua bahasa asing"],
    correct: 0,
    why: "Mendengar kebutuhan pewawancara membuat jawabanmu nyambung.",
  },
  9: {
    dengar: "Harganya memang segitu, tapi yang saya khawatirkan sebenarnya garansinya. Kalau rusak, saya harus ke mana?",
    pertanyaan: "Kepentingan di balik keberatan harga tadi?",
    options: ["Kepastian garansi dan layanan sesudah beli", "Ingin barang gratis", "Tidak tertarik sama sekali"],
    correct: 0,
    why: "Posisi itu yang dikatakan; kepentingan itu yang sebenarnya dibutuhkan.",
  },
  10: {
    dengar: "Sekarang saya pakai yang lama, baterainya cepat habis. Saya sering di jalan, jadi sering kehabisan di tengah kerja.",
    pertanyaan: "Masalah dan dampak yang didengar?",
    options: ["Baterai cepat habis, mengganggu kerja di jalan", "Layarnya kurang besar untuk nonton", "Warnanya tidak cocok dengan tas"],
    correct: 0,
    why: "SPIN mulai dari keadaan dan masalah yang didengar, bukan fitur yang diceramahkan.",
  },
  11: {
    dengar: "Mobilnya untuk keluarga, kami berlima. Rencananya beli bulan ini, tapi istri saya ikut memutuskan. Anggaran kami di kisaran dua ratus juta.",
    pertanyaan: "Kualifikasi yang sudah terdengar?",
    options: ["Kebutuhan keluarga berlima, waktu bulan ini, istri ikut memutuskan, anggaran ±200 juta", "Untuk usaha angkutan, beli tahun depan, sendiri saja", "Belum ada kebutuhan, hanya lihat-lihat"],
    correct: 0,
    why: "BANT didengar seperti ngobrol: anggaran, pengambil keputusan, kebutuhan, waktu.",
  },
  12: {
    dengar: "Selamat pagi, hadirin. Terima kasih sudah datang. Pagi ini kita berkumpul untuk satu hal sederhana: berani memulai.",
    pertanyaan: "Fungsi kalimat terakhir pembuka tadi?",
    options: ["Menyebut maksud acara dengan satu gagasan", "Meminta maaf karena terlambat", "Memperkenalkan seluruh panitia"],
    correct: 0,
    why: "Sambutan yang baik: salam, terima kasih, maksud acara, harapan.",
  },
  13: {
    dengar: "Anda bilang latihan kecil itu cukup. Bukankah itu cuma alasan orang yang tidak berani tampil besar?",
    pertanyaan: "Tanggapan bridging yang tepat?",
    options: ["“Jadi pertanyaannya soal cukup tidaknya latihan kecil. Jawaban singkatnya: itu tangga menuju tampil besar.”", "“Anda salah total, tidak usah bertanya lagi.”", "Diam dan turun dari panggung"],
    correct: 0,
    why: "Dengar, ulangi inti, jawab singkat, kembali ke pesan inti.",
  },
};

export function mendengarOf(day: number, chapterId: number, chapterFrom: number): LatihanMendengar | null {
  if (MENDENGAR_PER_PERTEMUAN[day]) return MENDENGAR_PER_PERTEMUAN[day]!;
  if (day === chapterFrom && MENDENGAR_PER_MK[chapterId]) return MENDENGAR_PER_MK[chapterId]!;
  return null;
}

/* ---------- Tangga pendengar ----------
   Manusiawi dan bertahap: tidak melompat dari bicara sendiri
   langsung ke warung/orang asing. Boleh memilih anak tangga setara
   bila tidak punya satu orang aman. */
export interface AnakTanggaPendengar {
  id: string;
  label: string;
  desc: string;
}

export const TANGGA_PENDENGAR: AnakTanggaPendengar[] = [
  { id: "sendiri", label: "Sendiri", desc: "Bicara keras-keras di kamar, tanpa penonton." },
  { id: "rekaman", label: "Rekaman suara", desc: "Rekam dan dengarkan sendiri. Wajah tidak terlihat." },
  { id: "orang-aman", label: "Satu orang aman", desc: "Satu orang yang kamu percaya tidak akan mengejek." },
  { id: "teman-keluarga", label: "Teman / keluarga", desc: "Orang yang sudah kenal, dalam suasana santai." },
  { id: "penjual-dikenal", label: "Penjual dikenal", desc: "Warung/toko yang sudah biasa kamu datangi." },
  { id: "penjual-baru", label: "Penjual baru", desc: "Transaksi di tempat yang belum pernah kamu datangi." },
  { id: "orang-asing", label: "Orang asing", desc: "Bertanya/ngobrol dengan orang yang belum dikenal." },
];

/** Anak tangga awal yang wajar untuk mata kuliah ini (boleh diganti). */
export function tanggaAwalMk(chapterId: number): string {
  if (chapterId <= 1) return "rekaman";
  if (chapterId === 2) return "orang-aman";
  if (chapterId === 3) return "penjual-dikenal";
  return "orang-asing";
}

/* ---------- Checkpoint performa irisan + jeda mata kuliah ----------
   Gerbang praktik hanya di jeda mata kuliah, bukan tiap pelajaran.
   Ulang tanpa batas, percobaan terbaik ditandai, lewati boleh
   tanpa hukuman. Audio cukup, video tidak wajib. */
export interface Checkpoint {
  id: string;
  sesudahPertemuan: number;
  title: string;
  topic: string;
  desc: string;
  seconds: number;
}

export const CHECKPOINTS: Checkpoint[] = [
  {
    id: "A", sesudahPertemuan: 3,
    title: "Checkpoint A — Suara Pertama",
    topic: "Checkpoint A KOM101: Ceritakan hariku",
    desc: "Rekam suara 30–45 detik menceritakan harimu. Sebut grogi sebelum dan sesudah. Selesai bicara adalah lulusnya; grogi tidak harus hilang.",
    seconds: 45,
  },
  {
    id: "B", sesudahPertemuan: 6,
    title: "Checkpoint B — Akhir KOM101",
    topic: "Checkpoint B KOM101: Satu menit topik baru + parafrase",
    desc: "Rekam suara 60 detik topik baru (bukan harimu), tempo bisa diikuti, jeda menggantikan sebagian kata pengisi. Sesudahnya dengarkan sekali dan parafrase intinya dengan kalimatmu.",
    seconds: 60,
  },
  {
    id: "C", sesudahPertemuan: 13,
    title: "Checkpoint C — Ngobrol Orang Terdekat",
    topic: "Checkpoint C KOM102: Cerita dan ngobrol orang terdekat",
    desc: "Rekam suara 60 detik: cerita kecilmu lalu satu pertanyaan terbuka untuk pendengarmu, seolah ke teman/keluarga. Atau lakukan langsung ke orang terdekat dan catat refleksinya. Ini bukti anak tangga aman sebelum warung.",
    seconds: 60,
  },
  {
    id: "D", sesudahPertemuan: 19,
    title: "Checkpoint D — Simulasi Transaksi",
    topic: "Checkpoint D KOM201: Simulasi transaksi baru",
    desc: "Simulasi transaksi 45–60 detik, bukan beli kuota persis: sapa penjual dikenal, kebutuhan spesifik satu kalimat, lalu penjual mengubah harga atau stok kosong — jawab tanpa membeku. Rekaman suara cukup.",
    seconds: 60,
  },
];

export function checkpointSesudah(day: number): Checkpoint | null {
  return CHECKPOINTS.find((c) => c.sesudahPertemuan === day) ?? null;
}

/** Tes tunda: skenario berbeda tanpa contoh terlihat, 3–7 hari sesudah irisan. */
export const TES_TUNDA = {
  topic: "Tes tunda irisan: ngobrol dan transaksi skenario baru",
  desc: "Skenario berbeda dari latihanmu, tanpa melihat contoh: cerita kecil ke orang terdekat lalu transaksi barang lain, penjual mengubah satu hal di tengah. Rekam suara 45–60 detik. Ini pengulangan terjadwal, bukan ujian yang menghukum.",
  seconds: 60,
};

/* Rubrik sederhana 0–2 per kriteria. Penilaian diri, pendengar
   manusia, atau AI — tidak ada yang jadi hakim tunggal. */
export const RUBRIK_LATIHAN = [
  { id: "selesai", label: "Selesai bicara", petunjuk: "0 belum selesai · 1 selesai dengan berhenti lama · 2 selesai utuh" },
  { id: "spesifik", label: "Kebutuhan/pesan spesifik", petunjuk: "0 kabur · 1 sebagian jelas · 2 apa-berapa-untuk siapa jelas" },
  { id: "dipahami", label: "Dapat dipahami", petunjuk: "0 sulit diikuti · 1 sebagian · 2 tempo dan artikulasi bisa diikuti" },
  { id: "mendengar", label: "Mendengar / konfirmasi", petunjuk: "0 tidak menanggapi · 1 menanggapi sebagian · 2 parafrase/konfirmasi tepat" },
  { id: "pulih", label: "Pulih saat gangguan", petunjuk: "0 membeku/berhenti · 1 pulih lama · 2 jeda lalu lanjut tenang" },
] as const;

export type RubrikId = (typeof RUBRIK_LATIHAN)[number]["id"];

/* Prompt pembanding yang sama di awal dan akhir irisan. */
export const PROMPT_PEMBANDING = "Ceritakan hariku dalam satu menit: pagi, lalu, sekarang.";

/* ---------- Jalur akademik Ilmu Komunikasi ----------
   Ringkas dan dilipat di Perpustakaan, bukan menumpuk Beranda.
   Laboratorium pendek untuk massa/digital/riset, bukan gerbang
   pelajaran. */
export interface BidangAkademik {
  id: string;
  nama: string;
  ringkas: string;
  konsep: string[];
  bacaan: { penulis: string; judul: string; tahun?: number }[];
  lab: string;
}

export const JALUR_AKADEMIK: BidangAkademik[] = [
  {
    id: "interpersonal", nama: "Komunikasi Interpersonal",
    ringkas: "Bagaimana dua orang saling memahami: mendengar, pengungkapan diri, relasi, konflik kecil.",
    konsep: ["Mendengar aktif & parafrase", "Pengungkapan diri bertahap", "Asertivitas dan batas", "Relasi kuasa dalam percakapan"],
    bacaan: [
      { penulis: "National Communication Association", judul: "Learning Outcomes in Communication" },
      { penulis: "Communication in the Real World (tim penulis)", judul: "Communication in the Real World: An Introduction to Communication Studies" },
    ],
    lab: "Lab pendek: satu obrolan 5 menit, catat dua pertanyaan terbuka dan satu parafrase yang berhasil.",
  },
  {
    id: "organisasi", nama: "Komunikasi Organisasi",
    ringkas: "Rapat, peran, identitas profesional, dan bagaimana keputusan dibuat bersama.",
    konsep: ["Komunikasi kelompok & rapat", "Identitas profesional", "Umpan balik kerja", "Negosiasi kepentingan"],
    bacaan: [
      { penulis: "Fisher & Ury", judul: "Getting to Yes", tahun: 1981 },
      { penulis: "National Communication Association", judul: "Learning Outcomes in Communication" },
    ],
    lab: "Lab pendek: riset satu perusahaan nyata, tulis tiga hal yang mereka butuhkan dari karyawannya.",
  },
  {
    id: "massa", nama: "Komunikasi Massa",
    ringkas: "Media menjangkau banyak orang sekaligus: agenda, framing, dan wacana publik.",
    konsep: ["Agenda setting", "Framing berita", "Audiens besar & retorika seremonial", "Ekonomi media"],
    bacaan: [
      { penulis: "Media Studies 101 (tim penulis)", judul: "Media Studies 101" },
      { penulis: "Communication in the Real World (tim penulis)", judul: "Communication in the Real World: An Introduction to Communication Studies" },
    ],
    lab: "Lab pendek: bandingkan dua judul berita tentang peristiwa yang sama; tulis perbedaan framing-nya.",
  },
  {
    id: "digital", nama: "Komunikasi Digital",
    ringkas: "Komunikasi termediasi: pesan suara, video call, jejak digital, privasi dan persetujuan.",
    konsep: ["Komunikasi termediasi komputer", "Privasi & persetujuan rekam", "Jejak digital", "Literasi platform"],
    bacaan: [
      { penulis: "UNESCO", judul: "Five Laws of Media and Information Literacy" },
      { penulis: "Media Studies 101 (tim penulis)", judul: "Media Studies 101" },
    ],
    lab: "Lab pendek: periksa izin aplikasi di HP-mu; tulis mana yang merekam/melihat dan apakah kamu setuju.",
  },
  {
    id: "retorika", nama: "Retorika",
    ringkas: "Seni membujuk dengan jujur: ethos, pathos, logos, audiens, dan kritik argumen.",
    konsep: ["Ethos–pathos–logos", "Analisis audiens", "Argumen & bukti", "Kritik retorika"],
    bacaan: [
      { penulis: "Stand Up, Speak Out (tim penulis)", judul: "Stand Up, Speak Out: The Practice and Ethics of Public Speaking" },
      { penulis: "Rackham", judul: "SPIN Selling", tahun: 1988 },
    ],
    lab: "Lab pendek: dengarkan satu pidato/iklan; tandai ethos, pathos, logos-nya masing-masing satu contoh.",
  },
  {
    id: "etika-hukum", nama: "Etika & Hukum Media",
    ringkas: "Batas jujur dalam bicara publik: klaim iklan, perlindungan konsumen, pencemaran, hak cipta.",
    konsep: ["Etika persuasi & klaim iklan", "Perlindungan konsumen", "Pencemaran nama baik", "Hak cipta & atribusi"],
    bacaan: [
      { penulis: "Stand Up, Speak Out (tim penulis)", judul: "Stand Up, Speak Out: The Practice and Ethics of Public Speaking" },
      { penulis: "UNESCO", judul: "Five Laws of Media and Information Literacy" },
    ],
    lab: "Lab pendek: ambil satu iklan; tulis klaimnya, bukti yang ditunjukkan, dan yang disembunyikan.",
  },
  {
    id: "literasi-media", nama: "Literasi Media & Riset",
    ringkas: "Menilai sumber, membaca data, dan meneliti pertanyaan komunikasi secara dasar.",
    konsep: ["Menilai kredibilitas sumber", "Visualisasi data yang jujur", "Pertanyaan riset & bukti", "Literasi kredit dan angka"],
    bacaan: [
      { penulis: "UNESCO", judul: "Five Laws of Media and Information Literacy" },
      { penulis: "Merrigan & Huston", judul: "Communication Research Methods" },
    ],
    lab: "Lab pendek: satu klaim viral; telusuri sumber aslinya dan tulis apakah buktinya cukup.",
  },
];

/* Tugas akademik: menulis, analisis kasus, riset dasar, portofolio,
   proyek akhir mini + presentasi/pertahanan. Status jujur dari
   tulisan yang benar-benar tersimpan di perangkat. */
export interface TugasAkademik {
  id: string;
  judul: string;
  petunjuk: string;
  minHuruf: number;
}

export const TUGAS_AKADEMIK: TugasAkademik[] = [
  {
    id: "menulis", judul: "Tugas menulis: satu ide inti",
    petunjuk: "Tulis satu gagasan yang ingin kamu sampaikan ke orang lain: ide inti satu kalimat, tiga pendukung, satu contoh nyata, penutup ajakan.",
    minHuruf: 200,
  },
  {
    id: "analisis-kasus", judul: "Analisis kasus komunikasi",
    petunjuk: "Pilih satu kasus nyata (iklan, berita, pidato, atau obrolan yang gagal). Tulis: apa pesannya, siapa audiensnya, tekniknya (ethos/pathos/logos), dan apa yang akan kamu ubah.",
    minHuruf: 200,
  },
  {
    id: "riset-dasar", judul: "Riset dasar kecil",
    petunjuk: "Satu pertanyaan sederhana (mis. “harga apa yang paling sering ditanyakan di warung dekat rumah?”). Tulis pertanyaan, cara kamu mencari jawaban, temuanmu, dan batasnya.",
    minHuruf: 200,
  },
  {
    id: "portofolio", judul: "Portofolio bukti bicara",
    petunjuk: "Rangkum artefak terbaikmu: rekaman checkpoint/jeda, catatan misi nyata, naskah, dan satu perbaikan terbesar dari awal sampai sekarang. Sebut tanggal/judul rekamannya supaya bisa dicek di Riwayat Latihan.",
    minHuruf: 200,
  },
  {
    id: "proyek-akhir", judul: "Proyek akhir mini + pertahanan",
    petunjuk: "Rencana proyek akhir: topik keynote 10 menit, audiensnya siapa, struktur tiga poinnya, dan tiga pertanyaan sulit yang mungkin datang beserta jawaban singkatmu. Presentasikan di menu Latihan (topik “Proyek akhir”) dan pertahankan di tanya-jawab Guru AI mode Simulasi Penonton.",
    minHuruf: 250,
  },
];
