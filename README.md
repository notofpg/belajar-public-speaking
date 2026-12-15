# Bicara

Bicara adalah aplikasi belajar **public speaking dari nol sampai bisa**, dibuat
khusus untuk orang introvert yang grogi atau cemas saat harus bicara di depan
orang lain.

Belajarnya dibuat seperti main game yang simpel: satu langkah kecil setiap
hari, ada level, XP, bintang, hari beruntun, dan maskot Bibo yang menemani.
Tujuannya bukan mengejar poin, tapi benar-benar berani tampil sedikit demi
sedikit.

Repository ini adalah **versi website mandiri (standalone)** Bicara: bisa
di-install dan dijalankan sendiri di luar Muse, di-deploy ke Vercel/Netlify/
GitHub Pages, dan di-install di HP sebagai **PWA** dari Chrome.

## Untuk siapa?

- Pemula yang belum pernah atau jarang tampil di depan umum.
- Orang introvert yang merasa grogi, takut dinilai, atau pikirannya kosong
  saat harus bicara.
- Siapa pun yang ingin latihan bicara pelan-pelan, mulai dari yang paling
  ringan, tanpa langsung disuruh tampil di depan banyak orang.

## Fitur utama

Ada lima menu utama di bawah layar: **Belajar, Video, Latihan, Profil,
Pengaturan**.

- **Belajar** — peta level 28 hari (4 minggu) dengan satu tombol besar
  Mulai/Lanjut, materi 19 pelajaran dalam 6 tahap, dan rencana harian.
  Materi dan rencana dibuka dari tombol berlabel di menu ini.
- **Video** — video tutorial public speaking yang dikelompokkan per minggu,
  lengkap dengan tugas praktiknya.
- **Latihan** — latihan bicara dengan rekam video, rekam suara saja, atau
  catat tanpa rekaman. Ada pemanasan napas, pilihan topik, penilaian diri,
  transkrip, dan evaluasi AI. Dari menu ini juga bisa membuka **Ngobrol AI**,
  sesi ngobrol dengan pelatih bicara.
- **Profil** — progres dan piala (XP, hari beruntun, bintang, lencana),
  penilaian awal rasa grogi, tangga "Berani Bertahap", bantuan saat grogi
  (termasuk latihan pernapasan), penyusun naskah, daftar cek sebelum tampil,
  dan misi tampil nyata di dunia nyata.
- **Pengaturan** — profil, pasang PWA di HP, pengaturan AI (API key kamu),
  reset progres dengan konfirmasi, dan laporan cara jadi website/aplikasi.

## Teknologi

Sengaja sederhana dan andal, semua paket publik dari npm:

- **Vite + React + TypeScript** untuk tampilan.
- **Tailwind CSS** untuk gaya.
- **TanStack Query** untuk keadaan data di tampilan, **Recharts** untuk
  grafik rasa grogi, **Lucide** untuk ikon.
- Tidak ada server sendiri dan tidak ada database online. Data pengguna
  tersimpan lokal di browser (lihat bagian Data & privasi).

Butuh **Node.js 20 atau lebih baru** (diuji dengan Node 24) dan npm.

## Cara menjalankan di komputer sendiri

```bash
git clone https://github.com/<username-kamu>/bicara.git
cd bicara
npm install
npm run dev
```

Lalu buka alamat yang ditampilkan di terminal (biasanya
`http://localhost:5173`).

Perintah lain:

```bash
npm run typecheck   # memeriksa tipe TypeScript
npm run build       # build produksi ke folder dist/
npm run preview     # menjalankan hasil build (biasanya http://localhost:4173)
```

## Deploy ke Vercel (disarankan)

Repository ini sudah siap deploy ke Vercel; konfigurasinya ada di
`vercel.json` (framework Vite, build `npm run build`, output `dist/`,
rewrite SPA, dan header cache yang aman untuk service worker/manifest).

1. Push kode ini ke repository GitHub bernama **`bicara`**
   (disarankan **Private**, karena ini proyek pribadi).
