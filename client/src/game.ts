// Mesin game Belajar Public Speaking: XP, level pemain, hari beruntun,
// Tugas Hari Ini, lencana, dan tantangan akhir mata kuliah.
// XP & bintang TIDAK lagi ditambah tiap klik: semuanya dihitung ulang
// dari bukti (bukti.ts) — kuis benar, rekaman terbukti, misi nyata +
// refleksi. Chat, naskah, checklist, bacaan Perpustakaan, catatan
// manual, dan pengulangan tidak memberi XP farming. Progres lama
// tetap membuka akses (Dipelajari), tetapi XP/bintangnya bisa turun
// ke angka yang terbukti. Itu disengaja: angkanya jujur.

// 88 bacaan Perpustakaan (content.ts) tidak diimpor di sini supaya
// teksnya tidak masuk chunk awal; angka ini harus sama dengan
// TOTAL_LESSONS di content.ts.
const TOTAL_LESSONS = 88;
const RAK_SUARA_JELAS = ["2-1", "2-2", "2-3", "2-4"];
import { CHAPTERS, LEVELS, MISSIONS, TOTAL_LEVELS } from "./curriculum";
import { MATA_KULIAH, latihanRekamOf } from "./kuliah";
import { XP_BUKTI, hitungBukti, xpSesi, type HasilBukti } from "./bukti";
import { statusPortofolio } from "./akademik-store";
import { langkahBerikutnya, statusUjian } from "./ujian";
import type { AppState, TabId } from "./types";

export const XP = {
  assessment: XP_BUKTI.assessment,
  studied: XP_BUKTI.studied,
  quizCorrect: XP_BUKTI.quizCorrect,
  spokeTried: XP_BUKTI.spokeTried,
  rung: XP_BUKTI.ladderRung,
  sessionBase: XP_BUKTI.sessionBase,
  evaluation: XP_BUKTI.evaluationAi,
  mission: XP_BUKTI.missionTransfer,
} as const;

/** XP sesi hanya untuk rekaman terbukti; catatan manual = 0. */
export function sessionXp(seconds: number, hasMedia = true): number {
  return xpSesi({ seconds, hasMedia });
}

// Ambang XP kumulatif untuk naik level pemain.
// Ambang disesuaikan ekonomi XP bukti (maks ±2.700), supaya gelar
// tertinggi benar-benar bisa dicapai dari bukti, bukan angka hiasan.
const LEVEL_THRESHOLDS = [0, 40, 90, 160, 260, 400, 580, 800, 1050, 1350, 1700, 2050, 2400];
export const LEVEL_TITLES = [
  "Pemula Berani",
  "Suara Pertama",
  "Pemanasan Napas",
  "Artikulasi Jelas",
  "Penyusun Cerita",
  "Penakluk Grogi",
  "Pembicara Tenang",
  "Bintang Kelompok Kecil",
  "Orator Percaya Diri",
  "Bintang Panggung Besar",
  "Suara Legenda",
  "Public Speaker Handal",
  "Master Public Speaking",
];

export interface BossDef {
  chapter: number;
  week: number; // alias lama = nomor bab
  title: string;
  challenge: string;
  topic: string;
  minSeconds: number;
}

