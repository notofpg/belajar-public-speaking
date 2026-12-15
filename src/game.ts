// Mesin game Bicara: XP, level pemain, hari beruntun, Tugas Hari Ini, lencana,
// dan Tantangan Akhir Minggu — semuanya DIHITUNG dari progres belajar asli pengguna
// (pelajaran, hari rencana, tangga, sesi, misi, chat), bukan data pura-pura.
// Progres lama otomatis jadi XP awal; tidak ada yang hilang.

import { STAGES, TOTAL_LESSONS } from "./content";
import { MISSIONS, WEEKS } from "./curriculum";
import type { AppState, TabId } from "./types";

export const XP = {
  assessment: 20,
  lesson: 15,
  day: 20,
  rung: 30,
  sessionBase: 20,
  evaluation: 15,
  mission: 50,
  chatMessage: 5,
  chatCap: 50,
  draft: 10,
  draftCap: 30,
  checklistItem: 2,
} as const;

export function sessionXp(seconds: number): number {
  return XP.sessionBase + Math.min(20, Math.floor(seconds / 60) * 5);
}

// Ambang XP kumulatif untuk naik level pemain.
const LEVEL_THRESHOLDS = [0, 50, 120, 220, 350, 520, 730, 980, 1280, 1650, 2100, 2650, 3300];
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
  "Master Panggung",
  "Bintang Panggung Besar",
  "Suara Legenda",
  "Legenda Bicara",
];

export interface BossDef {
  week: number;
  title: string;
  challenge: string;
  topic: string;
  minSeconds: number;
}

export const BOSSES: BossDef[] = [
  {
    week: 1,
    title: "Tantangan Akhir Minggu 1: Suara Pertamamu",
    challenge: "Rekam bicara 1 menit penuh di tempat Latihan. Topik bebas yang kamu kuasai.",
    topic: "Tantangan Minggu 1 — bicara 1 menit penuh",
    minSeconds: 60,
  },
  {
    week: 2,
    title: "Tantangan Akhir Minggu 2: Dua Menit Jelas",
    challenge: "Rekam bicara 2 menit dengan jeda menggantikan kata pengisi.",
    topic: "Tantangan Minggu 2 — bicara 2 menit jelas",
    minSeconds: 120,
  },
  {
    week: 3,
    title: "Tantangan Akhir Minggu 3: Tiga Menit Rapi",
    challenge: "Bicara 3 menit dengan awal–isi–penutup, direkam di tempat Latihan.",
    topic: "Tantangan Minggu 3 — bicara 3 menit rapi",
    minSeconds: 180,
  },
  {
    week: 4,
    title: "Tantangan Terakhir: Panggung Kecilmu",
    challenge: "Bicara 3–5 menit seperti tampil sungguhan. Rekam di tempat Latihan, atau tampil di depan kelompok kecil.",
    topic: "Tantangan Terakhir — bicara 3–5 menit seperti tampil sungguhan",
    minSeconds: 180,
  },
];

export const UNIT_COLORS = [
  { bg: "#46a302", dark: "#357a01", soft: "#e5f6d8" },
  { bg: "#0f8fd0", dark: "#0b6fa3", soft: "#ddf4ff" },
  { bg: "#8b46c7", dark: "#6d33a0", soft: "#f3e8ff" },
  { bg: "#c77400", dark: "#9a5a00", soft: "#ffefd6" },
];

export function levelForXp(xp: number): number {
  let level = 1;
  LEVEL_THRESHOLDS.forEach((t, i) => {
    if (xp >= t) level = i + 1;
  });
  return level;
}

function localDateKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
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
  quests: Quest[];
  badges: Badge[];
  bossDone: boolean[];
  totalStars: number;
  maxStars: number;
}

export function dayStars(rec: { done: boolean; anxietyBefore: number; anxietyAfter: number } | undefined): number {
  if (!rec?.done) return 0;
  let stars = 1;
  if (rec.anxietyBefore >= 0 && rec.anxietyAfter >= 0) stars += 1;
  if (rec.anxietyAfter >= 0 && (rec.anxietyAfter <= 3 || (rec.anxietyBefore >= 0 && rec.anxietyAfter < rec.anxietyBefore))) stars += 1;
  return stars;
}

