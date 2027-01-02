// Model bukti Belajar Public Speaking — murni, tanpa impor apa pun,
// supaya bisa diuji langsung dengan node (scripts/uji-bukti.mjs).
//
// Prinsip (keputusan langkah 1 "kejujuran progres"):
// - Belajar TIDAK dikunci; yang dikunci hanya KLAIM. Melewati bagian
//   bicara/kuis boleh, tanpa hukuman, pertemuan tetap "Dipelajari".
// - Dipelajari ≠ Berani Bicara. Dipelajari = pertemuan selesai dibuka
//   sampai akhir. Berani Bicara = pengguna mengaku mencoba mengucapkan
//   (label jujur "Sudah mencoba", BUKAN bukti bersuara).
// - Bintang hanya dari bukti:
//   * Paham    : kuis pertemuan itu dijawab benar (maks 100).
//   * Bersuara : rekaman jeda mata kuliah itu terbukti tersimpan
//                (sesi hasMedia bertopik jeda mata kuliah; maks 13,
//                satu per mata kuliah — rekaman memang dijeda per
//                mata kuliah, bukan tiap pertemuan).
//   * Transfer : misi nyata selesai DENGAN catatan refleksi tidak
//                kosong (maks 12, jumlah misi nyata).
//   Jadi totalStars maks = 100 + 13 + 12 = 125. Bukan 300: bintang
//   bersuara/transfer tidak digandakan ke tiap pertemuan, karena
//   buktinya memang satu per mata kuliah / per misi.
// - XP turunan keadaan unik (idempotent): dihitung ulang dari bukti
//   yang tersimpan, bukan ditambah tiap klik. Pengulangan pertemuan,
//   reload, catatan manual tanpa rekaman, bacaan Perpustakaan, chat,
//   naskah, checklist, dan evaluasi berulang TIDAK menggandakan XP.
//   Progres lama tanpa bukti tetap membuka akses (Dipelajari), tetapi
//   XP/bintangnya dihitung ulang dari bukti — bisa turun dari angka
//   lama, dan itu disengaja supaya angkanya jujur.
// - Lewati semua 100 pertemuan (bicara dilewati, kuis tidak benar)
//   + penilaian awal = 20 + 100×2 = 220 XP, 0 bintang, tanpa IPK,
//   tanpa Wisuda — meski semua ujian semester skor 100.
// - Transkrip/IPK hanya mata kuliah yang punya SEMUA: ujian semester
//   lulus PENUH (kuis ≥70 + performa terekam + refleksi), bukti paham
//   di mata kuliah itu, rekaman jeda mata kuliah itu, dan ≥1 transfer.
//   Tanpa bukti bicara tidak ada nilai/IPK. Selain itu "belum bernilai"
//   dan IPK belum ada (null) bila belum ada mata kuliah bernilai.
// - Wisuda hanya bila SEMUA syarat bukti lintas mata kuliah
//   terpenuhi (lihat wisudaSyarat): 100 pertemuan, 8 ujian lulus,
//   ≥70 paham, bersuara di ≥10 MK, transfer ≥4 konteks, ≥2 rekaman
//   dinilai AI sungguhan, portofolio ≥4 artefak + proyek akhir,
//   keynote ≥5 menit, tanya-jawab, dan mengajar. Belum lengkap =
//   "selesai kurikulum", bukan Wisuda. Belajar tidak dikunci.

export type StatusLangkah = "done" | "skipped" | "wrong";
export type StatusKuis = "correct" | "wrong" | "skipped";
export type StatusBicara = "tried" | "skipped";
export type StatusVideo = "done" | "skipped";

/** Bukti satu pertemuan. null = belum tercatat (progres lama). */
export interface BuktiPertemuan {
  studied: boolean;
  quiz: StatusKuis | null;
  spoke: StatusBicara | null;
  video: StatusVideo | null;
  /** Misi nyata pertemuan ini: "done" hanya dengan refleksi terstruktur. */
  transfer?: "done" | "skipped" | null;
  transferNote?: string;
}

export interface HariBukti {
  day: number;
  done: boolean;
  bukti?: BuktiPertemuan | null;
}

export interface SesiBukti {
  id: number;
  topic: string;
  mode: string;
  seconds: number;
  hasMedia: boolean;
}

