// Bank soal UJIAN transfer: situasi BARU yang belum tampil di
// pelajaran, 4 soal per mata kuliah. Kuis pelajaran (pendalaman.ts)
// boleh tetap; ujian tidak memakai soal yang sama, jadi jawaban
// tidak bocor lewat pembahasan pelajaran. Pembahasan hanya tampil
// sesudah menjawab. Tanpa suara, seperti kuis biasa.
// Dimuat malas bersama layar ujian.

type Skenario = [string, string, string, string, string]; // soal, benar, salah, salah, pembahasan

export const SOAL_TRANSFER: Record<number, Skenario[]> = {
  1: [
    ["Di kos, tetangga kamar mengetuk dan bertanya apakah kamu punya charger. Jantungmu berdegup. Langkah terlatih?", "Napas hembusan panjang sekali, lalu jawab singkat dan jelas.", "Pura-pura tidak dengar sampai dia pergi.", "Jawab sangat cepat sambil menutup pintu.", "Gangguan grogi diturunkan dulu lewat napas, lalu pesan singkat yang jelas."],
    ["Kamu merekam suara dan di tengah kalimat lupa kata. Rekaman masih berjalan. Yang paling baik?", "Diam 2 detik, lanjutkan dengan kata lain yang sederhana.", "Hentikan rekaman dan hapus, mulai dari nol terus.", "Isi dengan “eee” panjang sampai ingat.", "Jeda dan kata sederhana menjaga bicara tetap selesai; selesai adalah buktinya."],
    ["Teman bilang suaramu di rekaman “kok beda”. Kesimpulan yang benar?", "Wajar: aku mendengar lewat tulang, dia lewat udara. Yang penting jelas dan selesai.", "Suaraku rusak, berhenti latihan saja.", "Aku harus meniru suara penyiar dulu.", "Persepsi diri bukan fakta kualitas; kejelasan dan selesai yang dinilai."],
    ["Kamu mau latihan 1 menit tapi merasa belum berani sama sekali. Anak tangga yang tepat?", "Baca keras-keras sendiri di kamar 1 menit, tanpa penonton.", "Langsung pidato di depan 20 orang supaya cepat berani.", "Menunggu berani dulu berbulan-bulan.", "Paparan bertahap: langkah kecil yang aman, diulang sampai biasa."],
  ],
  2: [
    ["Kakakmu bercerita dia gagal ujian. Tanggapan mendengar empatik?", "“Jadi kamu sudah belajar keras tapi hasilnya belum sesuai. Pasti kecewa ya.”", "“Ah, aku dulu lebih parah.” lalu cerita panjang tentang dirimu.", "“Makanya belajar yang benar.”", "Parafrase isi dan rasa sebelum pendapat."],
    ["Kamu mau latihan cerita 1 menit, tapi temanmu sibuk hari ini. Anak tangga setara yang tetap melatih?", "Kirim pesan suara 1 menit ke dia, atau rekam dan dengarkan sendiri dulu.", "Langsung ngobrol ke orang asing di jalan.", "Batalkan latihan minggu ini.", "Pesan suara dan rekaman adalah jembatan yang sah menuju pendengar nyata."],
    ["Obrolan dengan keluarga mati setelah “hari ini gimana?” — “biasa saja.” Perbaikan berikutnya?", "Pertanyaan terbuka: “Bagian paling capek hari ini apa? Gimana ceritanya?”", "Pertanyaan ya/tidak beruntun lebih cepat.", "Diam dan main HP.", "Pertanyaan terbuka mengundang cerita."],
    ["Kamu harus pulang di tengah obrolan seru dengan teman lama. Penutup yang baik?", "“Senang banget ketemu. Aku duluan ya, ditunggu di rumah. Kapan-kapan lanjut lagi.”", "Kabur saat dia ke toilet.", "“Sudah ya.” lalu langsung berbalik.", "Rangkum senangnya, alasan pergi, harapan bertemu lagi."],
  ],
  3: [
    ["Di fotokopi langganan, kamu mau mencetak 10 lembar dan menjilidnya. Kalimat spesifik yang menyelesaikan?", "“Permisi Kak, cetak 10 lembar ini, lalu dijilid biasa ya. Berapa totalnya?”", "“Anu Kak, ini… bisa?” sambil menyodorkan kertas.", "Berdiri diam berharap kakaknya paham.", "Apa, berapa, dan pertanyaan harga dalam satu kalimat spesifik."],
    ["Harga yang disebut penjual beda dari yang kamu kira: “Lima belas ribu.” Kamu hanya bawa sepuluh ribu. Tindakan terlatih?", "“Oh, lima belas ya. Yang sepuluh ribu ada, Bu?” atau pamit sopan dan kembali nanti.", "Membeku, lalu pergi tanpa bilang apa-apa.", "Marah karena harganya tidak sesuai harapanmu.", "Perubahan kecil dijawab rencana cadangan: alternatif atau pamit sopan."],
    ["Penjual menyebut total “tiga puluh tujuh ribu” dan kamu kurang dengar. Yang benar?", "Konfirmasi: “Tiga puluh tujuh ribu, betul, Bu?”", "Bayar saja berapa pun, malu bertanya.", "Tebak sendiri dan berharap benar.", "Parafrase/konfirmasi angka adalah mendengar yang aktif."],
    ["Antrean panjang dan orang di belakangmu terlihat buru-buru. Giliranmu tiba. Yang membantu?", "Maju, sapa, ucapkan pesananmu sekali jalan dengan tenang.", "Minta maaf berkali-kali dan biarkan semua orang mendahului.", "Bicara secepat mungkin sampai pesananmu tidak jelas.", "Norma antre: giliranmu adalah hakmu; tenang dan jelas menghormati semua."],
  ],
  4: [
    ["Di terminal, kamu tidak tahu bus ke kota tujuan berhenti di mana. Bertanya yang benar?", "“Permisi Pak, bus ke kota X berhenti di sebelah mana, ya?” lalu ulangi intinya.", "Ikuti kerumunan saja, semoga benar.", "Tanya sambil berjalan menjauh.", "Permisi, satu pertanyaan jelas, dengarkan, ulangi inti, terima kasih."],
    ["Di ruang tunggu klinik, orang sebelahmu terlihat bosan. Pembuka obrolan teraman?", "“Antreannya lama juga ya hari ini. Sudah dari jam berapa, Kak?”", "“Sakit apa, Kak? Parah ya?”", "“Gaji Kakak berapa?”", "Pengamatan bersama aman; pertanyaan pribadi bukan pembuka."],
    ["Paketmu datang rusak. Komplain yang didengar petugas?", "“Paket ini penyok dan isinya pecah, jadi tidak bisa saya pakai. Boleh dibantu proses klaimnya?”", "“Kalian ini gimana sih, selalu rusak!”", "Diam dan menanggung sendiri.", "Fakta, dampak, permintaan jelas, nada tenang."],
    ["Kamu butuh orang menjaga motor sebentar saat masuk toko. Permintaan yang mudah dikabulkan?", "“Boleh minta tolong jagakan motor saya lima menit? Saya ambil barang di dalam.”", "“Tolongin dong…” tanpa penjelasan.", "Tinggalkan saja, berharap aman.", "Spesifik apa dan berapa lama membuat orang mudah membantu."],
  ],
  5: [
    ["Kamu harus menelepon klinik untuk daftar periksa. Persiapan yang benar?", "Tulis 3 baris: nama, keperluan, waktu yang diinginkan; lalu telepon.", "Telepon saja, nanti kepikiran di tengah.", "Minta orang lain menelepon selamanya.", "Tanpa wajah, struktur 3 baris adalah pegangan."],
    ["Petugas bilang jadwalmu “Kamis jam sepuluh, bawa KTP”. Sebelum menutup telepon?", "“Kamis jam sepuluh, bawa KTP. Dengan Ibu siapa saya bicara? Terima kasih.”", "Langsung tutup, ingatan pasti cukup.", "Minta maaf karena merepotkan.", "Read-back waktu dan syarat, catat nama petugas."],
    ["Pesan suara untuk teman soal janji besok sudah kamu rekam 6 kali. Yang terlatih?", "Rekam sekali di bawah 1 menit, dengarkan sekali, kirim.", "Rekam terus sampai tanpa kesalahan sama sekali.", "Batalkan janji lewat teks panjang.", "Sempurna bukan syarat pesan suara; terkirim syaratnya."],
    ["Calon pembeli belum membalas dua hari. Follow-up yang sopan?", "“Halo Kak, kemarin Kakak tanya stoknya — sudah saya cek, masih ada. Lanjut minggu ini atau minggu depan?”", "“Gimana Kak???” setiap jam.", "Tidak usah follow-up, pasti mengganggu.", "Konteks, info baru, pilihan mudah, jalan keluar."],
  ],
  6: [
    ["Kamu diminta bicara 2 menit soal “kenapa menabung itu penting” tanpa persiapan. Kerangka penyelamat?", "Pendapat, alasan, satu contoh nyata, penegasan.", "Biodata lengkap dulu baru masuk topik.", "Semua yang kamu tahu, secepatnya.", "PREP membuat bicara dadakan tetap rapi."],
    ["Ceritamu tentang pindah kota terasa datar. Yang kurang?", "Masalah dan perubahan: apa yang sulit, apa yang kamu lakukan, apa yang berubah.", "Detail nama jalan yang lebih banyak.", "Kata sifat yang lebih heboh.", "Tanpa masalah tidak ada cerita; tanpa perubahan tidak ada makna."],
    ["Pembuka bicaramu: “Maaf, saya tidak pandai bicara, nama saya…” Perbaikan kelas master?", "Mulai dari kait: pertanyaan atau kalimat yang membuat pendengar ingin tahu lanjutannya.", "Minta maaf lebih panjang supaya dimaklumi.", "Baca seluruh biodata dengan cepat.", "10 detik pertama menentukan perhatian."],
    ["Penutupmu “sekian dan terima kasih”. Yang dibawa pulang pendengar?", "Satu tindakan kecil konkret hari ini, nada turun, lalu berhenti.", "Ulangi seluruh isi sekali lagi.", "Minta maaf atas kekurangan.", "Ajakan konkret diingat; formalitas tidak."],
  ],
  7: [
    ["Rapat 15 menit, kamu punya usul mengubah jadwal piket. Kalimat pertama?", "“Usul saya piket digeser ke pagi, karena tiga alasan berikut.”", "Cerita sejarah piket 10 menit, usul di akhir.", "“Maaf mengganggu, saya cuma mau bilang…”", "BLUF: kesimpulan dulu, bukti menyusul."],
    ["Slide presentasimu berisi 12 baris kalimat dan kamu membacanya. Masalahnya?", "Penonton membaca lebih cepat dan berhenti mendengar; satu slide satu pesan.", "Font kurang besar saja.", "Kurang animasi.", "Slide menunjukkan bukti; kamu yang bercerita."],
    ["Data: penjualan turun 15%, terutama di satu kota. Penyampaian yang mengubah keputusan?", "“Turun 15%, terutama kota A, jadi fokus perbaikan kita ke kota A minggu ini.”", "Bacakan semua angka tabel satu per satu.", "Sembunyikan angka turunnya.", "Angka, arti, tindakan."],
    ["Presentasi 5 menit, di menit ke-4 kamu masih di poin kedua. Tindakan profesional?", "Ringkas poin ketiga jadi satu kalimat, jaga penutup, berhenti tepat waktu.", "Bicara dua kali lebih cepat.", "Lewati penutup dan langsung duduk.", "Kelebihan waktu dipotong isinya, bukan dipercepat."],
  ],
};

