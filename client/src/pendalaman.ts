// Pendalaman jurusan, rubrik ujian, dan kuis skenario per mata kuliah.
// Materi pertemuan sengaja singkat (2-4 kalimat) supaya ringan di HP;
// kedalaman bidang komunikasinya tinggal di sini: konsep kunci bernama,
// kesalahan umum, dan target latihan mingguan yang nyata untuk tiap
// mata kuliah. Teks saja, tanpa aset baru, HP tetap ringan.

export interface Pendalaman {
  chapterId: number;
  konsep: { nama: string; isi: string }[];
  kesalahan: string[];
  latihanMingguan: string;
}

export const PENDALAMAN: Pendalaman[] = [
  {
    chapterId: 1,
    konsep: [
      { nama: "Desensitisasi bertahap", isi: "Rasa takut turun karena paparan kecil yang berulang dan aman, bukan karena menunggu berani. Tangga kita: bicara sendiri, lalu satu orang, lalu kelompok kecil, lalu panggung. Naik satu anak tangga hanya bila yang sekarang terasa biasa." },
      { nama: "Napas diafragma 4-2-6", isi: "Hembusan lebih panjang dari tarikan menenangkan sistem saraf. Ini ritual tetap sebelum bicara dengan siapa pun, bukan obat grogi sekali pakai." },
      { nama: "Jeda menggantikan kata pengisi", isi: "Diam 2 detik terasa lama bagimu, wajar bagi pendengar. Jeda juga memberi otak waktu memilih kata berikutnya." },
      { nama: "Suara dada & artikulasi", isi: "Suara jelas lahir dari mulut dibuka, akhir kata dituntaskan, tempo sedikit pelan. Bukan berteriak, bukan berbisik." },
    ],
    kesalahan: ["Menunggu grogi hilang dulu baru mulai — grogi turun sesudah mulai, bukan sebelum.", "Bicara makin cepat saat grogi, sehingga makin sulit dipahami.", "Menghakimi rekaman sendiri habis-habisan; cukup satu pujian, satu perbaikan."],
    latihanMingguan: "Setiap hari 1 menit bicara keras-keras sendiri (topik harimu). Akhir minggu: dengarkan satu rekaman Ruang Latihan dan catat satu kemajuan nyata.",
  },
  {
    chapterId: 2,
    konsep: [
      { nama: "Tangga pendengar", isi: "Sendiri → rekaman → satu orang aman → teman/keluarga → penjual dikenal → orang asing → kelompok → panggung. Naik satu anak tangga hanya bila yang sekarang terasa biasa. Melompat langsung ke warung bukan berani, itu resep membeku." },
      { nama: "Satu orang aman & aturan masukan", isi: "Satu orang yang kamu percaya tidak akan mengejek, dengan aturan: satu pujian dulu, baru satu saran. Belum punya? Rekaman suara dan Guru AI adalah teman latihan pertama — anak tangga setara." },
      { nama: "Mendengar aktif & parafrase", isi: "Hadir penuh, jangan menyiapkan jawaban di tengah, lalu parafrase isi dan rasanya: “Jadi maksudmu…”. Orang merasa didengar, percakapan hidup sendiri." },
      { nama: "Pengungkapan diri bertahap", isi: "Cerita kecil bertukar sedikit demi sedikit membangun kedekatan. Dia cerita sedikit, kamu sedikit; pamer dan interogasi menjauhkan." },
    ],
    kesalahan: ["Menganggap latihan ke orang terdekat belum sungguhan, lalu memaksa diri ke orang asing.", "Merekam pesan suara belasan kali sampai tidak jadi kirim.", "Menyiapkan cerita balasan selagi orang masih bicara."],
    latihanMingguan: "Dua pesan suara terkirim ke orang aman + satu obrolan nyata 3–5 menit dengan teman/keluarga. Catat pembuka dan pertanyaan terbuka yang berhasil.",
  },
  {
    chapterId: 3,
    konsep: [
      { nama: "Skrip transaksi", isi: "Urutan tetap yang dihafal sekali: sapa → sebut kebutuhan spesifik (apa, berapa, untuk siapa) → tanya harga → bayar → terima kasih. Mulai dari penjual langganan; otak yang hafal urutan tidak perlu mengarang di depan etalase." },
      { nama: "Permintaan spesifik tanpa minta maaf berlebihan", isi: "Penelitian Heidi Grant: permintaan yang spesifik dan tanpa permintaan maaf berlapis jauh lebih sering dikabulkan. “Beli kuota 10 giga, nomornya…” mengalahkan “maaf, anu, kalau boleh…”." },
      { nama: "Rencana cadangan (if-then)", isi: "Siapkan kalimat berikutnya untuk stok kosong, harga kemahalan, dan kembalian kurang sebelum masuk. Panik datang dari tidak punya kalimat berikutnya, bukan dari kejadiannya." },
      { nama: "Komplain fakta, bukan tuduhan", isi: "Sebut yang diterima, sebut yang seharusnya, minta dicek. Nada ramah membuat penjual mau membantu, bukan membela diri." },
    ],
    kesalahan: ["Berdiri lama di depan etalase tanpa menyapa, berharap penjual menebak.", "Tidak menyiapkan nomor HP/uang kecil, lalu panik mencarinya.", "Langsung pergi tanpa pamit saat stok kosong, lalu merasa gagal seharian."],
    latihanMingguan: "Tiga transaksi nyata minggu ini, mulai warung langganan (fotokopi, bengkel, apa pun). Satu di antaranya tanya harga dulu sebelum memutuskan.",
  },
  {
    chapterId: 4,
    konsep: [
      { nama: "Rumus bertanya ke orang asing", isi: "Permisi → satu pertanyaan jelas → dengarkan → ulangi intinya → terima kasih. Mengulangi inti memastikan kamu paham dan terlihat sopan. Orang umumnya senang ditanya dengan tulus." },
      { nama: "Asertif, bukan agresif/pasif", isi: "Asertif = menyampaikan kebutuhan dengan jelas sambil menghormati orang lain. Permintaan kecil dan spesifik mudah dikabulkan; komplain fakta–dampak–permintaan didengar petugas." },
      { nama: "Pertanyaan terbuka & pengamatan bersama", isi: "Pembuka teraman: tempat, acara, antrean, cuaca. Lalu mulai dengan apa/bagaimana/ceritakan; pertanyaan ya-tidak mematikan obrolan." },
      { nama: "Perkenalan 20 detik", isi: "Nama, dari mana/kegiatan, satu hal ringan. Disiapkan sekali, dipakai seumur hidup — kenalan baru, wawancara, sampai showroom." },
    ],
    kesalahan: ["Minta maaf lima kali sebelum bertanya, sehingga pertanyaan terdengar seperti beban.", "Bertanya sambil berjalan menjauh, lalu jawaban tidak terdengar.", "Kabur tanpa penutup; orang mengingat akhir percakapan."],
    latihanMingguan: "Dua pertanyaan nyata ke orang yang belum dikenal + satu obrolan ringan 3 menit. Catat kalimat persis yang kamu pakai.",
  },
  {
    chapterId: 5,
    konsep: [
      { nama: "Struktur telepon 3 baris", isi: "Sebelum menelepon tulis: siapa kamu, keperluanmu, yang kamu butuhkan. Tanpa wajah, struktur adalah peganganmu." },
      { nama: "Konfirmasi ulang (read-back)", isi: "Ulangi nama, angka, dan waktu yang disepakati sebelum menutup. Sebagian besar salah paham telepon mati di langkah ini." },
      { nama: "Pesan suara < 1 menit", isi: "Sapa, maksud, satu pertanyaan/penutup. Rekam sekali, dengarkan sekali, kirim. Sempurna bukan syaratnya." },
      { nama: "Follow-up bernilai", isi: "Sebut konteks, beri info baru atau pilihan mudah, beri jalan keluar. Bukan “gimana, Kak?” berulang-ulang." },
    ],
    kesalahan: ["Menelepon tanpa tahu mau bilang apa, lalu berputar-putar.", "Tidak mencatat nama petugas dan hasil kesepakatan.", "Mengulang rekaman pesan suara sepuluh kali sampai tidak jadi kirim."],
    latihanMingguan: "Satu telepon nyata yang selama ini dihindari + dua pesan suara terkirim. Tulis tiga barismu sebelum menelepon.",
  },
  {
    chapterId: 6,
    konsep: [
      { nama: "Throughline (benang merah)", isi: "Satu ide inti dalam satu kalimat; semua isi digantungkan padanya (Chris Anderson, TED). Kalau tidak bisa diringkas satu kalimat, materinya belum siap." },
      { nama: "PREP", isi: "Point–Reason–Example–Point: pendapat, alasan, contoh nyata, penegasan. Kerangka penyelamat bicara dadakan, wawancara, sampai jualan." },
      { nama: "STAR untuk cerita", isi: "Situation–Task–Action–Result: keadaan, tugasmu, tindakanmu, hasilnya. Cerita tanpa masalah bukan cerita; tanpa perubahan tidak ada makna." },
      { nama: "Maksimal 3 poin", isi: "Pendengar mengingat tiga hal. Poin keempat dan seterusnya biasanya menghapus poin pertama." },
    ],
    kesalahan: ["Pembuka permintaan maaf + biodata panjang; perhatian habis di 10 detik pertama.", "Menghafal kata per kata; lupa satu kalimat, runtuh semuanya. Pakai kartu poin.", "Penutup “semoga bermanfaat” tanpa satu tindakan konkret."],
    latihanMingguan: "Dua kali bicara 3 menit (satu PREP, satu cerita STAR) di depan 1 orang atau kamera. Minta pendengar menyebut pesan intimu.",
  },
  {
    chapterId: 7,
    konsep: [
      { nama: "BLUF / kesimpulan dulu", isi: "Bottom Line Up Front: kesimpulan di kalimat pertama, bukti menyusul. Orang sibuk menilai kejelasanmu dalam 30 detik pertama; cerita boleh misterius, presentasi kerja tidak." },
      { nama: "Satu slide satu pesan", isi: "Slide menunjukkan bukti, kamu yang bercerita. Yang penting paling besar, maksimal enam benda, jangan dibacakan (David JP Phillips)." },
      { nama: "Data → arti → tindakan", isi: "Setiap angka dijawab: berapa, artinya apa, jadi kita harus apa. Itu mengubah laporan jadi keputusan." },
      { nama: "Kartu poin & tepat waktu", isi: "Kata kunci, bukan hafalan. Kelebihan waktu dipotong isinya, bukan dipercepat bicaranya." },
    ],
    kesalahan: ["Menyimpan kesimpulan di akhir supaya “penasaran” — atasan justru pergi.", "Membaca slide keras-keras; penonton membaca lebih cepat dan berhenti mendengar.", "Menjawab pertanyaan dengan mengarang. “Belum tahu, saya carikan” itu profesional."],
    latihanMingguan: "Satu presentasi 5 menit dengan timer (kesimpulan dulu, kartu poin) + jawab dua pertanyaan sulit dari Guru AI.",
  },
  {
    chapterId: 8,
    konsep: [
      { nama: "Riset perusahaan", isi: "Produknya, pelanggannya, masalahnya, dan kenapa posisi ini dibuka. Jawabanmu dikaitkan ke kebutuhan mereka, bukan sekadar riwayatmu." },
      { nama: "STAR untuk pengalaman", isi: "Satu cerita nyata (situasi–tugas–tindakan–hasil) mengalahkan sepuluh kata sifat. Siapkan dua cerita andalan yang bisa dipakai untuk banyak pertanyaan." },
      { nama: "Perkenalan sekarang–dulu–berikutnya", isi: "Kamu siapa hari ini, pengalaman relevan, kenapa tempat ini. Satu menit, bukan riwayat hidup." },
      { nama: "Bertanya balik & soal gaji", isi: "Tiga pertanyaan balik (tim, target 3 bulan, langkah berikutnya) menunjukkan keseriusan. Gaji: tahu kisaran pasar, sebut kisaran dengan tenang, kaitkan dengan nilai." },
    ],
    kesalahan: ["Menjawab “ceritakan dirimu” dengan daftar sifat: rajin, jujur, disiplin — tanpa bukti.", "Kelemahan “terlalu perfeksionis”; pewawancara sudah hafal dan tidak percaya.", "Tidak menyiapkan pertanyaan balik; terlihat tidak benar-benar menginginkan pekerjaan itu."],
    latihanMingguan: "Satu simulasi wawancara penuh 10 menit dengan Guru AI + riset satu perusahaan nyata: tulis tiga hal yang mereka butuhkan.",
  },
  {
    chapterId: 9,
    konsep: [
      { nama: "Kepentingan vs posisi", isi: "Posisi = yang dikatakan (“harga harus segini”); kepentingan = yang sebenarnya dibutuhkan (kepastian, kecepatan, rasa aman). Tanya “kenapa” dengan ramah sebelum menawar (Fisher & Ury, Getting to Yes)." },
      { nama: "BATNA", isi: "Best Alternative To a Negotiated Agreement: pilihan terbaikmu bila tidak sepakat. Yang tahu BATNA-nya tidak panik dan tidak menerima kesepakatan buruk." },
      { nama: "ZOPA", isi: "Zone Of Possible Agreement: rentang tempat tawaran dua pihak bisa bertemu. Tugasmu menemukan apakah ZOPA ada, bukan memaksa bila tidak ada." },
      { nama: "Konsesi bersyarat & bertahap", isi: "Mengalah sedikit-sedikit, makin kecil, selalu bersyarat: “kalau …, saya bisa …”. Sesudah menyebut angka: diam." },
    ],
    kesalahan: ["Potongan besar sekali jalan; pihak lain belajar bahwa menekan itu berhasil.", "Menjelaskan panjang lebar sesudah menyebut angka, lalu menawar melawan diri sendiri.", "Memutuskan saat didesak tenggat; beli waktu dengan jujur."],
    latihanMingguan: "Satu negosiasi nyata kecil (harga, jadwal, syarat) — sebelum mulai tulis BATNA dan batas bawahmu. Sesudahnya catat konsesi yang kamu beri dan terima.",
  },
  {
    chapterId: 10,
    konsep: [
      { nama: "SPIN", isi: "Situation–Problem–Implication–Need-payoff (Neil Rackham): tanya keadaan sekarang, masalahnya, dampak masalah itu, lalu nilai bila teratasi. Pembeli meyakinkan dirinya sendiri." },
      { nama: "Manfaat vs fitur", isi: "Fitur = yang dimiliki produk; manfaat = yang dirasakan pembeli. Setiap fitur dijawab “jadi untuk saya apa?”." },
      { nama: "Keberatan digali, bukan dilawan", isi: "“Mahal” sering berarti belum lihat nilainya atau membandingkan dengan sesuatu. Dengarkan, akui, tanya maksudnya, jawab intinya." },
      { nama: "Closing dua pilihan", isi: "Rangkum kebutuhan yang disepakati, beri dua pilihan langkah berikutnya, lalu diam. Meminta keputusan itu sopan; memaksa tidak." },
    ],
    kesalahan: ["Bicara fitur paling banyak dan paling cepat; pembeli tidak merasa dipahami.", "Menyerah di keberatan pertama, padahal keberatan tanda tertarik.", "Follow-up tanpa nilai baru: “gimana, Kak?” — beri info, bukan tekanan."],
    latihanMingguan: "Lima percakapan gali kebutuhan (SPIN) nyata/simulasi + catat setiap prospek dan jadwal follow-up-nya. Ukur: berapa yang kamu tanya vs kamu ceritakan.",
  },
  {
    chapterId: 11,
    konsep: [
      { nama: "Kualifikasi BANT", isi: "Budget (anggaran), Authority (pengambil keputusan), Need (kebutuhan), Timeline (waktu). Ditanya seperti ngobrol, bukan interogasi. Libatkan pengambil keputusan sejak awal." },
      { nama: "Motif beli dominan", isi: "Satu alasan terbesar orang ini membeli (keluarga lebih besar, keamanan, usaha, gengsi yang sehat). Walkaround dan test drive menjawab motif itu, bukan menghafal spesifikasi." },
      { nama: "Pipeline math yang jujur", isi: "Contoh ilustrasi, bukan janji: bila 1 dari 5 test drive jadi beli dan 1 dari 3 prospek mau test drive, 10 penutupan butuh ±50 test drive dan ±150 prospek sebulan. Angka nyata berbeda tiap merek, kota, harga, dan stok — yang kamu kuasai adalah jumlah aktivitas dan kerapian follow-up, bukan hasilnya." },
      { nama: "Test drive & kredit transparan", isi: "Orang membeli mobil yang sudah dirasakan. Kredit dijelaskan sederhana: DP, cicilan, tenor, total — dua pilihan untuk dibandingkan, jujur soal semuanya. Kepercayaan lebih mahal dari diskon." },
    ],
    kesalahan: ["Menawarkan mobil sebelum kualifikasi; menghabiskan jam untuk orang yang belum bisa membeli.", "Menjanjikan “pasti 10 mobil” atau menyembunyikan total kredit — sekali ketahuan, selesai kepercayaanmu.", "Prospek tidak dicatat; follow-up bergantung ingatan dan mood."],
    latihanMingguan: "Catat semua prospek di satu daftar; target aktivitas (bukan hasil): hubungi/follow-up sejumlah prospek yang kamu tetapkan, ajak test drive, dan review pipeline tiap pagi 10 menit. Ukur konversimu sendiri dari catatan itu.",
  },
  {
    chapterId: 12,
    konsep: [
      { nama: "Struktur pidato", isi: "Pembuka mengait (1 menit) → maksimal 3 poin dengan cerita/bukti → penutup ajakan yang dibawa pulang. Pembuka dan penutup dilatih sampai hafal alurnya." },
      { nama: "MC mengatur, bukan membintangi", isi: "MC menjaga suasana dan waktu: sambut, jembatani, kenalkan, tutup tepat waktu. Bintang acaranya tetap acara itu sendiri." },
      { nama: "Mikrofon & ruangan besar", isi: "Jarak mulut–mikrofon tetap, tempo lebih pelan, kalimat lebih sederhana, jeda lebih berani, tatap orang paling belakang." },
      { nama: "Gladi mirip asli", isi: "Tempat, pakaian, alat, dan timer semirip hari tampil. Hari tampil terasa seperti pengulangan, bukan ujian pertama." },
    ],
    kesalahan: ["Menghafal kata per kata; satu kata hilang, panik. Hafalkan alur dan kartu poin.", "Bergerak tanpa tujuan; satu langkah untuk satu poin baru.", "Mikrofon mati lalu berhenti total — penonton memaafkan gangguan, bukan kepanikan."],
    latihanMingguan: "Satu gladi 7 menit dengan timer + satu tampil nyata kecil (sambutan/MC/pidato) bila ada kesempatan. Perbaiki satu hal saja tiap gladi.",
  },
  {
    chapterId: 13,
    konsep: [
      { nama: "Bridging tanya-jawab", isi: "Dengar sampai selesai → ulangi inti pertanyaan → jawab singkat bagian yang dikuasai → jembatani kembali ke pesan intimu. Mengulang memberi otakmu waktu." },
      { nama: "Pertanyaan menjebak", isi: "Pisahkan fakta dari tuduhan, jawab faktanya singkat, hormati orangnya, kembali ke topik. Tenang pada substansi, bukan emosi." },
      { nama: "Keynote satu gagasan besar", isi: "Satu gagasan diulang dengan variasi, dibuktikan cerita dan data, ditutup ajakan besar. Humor datang dari cerita, jeda berani sesudah kalimat terpenting." },
      { nama: "Mengajar sebagai bukti", isi: "Mengajarkan teknik ke orang lain memaksa penguasaanmu jadi jelas — dan itu tanda master yang sebenarnya." },
    ],
    kesalahan: ["Menjawab seketika dengan mengarang; akui batas, tawarkan tindak lanjut.", "Menyerang penanya; serang gagasannya, hormati orangnya.", "Meniru gaya pembicara lain; master menemukan suaranya sendiri."],
    latihanMingguan: "Satu sesi tanya-jawab sulit 5 menit dengan Guru AI + ajari satu orang satu teknik. Jadwalkan panggung berikutnya dalam 2 minggu.",
  },
];