export interface EvaluasiBukti {
  sessionId: number | null;
  source: string;
}

export interface MisiBukti {
  key: string;
  note: string;
}

export interface MataKuliahBukti {
  id: number;
  semester: number;
  kode: string;
  from: number;
  to: number;
  /** Topik persis sesi rekaman jeda mata kuliah ini. */
  jedaTopic: string;
}

export interface InputBukti {
  assessed: boolean;
  days: HariBukti[];
  sessions: SesiBukti[];
  evaluations: EvaluasiBukti[];
  missions: MisiBukti[];
  /** Skor terbaik kuis ujian per semester, kunci "1".."8". */
  exams: Record<string, number>;
  /** Performa ujian terekam terbukti per semester (kunci "1".."8"). */
  ujianPerforma?: Record<string, boolean>;
  /** Refleksi ujian tertulis cukup per semester (kunci "1".."8"). */
  ujianRefleksi?: Record<string, boolean>;
  mataKuliah: MataKuliahBukti[];
  /** Jumlah misi nyata yang ada (maks bintang transfer). */
  totalMisi: number;
  /** Langkah Berani Bertahap yang ditandai aman (klaim diri, XP kecil). */
  ladderDone: number;
  /** Portofolio akademik lokal (tugas menulis/analisis/riset/portofolio
   *  yang cukup panjang + proyek akhir). Opsional untuk uji lama. */
  portofolio?: { artefak: number; proyekAkhir: boolean };
}

export const XP_BUKTI = {
  assessment: 20,
  studied: 2, // per pertemuan dipelajari (termasuk yang dilewati bicaranya)
  quizCorrect: 8, // per pertemuan, sekali saja
  spokeTried: 3, // mengaku mencoba: dihargai, tapi bukan bintang
  sessionBase: 10, // per rekaman terbukti (hasMedia), unik per sesi
  sessionPerMinute: 5,
  sessionBonusCap: 10,
  sessionTotalCap: 500, // anti-farming rekaman pendek berulang
  evaluationAi: 10, // sekali per sesi, hanya penilaian AI sungguhan
  evaluationTotalCap: 200,
  missionTransfer: 30, // misi nyata + refleksi, unik per misi
  ladderRung: 10,
} as const;

export const SKOR_LULUS_BUKTI = 70;

/** XP satu sesi rekaman terbukti; catatan manual (tanpa media) = 0. */
export function xpSesi(session: { seconds: number; hasMedia: boolean }): number {
  if (!session.hasMedia) return 0;
  return (
    XP_BUKTI.sessionBase +
    Math.min(XP_BUKTI.sessionBonusCap, Math.floor(Math.max(0, session.seconds) / 60) * XP_BUKTI.sessionPerMinute)
  );
}

/** Penilaian AI sungguhan: bukan mode lokal "tanpa-ai". */
export function evaluasiAiSungguhan(source: string): boolean {
  return source !== "tanpa-ai" && source !== "";
}

export interface BarisTranskrip {
  mkId: number;
  kode: string;
  semester: number;
  pertemuan: number;
  dipelajari: number;
  paham: number;
  jedaRekam: boolean;
  ujianSkor: number;
  /** Nilai akhir 0-100, null = belum bernilai. */
  nilai: number | null;
  huruf: string; // "A".."E" atau "—"
  bobot: number | null;
  sks: number;
  /** Alasan belum bernilai (kosong bila sudah bernilai). */
  kurang: string[];
}

export interface SyaratWisuda {
  id: string;
  label: string;
  done: boolean;
}

export interface HasilBukti {
  xp: number;
  dipelajari: number;
  /** Pertemuan yang mengaku dicoba ucapkan (bukan bukti bersuara). */
  beraniBicara: number;
  bintangPaham: number;
  bintangBersuara: number;
  bintangTransfer: number;
  totalStars: number;
  maxStars: number;
  rekamanTerbukti: number;
  rekamanDinilaiAi: number;
  transfer: number;
  /** Indikator 0-100, bukan klaim kemampuan. */
  keberanian: number;
  keterampilan: number;
  transferPersen: number;
  transkrip: BarisTranskrip[];
  ipk: number | null;
  sksLulus: number;
  totalSks: number;
  wisuda: boolean;
  /** 100 pertemuan dipelajari tapi bukti Wisuda belum lengkap. */
  selesaiKurikulum: boolean;
  wisudaSyarat: SyaratWisuda[];
}