SOAL_TRANSFER[8] = [
  ["Pewawancara: “Kenapa kami harus menerima kamu?” Jawaban terkuat?", "Kaitkan bukti pengalamanmu ke kebutuhan mereka: satu cerita STAR singkat.", "“Karena saya rajin, jujur, disiplin.” tanpa bukti.", "“Karena saya butuh pekerjaan ini.”", "Bukti yang nyambung ke kebutuhan perusahaan mengalahkan daftar sifat."],
  ["Ditanya pengalaman menangani pelanggan marah, padahal pengalamanmu sedikit. Yang jujur dan kuat?", "Satu cerita nyata kecil dengan STAR, walau bukan di perusahaan besar.", "Mengarang pengalaman di perusahaan terkenal.", "“Saya tidak pernah menghadapi masalah.”", "Cerita nyata kecil mengalahkan karangan besar."],
  ["Ditanya kelemahan, kamu memang grogi bicara. Jawaban yang dipercaya?", "“Dulu saya grogi bicara; saya latihan tiap hari dan sekarang berani presentasi kecil.”", "“Saya terlalu perfeksionis.”", "“Saya tidak punya kelemahan.”", "Kelemahan nyata + bukti perbaikan."],
  ["Akhir wawancara ditanya soal gaji harapan. Sikap yang benar?", "Sebut kisaran pasar dengan tenang, kaitkan dengan tanggung jawab posisi.", "Minta maaf dulu baru menyebut angka sekecilnya.", "“Terserah perusahaan saja, berapa pun.”", "Tenang menyebut kisaran adalah profesional, bukan lancang."],
];
SOAL_TRANSFER[9] = [
  ["Penjual bertahan di harga tinggi untuk motor bekas. Langkah pertama negosiator terlatih?", "Gali kepentingannya: “Yang paling Bapak jaga dari harga ini apa, Pak?”", "Langsung tawar setengah harga.", "Pergi sambil marah.", "Kepentingan di balik posisi digali sebelum menawar."],
  ["Kamu menyebut tawaranmu, lalu penjual diam lama. Yang benar?", "Ikut diam dengan tenang; biarkan dia menjawab.", "Segera naikkan tawaranmu sendiri.", "Jelaskan panjang lebar kenapa tawaranmu benar.", "Diam sesudah angka memberi ruang; bicara lagi menawar melawan diri sendiri."],
  ["Pihak lain mendesak tanda tangan hari ini juga. Tindakanmu?", "Beli waktu jujur dan cek pilihan lainmu (BATNA): “Saya cek dulu, sore ini saya kabari.”", "Tanda tangan karena takut kehilangan.", "Marah karena ditekan.", "Tenggat sering alat tekan; keputusan panik mahal."],
  ["Kamu mengalah soal biaya kirim. Cara memberi konsesi yang benar?", "Bersyarat: “Kalau Bapak ambil minggu ini, biaya kirim saya bantu.”", "Beri semua potongan sekaligus.", "Mengalah tanpa meminta apa pun.", "Konsesi bertahap dan bersyarat menjaga nilai."],
];
SOAL_TRANSFER[10] = [
  ["Pembeli bilang produkmu “mahal” sambil tetap memegangnya. Makna dan tindakanmu?", "Sering berarti belum lihat nilainya; gali: “Dibanding yang mana, Kak?”", "Artinya tidak tertarik; tinggalkan.", "Langsung diskon setengah harga.", "Keberatan tanda tertarik; digali, bukan dilawan."],
  ["Kamu sudah bicara fitur 10 menit, pembeli diam. Yang salah?", "Terlalu banyak bicara, terlalu sedikit bertanya menggali kebutuhan.", "Bicara kurang cepat.", "Fitur belum semua disebut.", "SPIN: bertanya lebih banyak daripada bicara."],
  ["Fitur: garansi 2 tahun. Kalimat manfaatnya?", "“Jadi kalau ada kerusakan dua tahun ini, Kakak tidak keluar biaya servis.”", "“Garansinya dua tahun, Kak.” saja.", "“Pokoknya ini paling bagus.”", "Fitur dijawab “jadi untuk saya apa?”."],
  ["Pembeli setuju kebutuhannya terpenuhi tapi ragu memutuskan. Closing sopan?", "Rangkum kesepakatan, beri dua pilihan langkah berikutnya, lalu diam.", "Tunggu entah sampai kapan.", "“Hari ini terakhir!” padahal tidak benar.", "Meminta keputusan jelas itu sopan; memaksa dan berbohong tidak."],
];
SOAL_TRANSFER[11] = [
  ["Pengunjung showroom membawa keluarga dan bertanya soal bagasi. Sebelum menawarkan tipe, kamu…", "Kualifikasi seperti ngobrol: kebutuhan keluarga, anggaran, waktu, siapa ikut memutuskan.", "Langsung sebut diskon terbesar.", "Ikuti berkeliling tanpa bicara.", "Kualifikasi BANT + motif beli dominan dulu."],
  ["Target 10 mobil sebulan terasa jauh. Pernyataan jujur dan berguna?", "Itu sistem pipeline: cukup prospek, test drive, follow-up rapi; hasil bergantung merek, kota, harga, stok.", "Pasti tercapai kalau bakat bicara cukup besar.", "Cukup menunggu pembeli datang sendiri.", "Penutupan adalah ujung corong aktivitas; yang dikuasai aktivitasnya."],
  ["Pembeli ragu kredit karena takut totalnya besar. Penjelasan membangun kepercayaan?", "DP, cicilan, tenor, total dijelaskan sederhana dalam dua pilihan.", "Sebut cicilan saja, total disembunyikan.", "“Pokoknya ringan, tanda tangan dulu.”", "Transparansi angka besar adalah kepercayaan."],
  ["Pembeli bilang “tanya istri dulu” setelah test drive. Tindakan terlatih?", "Gali ganjalannya dan undang istri test drive bareng; catat janji follow-up.", "Biarkan pergi tanpa catatan.", "“Kalau pulang promonya hangus.”", "Pengambil keputusan dilibatkan, follow-up dicatat, bukan ditekan."],
];
SOAL_TRANSFER[12] = [
  ["Besok kamu jadi MC acara kampung. Persiapan paling menentukan malam ini?", "Latih pembuka dan penutup sampai hafal alurnya, kartu poin untuk isi, tidur cukup.", "Hafalkan seluruh naskah kata per kata sampai tengah malam.", "Tambah materi baru supaya berbobot.", "Pembuka lancar memberi percaya diri; hafalan kata per kata rapuh."],
  ["Mikrofon berdengung keras di tengah sambutan. Reaksi kelas panggung?", "Tenang, jauhkan mikrofon sedikit, lanjutkan; selipkan kalimat ringan bila perlu.", "Berhenti total dan minta maaf berulang-ulang.", "Berteriak mengalahkan dengung.", "Penonton memaafkan gangguan, bukan kepanikan."],
  ["Acara molor 20 menit dan kamu MC-nya. Tugas utamamu?", "Jaga suasana dan waktu: persingkat jembatan, kejar ketepatan.", "Isi waktu dengan cerita pribadimu yang panjang.", "Biarkan saja, bukan urusan MC.", "MC mengatur, bukan membintangi."],
  ["Penontonmu 100 orang di lapangan. Penyesuaian bicara yang benar?", "Kalimat sederhana, tempo pelan, jeda berani, tatap orang paling belakang.", "Kalimat panjang dan tempo cepat.", "Berteriak supaya semua dengar.", "Ruangan besar butuh kejelasan dan jeda."],
];
SOAL_TRANSFER[13] = [
  ["Penanya menuduh: “Anda cuma jualan omong kosong, kan?” Pola bridging yang benar?", "Dengar sampai selesai, ulangi intinya, jawab faktanya singkat, kembali ke pesan inti.", "Potong dan serang penanyanya.", "Jawab semua tuduhan 10 menit.", "Pisahkan fakta dari tuduhan; tenang pada substansi."],
  ["Ditanya data yang kamu tidak tahu di depan penonton. Jawaban master?", "“Yang saya tahu pasti… sisanya saya carikan dan saya kabari.”", "Mengarang angka yang terdengar meyakinkan.", "Mengalihkan dengan lelucon terus-menerus.", "Mengakui batas itu jujur dan dipercaya."],
  ["Di tengah keynote kamu lupa poin berikutnya. Cara pulih yang menunjukkan kelas?", "Jeda, minum air, ulangi kalimat terakhir, lihat kartu poin, lanjut.", "Minta maaf dan turun panggung.", "Bicara acak sampai ingat.", "Penonton hanya melihat jeda singkat."],
  ["Bukti tertinggi penguasaan komunikasi menurut kurikulum ini?", "Mengajari orang lain berani bicara dan terus tampil serta berlatih.", "Tidak pernah grogi lagi seumur hidup.", "Meniru persis gaya pembicara terkenal.", "Master bukan yang tidak grogi, tapi yang tetap tampil dan membantu orang lain."],
];

export interface SoalUjianTransfer {
  q: string;
  options: string[];
  correct: number;
  why: string;
  mkKode: string;
  mkTitle: string;
}

/** 4 soal transfer baru per mata kuliah semester itu. */
export function soalTransferUjian(
  mataKuliah: { id: number; kode: string; title: string }[],
): SoalUjianTransfer[] {
  const soal: SoalUjianTransfer[] = [];
  for (const mk of mataKuliah) {
    const list = SOAL_TRANSFER[mk.id] ?? [];
    list.forEach(([q, benar, salah1, salah2, why], i) => {
      const pool = [benar, salah1, salah2];
      const shift = (mk.id + i) % 3;
      const options = pool.map((_, j) => pool[(j + shift) % 3]!);
      soal.push({
        q,
        options,
        correct: options.indexOf(benar),
        why: `Pembahasan: ${why}`,
        mkKode: mk.kode,
        mkTitle: mk.title,
      });
    });
  }
  return soal;
}
