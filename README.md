# Belajar Public Speaking — Gunung Belajar Public Speaking

Belajar Public Speaking adalah aplikasi belajar **public speaking dari nol sampai bisa**, dibuat
khusus untuk orang introvert yang grogi tampil di depan orang. Versi ini
adalah **Gunung Belajar Public Speaking**: perjalanan naik gunung dari kaki sampai puncak.

## Isi aplikasi

- **100 level dalam 10 bab**, digambar dari bawah ke atas: Level 1 di kaki
  gunung, Level 100 di puncak. Satu tombol besar **LANJUT NAIK** selalu
  menunjukkan langkah berikutnya.
- Menu sederhana: **Belajar / Materi / Latihan / Guru AI / Profil**.
- **88 materi dalam 11 tahap** (penjelasan, contoh skrip yang bisa
  ditiru, dan praktik tiap materi), plus video dan bacaan pilihan.
- **Bank 120 topik latihan dalam 10 kategori** dengan target durasi
  bertahap (30 detik sampai 5 menit), contoh pembuka, panduan isi,
  dan topik berganti-ganti tidak berulang.
- **Sesi Latihan** yang jelas: pilih kategori dan topik, cek napas/postur/
  pembuka, rekam suara/video, transkrip
  otomatis bila browser mendukung, hitung kata pengisi, nilai diri, jurnal.
- **Guru AI** sebagai guru public speaking yang tahu level dan progresmu.
- **API key cukup ditempel**: Belajar Public Speaking mendeteksi sendiri providernya —
  Gemini (`AQ.` atau `AIza`), OpenAI (`sk-`), Claude (`sk-ant-`), Groq
  (`gsk_`), OpenRouter (`sk-or-`). Tidak perlu isi nama atau pilih provider.
  Boleh simpan banyak key sebagai cadangan. Key dites dulu; key yang gagal
  tidak disimpan. Tanpa key, semua menu tetap jalan; Guru AI dan evaluasi AI memakai key milikmu.

## Satu sumber file

Tampilan website ini disalin persis dari aplikasi Belajar Public Speaking di
Muse (`client/src/` identik byte-per-byte). Yang berbeda hanya lapisan
penyimpanan: di Muse data hidup di server Space, di website data hidup di
browser pengguna sendiri (`client/src/api.ts`, localStorage + IndexedDB,
per Chrome). Setiap perubahan UI dilakukan sekali di sumber yang sama.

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
npm run build      # build produksi ke dist/ (ikon PWA dibuat otomatis)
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