export function pendalamanOf(chapterId: number): Pendalaman {
  return PENDALAMAN.find((p) => p.chapterId === chapterId) ?? PENDALAMAN[0]!;
}

/* ---------- Rubrik ujian akhir tiap mata kuliah ----------
   Ditampilkan sebelum praktik di pertemuan terakhir tiap MK:
   apa yang dinilai dan standar selesainya. Jujur: lulus di sini
   berarti tekniknya terlatih, bukan jaminan hasil di dunia nyata. */
export interface Rubrik {
  kriteria: string[];
  standar: string;
  catatan: string;
}

export const RUBRIK_UJIAN: Record<number, Rubrik> = {
  1: { kriteria: ["Napas 3 putaran sebelum mulai", "Bicara 1 menit penuh, tempo pelan, akhir kata tuntas", "Jeda diam menggantikan “eee”"], standar: "Selesai 1 menit tanpa berhenti di tengah = lulus. Grogi boleh tetap ada.", catatan: "Yang dinilai keberanian bersuara, bukan kesempurnaan." },
  2: { kriteria: ["Pembuka pengamatan bersama ke teman/keluarga", "Minimal 1 pertanyaan terbuka + mendengar sampai selesai", "Parafrase atau cerita kecilmu", "Penutup sopan"], standar: "Ngobrol nyata 3–5 menit dengan orang terdekat selesai = lulus, walau canggung sesekali.", catatan: "Ini anak tangga aman sebelum warung. Belum punya orang aman? Rekaman simulasi + refleksi tercatat jujur, misi nyatanya menyusul kapan siap." },
  3: { kriteria: ["Sapa + kalimat kebutuhan spesifik", "Tanya harga / dengarkan dan konfirmasi jawaban", "Bayar dan terima kasih, pamit sopan"], standar: "Satu transaksi nyata selesai sendiri = lulus, walau grogi. Mulai dari penjual langganan.", catatan: "Stok kosong pun lulus bila kamu memakai rencana cadanganmu dengan sopan." },
  4: { kriteria: ["Satu pertanyaan jelas ke orang asing", "Dengarkan dan ulangi intinya", "Terima kasih, tanpa minta maaf berlebihan", "Obrolan ringan sebentar bila memungkinkan"], standar: "Bertanya sungguhan ke 1 orang baru = lulus; ngobrol adalah bonusnya.", catatan: "Jawaban orang tidak dinilai; keberanian bertanyamu yang dinilai." },
  5: { kriteria: ["Tiga baris persiapan tertulis", "Sapa, sebut nama, keperluan jelas", "Konfirmasi ulang hasil/waktu sebelum menutup"], standar: "Satu telepon nyata selesai = lulus.", catatan: "Kalau lawan bicara tidak mengangkat, pesan suara yang rapi tetap dihitung usaha ujian — ulangi besok." },
  6: { kriteria: ["Satu ide inti yang bisa disebut pendengar", "Pembuka mengait, maksimal 3 poin / cerita STAR", "Penutup satu ajakan konkret", "±3 menit, kartu poin saja"], standar: "Pendengar bisa menyebut pesan intimu = lulus.", catatan: "Lupa satu kalimat dan pulih dengan jeda itu keterampilan, bukan kegagalan." },
  7: { kriteria: ["Kesimpulan di kalimat pertama (BLUF)", "Bukti/data dengan arti dan tindakan", "Menjawab pertanyaan tanpa mengarang", "Tepat waktu 5–7 menit"], standar: "Pesan jelas + tepat waktu + tenang menjawab = lulus.", catatan: "Slide bagus tidak menyelamatkan pesan yang tidak jelas; sebaliknya pesan jelas menyelamatkan slide sederhana." },
  8: { kriteria: ["Perkenalan 1 menit sekarang–dulu–berikutnya", "Dua cerita STAR", "Kelemahan jujur + bukti perbaikan", "Soal gaji tenang + pertanyaan balik"], standar: "Simulasi penuh 10 menit selesai = lulus.", catatan: "Lulus simulasi bukan jaminan diterima kerja — itu bergantung lowongan dan perusahaan. Yang kamu kuasai: persiapan dan penyampaianmu." },
  9: { kriteria: ["Menggali kepentingan sebelum menawar", "Tawaran jelas lalu diam", "Konsesi bertahap dan bersyarat", "Kesepakatan dirangkum ulang"], standar: "Negosiasi nyata/simulasi 5 menit dengan rangkuman akhir = lulus.", catatan: "Tidak sepakat pun bisa lulus bila BATNA-mu memang lebih baik — memaksa sepakat bukan tujuannya." },
  10: { kriteria: ["Bertanya (SPIN) lebih banyak daripada bicara", "Fitur selalu jadi manfaat", "Keberatan digali, bukan dilawan", "Closing dua pilihan lalu diam"], standar: "Satu proses jualan utuh 5 menit = lulus, terjual atau tidak.", catatan: "Yang dinilai proses jujurnya. Penjualan bergantung produk, harga, dan kebutuhan pembeli." },
  11: { kriteria: ["Kualifikasi BANT + motif beli dominan", "Walkaround menjawab kebutuhan pembeli", "Ajakan test drive", "Harga/kredit transparan, dua pilihan", "Pipeline mingguan tertulis"], standar: "Simulasi penjualan utuh 7 menit + pipeline tertulis = lulus.", catatan: "Jujur: 10 mobil sebulan adalah sistem pipeline (prospek → test drive → follow-up), bukan jaminan. Hasil bergantung merek, harga, wilayah, stok, dan musim. Yang dinilai: aktivitas dan kerapian sistemmu." },
  12: { kriteria: ["Pembuka mantap, struktur 3 poin", "Jeda berani, tatap belakang ruangan", "Tepat waktu 5–7 menit", "Penutup ajakan, berhenti dengan tenang"], standar: "Tampil nyata/simulasi di depan orang, selesai tepat waktu = lulus.", catatan: "Penonton besar tidak menuntut sempurna; mereka menuntut selesai dan jelas." },
  13: { kriteria: ["Dengar–ulangi–jawab singkat (bridging)", "Pertanyaan sulit dijawab tanpa mengarang", "Keynote satu gagasan besar 10–15 menit", "Rencana 90 hari berikutnya tertulis"], standar: "Tampil puncak + rencana tertulis = wisuda.", catatan: "Master bukan yang tidak grogi, tapi yang tetap tampil, terus berlatih, dan membantu orang lain berani." },
};