export const BOSSES: BossDef[] = [
  { chapter: 1, week: 1, title: "Ujian KOM101: Suara Pertamamu", challenge: "Rekam bicara 1 menit penuh, sendiri, topik yang kamu kuasai.", topic: "Ujian KOM101 — bicara 1 menit", minSeconds: 60 },
  { chapter: 2, week: 2, title: "Ujian KOM102: Ngobrol Orang Terdekat", challenge: "Ngobrol nyata 3–5 menit dengan teman/keluarga: pembuka, pertanyaan terbuka, dengarkan, tutup sopan.", topic: "Ujian KOM102 — ngobrol orang terdekat", minSeconds: 60 },
  { chapter: 3, week: 3, title: "Ujian KOM201: Warung Nyata", challenge: "Beli kuota atau barang lain di warung langganan, sendiri, dari sapa sampai terima kasih.", topic: "Ujian KOM201 — transaksi warung nyata", minSeconds: 60 },
  { chapter: 4, week: 4, title: "Ujian KOM202: Tanya & Ngobrol Nyata", challenge: "Tanya satu hal sungguhan ke orang yang belum kamu kenal, lalu obrolan ringan sebentar.", topic: "Ujian KOM202 — bertanya nyata", minSeconds: 60 },
  { chapter: 5, week: 5, title: "Ujian KOM301: Telepon Nyata", challenge: "Satu telepon sungguhan yang selama ini kamu hindari.", topic: "Ujian KOM301 — telepon nyata", minSeconds: 60 },
  { chapter: 6, week: 6, title: "Ujian KOM302: Bicara 3 Menit", challenge: "Ide inti, pembuka mengait, cerita, ajakan. Pendengar bisa menyebut pesanmu.", topic: "Ujian KOM302 — bicara 3 menit", minSeconds: 180 },
  { chapter: 7, week: 7, title: "Ujian KOM401: Presentasi", challenge: "Presentasi 5 menit tepat waktu plus tanya-jawab.", topic: "Ujian KOM401 — presentasi 5 menit", minSeconds: 300 },
  { chapter: 8, week: 8, title: "Ujian KOM501: Wawancara", challenge: "Simulasi wawancara penuh: perkenalan, STAR, gaji, pertanyaan balik.", topic: "Ujian KOM501 — simulasi wawancara", minSeconds: 300 },
  { chapter: 9, week: 9, title: "Ujian KOM502: Negosiasi", challenge: "Gali kepentingan, tawar bertahap, tutup dengan kesepakatan jelas.", topic: "Ujian KOM502 — negosiasi", minSeconds: 300 },
  { chapter: 10, week: 10, title: "Ujian KOM601: Jualan Utuh", challenge: "Gali kebutuhan, manfaat, demo, keberatan, closing.", topic: "Ujian KOM601 — jualan produk utuh", minSeconds: 300 },
  { chapter: 11, week: 11, title: "Ujian KOM701: Jualan Mobil", challenge: "Kualifikasi, walkaround, test drive, kredit, keberatan, closing.", topic: "Ujian KOM701 — penjualan mobil utuh", minSeconds: 420 },
  { chapter: 12, week: 12, title: "Ujian KOM801: Panggung Nyata", challenge: "Pidato/sambutan 5–7 menit di depan orang nyata, tepat waktu.", topic: "Ujian KOM801 — pidato panggung", minSeconds: 300 },
  { chapter: 13, week: 13, title: "Wisuda: Master Komunikasi", challenge: "Tampil puncak 10–15 menit plus tanya-jawab sulit.", topic: "Wisuda — tampil puncak master", minSeconds: 600 },
];

export const UNIT_COLORS = [
  { bg: "#46a302", dark: "#357a01", soft: "#e5f6d8" },
  { bg: "#0f8fd0", dark: "#0b6fa3", soft: "#ddf4ff" },
  { bg: "#8b46c7", dark: "#6d33a0", soft: "#f3e8ff" },
  { bg: "#c77400", dark: "#9a5a00", soft: "#ffefd6" },
  { bg: "#e0245e", dark: "#b81c4a", soft: "#ffe3ec" },
  { bg: "#0e9594", dark: "#0a7372", soft: "#d9f4f3" },
  { bg: "#3b5bdb", dark: "#2c46ad", soft: "#e1e8ff" },
  { bg: "#d9480f", dark: "#b03a0c", soft: "#ffe8dd" },
  { bg: "#5f3dc4", dark: "#4a2fa0", soft: "#e9e4ff" },
  { bg: "#b8860b", dark: "#8f6808", soft: "#fff3d6" },
  { bg: "#1971c2", dark: "#155a9c", soft: "#dbeafe" },
  { bg: "#a61e4d", dark: "#84163d", soft: "#ffe0eb" },
  { bg: "#2b8a3e", dark: "#206b2f", soft: "#d3f9d8" },
];