function hurufDari(nilai: number): { huruf: string; bobot: number } {
  if (nilai >= 85) return { huruf: "A", bobot: 4 };
  if (nilai >= 75) return { huruf: "B", bobot: 3 };
  if (nilai >= 65) return { huruf: "C", bobot: 2 };
  if (nilai >= 55) return { huruf: "D", bobot: 1 };
  return { huruf: "E", bobot: 0 };
}

export function hitungBukti(input: InputBukti): HasilBukti {
  const hariUnik = new Map<number, HariBukti>();
  for (const d of input.days) {
    if (d.day >= 1 && d.day <= 100) hariUnik.set(d.day, d);
  }
  let dipelajari = 0;
  let beraniBicara = 0;
  let bintangPaham = 0;
  let xpPertemuan = 0;
  for (const d of hariUnik.values()) {
    if (!d.done) continue;
    dipelajari += 1;
    xpPertemuan += XP_BUKTI.studied;
    // Progres lama tanpa bukti: Dipelajari saja, 0 bintang, tanpa
    // klaim kuis/bicara apa pun.
    if (d.bukti?.quiz === "correct") {
      bintangPaham += 1;
      xpPertemuan += XP_BUKTI.quizCorrect;
    }
    if (d.bukti?.spoke === "tried") {
      beraniBicara += 1;
      xpPertemuan += XP_BUKTI.spokeTried;
    }
  }

  // Sesi unik per id: salinan migrasi tidak menggandakan apa pun.
  const sesiUnik = new Map<number, SesiBukti>();
  for (const s of input.sessions) if (!sesiUnik.has(s.id)) sesiUnik.set(s.id, s);
  const sesi = [...sesiUnik.values()];
  const rekaman = sesi.filter((s) => s.hasMedia);
  const xpSesiTotal = Math.min(
    XP_BUKTI.sessionTotalCap,
    rekaman.reduce((a, s) => a + xpSesi(s), 0),
  );

  // Evaluasi AI: sekali per sesi rekaman terbukti; berulang tidak
  // menggandakan, penilaian lokal ("tanpa-ai") tidak dihitung.
  const rekamanIds = new Set(rekaman.map((s) => s.id));
  const dinilaiAi = new Set<number>();
  for (const e of input.evaluations) {
    if (e.sessionId != null && rekamanIds.has(e.sessionId) && evaluasiAiSungguhan(e.source)) {
      dinilaiAi.add(e.sessionId);
    }
  }
  const xpEvaluasi = Math.min(
    XP_BUKTI.evaluationTotalCap,
    dinilaiAi.size * XP_BUKTI.evaluationAi,
  );

  // Transfer: misi nyata + refleksi tidak kosong, unik per misi,
  // ditambah misi pertemuan dengan refleksi terstruktur per mata kuliah.
  // Gerbang anak tangga: transfer warung (19) hanya naik bila bukti
  // anak tangga aman (8/13) ada; orang asing (27) menunggu aman/
  // penjual; telepon (33) menunggu sebelumnya. Misi tetap tercatat,
  // belajar tidak dikunci — klaim bintangnya yang menunggu urutan.
  const misiUnik = new Map<string, MisiBukti>();
  for (const m of input.missions) if (!misiUnik.has(m.key)) misiUnik.set(m.key, m);
  const transferMisi = [...misiUnik.values()].filter((m) => m.note.trim().length > 0).length;
  const transferHari = (d: number) => {
    const b = hariUnik.get(d)?.bukti;
    return b?.transfer === "done" && (b.transferNote ?? "").trim().length >= 10;
  };
  const gerbangTransfer: Record<number, number[]> = {
    19: [8, 13],
    27: [8, 13, 19],
    33: [8, 13, 19, 27],
  };
  const transferMkSet = new Set<number>();
  for (const mk of input.mataKuliah) {
    for (let d = mk.from; d <= mk.to; d++) {
      if (!transferHari(d)) continue;
      const butuh = gerbangTransfer[d];
      if (butuh && !butuh.some((x) => transferHari(x))) continue;
      transferMkSet.add(mk.id);
    }
  }
  const transfer = transferMisi + transferMkSet.size;

  // Bersuara: rekaman jeda terbukti, satu bintang per mata kuliah.
  // Topik jeda urutan lama tetap terbaca sebagai bukti MK barunya.
  const aliasJeda: Record<number, string[]> = {
    3: ["Ruang Latihan KOM102: Beli kuota di warung"],
    4: ["Ruang Latihan KOM201: Tanya arah lalu komplain sopan", "Ruang Latihan KOM202: Perkenalan 20 detik + cerita kecil"],
  };
  const jedaMk = new Set<number>();
  for (const mk of input.mataKuliah) {
    const topics = [mk.jedaTopic, ...(aliasJeda[mk.id] ?? [])];
    if (rekaman.some((s) => topics.includes(s.topic))) jedaMk.add(mk.id);
  }
  const bintangBersuara = jedaMk.size;
  const bintangTransfer = Math.min(transfer, input.totalMisi);
  const maxStars = 100 + input.mataKuliah.length + input.totalMisi;

  const xp =
    (input.assessed ? XP_BUKTI.assessment : 0) +
    xpPertemuan +
    xpSesiTotal +
    xpEvaluasi +
    transfer * XP_BUKTI.missionTransfer +
    Math.max(0, Math.min(10, input.ladderDone)) * XP_BUKTI.ladderRung;

  // Transkrip: nilai hanya dari performa yang dinilai/bukti lengkap.
  const transkrip: BarisTranskrip[] = input.mataKuliah.map((mk) => {
    const pertemuan = mk.to - mk.from + 1;
    let dipelajariMk = 0;
    let pahamMk = 0;
    for (let d = mk.from; d <= mk.to; d++) {
      const row = hariUnik.get(d);
      if (row?.done) {
        dipelajariMk += 1;
        if (row.bukti?.quiz === "correct") pahamMk += 1;
      }
    }
    const ujianSkor = input.exams[String(mk.semester)] ?? 0;
    const jedaRekam = jedaMk.has(mk.id);
    const kurang: string[] = [];
    if (ujianSkor < SKOR_LULUS_BUKTI) kurang.push(`kuis ujian Semester ${mk.semester} skor ${SKOR_LULUS_BUKTI}+`);
    else if (!input.ujianPerforma?.[String(mk.semester)] || !input.ujianRefleksi?.[String(mk.semester)])
      kurang.push(`ujian Semester ${mk.semester} belum dinilai penuh (performa terekam + refleksi)`);
    if (pahamMk < 1) kurang.push("bukti paham (kuis benar)");
    if (!jedaRekam) kurang.push("rekaman jeda mata kuliah");
    if (!transferMkSet.has(mk.id) && transferMisi < 1) kurang.push("transfer mata kuliah ini (misi nyata + refleksi)");
    const sks = Math.max(2, Math.round(pertemuan / 3));
    if (kurang.length > 0) {
      return {
        mkId: mk.id, kode: mk.kode, semester: mk.semester, pertemuan,
        dipelajari: dipelajariMk, paham: pahamMk, jedaRekam, ujianSkor,
        nilai: null, huruf: "—", bobot: null, sks, kurang,
      };
    }
    // Nilai dari performa dinilai: 60% ujian semester + 40% rasio
    // bukti paham mata kuliah ini.
    const nilai = Math.round(0.6 * ujianSkor + 0.4 * (pahamMk / pertemuan) * 100);
    const { huruf, bobot } = hurufDari(nilai);
    return {
      mkId: mk.id, kode: mk.kode, semester: mk.semester, pertemuan,
      dipelajari: dipelajariMk, paham: pahamMk, jedaRekam, ujianSkor,
      nilai, huruf, bobot, sks, kurang,
    };
  });
  const bernilai = transkrip.filter((r) => r.bobot !== null);
  const sksLulus = bernilai.reduce((a, r) => a + r.sks, 0);
  const totalSks = transkrip.reduce((a, r) => a + r.sks, 0);
  const ipk =
    sksLulus > 0
      ? Math.round((bernilai.reduce((a, r) => a + (r.bobot ?? 0) * r.sks, 0) / sksLulus) * 100) / 100
      : null;

  const ujianSemuaLulus = [1, 2, 3, 4, 5, 6, 7, 8].every(
    (s) =>
      (input.exams[String(s)] ?? 0) >= SKOR_LULUS_BUKTI &&
      input.ujianPerforma?.[String(s)] === true &&
      input.ujianRefleksi?.[String(s)] === true,
  );
  const topikRekaman = (re: RegExp, minDetik = 0) =>
    rekaman.some((x) => re.test(x.topic) && x.seconds >= minDetik);
  const misiSelesai = (key: string) => (misiUnik.get(key)?.note ?? "").trim().length > 0;
  const keynote = topikRekaman(/keynote|panggung|pidato|proyek akhir|kom802|tampil puncak/i, 300);
  const tanyaJawab = topikRekaman(/tanya.?jawab|pertanyaan sulit|simulasi penonton/i) || misiSelesai("misi-tanya-jawab");
  const mengajar = topikRekaman(/mengajar|ajari/i) || misiSelesai("misi-mengajar");
  const portofolio = input.portofolio ?? { artefak: 0, proyekAkhir: false };
  const wisudaSyarat: SyaratWisuda[] = [
    { id: "pertemuan", label: `100 pertemuan dipelajari (${dipelajari}/100)`, done: dipelajari >= 100 },
    { id: "ujian", label: "8 ujian semester lulus penuh (kuis 70+ + performa terekam + refleksi)", done: ujianSemuaLulus },
    { id: "paham", label: `Bintang paham dari kuis benar (${bintangPaham}/70)`, done: bintangPaham >= 70 },
    { id: "bersuara-mk", label: `Bukti bersuara di mata kuliah berbeda (${jedaMk.size}/10 dari 13)`, done: jedaMk.size >= 10 },
    { id: "transfer", label: `Transfer misi nyata + refleksi di konteks berbeda (${transfer}/4)`, done: transfer >= 4 },
    { id: "dinilai-ai", label: `Rekaman berbeda dinilai AI sungguhan (${dinilaiAi.size}/2)`, done: dinilaiAi.size >= 2 },
    { id: "portofolio", label: `Portofolio akademik (${portofolio.artefak}/4 artefak)`, done: portofolio.artefak >= 4 },
    { id: "proyek-akhir", label: "Proyek akhir mini tertulis", done: portofolio.proyekAkhir },
    { id: "keynote", label: "Keynote/tampil puncak terekam minimal 5 menit", done: keynote },
    { id: "tanya-jawab", label: "Sesi tanya-jawab terbukti", done: tanyaJawab },
    { id: "mengajar", label: "Mengajar orang lain terbukti", done: mengajar },
  ];

  const ujianSkorAda = [1, 2, 3, 4, 5, 6, 7, 8]
    .map((s) => input.exams[String(s)] ?? 0)
    .filter((v) => v > 0);
  const rataUjian = ujianSkorAda.length
    ? ujianSkorAda.reduce((a, b) => a + b, 0) / ujianSkorAda.length
    : 0;

  return {
    xp,
    dipelajari,
    beraniBicara,
    bintangPaham,
    bintangBersuara,
    bintangTransfer,
    totalStars: bintangPaham + bintangBersuara + bintangTransfer,
    maxStars,
    rekamanTerbukti: rekaman.length,
    rekamanDinilaiAi: dinilaiAi.size,
    transfer,
    keberanian: Math.round(
      (100 * (beraniBicara + Math.max(0, Math.min(10, input.ladderDone)) + bintangBersuara)) /
        (100 + 10 + input.mataKuliah.length),
    ),
    keterampilan: Math.round(0.6 * bintangPaham + 0.4 * rataUjian),
    transferPersen: input.totalMisi > 0 ? Math.round((100 * bintangTransfer) / input.totalMisi) : 0,
    transkrip,
    ipk,
    sksLulus,
    totalSks,
    wisuda: wisudaSyarat.every((s) => s.done),
    selesaiKurikulum: dipelajari >= 100 && !wisudaSyarat.every((s) => s.done),
    wisudaSyarat,
  };
}

/** Bintang satu pertemuan untuk layar Selesai (jujur per bukti). */
export function bintangPertemuan(
  bukti: BuktiPertemuan | null | undefined,
  jedaMkTerbukti: boolean,
  transferTerbukti: boolean,
): { paham: boolean; bersuara: boolean; transfer: boolean } {
  return {
    paham: bukti?.quiz === "correct",
    bersuara: jedaMkTerbukti,
    transfer: transferTerbukti,
  };
}