/* ---------- Kuis skenario per mata kuliah ----------
   Bukan lagi “mana yang benar” dengan jawaban kalimat materi:
   tiap soal adalah situasi nyata, jawaban benar adalah tindakan
   tekniknya, pilihan salah adalah kesalahpahaman khas MK itu.
   Empat skenario per MK bergilir antarpertemuan. TANPA suara. */
type Skenario = [string, string, string, string, string]; // soal, benar, salah, salah, pembahasan

export const KUIS_SKENARIO: Record<number, Skenario[]> = {
  1: [
    ["Kamu sendirian di kamar, jantung berdegup sebelum latihan 1 menit. Langkah pertama yang paling membantu?", "Napas 3 putaran (tarik 4, tahan 2, hembuskan 6), lalu mulai bicara pelan.", "Menunggu sampai grogi hilang sama sekali, baru mulai.", "Bicara secepat mungkin supaya cepat selesai.", "Grogi turun sesudah mulai, bukan sebelum. Hembusan panjang menenangkan, tempo pelan terdengar yakin."],
    ["Di tengah kalimat kamu lupa kata berikutnya. Apa yang dilakukan pembicara terlatih?", "Diam 2 detik, napas, lalu lanjutkan.", "Isi dengan “eee… anu…” sampai kata itu datang.", "Minta maaf panjang lebar karena lupa.", "Jeda terasa lama bagimu, wajar bagi pendengar — dan selalu terdengar lebih pintar dari kata pengisi."],
    ["Suaramu terdengar aneh di telingamu sendiri saat latihan. Kesimpulan yang benar?", "Itu normal untuk semua orang; lanjutkan latihan.", "Suaraku memang jelek, sebaiknya berhenti.", "Aku harus mengubah suara jadi seperti penyiar dulu.", "Semua orang merasa suaranya aneh. Yang dilatih keberanian bersuara, bukan suara baru."],
    ["Orang sering minta kamu mengulang kalimat. Perbaikan pertama?", "Buka mulut lebih lebar, tuntaskan akhir kata, tempo sedikit pelan.", "Berteriak lebih keras di setiap kalimat.", "Bicara lebih cepat sebelum mereka bosan.", "Kejelasan lahir dari artikulasi dan tempo, bukan volume."],
  ],
  2: [
    ["Kamu mau latihan bicara tapi belum berani ke orang asing. Anak tangga yang benar berikutnya?", "Satu orang aman: pesan suara atau cerita 1 menit ke orang yang kamu percaya.", "Langsung beli sesuatu di warung yang belum pernah kamu datangi.", "Menunggu sampai berani sendiri tanpa latihan ke siapa pun.", "Tangga pendengar: sendiri, rekaman, satu orang aman, teman/keluarga, baru penjual dan orang asing."],
    ["Temanmu bercerita panjang soal harinya. Yang membuatmu disukai sebagai teman ngobrol?", "Dengarkan sampai selesai, lalu parafrase: “Jadi yang paling capek itu… Terus gimana?”", "Siapkan cerita balasan selagi dia bicara.", "Potong dengan cerita yang lebih hebat.", "Mendengar aktif dan parafrase membuat orang merasa dipahami; percakapan hidup sendiri."],
    ["Pesan suaramu ke orang aman sudah direkam 8 kali dan belum terkirim. Yang benar?", "Rekam sekali, dengarkan sekali, kirim. Di bawah 1 menit: sapa, maksud, penutup.", "Rekam terus sampai tanpa satu pun kesalahan.", "Batalkan, tidak usah didengar orang lain selamanya.", "Sempurna bukan syarat pesan suara; terkirim adalah syaratnya."],
    ["Kamu harus pergi di tengah obrolan seru dengan keluarga. Penutup yang baik?", "“Senang ngobrol. Aku duluan ya, ditunggu di rumah. Kapan-kapan lanjut lagi.”", "Kabur diam-diam saat dia menoleh.", "Bilang “sudah ya” lalu langsung berbalik.", "Orang mengingat akhir percakapan: rangkum senangnya, sebut alasan, harapan bertemu lagi."],
  ],
  3: [
    ["Di warung langganan, kamu mau beli kuota tapi mulai panik. Kalimat mana yang menyelesaikan transaksi?", "“Permisi Bu, beli kuota 10 giga ya. Nomornya 0812…”", "“Maaf Bu, anu, kalau boleh, saya… mungkin kuota…”", "Berdiri diam sampai ibu warung menebak kebutuhanmu.", "Permintaan spesifik tanpa minta maaf berlebihan jauh lebih mudah dikabulkan (Heidi Grant)."],
    ["Penjual bilang stok yang kamu mau habis. Tindakan terlatih?", "“Oh habis ya. Yang mirip ada, Bu?” atau pamit sopan.", "Langsung pergi tanpa bilang apa-apa dan merasa gagal.", "Membeku di depan etalase sampai penjual pergi.", "Panik datang dari tidak punya kalimat berikutnya. Rencana cadangan adalah kalimat berikutnya itu."],
    ["Kembalianmu kurang Rp10.000. Cara bicara yang paling berhasil?", "“Bu, maaf, tadi uang saya lima puluh, kembaliannya dua puluh. Boleh dicek lagi?”", "“Bu, kembaliannya salah! Ibu gimana sih?”", "Diam saja, malu menanyakan uang sendiri.", "Komplain fakta tanpa tuduhan membuat penjual mau membantu, bukan membela diri."],
    ["Kamu tidak tahu harga barang dan malu bertanya. Pikiran yang benar?", "Tanya harga itu hak pembeli; penjual menjawabnya ratusan kali sehari.", "Bertanya harga membuatku terlihat miskin.", "Lebih baik langsung bayar berapa pun harganya.", "Penjual tidak menilai penanya harga. Bertanya sebelum memutuskan tanda pembeli pintar."],
  ],
  4: [
    ["Kamu tersesat dan harus tanya arah ke orang asing. Urutan yang benar?", "Permisi → satu pertanyaan jelas → dengarkan → ulangi intinya → terima kasih.", "Minta maaf lima kali dulu, baru bertanya sambil menjauh.", "Ikuti orang itu diam-diam berharap arahnya sama.", "Mengulangi inti memastikan kamu paham dan terlihat sopan."],
    ["Di antrean, kamu mau membuka obrolan dengan orang sebelah. Pembuka teraman?", "Pengamatan bersama: “Rame juga ya hari ini. Sering ke sini, Kak?”", "“Gaji Kakak berapa?”", "Pujian berlebihan tentang penampilannya.", "Tempat/acara/antrean adalah pembuka aman; pertanyaan pribadi bukan."],
    ["Barang yang kamu beli kemarin rusak. Komplain yang didengar?", "Fakta → dampak untukmu → permintaan jelas, nada tenang.", "Marah-marah supaya petugas takut.", "Diam dan menanggung rugi sendiri.", "Petugas membantu orang yang memudahkannya: fakta, dampak, permintaan."],
    ["Obrolanmu dengan orang baru selalu mati setelah dua kalimat. Perbaikan utamanya?", "Ganti pertanyaan ya/tidak jadi pertanyaan terbuka: “Gimana ceritanya bisa…?”", "Bertanya lebih banyak, lebih cepat, beruntun.", "Bicara tentang diri sendiri lebih lama.", "Pertanyaan terbuka mengundang cerita; ya/tidak mematikan obrolan."],
  ],
  5: [
    ["Kamu harus menelepon bengkel yang belum dikenal. Persiapan yang benar?", "Tulis 3 baris: siapa kamu, keperluan, yang kamu butuhkan.", "Telepon saja, nanti juga kepikiran di tengah.", "Hafalkan naskah 2 halaman kata per kata.", "Tanpa wajah, struktur 3 baris adalah peganganmu."],
    ["Petugas menyebut jadwal dan harga lewat telepon. Sebelum menutup, kamu…", "Ulangi nama, angka, dan waktunya untuk konfirmasi.", "Langsung tutup, ingatan pasti cukup.", "Minta maaf karena sudah merepotkan.", "Read-back membunuh sebagian besar salah paham telepon."],
    ["Pesan suaramu sudah direkam 8 kali dan belum terkirim. Yang benar?", "Rekam sekali, dengarkan sekali, kirim. Di bawah 1 menit: sapa, maksud, penutup.", "Rekam terus sampai tanpa satu pun kesalahan.", "Batalkan, kirim teks panjang saja selamanya.", "Sempurna bukan syarat pesan suara; terkirim adalah syaratnya."],
    ["Prospek belum membalas seminggu. Follow-up yang sopan dan efektif?", "Sebut konteks + info/pilihan baru + jalan keluar: “Jadi lanjut minggu ini atau minggu depan?”", "“Gimana, Kak?” setiap hari.", "Tidak usah follow-up, nanti terkesan mengganggu.", "Follow-up bernilai memberi pilihan mudah, bukan tekanan berulang."],
  ],
  6: [
    ["Materimu 5 halaman dan pendengar bingung. Diagnosis pertamanya?", "Belum ada satu ide inti (throughline) yang mengikat semuanya.", "Kurang panjang; tambah 5 halaman lagi.", "Pendengarnya yang kurang pintar.", "Satu kalimat ide inti dulu, baru isi digantungkan padanya."],
    ["Kamu diminta bicara dadakan 1 menit soal topik acak. Kerangka penyelamat?", "PREP: pendapat, alasan, satu contoh, penegasan.", "Biodata lengkap dulu, baru masuk topik.", "Semua yang kamu tahu tentang topik itu, secepatnya.", "PREP membuat bicara dadakan tetap rapi dalam 1 menit."],
    ["Ceritamu terasa datar walau kejadiannya seru. Yang kurang?", "Masalah dan perubahan: tokoh menginginkan sesuatu, terhalang, lalu berubah.", "Detail latar belakang yang lebih panjang di awal.", "Kata sifat yang lebih banyak.", "Tanpa masalah tidak ada cerita; tanpa perubahan tidak ada makna."],
    ["Penutup bicaramu “semoga bermanfaat”. Perbaikan kelas master?", "Satu tindakan kecil konkret hari ini, nada turun, lalu berhenti.", "Ulangi seluruh isi sekali lagi.", "Minta maaf atas segala kekurangan.", "Ajakan konkret dibawa pulang pendengar; “semoga bermanfaat” tidak."],
  ],
  7: [
    ["Atasanmu sibuk dan kamu punya usul. Kalimat pertama yang benar?", "Kesimpulan dulu (BLUF): “Usul saya mulai bulan depan, karena tiga alasan berikut.”", "Latar belakang 5 menit, kesimpulan disimpan di akhir.", "Permintaan maaf karena mengganggu waktunya.", "Orang sibuk menilai kejelasan dalam 30 detik pertama."],
    ["Slide-mu penuh kalimat dan kamu membacanya. Masalahnya?", "Penonton membaca lebih cepat darimu dan berhenti mendengarkan. Satu slide satu pesan.", "Font-nya kurang besar saja.", "Kurang animasi supaya menarik.", "Slide menunjukkan bukti; kamu yang bercerita."],
    ["Kamu menyampaikan data penjualan turun 20%. Penyampaian yang mengubah keputusan?", "Angka → arti → tindakan: “Turun 20%, terutama kota kecil, jadi fokus kita ke sana.”", "Bacakan semua angka di tabel satu per satu.", "Sembunyikan angka buruknya.", "Data tanpa arti dan tindakan hanya jadi laporan, bukan keputusan."],
    ["Presentasimu kelebihan waktu 3 menit. Tindakan profesional?", "Potong isinya, jaga penutup, berhenti tepat waktu.", "Bicara dua kali lebih cepat sampai selesai.", "Lewati penutup dan langsung duduk.", "Tepat waktu tanda menguasai bahan dan menghormati penonton."],
  ],
  8: [
    ["“Ceritakan dirimu.” Jawaban yang meyakinkan?", "Sekarang–dulu–berikutnya dalam 1 menit, dikaitkan ke perusahaan ini.", "Riwayat hidup lengkap sejak sekolah dasar.", "“Saya rajin, jujur, disiplin, pekerja keras.”", "Bukti dan kaitan ke kebutuhan mereka mengalahkan daftar sifat."],
    ["Ditanya pengalaman menangani masalah. Format jawaban terkuat?", "STAR: situasi, tugasmu, tindakanmu, hasilnya — satu cerita nyata.", "Sepuluh kata sifat tentang dirimu.", "Cerita masalah orang lain yang kamu dengar.", "Satu cerita nyata mengalahkan sepuluh klaim."],
    ["Ditanya kelemahanmu. Jawaban yang dipercaya?", "Kelemahan nyata yang sedang diperbaiki + bukti perbaikannya.", "“Saya terlalu perfeksionis.”", "“Saya tidak punya kelemahan.”", "Pewawancara hafal jawaban klise dan tidak memercayainya."],
    ["Akhir wawancara: “Ada pertanyaan?” Tindakan yang menunjukkan keseriusan?", "Tanya target 3 bulan pertama dan langkah berikutnya.", "“Tidak ada, terima kasih.”", "Tanya kapan gaji naik pertama kali.", "Pertanyaan balik menunjukkan kamu membayangkan dirimu bekerja di sana."],
  ],
  9: [
    ["Pembeli menolak hargamu: “Terlalu mahal.” Langkah pertama negosiator terlatih?", "Gali kepentingannya: “Boleh tahu, yang paling Bapak khawatirkan dari harga ini apa?”", "Langsung potong harga besar-besaran.", "Jelaskan panjang lebar kenapa hargamu benar.", "Posisi itu yang dikatakan; kepentingan itu yang dibutuhkan. Tanya kenapa dulu."],
    ["Kamu baru menyebut tawaran angkamu. Selanjutnya?", "Diam. Biarkan dia yang menjawab.", "Segera jelaskan dan tawarkan potongan lagi.", "Minta maaf karena angkanya segitu.", "Diam sesudah angka memberi ruang; bicara lagi berarti menawar melawan diri sendiri."],
    ["Pihak lain mendesak: “Hari ini saja, besok harga naik.” Tindakanmu?", "Beli waktu dengan jujur dan cek BATNA-mu: “Saya cek dulu, sore ini saya kabari.”", "Putuskan sekarang juga karena takut kehilangan.", "Marah karena merasa ditekan.", "Tenggat sering alat tekan. Keputusan panik hampir selalu mahal."],
    ["Kamu mengalah soal ongkos kirim. Cara memberi konsesi yang benar?", "Bersyarat dan bertahap: “Kalau Bapak ambil minggu ini, saya bisa bantu ongkos kirimnya.”", "Beri semua potongan sekaligus supaya cepat selesai.", "Mengalah tanpa meminta apa pun kembali.", "Konsesi bersyarat menjaga nilai dan menggerakkan pihak lain ikut mengalah."],
  ],
  10: [
    ["Pembeli bilang “mahal”. Makna yang paling sering dan tindakanmu?", "Sering berarti belum lihat nilainya — gali: “Dibanding yang mana, Kak?”", "Artinya tidak tertarik sama sekali; tinggalkan.", "Artinya harus langsung diskon setengah harga.", "Keberatan tanda tertarik. Digali maksudnya, bukan dilawan atau dituruti membabi buta."],
    ["Kamu menjelaskan produk 10 menit tanpa bertanya. Yang salah?", "Sales terpercaya bertanya (SPIN) lebih banyak daripada bicara.", "Kurang cepat bicaranya.", "Fiturnya belum semua disebutkan.", "Pembeli yang merasa dipahami membuka diri; SPIN menggali keadaan–masalah–dampak–nilai."],
    ["Fitur: baterai 5.000 mAh. Kalimat manfaatnya?", "“Jadi Bapak cukup cas sekali sehari, tidak kehabisan di jalan.”", "“Baterainya lima ribu miliampere-hour, Kak.”", "“Pokoknya ini yang paling bagus.”", "Setiap fitur dijawab “jadi untuk saya apa?”."],
    ["Pembeli sudah setuju kebutuhannya terpenuhi tapi belum memutuskan. Closing yang sopan?", "Rangkum kesepakatan, beri dua pilihan langkah berikutnya, lalu diam.", "Tunggu saja, nanti dia memutuskan sendiri entah kapan.", "Tekan dengan “hari ini terakhir” walau tidak benar.", "Meminta keputusan dengan dua pilihan itu jelas dan sopan; memaksa dan berbohong tidak."],
  ],
  11: [
    ["Pengunjung showroom terlihat serius. Sebelum menawarkan mobil, kamu…", "Kualifikasi BANT seperti ngobrol: anggaran, pengambil keputusan, kebutuhan, waktu.", "Langsung sebut harga dan diskon terbesar.", "Ikuti dia berkeliling tanpa bicara.", "Kualifikasi menghemat waktu dua pihak dan menemukan motif beli dominan."],
    ["Targetmu 10 mobil sebulan. Pernyataan yang jujur dan berguna?", "Itu sistem pipeline: cukup prospek, test drive, dan follow-up rapi — hasil bergantung merek, kota, harga, stok.", "Pasti tercapai kalau bakat bicaramu cukup besar.", "Cukup menunggu pembeli datang sendiri ke showroom.", "Pipeline math: penutupan adalah ujung corong aktivitas. Yang dikuasai aktivitasnya, bukan jaminannya."],
    ["Pembeli ragu soal kredit. Penjelasan yang membangun kepercayaan?", "DP, cicilan, tenor, dan total dijelaskan sederhana dalam dua pilihan untuk dibandingkan.", "Sebut cicilan bulanannya saja, totalnya disembunyikan.", "“Pokoknya ringan, Pak, tanda tangan saja dulu.”", "Transparansi angka besar adalah kepercayaan; sekali ketahuan menyembunyikan, selesai."],
    ["Pembeli bilang “pikir-pikir dulu, tanya istri”. Tindakan terlatih?", "Gali ganjalannya dan libatkan pengambil keputusan: “Bagian mana yang masih mengganjal? Kita undang Ibu test drive bareng?”", "Biarkan pergi tanpa catatan dan janji kabar.", "Tekan: “Kalau pulang, promonya hangus.”", "Keberatan digali, pengambil keputusan dilibatkan, follow-up dicatat — bukan ditekan."],
  ],
  12: [
    ["Besok kamu pidato 7 menit. Persiapan malam ini yang paling menentukan?", "Latih pembuka dan penutup sampai hafal alurnya, kartu poin untuk isi, tidur cukup.", "Hafalkan seluruh naskah kata per kata sampai tengah malam.", "Tambah materi baru supaya lebih berbobot.", "Pembuka lancar memberi percaya diri; hafalan kata per kata rapuh."],
    ["Mikrofon mati di tengah pidato. Reaksi kelas panggung?", "Tenang, lanjutkan dengan suara sendiri/kartu poin, selipkan kalimat ringan.", "Berhenti total sampai alat beres.", "Minta maaf berulang-ulang ke penonton.", "Penonton memaafkan gangguan, bukan kepanikan."],
    ["Sebagai MC, acara molor 20 menit. Tugas utamamu?", "Jaga suasana dan waktu: persingkat jembatan, kenalkan pengisi berikutnya, kejar ketepatan.", "Isi waktu dengan cerita pribadimu yang panjang.", "Biarkan saja, bukan urusan MC.", "MC mengatur, bukan membintangi."],
    ["Penontonmu 100 orang. Penyesuaian bicara yang benar?", "Kalimat lebih sederhana, tempo pelan, jeda berani, tatap orang paling belakang.", "Kalimat lebih panjang dan tempo lebih cepat.", "Berteriak supaya semua dengar.", "Ruangan besar butuh kejelasan dan jeda, bukan teriakan."],
  ],
  13: [
    ["Pertanyaan sulit datang dan kamu tidak tahu jawabannya. Jawaban master?", "“Yang saya tahu pasti… sisanya saya carikan dan saya kabari.”", "Mengarang jawaban yang terdengar meyakinkan.", "Serang penanyanya supaya dia diam.", "Mengakui batas itu jujur dan dipercaya; mengarang menghancurkan kepercayaan."],
    ["Pertanyaan menjebak bernada tuduhan. Pola bridging yang benar?", "Dengar sampai selesai, ulangi intinya, jawab faktanya singkat, kembali ke pesan inti.", "Potong di tengah dan bantah emosinya.", "Jawab semua tuduhan satu per satu selama 10 menit.", "Pisahkan fakta dari tuduhan; tenang pada substansi."],
    ["Kamu lupa materi di tengah keynote. Cara pulih yang menunjukkan kelas?", "Jeda, minum air, ulangi kalimat terakhir, lihat kartu poin, lanjut.", "Minta maaf dan turun panggung.", "Bicara acak sampai ingat lagi.", "Penonton hanya melihat jeda singkat; kepanikanlah yang terlihat besar."],
    ["Bukti tertinggi bahwa kamu menguasai komunikasi?", "Mengajari orang lain berani bicara, dan terus tampil serta berlatih.", "Tidak pernah grogi lagi seumur hidup.", "Meniru persis gaya pembicara terkenal.", "Master bukan yang tidak grogi, tapi yang tetap tampil dan membantu orang lain berani."],
  ],
};

export function kuisSkenario(chapterId: number, day: number, chapterFrom: number): { q: string; options: string[]; correct: number; why: string } {
  const list = KUIS_SKENARIO[chapterId] ?? KUIS_SKENARIO[1]!;
  const [q, benar, salah1, salah2, why] = list[Math.abs(day - chapterFrom) % list.length]!;
  const pool = [benar, salah1, salah2];
  const shift = day % 3;
  const options = pool.map((_, i) => pool[(i + shift) % 3]!);
  return { q, options, correct: options.indexOf(benar), why: `Pembahasan: ${why}` };
}