export function levelForXp(xp: number): number {
  let level = 1;
  LEVEL_THRESHOLDS.forEach((t, i) => {
    if (xp >= t) level = i + 1;
  });
  return level;
}

/** Tanggal lokal "YYYY-MM-DD" — satu format untuk aktivitas & target harian. */
export function localDateKey(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function todayKey(): string {
  return localDateKey(new Date());
}
/** Kunci tanggal n hari dari hari ini (negatif = ke belakang). */
export function dateKeyOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return localDateKey(d);
}
function isToday(iso: string): boolean {
  const d = new Date(iso);
  return !Number.isNaN(d.getTime()) && localDateKey(d) === localDateKey(new Date());
}

export interface Quest {
  id: string;
  title: string;
  desc: string;
  current: number;
  target: number;
  unit: string;
  xp: number;
  tab: TabId;
  learn?: "materi" | "rencana";
}

export interface Badge {
  id: string;
  title: string;
  desc: string;
  icon: string;
  unlocked: boolean;
  progress: string;
}

export interface GameState {
  xp: number;
  level: number;
  levelTitle: string;
  xpInLevel: number;
  xpForNextLevel: number; // 0 bila level tertinggi
  levelPct: number;
  streak: number;
  maxStreak: number;
  xpToday: number;
  dailyGoalXp: number;
  /** Target harian belajar aktif (menit) — ini yang menyalakan hari beruntun. */
  targetMinutes: number;
  todaySeconds: number;
  todayMet: boolean;
  /** Tanggal-tanggal yang apinya menyala (target tercapai / hari lama aktif). */
  metDates: string[];
  /** Waktu aktif per tanggal, untuk titik 7 hari terakhir. */
  dailySeconds: Record<string, number>;
  quests: Quest[];
  badges: Badge[];
  bossDone: boolean[];
  totalStars: number;
  maxStars: number;
  /** Hasil model bukti: Dipelajari vs Berani Bicara, bintang, IPK, Wisuda. */
  bukti: HasilBukti;
}

export function dayStars(
  rec: { done: boolean; bukti?: { quiz: string | null } | null } | undefined,
): number {
  // Bintang paham pertemuan ini: hanya kuis yang dijawab benar.
  // Selesai tanpa bukti = Dipelajari, bintangnya kosong — belajar
  // tetap tidak ditahan, yang dijaga hanya klaimnya.
  return rec?.done && rec.bukti?.quiz === "correct" ? 1 : 0;
}

