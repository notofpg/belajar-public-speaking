# Belajar Public Speaking — Kuliah Public Speaking & Ilmu Komunikasi

Belajar Public Speaking adalah aplikasi belajar **public speaking dari nol sampai bisa**, dibuat
khusus untuk orang introvert yang grogi tampil di depan orang. Bentuknya
kuliah: **8 semester, 13 mata kuliah, 100 pertemuan**, dari berani beli
kuota di warung sampai jualan mobil dan pidato panggung.

## Isi aplikasi

- **Peta Kuliah** dari bawah ke atas (Semester 1 di bawah, Wisuda di
  atas), satu tombol utama **Lanjut Pertemuan**, ujian tiap ganti
  semester (lulus skor 70+ membuka semester berikutnya, tanpa hukuman).
- Menu sederhana: **Belajar / Materi / Latihan / Guru AI / Profil**.
- **Perpustakaan: 88 bacaan lama** untuk pendalaman bebas (Tandai
  Selesai hanya catatan bacaan — **tanpa XP, tanpa bintang**), plus
  video teknik dan bacaan pilihan.
- **Menu Latihan terpisah dari soal**: rekam suara/video berkali-kali,
  tema acak, riwayat privat di IndexedDB perangkat (rekaman, tanggal,
  topik, durasi, transkrip/kata pengisi, status dinilai AI/belum),
  bisa dihapus. Penilaian AI opsional; bila gagal, rekaman tetap
  tersimpan berstatus belum dinilai AI.
- **Kejujuran progres**: belajar tidak dikunci, yang dikunci hanya
  klaim. *Dipelajari* terpisah dari *Berani Bicara* (mengaku mencoba).
  Bintang hanya dari bukti — paham (kuis benar, maks 100), bersuara
  (rekaman jeda per mata kuliah, maks 13), transfer (misi nyata +
  refleksi, maks 12). XP dihitung ulang dari bukti unik, jadi
  pengulangan, catatan manual, bacaan Perpustakaan, dan evaluasi
  berulang tidak menggandakan XP. Melewati semua 100 pertemuan =
  220 XP, 0 bintang, tanpa IPK, tanpa Wisuda. Transkrip/IPK dan
  Wisuda hanya dari performa yang dinilai (ujian + bukti paham +
  rekaman + transfer + rekaman dinilai AI).
- **Guru AI** sebagai guru public speaking yang tahu posisi kuliah dan
  progresmu.
- **API key cukup ditempel**: Belajar Public Speaking mendeteksi sendiri providernya —
  Gemini (`AQ.` atau `AIza`), OpenAI (`sk-`), Claude (`sk-ant-`), Groq
  (`gsk_`), OpenRouter (`sk-or-`). Tidak perlu isi nama atau pilih provider.
  Boleh simpan banyak key sebagai cadangan. Key dites dulu; key yang gagal
  tidak disimpan. Tanpa key, semua menu tetap jalan; Guru AI dan evaluasi AI memakai key milikmu.

## Satu sumber file

Perilaku website ini diselaraskan dengan aplikasi Belajar Public Speaking
di Muse: model bukti yang sama (`client/src/bukti.ts`, diuji
`npm run test:bukti`), menu Latihan terpisah, dan cangkang ringan satu
jalur (menu dimuat malas, grafik SVG ringan, gambar karakter/thumbnail
sebagai file statis yang digenerate saat build dari `scripts/`).
Yang berbeda hanya lapisan penyimpanan: di website data hidup di
browser pengguna sendiri (`client/src/api.ts`, localStorage + IndexedDB
riwayat Latihan, per Chrome).

## PWA

Belajar Public Speaking adalah PWA: bisa di-install dari Chrome (menu ⋮ → *Install aplikasi*),
punya ikon sendiri, tampil full screen, dan bisa dibuka offline setelah
kunjungan pertama. Kamera/mikrofon dan install membutuhkan HTTPS.

## Data dan keamanan API key

Tidak ada server dan tidak ada akun. Progres, jurnal, dan API key tersimpan
hanya di browser perangkat pengguna (`localStorage`); tidak sinkron antar
perangkat. Key dikirim hanya lewat header ke providernya — tidak pernah di
URL, log, atau repository ini. Untuk website publik berskala besar, proxy
server tetap lebih aman daripada key di browser.

## Menjalankan lokal

```bash
npm ci
npm run dev        # pengembangan
npm run typecheck  # periksa TypeScript
npm run build      # build produksi ke dist/ (ikon + gambar dibuat otomatis)
npm run test:bukti # uji model bukti (skip 100 = 220 XP, 0 bintang, tanpa Wisuda)
npm run preview    # pratinjau hasil build
```

## Deploy ke Vercel

1. Di Vercel, **Add New → Project**, import repository `notofpg/belajar-public-speaking`.
2. Framework **Vite**, build command `npm run build`, output `dist`
   (sudah diatur di `vercel.json`).
3. Deploy, lalu buka alamat HTTPS-nya di Chrome HP dan install Belajar Public Speaking.

## Paket unduhan dari GitHub

- Workflow **CI Belajar Public Speaking** (`.github/workflows/ci.yml`) membangun aplikasi dan
  mengunggah artefak `belajar-public-speaking-build` berisi `belajar-public-speaking-dist.zip` (berlaku 30 hari)
  di tab **Actions**.
- Workflow **Release Belajar Public Speaking** berjalan saat tag versi (mis. `v1.0.0`)
  diterbitkan dan melampirkan `belajar-public-speaking-dist.zip` ke GitHub Release.
- Zip itu paket hasil build website, bukan APK Android.

## Lisensi

Belum dipilih; repository ini private.
