// Uji model bukti (client/src/bukti.ts) — jalankan: node scripts/uji-bukti.mjs
// Membuktikan kejujuran progres: lewati semua tidak bisa wisuda,
// XP idempotent, catatan manual bukan bukti bersuara, misi tanpa
// refleksi bukan transfer.
import assert from "node:assert/strict";
import { hitungBukti, xpSesi } from "../client/src/bukti.ts";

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

// 7. Wisuda + transkrip hanya bila semua bukti lengkap.
{
  const exams = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((s) => [s, 90]));
  const days = Array.from({ length: 100 }, (_, i) => ({
    day: i + 1, done: true,
    bukti: { studied: true, quiz: "correct", spoke: "tried", video: "done" },
  }));
  const r = hitungBukti({
    ...dasar, days, exams,
    sessions: [{ id: 1, topic: MK[0].jedaTopic, mode: "audio", seconds: 60, hasMedia: true }],
    evaluations: [{ sessionId: 1, source: "bawaan-server" }],
    missions: [{ key: "misi-suara", note: "Refleksi nyata." }],
  });
  assert.equal(r.wisuda, true);
  assert.ok(r.ipk !== null && r.ipk > 0);
  const kom101 = r.transkrip[0];
  assert.ok(kom101.nilai !== null, "KOM101 harus bernilai");
  // Mata kuliah tanpa jeda rekam tetap belum bernilai meski ujian 90.
  assert.equal(r.transkrip[1].nilai, null);
  console.log(`ok 7 bukti lengkap = wisuda true, IPK ${r.ipk}, MK tanpa jeda belum bernilai`);
}

console.log("SEMUA UJI BUKTI LULUS");
