// Uji model bukti (client/src/bukti.ts) — jalankan: node scripts/uji-bukti.mjs
// Membuktikan kejujuran progres: lewati semua tidak bisa wisuda,
// XP idempotent, catatan manual bukan bukti bersuara, misi tanpa
// refleksi bukan transfer.
import assert from "node:assert/strict";
import { hitungBukti, xpSesi } from "../client/src/bukti.ts";
import { antreanPengulangan, adaPengulanganJatuhTempo } from "../client/src/pengulangan.ts";
import { SOAL_TRANSFER, soalTransferUjian } from "../client/src/soal-transfer.ts";
import { KUIS_SKENARIO } from "../client/src/pendalaman.ts";
import { KULIAH_LEVELS as LEVELS } from "../client/src/kuliah.ts";
import { statusUjian } from "../client/src/ujian.ts";

const MK = [
  [1, 1, "KOM101", 1, 6], [2, 1, "KOM102", 7, 13], [3, 2, "KOM201", 14, 19],
  [4, 2, "KOM202", 20, 27], [5, 3, "KOM301", 28, 33], [6, 3, "KOM302", 34, 42],
  [7, 4, "KOM401", 43, 51], [8, 5, "KOM501", 52, 57], [9, 5, "KOM502", 58, 63],
  [10, 6, "KOM601", 64, 71], [11, 7, "KOM701", 72, 81], [12, 8, "KOM801", 82, 89],
  [13, 8, "KOM802", 90, 100],
].map(([id, semester, kode, from, to]) => ({
  id, semester, kode, from, to, jedaTopic: `Ruang Latihan ${kode}: jeda`,
}));

const dasar = {
  assessed: true, days: [], sessions: [], evaluations: [], missions: [],
  exams: {}, mataKuliah: MK, totalMisi: 12, ladderDone: 0,
};
const skipDay = (day) => ({
  day, done: true,
  bukti: { studied: true, quiz: "wrong", spoke: "skipped", video: "skipped" },
});

// 1. Lewati semua 100 pertemuan + penilaian awal, ujian semua 100:
//    tepat 220 XP, 0 bintang, tanpa IPK, tanpa Wisuda.
{
  const exams = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((s) => [s, 100]));
  const r = hitungBukti({ ...dasar, days: Array.from({ length: 100 }, (_, i) => skipDay(i + 1)), exams });
  assert.equal(r.xp, 220, `skip100 XP harus 220, dapat ${r.xp}`);
  assert.equal(r.dipelajari, 100);
  assert.equal(r.beraniBicara, 0);
  assert.equal(r.bintangPaham + r.bintangBersuara + r.bintangTransfer, 0);
  assert.equal(r.totalStars, 0);
  assert.equal(r.maxStars, 125);
  assert.equal(r.ipk, null);
  assert.equal(r.wisuda, false);
  assert.ok(r.transkrip.every((t) => t.nilai === null && t.huruf === "—"));
  console.log("ok 1 skip100 = 220 XP, 0 bintang, IPK null, wisuda false (ujian 100 sekalipun)");
}

// 2. Satu pertemuan dilewati bicara + kuis salah = Dipelajari +2 XP.
{
  const r = hitungBukti({ ...dasar, assessed: false, days: [skipDay(1)] });
  assert.equal(r.xp, 2);
  assert.equal(r.dipelajari, 1);
  console.log("ok 2 skip bicara + kuis salah = +2 XP, tiga bintang kosong");
}

// 3. Idempotent: pengulangan/reload/salinan sesi & evaluasi berulang
//    tidak menggandakan XP.
{
  const input = {
    ...dasar,
    days: [{ day: 1, done: true, bukti: { studied: true, quiz: "correct", spoke: "tried", video: "done" } }],
    sessions: [{ id: 7, topic: MK[0].jedaTopic, mode: "audio", seconds: 120, hasMedia: true }],
    evaluations: [
      { sessionId: 7, source: "gemini" },
      { sessionId: 7, source: "gemini" },
      { sessionId: 7, source: "tanpa-ai" },
    ],
    missions: [{ key: "misi-suara", note: "Sudah kirim, grogi tapi selesai." }],
  };
  const sekali = hitungBukti(input);
  const berulang = hitungBukti({
    ...input,
    days: [...input.days, ...input.days],
    sessions: [...input.sessions, ...input.sessions],
    evaluations: [...input.evaluations, ...input.evaluations],
    missions: [...input.missions, ...input.missions],
  });
  assert.equal(berulang.xp, sekali.xp);
  assert.equal(berulang.totalStars, sekali.totalStars);
  assert.equal(sekali.bintangPaham, 1);
  assert.equal(sekali.bintangBersuara, 1);
  assert.equal(sekali.bintangTransfer, 1);
  assert.equal(sekali.rekamanDinilaiAi, 1);
  console.log(`ok 3 repeat/reload XP sama (${sekali.xp}), evaluasi berulang tidak menggandakan`);
}