2. Buka [vercel.com](https://vercel.com), masuk dengan akun GitHub kamu.
3. Pilih **Add New → Project**, lalu pilih repository **bicara**.
4. Vercel membaca `vercel.json` otomatis — tidak perlu mengubah build
   command/output directory. Tekan **Deploy**.
5. Setelah selesai, Vercel memberi alamat HTTPS, misalnya
   `https://bicara-xxx.vercel.app`. Buka alamat itu di Chrome HP kamu.

Penting: alamat **HTTPS** dari Vercel membuat dua hal penting bisa bekerja —
**kamera/mikrofon** untuk latihan rekam, dan **install PWA** dari Chrome.
Di alamat HTTP biasa, browser memblokir keduanya.

Setiap kamu push perubahan ke branch utama GitHub, Vercel otomatis
men-deploy versi barunya.

### Alternatif hosting lain

- **Netlify**: hubungkan repository GitHub yang sama, build command
  `npm run build`, publish directory `dist`. Tambahkan redirect SPA
  `/* /index.html 200` bila diperlukan.
- **GitHub Pages**: karena alamatnya memakai subpath repository
  (`username.github.io/bicara/`), build dengan base yang benar:
  `npm run build -- --base=/bicara/`, lalu unggah isi `dist/`.

## PWA: install Bicara di HP/komputer

Bicara adalah PWA (Progressive Web App) beneran: ada web app manifest,
ikon 192×192 dan 512×512 (termasuk maskable; dibuat otomatis dari
`scripts/generate-icons.mjs` setiap `npm run dev`/`npm run build`), dan service worker yang
menyimpan app shell + aset statis supaya aplikasi tetap bisa dibuka
**offline setelah kunjungan pertama**.

Cara install setelah deploy (alamat HTTPS):

1. Buka alamat Bicara di **Chrome** (HP Android atau komputer).
2. Buka menu **Pengaturan** di Bicara, bagian **Pasang Bicara di HP (PWA)**.
3. Bila tombol **Install Bicara** muncul, tekan tombol itu dan setujui.
4. Bila tombolnya belum muncul, ikuti petunjuk manual di kartu yang sama:
   Chrome Android → menu titik tiga → “Install aplikasi” / “Tambahkan ke
   layar Utama”; Chrome komputer → ikon install di kolom alamat atau menu
   titik tiga → “Install Bicara”.

Setelah terpasang, Bicara punya ikon sendiri di layar utama dan terbuka
layar penuh seperti aplikasi.

Catatan jujur: prompt install asli hanya bisa dipastikan di Chrome pada
perangkat pengguna sendiri; hasil bisa berbeda antarversi Chrome/perangkat.

## File unduhan dari GitHub (zip hasil build)

Selain PWA, repository ini menyiapkan paket hasil build yang bisa diunduh:

- **GitHub Actions**: setiap push ke branch utama (dan pull request),
  workflow **CI Bicara** menjalankan typecheck + build, lalu mengunggah
  `bicara-dist.zip` sebagai artifact bernama **bicara-build**. Unduh dari
  tab **Actions** di GitHub → run yang selesai → bagian **Artifacts**.
- **GitHub Release**: bila tag versi dibuat (mis. `v1.0.0`), workflow
  **Release Bicara** membangun aplikasi dan melampirkan `bicara-dist.zip`
  ke Release tag tersebut. Unduh dari halaman **Releases**.

Bedanya dengan PWA, dengan bahasa sederhana:

- **PWA** = Bicara di-install dari Chrome setelah di-deploy (mis. ke
  Vercel), lalu dipakai seperti aplikasi di HP. Ini cara pakai sehari-hari.
- **File zip** = paket hasil build website untuk di-hosting/diuji sendiri
  di server HTTPS mana pun. Ekstrak zip-nya, unggah isinya ke hosting.
  Zip ini **bukan APK Android** dan tidak bisa di-install langsung sebagai
  aplikasi Android.

Isi zip hanya hasil build (`index.html`, aset JS/CSS, ikon, manifest,
service worker) — tidak ada `.env`, API key, database, rekaman, atau data
pribadi.

## API key AI (Gemini / OpenAI)

Evaluasi AI dan Ngobrol AI memakai **API key milik pengguna sendiri**.
Tanpa key, semua menu belajar/video/latihan/profil tetap bisa dipakai;
hanya fitur AI yang menunggu key diisi.

1. Buat API key Gemini gratis di
   [Google AI Studio → API Keys](https://aistudio.google.com/app/apikey),
   atau pakai API key OpenAI dari akun OpenAI kamu.
2. Di Bicara, buka **Pengaturan → AI (API Key Kamu)**, pilih penyedia,
   tempel key-nya. Nama model boleh dikosongkan (bawaan:
   `gemini-2.0-flash` untuk Gemini, `gpt-4o-mini` untuk OpenAI).
3. Tekan **Tes API Key** untuk memastikan key dan modelnya benar — tes ini
   mengirim satu permintaan sangat kecil ke penyedia dan menampilkan
   berhasil/gagal dengan alasan yang jelas (key salah/kedaluwarsa, kuota
   habis, model tidak ditemukan, jaringan gagal, dan sebagainya).
4. Tekan **Simpan Pengaturan**.

Keamanan key:

- Key hanya tersimpan di browser perangkat pengguna dan hanya dikirim
  lewat header otorisasi resmi penyedia saat fitur AI dipakai. Key tidak
  pernah ditulis di kode/repository, tidak pernah ada di URL, dan tidak
  dicatat ke log/console.
- Tombol **Lihat/Sembunyikan** membantu memeriksa key yang ditempel;
  jangan menempel key di perangkat orang lain.
- Peringatan untuk website publik: karena panggilan AI berjalan langsung
  dari browser, key yang dimasukkan pengguna bisa terlihat oleh pengguna
  itu sendiri di perangkatnya. Bila Bicara dibuka untuk banyak orang,
  sebaiknya panggilan AI dilewatkan **proxy server** milikmu supaya key
  tidak terekspos di browser.

## Data & privasi

- Tidak ada login/akun dan tidak ada server Bicara.
- Progres, profil, penilaian, naskah, jurnal sesi, evaluasi, riwayat
  Ngobrol AI, pengaturan, dan API key tersimpan di **localStorage** browser
  perangkat ini. File rekaman video/audio tersimpan di **IndexedDB**
  browser perangkat ini.
- Data versi ini **tidak otomatis sinkron** dengan Bicara di Muse atau
  perangkat/browser lain. Tiap browser punya progresnya sendiri.
- Menghapus data browser untuk situs ini akan menghapus progres dan
  rekaman. Reset progres di menu Pengaturan menghapus progres/rekaman/
  naskah/riwayat chat, tetapi **tidak** menghapus pengaturan AI/API key.
- Service worker hanya menyimpan app shell dan aset statis situs ini
  sendiri untuk offline. Ia tidak pernah menyimpan API key, respons AI,
  atau data pribadi.

## Kamera, mikrofon, dan transkrip

- Rekam memakai API browser standar (`getUserMedia` + `MediaRecorder`).
  Di website, kamera/mikrofon hanya jalan di alamat **HTTPS** (atau
  `localhost` saat mengembangkan) dan setelah pengguna memberi izin.
- Bila perangkat/browser tidak mendukung atau izin ditolak, aplikasi
  menjelaskan alasannya dan jalur **Catat Sesi Tanpa Rekaman** tetap bisa
  dipakai — latihan tidak pernah terblokir.
- Transkrip langsung hanya bila browser mendukung Web Speech API
  (mis. Chrome). Bila tidak, transkrip bisa diketik manual agar AI bisa
  menilai isi bicara.
- Rekaman per sesi dibatasi sekitar 30 MB. Bila penyimpanan perangkat
  penuh, catatan sesinya tetap tersimpan dan aplikasi memberi tahu bahwa
  file rekamannya tidak ikut tersimpan.

## Struktur folder

```text
src/                 Kode aplikasi (React + TypeScript)
  api.ts             Data lokal (localStorage/IndexedDB) + panggilan AI
  pwa.ts             Service worker & prompt install Chrome
  App.tsx            Rangka full-screen + 5 menu bawah
  Home.tsx           Menu Belajar (peta level)
  Learn.tsx          Materi, video, rencana, Berani Bertahap, bantuan grogi
  Studio.tsx         Menu Latihan (rekam video/suara, evaluasi AI)
  Chat.tsx           Ngobrol AI
  Saya.tsx           Menu Profil
  More.tsx           Menu Pengaturan (profil, PWA, AI, reset, laporan)
  content.ts         Kurikulum 19 pelajaran
  curriculum.ts      Rencana 28 hari, tangga, video, misi
  game.ts            XP, level, hari beruntun, bintang, lencana
public/
  manifest.webmanifest   Manifest PWA
  sw.js                  Service worker (offline app shell)
  icons/                 Ikon PWA (dibuat otomatis, tidak disimpan di repo)
scripts/
  generate-icons.mjs     Pembuat ikon PWA 192/512/maskable/apple-touch
.github/workflows/
  ci.yml             Typecheck + build + artifact zip unduhan
  release.yml        Release + lampiran zip saat tag v* dibuat
vercel.json          Konfigurasi deploy Vercel
index.html           Halaman utama + tautan manifest/ikon
```

## Batasan yang jujur

- Belum ada login/akun, sinkronisasi antarperangkat, pengingat otomatis,
  dan mode offline penuh untuk video tutorial (video adalah tautan keluar).
- Fitur AI membutuhkan API key pengguna sendiri dan koneksi internet;
  kuota/biaya mengikuti akun penyedia pengguna.
- Evaluasi AI menilai dari transkrip dan angka sesi, belum dari analisis
  visual video (kontak mata, gerakan tangan).
- Kamera/mikrofon asli, transkrip langsung, API key asli, dan prompt
  install PWA asli tetap perlu dicoba di HP/browser pengguna sendiri;
  dukungan bisa berbeda antarperangkat dan versi browser.

## Status repository & lisensi

Repository ini disiapkan dengan nama **`bicara`**, sama dengan nama
aplikasinya. Disarankan memakai repository **Private**, karena ini proyek
pribadi. **Lisensi belum dipilih** oleh pemilik proyek — sampai lisensi
ditambahkan, anggap kode ini milik pemiliknya dan belum berizin untuk
dipakai/disebarluaskan pihak lain.