export function computeGame(state: AppState): GameState {
  const assessed = state.profile?.assessed ?? false;
  const lessonsDone = state.doneLessons.length;
  const daysDone = state.days.filter((d) => d.done).length;
  const rungsDone = state.ladder.filter((l) => l.done).length;
  const missionsDone = state.missions.length;
  // Total sepanjang masa dari penyimpanan lokal; daftar sesi/chat yang ditampilkan dibatasi.
  const chatUser = state.totals.chatUser;
  const sessionCount = state.totals.sessions;

  const xp =
    (assessed ? XP.assessment : 0) +
    lessonsDone * XP.lesson +
    daysDone * XP.day +
    rungsDone * XP.rung +
    state.totals.sessionXp +
    state.totals.evaluations * XP.evaluation +
    missionsDone * XP.mission +
    Math.min(XP.chatCap, chatUser * XP.chatMessage) +
    Math.min(XP.draftCap, state.drafts.length * XP.draft) +
    state.checkedItems.length * XP.checklistItem;

  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= (LEVEL_THRESHOLDS[i] ?? 0)) level = i + 1;
  }
  const levelFloor = LEVEL_THRESHOLDS[level - 1] ?? 0;
  const levelCeil = LEVEL_THRESHOLDS[level] ?? 0;
  const xpInLevel = xp - levelFloor;
  const xpForNextLevel = levelCeil > 0 ? levelCeil - levelFloor : 0;
  const levelPct = xpForNextLevel > 0 ? Math.min(100, Math.round((xpInLevel / xpForNextLevel) * 100)) : 100;

  // --- Hari beruntun dari tanggal aktivitas asli ---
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
  const activeDays = new Set(activityIsos.map((iso) => localDateKey(new Date(iso))));
  let streak = 0;
  {
    const cursor = new Date();
    if (!activeDays.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (activeDays.has(localDateKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
  }
  let maxStreak = 0;
  {
    const sorted = [...activeDays]
      .map((k) => {
        const [y = 1970, m = 0, d = 1] = k.split("-").map(Number);
        return Date.UTC(y, m, d);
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
  const lessonsToday = state.activity.lessons.filter(isToday).length;
  const daysToday = state.activity.days.filter(isToday).length;
  const rungsToday = state.activity.ladder.filter(isToday).length;
  const missionsToday = state.activity.missions.filter(isToday).length;
  const sessionsToday = state.activity.sessions.filter((x) => isToday(x.at));
  const secondsToday = sessionsToday.reduce((a, x) => a + x.seconds, 0);
  const evalsToday = state.activity.evaluations.filter(isToday).length;
  const chatToday = state.activity.chat.filter(isToday).length;
  const checklistToday = state.activity.checklist.filter(isToday).length;
  const draftsToday = state.drafts.filter((d) => isToday(d.created_at)).length;
  const assessedToday = state.profile?.assessed_at ? isToday(state.profile.assessed_at) : false;
  // XP berbatas (chat/naskah) dihitung selisih batasnya, supaya XP hari ini
  // tidak lebih besar dari kenaikan XP total yang sebenarnya.
  const chatXpToday =
    Math.min(XP.chatCap, chatUser * XP.chatMessage) -
    Math.min(XP.chatCap, Math.max(0, chatUser - chatToday) * XP.chatMessage);
  const draftXpToday =
    Math.min(XP.draftCap, state.drafts.length * XP.draft) -
    Math.min(XP.draftCap, Math.max(0, state.drafts.length - draftsToday) * XP.draft);
  const xpToday =
    (assessedToday ? XP.assessment : 0) +
    lessonsToday * XP.lesson +
    daysToday * XP.day +
    rungsToday * XP.rung +
    missionsToday * XP.mission +
    sessionsToday.reduce((a, x) => a + sessionXp(x.seconds), 0) +
    evalsToday * XP.evaluation +
    checklistToday * XP.checklistItem +
    chatXpToday +
    draftXpToday;

  const quests: Quest[] = [
    {
      id: "quest-level",
      title: "Selesaikan 1 level",
      desc: "Satu pelajaran atau satu hari rencana",
      current: Math.min(1, lessonsToday + daysToday),
      target: 1,
      unit: "level",
      xp: XP.day,
      tab: "main",
    },
    {
      id: "quest-rekam",
      title: "Rekam 1 sesi bicara",
      desc: "Rekam video, suara, atau catat latihanmu",
      current: Math.min(1, sessionsToday.length),
      target: 1,
      unit: "sesi",
      xp: XP.sessionBase,
      tab: "latihan",
    },
    {
      id: "quest-bicara",
      title: "Bicara total 2 menit",
      desc: "Kumpulkan dari sesi-sesi latihanmu hari ini",
      current: Math.min(120, secondsToday),
      target: 120,
      unit: "detik",
      // Tanpa XP tambahan sendiri: XP-nya sudah termasuk di sesi latihanmu.
      xp: 0,
      tab: "latihan",
    },
    {
      id: "quest-pelatih",
      title: "Ngobrol dengan pelatih AI",
      desc: "Tanya satu hal atau minta dilatih dadakan",
      current: Math.min(1, chatToday),
      target: 1,
      unit: "pesan",
      xp: XP.chatMessage,
      tab: "ngobrol",
    },
  ];

  // --- Tantangan Akhir Minggu ---
  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  const missionKeys = new Set(state.missions.map((m) => m.key));
  // Tantangan akhir minggu hanya terhitung bila 7 level minggunya tuntas, dan
  // satu sesi hanya boleh menyelesaikan SATU tantangan — rekaman 5 menit tidak
  // membuka keempat tantangan sekaligus. Sesi bertopik tantangan itu sendiri
  // diprioritaskan; sesi bebas yang cukup panjang mengisi tantangan terawal
  // yang belum selesai.
  const weekDoneFlags = BOSSES.map((_, i) => (WEEKS[i]?.days ?? []).every((d) => dayMap.get(d.day)?.done));
  const bossDone = BOSSES.map((_, i) => {
    if (!weekDoneFlags[i]) return false;
    if (i === 2 && missionKeys.has("misi-cerita")) return true;
    if (i === 3 && missionKeys.has("misi-panggung")) return true;
    return false;
  });
  const usedSessions = new Set<number>();
  const topicMatches = (topic: string, i: number) =>
    topic === BOSSES[i]!.topic || topic.startsWith(i === 3 ? "Tantangan Terakhir" : `Tantangan Minggu ${i + 1}`);
  for (const pass of ["topic", "any"] as const) {
    BOSSES.forEach((b, i) => {
      if (bossDone[i] || !weekDoneFlags[i]) return;
      const found = state.activity.sessions.find(
        (x) =>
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

  // --- Bintang ---
  const totalStars =
    WEEKS.flatMap((w) => w.days).reduce((a, d) => a + dayStars(dayMap.get(d.day)), 0) +
    bossDone.filter(Boolean).length * 3 +
    lessonsDone;
  const maxStars = 28 * 3 + 4 * 3 + TOTAL_LESSONS;

  // --- Lencana pencapaian ---
  const stageDone = (idx: number) => (STAGES[idx]?.lessons ?? []).every((l) => state.doneLessons.includes(l.id));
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
      desc: "Simpan latihan rekaman pertamamu",
      icon: "mic",
      unlocked: sessionCount >= 1,
      progress: `${Math.min(1, sessionCount)}/1 sesi`,
    },
    {
      id: "napas-tenang",
      title: "Napas Tenang",
      desc: "Selesaikan pelajaran pernapasan (Tahap 1)",
      icon: "wind",
      unlocked: state.doneLessons.includes("1-2"),
      progress: state.doneLessons.includes("1-2") ? "Selesai" : "Pelajaran 1-2",
    },
    {
      id: "suara-jelas",
      title: "Suara Jelas",
      desc: "Selesaikan semua pelajaran Tahap 2: Suara yang Jelas",
      icon: "volume",
      unlocked: stageDone(1),
      progress: `${(STAGES[1]?.lessons ?? []).filter((l) => state.doneLessons.includes(l.id)).length}/${STAGES[1]?.lessons.length ?? 0} pelajaran`,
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
      desc: "Selesaikan tantangan akhir minggu pertamamu",
      icon: "swords",
      unlocked: bossDone.some(Boolean),
      progress: `${bossDone.filter(Boolean).length}/4 tantangan`,
    },
    {
      id: "streak-3",
      title: "Api 3 Hari",
      desc: "Latihan 3 hari berturut-turut",
      icon: "flame",
      unlocked: maxStreak >= 3,
      progress: `Terbaik ${maxStreak} hari`,
    },
    {
      id: "streak-7",
      title: "Api Seminggu",
      desc: "Latihan 7 hari berturut-turut",
      icon: "flame",
      unlocked: maxStreak >= 7,
      progress: `Terbaik ${maxStreak} hari`,
    },
    {
      id: "sepuluh-sesi",
      title: "Rajin Rekam",
      desc: "Kumpulkan 10 sesi latihan",
      icon: "video",
      unlocked: sessionCount >= 10,
      progress: `${Math.min(10, sessionCount)}/10 sesi`,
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
      desc: "Selesaikan misi tampil nyata pertamamu",
      icon: "trophy",
      unlocked: missionsDone >= 1,
      progress: `${missionsDone}/${MISSIONS.length} misi`,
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
      title: "Sarjana Bicara",
      desc: `Selesaikan semua ${TOTAL_LESSONS} pelajaran`,
      icon: "book",
      unlocked: lessonsDone >= TOTAL_LESSONS,
      progress: `${lessonsDone}/${TOTAL_LESSONS} pelajaran`,
    },
    {
      id: "juara-28",
      title: "Juara 28 Hari",
      desc: "Selesaikan seluruh rencana 4 minggu",
      icon: "medal",
      unlocked: daysDone >= 28,
      progress: `${daysDone}/28 hari`,
    },
  ];

  return {
    xp,
    level,
    levelTitle: LEVEL_TITLES[level - 1] ?? "Legenda Bicara",
    xpInLevel,
    xpForNextLevel,
    levelPct,
    streak,
    maxStreak,
    xpToday,
    dailyGoalXp: 40,
    quests,
    badges,
    bossDone,
    totalStars,
    maxStars,
  };
}

export interface NextStep {
  label: string;
  detail: string;
  tab: TabId;
  learn?: "penilaian" | "materi" | "rencana";
  day?: number;
  studioTopic?: string;
}

// Langkah berikutnya mengikuti peta level: penilaian → level/tantangan per minggu →
// pelajaran tersisa → misi → latihan bebas.
export function nextStep(state: AppState, game: GameState): NextStep {
  const hasProgress =
    state.days.some((d) => d.done) || state.doneLessons.length > 0 || state.totals.sessions > 0;
  if (!state.profile?.assessed && !hasProgress) {
    return {
      label: "Isi Penilaian Awal",
      detail: "Supaya level pertamamu pas untukmu.",
      tab: "saya",
      learn: "penilaian",
    };
  }
  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  for (let wi = 0; wi < WEEKS.length; wi++) {
    const week = WEEKS[wi]!;
    for (const d of week.days) {
      if (!dayMap.get(d.day)?.done) {
        return {
          label: `Level ${d.day} berikutnya`,
          detail: d.task,
          tab: "main",
          learn: "rencana",
          day: d.day,
        };
      }
    }
    if (!game.bossDone[wi]) {
      const boss = BOSSES[wi]!;
      return {
        label: boss.title,
        detail: boss.challenge,
        tab: "latihan",
        studioTopic: boss.topic,
      };
    }
  }
  if (state.doneLessons.length < TOTAL_LESSONS) {
    return {
      label: "Materi berikutnya",
      detail: `${state.doneLessons.length} dari ${TOTAL_LESSONS} materi selesai. Satu materi lagi, dapat 15 XP.`,
      tab: "materi",
      learn: "materi",
    };
  }
  if (state.missions.length < MISSIONS.length) {
    return {
      label: "Misi Tampil Nyata",
      detail: "Peta selesai! Sekarang buktikan di depan orang sungguhan, satu misi kecil dulu.",
      tab: "saya",
    };
  }
  return {
    label: "Latihan bebas",
    detail: "Semua level selesai. Pertahankan apimu dengan satu sesi bicara hari ini.",
    tab: "latihan",
  };
}