// 4. Catatan manual tanpa rekaman: 0 XP sesi, 0 bersuara, dan
//    penilaian lokal bukan dinilai AI.
{
  assert.equal(xpSesi({ seconds: 600, hasMedia: false }), 0);
  const r = hitungBukti({
    ...dasar, assessed: false,
    sessions: [{ id: 1, topic: MK[0].jedaTopic, mode: "tanpa-rekam", seconds: 600, hasMedia: false }],
    evaluations: [{ sessionId: 1, source: "gemini" }],
  });
  assert.equal(r.xp, 0);
  assert.equal(r.bintangBersuara, 0);
  assert.equal(r.rekamanTerbukti, 0);
  assert.equal(r.rekamanDinilaiAi, 0);
  console.log("ok 4 catatan manual = 0 XP, 0 bintang bersuara");
}

// 5. Misi tanpa refleksi bukan transfer; dengan refleksi = transfer.
{
  const tanpa = hitungBukti({ ...dasar, assessed: false, missions: [{ key: "misi-suara", note: "  " }] });
  assert.equal(tanpa.transfer, 0);
  assert.equal(tanpa.xp, 0);
  const dengan = hitungBukti({ ...dasar, assessed: false, missions: [{ key: "misi-suara", note: "Kirim pesan suara ke kakak, tangan gemetar." }] });
  assert.equal(dengan.transfer, 1);
  assert.equal(dengan.bintangTransfer, 1);
  console.log("ok 5 misi tanpa refleksi bukan transfer");
}

// 6. Progres lama tanpa bukti: akses Dipelajari dipertahankan,
//    bintang 0, XP hanya studied.
{
  const r = hitungBukti({
    ...dasar, assessed: false,
    days: Array.from({ length: 100 }, (_, i) => ({ day: i + 1, done: true })),
  });
  assert.equal(r.dipelajari, 100);
  assert.equal(r.totalStars, 0);
  assert.equal(r.xp, 200);
  assert.equal(r.wisuda, false);
  console.log("ok 6 progres lama tanpa bukti = Dipelajari saja, 0 bintang");
}

// 7. Bukti global kecil (1 paham global lama) TIDAK cukup Wisuda:
//    labelnya selesai kurikulum. Transkrip MK tanpa jeda belum bernilai.
{
  const exams = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((s) => [s, 90]));
  const days = Array.from({ length: 100 }, (_, i) => ({
    day: i + 1, done: true,
    bukti: { studied: true, quiz: "correct", spoke: "tried", video: "done" },
  }));
  const r = hitungBukti({
    ...dasar, days, exams,
    ujianPerforma: { 1: true }, ujianRefleksi: { 1: true },
    sessions: [{ id: 1, topic: MK[0].jedaTopic, mode: "audio", seconds: 60, hasMedia: true }],
    evaluations: [{ sessionId: 1, source: "bawaan-server" }],
    missions: [{ key: "misi-suara", note: "Refleksi nyata." }],
  });
  assert.equal(r.wisuda, false, "1 rekaman + 1 transfer + 1 AI global tidak cukup Wisuda");
  assert.equal(r.selesaiKurikulum, true);
  assert.ok(r.ipk !== null && r.ipk > 0);
  assert.ok(r.transkrip[0].nilai !== null, "KOM101 harus bernilai");
  assert.equal(r.transkrip[1].nilai, null);
  console.log(`ok 7 bukti global kecil = selesai kurikulum, bukan Wisuda; IPK ${r.ipk}`);
}