export function computeGame(
  state: AppState,
  // Detik aktif hari ini yang masih hidup di client (belum semua tersimpan),
  // supaya bar target dan api bergerak saat itu juga.
  live?: { date: string; seconds: number },
): GameState {
  const assessed = state.profile?.assessed ?? false;
  const lessonsDone = state.doneLessons.length;
  const daysDone = state.days.filter((d) => d.done).length;
  const rungsDone = state.ladder.filter((l) => l.done).length;
  const chatUser = state.totals.chatUser;

  // Satu sumber kebenaran XP/bintang/IPK/Wisuda: model bukti.
  const bukti = hitungBukti({
    assessed,
    days: state.days,
    sessions: state.activity.sessions.map((x) => ({
      id: x.id, topic: x.topic, mode: "", seconds: x.seconds, hasMedia: x.hasMedia,
    })),
    evaluations: state.evaluations,
    missions: state.missions,
    exams: state.exams,
    ujianPerforma: Object.fromEntries(
      [1, 2, 3, 4, 5, 6, 7, 8].map((sem) => [
        String(sem),
        statusUjian(
          {
            exams: state.exams,
            activity: {
              sessions: state.activity.sessions.map((x) => ({
                topic: x.topic, seconds: x.seconds,
                mode: x.hasMedia ? "audio" : "tanpa-rekam", recorded: x.hasMedia,
              })),
            },
          },
          sem,
        ).performa,
      ]),
    ),
    ujianRefleksi: Object.fromEntries(
      [1, 2, 3, 4, 5, 6, 7, 8].map((sem) => [
        String(sem),
        statusUjian({ exams: state.exams, activity: { sessions: [] } }, sem).refleksi,
      ]),
    ),
    mataKuliah: MATA_KULIAH.map((mk) => ({ ...mk, jedaTopic: latihanRekamOf(mk.id).topic })),
    totalMisi: MISSIONS.length,
    ladderDone: rungsDone,
    portofolio: statusPortofolio(),
  });
  const xp = bukti.xp;
  const sessionCount = bukti.rekamanTerbukti;

  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= (LEVEL_THRESHOLDS[i] ?? 0)) level = i + 1;
  }
  const levelFloor = LEVEL_THRESHOLDS[level - 1] ?? 0;
  const levelCeil = LEVEL_THRESHOLDS[level] ?? 0;
  const xpInLevel = xp - levelFloor;
  const xpForNextLevel = levelCeil > 0 ? levelCeil - levelFloor : 0;
  const levelPct = xpForNextLevel > 0 ? Math.min(100, Math.round((xpInLevel / xpForNextLevel) * 100)) : 100;

  // --- Target harian & hari beruntun ---
  // Api menyala HANYA bila target menit belajar aktif hari itu tercapai,
  // seperti yang diminta pengguna ("target-targetnya misal 30 sehari, itu
  // buat nyalain streak"). Hari-hari SEBELUM pencatatan menit dimulai tidak
  // punya data menit, jadi hari lama yang benar-benar ada aktivitas belajar
  // tetap dihitung menyala — progres lama tidak dihukum oleh fitur baru.
  // Hari ini yang belum tercapai tidak memutus rangkaian kemarin.
  const activityIsos = [
    ...state.activity.lessons,
    ...state.activity.days,
    ...state.activity.ladder,
    ...state.activity.missions,
    ...state.activity.checklist,
    ...state.activity.sessions.map((x) => x.at),
    ...state.activity.evaluations,
    ...state.activity.chat,
    ...(state.profile?.assessed_at ? [state.profile.assessed_at] : []),
  ];
  const activityDays = new Set(
    activityIsos.map((iso) => localDateKey(new Date(iso))).filter((k) => !k.startsWith("NaN")),
  );
  const today = todayKey();
  const targetMinutes = state.daily.targetMinutes;
  const dailyMap = new Map(state.daily.days.map((d) => [d.date, { ...d }]));
  if (live && live.seconds > 0) {
    const row = dailyMap.get(live.date);
    dailyMap.set(live.date, {
      date: live.date,
      seconds: Math.max(row?.seconds ?? 0, live.seconds),
      targetMinutes: live.date === today ? targetMinutes : (row?.targetMinutes ?? targetMinutes),
    });
  }
  const trackingStart = [...dailyMap.keys()].sort()[0] ?? today;
  const met = new Set<string>();
  for (const d of activityDays) if (d < trackingStart) met.add(d);
  for (const row of dailyMap.values()) {
    if (row.seconds >= row.targetMinutes * 60) met.add(row.date);
  }
  const todaySeconds = dailyMap.get(today)?.seconds ?? 0;
  const todayMet = todaySeconds >= targetMinutes * 60;
  let streak = 0;
  {
    const cursor = new Date();
    if (!met.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (met.has(localDateKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
  }
  let maxStreak = 0;
  {
    const sorted = [...met]
      .map((k) => {
        const [y = 1970, m = 1, d = 1] = k.split("-").map(Number);
        return Date.UTC(y, m - 1, d);
      })
      .sort((a, b) => a - b);
    let run = 0;
    let prev = 0;
    for (const t of sorted) {
      run = prev > 0 && t - prev === 86400000 ? run + 1 : 1;
      maxStreak = Math.max(maxStreak, run);
      prev = t;
    }
  }

  // --- Aktivitas & XP hari ini (Tugas Hari Ini) ---
  // XP hari ini mengikuti model bukti: pertemuan dipelajari hari ini
  // (+ kuis benar/mencoba dari buktinya), rekaman terbukti hari ini,
  // tangga hari ini. Chat, Perpustakaan, checklist, naskah, catatan
  // manual: 0 XP. Misi transfer tidak punya tanggal di state, jadi
  // tidak dihitung di sini (XP totalnya tetap masuk lewat bukti).
  const daysTodayRows = state.days.filter((d) => d.done && d.done_at && isToday(d.done_at));
  const daysToday = daysTodayRows.length;
  const rungsToday = state.activity.ladder.filter(isToday).length;
  const sessionsToday = state.activity.sessions.filter((x) => isToday(x.at));
  const rekamanToday = sessionsToday.filter((x) => x.hasMedia);
  const secondsToday = rekamanToday.reduce((a, x) => a + x.seconds, 0);
  const chatToday = state.activity.chat.filter(isToday).length;
  const assessedToday = state.profile?.assessed_at ? isToday(state.profile.assessed_at) : false;
  const xpToday =
    (assessedToday ? XP.assessment : 0) +
    daysTodayRows.reduce(
      (a, d) =>
        a + XP.studied +
        (d.bukti?.quiz === "correct" ? XP.quizCorrect : 0) +
        (d.bukti?.spoke === "tried" ? XP.spokeTried : 0),
      0,
    ) +
    rungsToday * XP.rung +
    Math.min(XP_BUKTI.sessionTotalCap, rekamanToday.reduce((a, x) => a + sessionXp(x.seconds, x.hasMedia), 0));

  const quests: Quest[] = [
    {
      id: "quest-pertemuan",
      title: "Selesaikan 1 pertemuan",
      desc: "Dipelajari saja sudah dihitung; kuis benar memberi bintang paham",
      current: Math.min(1, daysToday),
      target: 1,
      unit: "pertemuan",
      xp: XP.studied,
      tab: "main",
    },
    {
      id: "quest-rekam",
      title: "Rekam 1 sesi bicara",
      desc: "Rekaman tersimpan privat di perangkatmu; catatan manual tanpa XP",
      current: Math.min(1, rekamanToday.length),
      target: 1,
      unit: "sesi",
      xp: XP.sessionBase,
      tab: "latihan",
    },
    {
      id: "quest-bicara",
      title: "Bicara total 2 menit",
      desc: "Kumpulkan dari rekaman latihanmu hari ini",
      current: Math.min(120, secondsToday),
      target: 120,
      unit: "detik",
      // Tanpa XP tambahan sendiri: XP-nya sudah termasuk di sesi latihanmu.
      xp: 0,
      tab: "latihan",
    },
    {
      id: "quest-pelatih",
      title: "Ngobrol dengan Guru AI",
      desc: "Tanya satu hal atau minta dilatih dadakan (tanpa XP, ini belajar)",
      current: Math.min(1, chatToday),
      target: 1,
      unit: "pesan",
      xp: 0,
      tab: "ngobrol",
    },
  ];

  // --- Tantangan akhir mata kuliah ---
  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  // Tantangan dari misi hanya bila transfer terbukti (ada refleksi).
  const missionKeys = new Set(
    state.missions.filter((m) => m.note.trim().length > 0).map((m) => m.key),
  );
  // Tantangan hanya terhitung bila pertemuan mata kuliahnya tuntas, dan
  // satu sesi hanya boleh menyelesaikan SATU tantangan — rekaman 5 menit tidak
  // membuka keempat tantangan sekaligus. Sesi bertopik tantangan itu sendiri
  // diprioritaskan; sesi bebas yang cukup panjang mengisi tantangan terawal
  // yang belum selesai.
  const weekDoneFlags = CHAPTERS.map((c) => LEVELS.slice(c.from - 1, c.to).every((l) => dayMap.get(l.level)?.done));
  const bossDone = BOSSES.map((_, i) => {
    if (!weekDoneFlags[i]) return false;
    if (i === 2 && missionKeys.has("misi-cerita")) return true;
    if (i === 3 && missionKeys.has("misi-panggung")) return true;
    if (i === 4 && missionKeys.has("misi-cerita-nyata")) return true;
    if (i === 6 && missionKeys.has("misi-presentasi-kerja")) return true;
    if (i === 7 && missionKeys.has("misi-sambutan")) return true;
    if (i === 8 && missionKeys.has("misi-tanya-jawab")) return true;
    if (i === 9 && missionKeys.has("misi-panggung-besar")) return true;
    return false;
  });
  const usedSessions = new Set<number>();
  const topicMatches = (topic: string, i: number) =>
    topic === BOSSES[i]!.topic ||
    topic.startsWith(`Tantangan Bab ${i + 1}`) ||
    topic.startsWith(`Tantangan Minggu ${i + 1}`) ||
    (i === 9 && topic.startsWith("Tantangan Terakhir")) ||
    (i === 3 && topic.startsWith("Tantangan Terakhir"));
  for (const pass of ["topic", "any"] as const) {
    BOSSES.forEach((b, i) => {
      if (bossDone[i] || !weekDoneFlags[i]) return;
      const found = state.activity.sessions.find(
        (x) =>
          x.hasMedia &&
          !usedSessions.has(x.id) &&
          x.seconds >= b.minSeconds &&
          (pass === "topic" ? topicMatches(x.topic, i) : !BOSSES.some((_, j) => topicMatches(x.topic, j))),
      );
      if (found) {
        usedSessions.add(found.id);
        bossDone[i] = true;
      }
    });
  }

  // --- Bintang: hanya dari bukti (maks 125, lihat bukti.ts) ---
  const totalStars = bukti.totalStars;
  const maxStars = bukti.maxStars;

  // --- Lencana pencapaian ---
  const stageDone = () => RAK_SUARA_JELAS.every((id) => state.doneLessons.includes(id));
  const badges: Badge[] = [
    {
      id: "berani-pertama",
      title: "Berani Pertama",
      desc: "Selesaikan Penilaian Awal dan kenali titik startmu",
      icon: "egg",
      unlocked: assessed,
      progress: assessed ? "Selesai" : "Belum mulai",
    },
    {
      id: "rekaman-pertama",
      title: "Rekaman Pertama",
      desc: "Simpan rekaman terbukti pertamamu di menu Latihan",
      icon: "mic",
      unlocked: sessionCount >= 1,
      progress: `${Math.min(1, sessionCount)}/1 rekaman`,
    },
    {
      id: "napas-tenang",
      title: "Napas Tenang",
      desc: "Baca bacaan pernapasan Perpustakaan (tanpa XP)",
      icon: "wind",
      unlocked: state.doneLessons.includes("1-2"),
      progress: state.doneLessons.includes("1-2") ? "Selesai" : "Bacaan 1-2",
    },
    {
      id: "suara-jelas",
      title: "Suara Jelas",
      desc: "Baca rak Perpustakaan Suara yang Jelas (tanpa XP)",
      icon: "volume",
      unlocked: stageDone(),
      progress: `${RAK_SUARA_JELAS.filter((id) => state.doneLessons.includes(id)).length}/${RAK_SUARA_JELAS.length} bacaan`,
    },
    {
      id: "naik-tangga",
      title: "Naik Tangga",
      desc: "Buat 1 langkah Berani Bertahap terasa aman",
      icon: "footprints",
      unlocked: rungsDone >= 1,
      progress: `${rungsDone}/10 tangga`,
    },
    {
      id: "tangga-lima",
      title: "Separuh Tangga",
      desc: "5 langkah Berani Bertahap terasa aman",
      icon: "flag",
      unlocked: rungsDone >= 5,
      progress: `${Math.min(5, rungsDone)}/5 tangga`,
    },
    {
      id: "boss-pertama",
      title: "Penakluk Tantangan",
      desc: "Selesaikan tantangan akhir mata kuliah pertamamu",
      icon: "swords",
      unlocked: bossDone.some(Boolean),
      progress: `${bossDone.filter(Boolean).length}/${BOSSES.length} tantangan`,
    },
    {
      id: "streak-3",
      title: "Api 3 Hari",
      desc: "Capai target harianmu 3 hari berturut-turut",
      icon: "flame",
      unlocked: maxStreak >= 3,
      progress: `Terbaik ${maxStreak} hari`,
    },
    {
      id: "streak-7",
      title: "Api Seminggu",
      desc: "Capai target harianmu 7 hari berturut-turut",
      icon: "flame",
      unlocked: maxStreak >= 7,
      progress: `Terbaik ${maxStreak} hari`,
    },
    {
      id: "sepuluh-sesi",
      title: "Rajin Rekam",
      desc: "Kumpulkan 10 rekaman terbukti",
      icon: "video",
      unlocked: sessionCount >= 10,
      progress: `${Math.min(10, sessionCount)}/10 rekaman`,
    },
    {
      id: "penulis-naskah",
      title: "Penulis Naskah",
      desc: "Buat naskah pertamamu",
      icon: "pen",
      unlocked: state.drafts.length >= 1,
      progress: `${Math.min(1, state.drafts.length)}/1 naskah`,
    },
    {
      id: "sahabat-ai",
      title: "Sahabat Pelatih",
      desc: "Kirim 5 pesan ke pelatih AI",
      icon: "messages",
      unlocked: chatUser >= 5,
      progress: `${Math.min(5, chatUser)}/5 pesan`,
    },
    {
      id: "tampil-nyata",
      title: "Tampil Nyata",
      desc: "Selesaikan misi tampil nyata pertama + refleksinya",
      icon: "trophy",
      unlocked: bukti.transfer >= 1,
      progress: `${bukti.transfer}/${MISSIONS.length} misi + refleksi`,
    },
    {
      id: "panggung-kecil",
      title: "Bintang Panggung Kecil",
      desc: "Bicara 3–5 menit di depan kelompok kecil",
      icon: "crown",
      unlocked: missionKeys.has("misi-panggung"),
      progress: missionKeys.has("misi-panggung") ? "Selesai" : "Misi puncak",
    },
    {
      id: "semua-pelajaran",
      title: "Sarjana Public Speaking",
      desc: `Baca semua ${TOTAL_LESSONS} bacaan Perpustakaan (tanpa XP)`,
      icon: "book",
      unlocked: lessonsDone >= TOTAL_LESSONS,
      progress: `${lessonsDone}/${TOTAL_LESSONS} bacaan`,
    },
    {
      id: "juara-28",
      title: "Fondasi Kuat",
      desc: "Selesaikan Semester 1–3 (pertemuan 1–33)",
      icon: "medal",
      unlocked: daysDone >= 28,
      progress: `${Math.min(28, daysDone)}/28 pertemuan`,
    },
    {
      id: "separuh-jalan",
      title: "Separuh Gunung",
      desc: "Pelajari 50 dari 100 pertemuan",
      icon: "flag",
      unlocked: daysDone >= 50,
      progress: `${Math.min(50, daysDone)}/50 pertemuan`,
    },
    {
      id: "juara-100",
      title: "Public Speaker Handal",
      desc: "Pelajari seluruh 100 pertemuan sampai puncak",
      icon: "crown",
      unlocked: daysDone >= TOTAL_LEVELS,
      progress: `${daysDone}/${TOTAL_LEVELS} pertemuan`,
    },
    {
      id: "lima-puluh-sesi",
      title: "Jam Terbang Tinggi",
      desc: "Kumpulkan 50 rekaman terbukti",
      icon: "video",
      unlocked: sessionCount >= 50,
      progress: `${Math.min(50, sessionCount)}/50 rekaman`,
    },
  ];

  return {
    xp,
    level,
    levelTitle: LEVEL_TITLES[level - 1] ?? "Legenda Public Speaking",
    xpInLevel,
    xpForNextLevel,
    levelPct,
    streak,
    maxStreak,
    xpToday,
    dailyGoalXp: 40,
    targetMinutes,
    todaySeconds,
    todayMet,
    metDates: [...met].sort(),
    dailySeconds: Object.fromEntries([...dailyMap.values()].map((d) => [d.date, d.seconds])),
    quests,
    badges,
    bossDone,
    totalStars,
    maxStars,
    bukti,
  };
}

export interface NextStep {
  label: string;
  detail: string;
  tab: TabId;
  learn?: "penilaian" | "materi" | "rencana";
  day?: number;
  exam?: number;
  studioTopic?: string;
}

// Langkah berikutnya mengikuti peta kuliah: penilaian → pertemuan/
// ujian → tantangan mata kuliah → bukti Wisuda → latihan bebas.
// Perpustakaan tidak pernah jadi langkah wajib (bacaan bebas, tanpa XP).
export function nextStep(state: AppState, game: GameState): NextStep {
  const hasProgress =
    state.days.some((d) => d.done) || state.doneLessons.length > 0 || state.totals.sessions > 0;
  if (!state.profile?.assessed && !hasProgress) {
    return {
      label: "Isi Penilaian Awal",
      detail: "Supaya pertemuan pertamamu pas untukmu.",
      tab: "saya",
      learn: "penilaian",
    };
  }
  // Gerbang ujian semester didahulukan: langkah berikutnya tidak
  // pernah menunjuk pertemuan yang masih terkunci ujian.
  const langkah = langkahBerikutnya(state);
  if (langkah.kind === "ujian") {
    return {
      label: `Ujian Semester ${langkah.semester}`,
      detail: "Lulus membuka semester berikutnya. Belum lulus boleh coba lagi, tanpa hukuman.",
      tab: "main",
      exam: langkah.semester,
    };
  }
  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  for (let ci = 0; ci < CHAPTERS.length; ci++) {
    const chapter = CHAPTERS[ci]!;
    for (let level = chapter.from; level <= chapter.to; level++) {
      if (!dayMap.get(level)?.done) {
        const def = LEVELS[level - 1]!;
        return {
          label: `Pertemuan ${level}: ${def.title}`,
          detail: def.task,
          tab: "main",
          learn: "rencana",
          day: level,
        };
      }
    }
    if (!game.bossDone[ci]) {
      const boss = BOSSES[ci]!;
      return {
        label: boss.title,
        detail: boss.challenge,
        tab: "latihan",
        studioTopic: boss.topic,
      };
    }
  }
  // 100 pertemuan dipelajari bukan otomatis Wisuda: klaim Wisuda
  // hanya dari bukti lengkap (lihat bukti.ts).
  if (!game.bukti.wisuda) {
    const kurang = game.bukti.wisudaSyarat.filter((x) => !x.done).map((x) => x.label);
    return {
      label: "Lengkapi bukti Wisuda",
      detail: `100 pertemuan dipelajari. Yang belum terbukti: ${kurang.join("; ")}.`,
      tab: "saya",
    };
  }
  return {
    label: "Latihan bebas",
    detail: "Wisuda terbukti dari ujian, rekaman, dan misi nyata. Pertahankan apimu dengan satu sesi bicara hari ini.",
    tab: "latihan",
  };
}