// 8. Wisuda hanya bukti lintas MK + portofolio/proyek/keynote/
//    tanya-jawab/mengajar.
{
  const exams = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((s) => [s, 90]));
  const days = Array.from({ length: 100 }, (_, i) => ({
    day: i + 1, done: true,
    bukti: {
      studied: true, quiz: "correct", spoke: "tried", video: "done",
      transfer: i % 25 === 0 ? "done" : null,
      transferNote: i % 25 === 0 ? "Situasi: warung | Kalimat: sapa | Respons: ramah | Hasil: dapat | Diubah: jeda" : "",
    },
  }));
  const sessions = MK.slice(0, 10).map((mk, i) => ({
    id: i + 1, topic: mk.jedaTopic, mode: "audio", seconds: 120, hasMedia: true,
  }));
  sessions.push(
    { id: 101, topic: "Keynote proyek akhir", mode: "audio", seconds: 360, hasMedia: true },
    { id: 102, topic: "Tanya-jawab sulit simulasi penonton", mode: "audio", seconds: 180, hasMedia: true },
    { id: 103, topic: "Mengajar teman teknik jeda", mode: "audio", seconds: 240, hasMedia: true },
  );
  const semuaBenar = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((x) => [x, true]));
  const r = hitungBukti({
    ...dasar, days, exams, sessions, ujianPerforma: semuaBenar, ujianRefleksi: semuaBenar,
    evaluations: [
      { sessionId: 1, source: "bawaan-server" },
      { sessionId: 2, source: "gemini" },
    ],
    missions: [{ key: "misi-suara", note: "Refleksi nyata." }],
    portofolio: { artefak: 4, proyekAkhir: true },
  });
  assert.equal(r.wisuda, true, JSON.stringify(r.wisudaSyarat.filter((x) => !x.done)));
  assert.equal(r.selesaiKurikulum, false);
  console.log("ok 8 bukti lintas MK + portofolio = Wisuda");
}

// 9. Pengulangan terjadwal: tidak sebelum 3 hari, muncul sesudah,
//    hilang setelah kuis benar, maksimal 3.
{
  const now = new Date("2027-01-10T12:00:00Z");
  const mkDay = (day, quiz, doneAt) => ({ day, done: true, bukti: { studied: true, quiz, spoke: "skipped", video: "skipped" }, done_at: doneAt });
  const belum = [mkDay(1, "wrong", "2027-01-09T12:00:00Z")];
  assert.equal(antreanPengulangan(belum, [], now).length, 0);
  assert.equal(adaPengulanganJatuhTempo(belum, now), false);
  const jatuh = [1, 2, 3, 4, 5].map((d) => mkDay(d, "wrong", "2027-01-05T12:00:00Z"));
  const antre = antreanPengulangan(jatuh, [], now);
  assert.equal(antre.length, 3);
  const membaik = jatuh.map((d) => ({ ...d, bukti: { ...d.bukti, quiz: "correct" } }));
  assert.equal(antreanPengulangan(membaik, [], now).length, 0);
  const tesTunda = antreanPengulangan([mkDay(9, "correct", "2027-01-05T12:00:00Z")], [], now);
  assert.equal(tesTunda.length, 1);
  assert.equal(antreanPengulangan([mkDay(9, "correct", "2027-01-05T12:00:00Z")], ["Tes tunda irisan: x"], now).length, 0);
  console.log("ok 9 pengulangan terjadwal jatuh tempo saja, maks 3, hilang setelah membaik");
}

// 10. Bank soal transfer: 4 per MK, tidak sama dengan kuis pelajaran.
{
  const mkIds = Object.keys(SOAL_TRANSFER).map(Number);
  assert.equal(mkIds.length, 13);
  for (const id of mkIds) assert.equal(SOAL_TRANSFER[id].length, 4, `MK ${id} harus 4 soal transfer`);
  const soalPelajaran = new Set();
  for (const list of Object.values(KUIS_SKENARIO)) for (const q of list) soalPelajaran.add(q[0].trim());
  for (const list of Object.values(SOAL_TRANSFER)) {
    for (const q of list) assert.ok(!soalPelajaran.has(q[0].trim()), `soal transfer duplikat pelajaran: ${q[0]}`);
  }
  const ujian = soalTransferUjian(MK.slice(0, 2).map((m) => ({ id: m.id, kode: m.kode, title: m.kode })));
  assert.equal(ujian.length, 8);
  console.log("ok 10 soal transfer 4/MK, tidak duplikat kuis pelajaran");
}

// 11. Ujian campuran: kuis 100 tanpa performa/refleksi = belum
//     dinilai penuh (bukan lulus); + rekaman >=30 dtk + refleksi
//     >=40 huruf = lulus penuh. Ketik/manual bukan bukti bicara.
{
  const tanpa = statusUjian({ exams: { 1: 100 }, activity: { sessions: [] } }, 1);
  assert.equal(tanpa.kuisLulus, true);
  assert.equal(tanpa.lulus, false);
  assert.match(tanpa.label, /belum dinilai/);
  const ketik = statusUjian(
    { exams: { 1: 100 }, activity: { sessions: [{ topic: "Ujian Semester 1 performa: situasi baru", seconds: 90, mode: "tanpa-rekam", recorded: false }] } },
    1,
    "Refleksi panjang yang cukup untuk lulus ujian ini ya.",
  );
  assert.equal(ketik.performa, false);
  assert.equal(ketik.lulus, false);
  const penuh = statusUjian(
    { exams: { 1: 75 }, activity: { sessions: [{ topic: "Ujian Semester 1 performa: situasi baru", seconds: 65, hasMedia: true }] } },
    1,
    "Refleksi panjang yang cukup untuk lulus ujian ini ya.",
  );
  assert.equal(penuh.lulus, true);
  // Transkrip: kuis lulus tanpa performa/refleksi = belum bernilai.
  const r = hitungBukti({
    ...dasar,
    days: [{ day: 1, done: true, bukti: { studied: true, quiz: "correct", spoke: "tried", video: "done", transfer: "done", transferNote: "refleksi misi nyata cukup panjang" } }],
    sessions: [{ id: 1, topic: MK[0].jedaTopic, mode: "audio", seconds: 60, hasMedia: true }],
    exams: { 1: 100 },
  });
  assert.equal(r.transkrip[0].nilai, null);
  assert.ok(r.transkrip[0].kurang.some((k) => k.includes("belum dinilai penuh")));
  console.log("ok 11 ujian kuis saja belum lulus; performa+refleksi baru lulus penuh");
}

// 12. Gerbang anak tangga: transfer warung (19) tanpa bukti orang
//     aman tidak naik; sesudah bukti 8, naik. Misi tetap tercatat.
{
  const misi = (day) => ({
    day, done: true,
    bukti: { studied: true, quiz: "correct", spoke: "tried", video: "done", transfer: "done", transferNote: "Situasi nyata | kalimat | respons | hasil | diubah" },
  });
  const lompat = hitungBukti({ ...dasar, days: [misi(19)] });
  assert.equal(lompat.transfer, 0, "warung tanpa anak tangga aman tidak boleh jadi klaim transfer");
  const urut = hitungBukti({ ...dasar, days: [misi(8), misi(19)] });
  assert.equal(urut.transfer, 2);
  console.log("ok 12 transfer warung menunggu bukti orang aman");
}

// 13. Urutan tangga: tidak ada Misi Nyata sebelum pertemuan 8, dan
//     misi nyata pertama orang aman (8, 13) sebelum warung (19).
{
  const misiNyata = LEVELS.filter((l) => l.kind === "Misi Nyata").map((l) => l.level);
  assert.deepEqual(misiNyata, [8, 13, 19, 27, 33, 98]);
  for (const l of LEVELS.slice(0, 13)) {
    assert.ok(!/warung|orang asing/i.test(l.title), `pertemuan ${l.level} melompat: ${l.title}`);
  }
  console.log("ok 13 misi nyata berurutan orang aman -> warung -> orang asing");
}

// 14. Materi vs label menit jujur: median materi awal naik, label
//     menit tidak lagi belasan untuk latihan 1 menit.
{
  const kata = (t) => t.trim().split(/\s+/).length;
  const awal = LEVELS.slice(0, 27).map((l) => kata(l.lesson)).sort((a, b) => a - b);
  const medianAwal = awal[Math.floor(awal.length / 2)];
  assert.ok(medianAwal >= 40, `median materi pertemuan 1-27 harus >=40 kata, dapat ${medianAwal}`);
  const menit = LEVELS.map((l) => l.minutes).sort((a, b) => a - b);
  assert.ok(menit[Math.floor(menit.length / 2)] <= 8, "median label menit harus <=8");
  assert.ok(Math.max(...menit) <= 28, "label menit maksimum harus <=28");
  for (const l of LEVELS) {
    if (l.kind === "Latihan" && l.targetSeconds <= 60) {
      assert.ok(l.minutes <= 7, `pertemuan ${l.level} latihan 1 menit dilabeli ${l.minutes} menit`);
    }
  }
  console.log(`ok 14 materi awal median ${medianAwal} kata, label menit median ${menit[Math.floor(menit.length / 2)]}`);
}

console.log("SEMUA UJI BUKTI LULUS");
