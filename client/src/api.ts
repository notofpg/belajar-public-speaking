// Lapisan adaptasi website (satu-satunya bagian yang berbeda dari Space).
// UI/avatar/layout/teks disalin persis dari Space Muse bicara; di Muse data
// hidup di server Space, di website data yang sama hidup di browser pengguna
// sendiri (localStorage + IndexedDB untuk rekaman), per Chrome, tidak dicampur
// antar pengguna. Bentuk data & nama action sama persis dengan server Space
// (server/src/actions.ts) supaya file UI tidak perlu diubah sama sekali.
import {
  detectProvider, loadKeys, maskKey, PROVIDER_LABEL, saveKeys,
  type Provider, type SavedKey,
} from "./provider-keys";

// Panggilan AI (provider.ts) dimuat malas saat benar-benar dipakai,
// supaya chunk awal Beranda ringan di HP lemah.
const providerMod = () => import("./provider");
import type { BuktiPertemuan } from "./bukti";
import { evaluasiAiSungguhan, xpSesi, XP_BUKTI } from "./bukti";
import {
  latihanAllSessions, latihanClearAll, latihanDeleteSession,
  latihanGetMedia, latihanMigrateMissing, latihanPutSession,
  type LatihanRow,
} from "./latihan-db";

export type ApiResponse<T, K extends keyof T> = T[K] extends (
  args: never,
) => Promise<infer R>
  ? R
  : never;
export type ApiRequest<T, K extends keyof T> = T[K] extends (
  args: infer A,
) => Promise<unknown>
  ? A
  : never;

const STORE_KEY = "belajar-public-speaking-state-v1";
const OLD_PROGRESS_KEY = "bicara-gunung-progress-v1";
const nowIso = () => new Date().toISOString();
const ok = { ok: true as const };

interface ProfileRow {
  name: string; baselineAnxiety: number; fearedSituation: string;
  experience: string; goal: string; dailyMinutes: number; startRung: number;
  assessed_at: string | null;
}
interface DoneRow { done: boolean; at: string }
type SessionRow = LatihanRow;
interface EvalRow {
  id: number; sessionId: number | null; source: string; overall: number;
  structure: number; clarity: number; delivery: number; strengths: string[];
  improvements: string[]; advice: string; created_at: string;
}
interface DraftRow {
  id: number; kind: string; title: string; opening: string; body: string;
  closing: string; created_at: string; updated_at: string;
}
interface Store {
  profile: ProfileRow | null;
  lessons: Record<string, DoneRow>;
  days: Record<string, DoneRow & { anxietyBefore: number; anxietyAfter: number; bukti?: BuktiPertemuan | null }>;
  ladder: Record<string, DoneRow & { anxiety: number }>;
  checklist: Record<string, DoneRow>;
  missions: Record<string, DoneRow & { note: string }>;
  sessions: SessionRow[]; evaluations: EvalRow[]; drafts: DraftRow[];
  chat: { id: number; role: string; text: string; created_at: string }[];
  chatTotalUser: number; aiMode: "bawaan" | "key"; activeKey: string; aiLastPath?: "key" | "server" | "lokal";
  // Target harian (menit belajar aktif) + waktu aktif per tanggal lokal,
  // sama persis dengan tabel daily_activity di Muse.
  dailyTargetMinutes: number;
  dailyDays: Record<string, { seconds: number; targetMinutes: number }>;
  // Skor terbaik ujian tiap semester (kunci "1".."8"), sama seperti
  // pengaturan semester_exams di Muse.
  exams: Record<string, number>;
  nextId: number;
}
const emptyStore = (): Store => ({
  profile: null, lessons: {}, days: {}, ladder: {}, checklist: {},
  missions: {}, sessions: [], evaluations: [], drafts: [], chat: [],
  chatTotalUser: 0, aiMode: "bawaan", activeKey: "", nextId: 1,
  dailyTargetMinutes: 15, dailyDays: {}, exams: {},
});

function loadStore(): Store {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (raw) return { ...emptyStore(), ...(JSON.parse(raw) as Store) };
  } catch { /* mulai bersih */ }
  const store = emptyStore();
  // Migrasi progres website lama (Gunung) supaya level selesai tidak hilang.
  try {
    const old = JSON.parse(window.localStorage.getItem(OLD_PROGRESS_KEY) ?? "null") as
      { doneLevels?: number[]; journal?: { at: number; topic: string; seconds: number; rating: number; note: string }[] } | null;
    if (old?.doneLevels) {
      for (const d of old.doneLevels) {
        if (d >= 1 && d <= 100) store.days[String(d)] = { done: true, at: nowIso(), anxietyBefore: -1, anxietyAfter: -1 };
      }
    }
    if (old?.journal) {
      for (const j of old.journal) {
        store.sessions.push({
          id: store.nextId++, topic: j.topic || "Latihan", mode: "tanpa-rekam",
          seconds: j.seconds || 0, targetSeconds: 60, words: 0, fillers: 0,
          anxietyBefore: -1, anxietyAfter: -1, ratingVoice: j.rating || 0,
          ratingTempo: 0, ratingConfidence: 0, strength: "", improvement: "",
          transcript: j.note || "", hasMedia: false, mediaMime: null,
          created_at: new Date(j.at || Date.now()).toISOString(),
        });
      }
    }
  } catch { /* abaikan */ }
  return store;
}
function saveStore(s: Store) {
  window.localStorage.setItem(STORE_KEY, JSON.stringify(s));
}
function completionAt(existing: DoneRow | undefined, done: boolean): string {
  return done && existing?.done ? existing.at : nowIso();
}

// Bukti yang sudah terbukti tidak hilang karena pengulangan: kuis
// pernah benar tetap benar, pernah mencoba tetap tercatat. Yang
// belum terbukti boleh naik kelas di kunjungan berikutnya.
function mergeBukti(
  lama: BuktiPertemuan | null | undefined,
  baru: BuktiPertemuan | undefined,
): BuktiPertemuan | null {
  if (!baru) return lama ?? null;
  return {
    studied: (lama?.studied ?? false) || baru.studied,
    quiz: lama?.quiz === "correct" || baru.quiz === "correct"
      ? "correct"
      : baru.quiz ?? lama?.quiz ?? null,
    spoke: lama?.spoke === "tried" || baru.spoke === "tried"
      ? "tried"
      : baru.spoke ?? lama?.spoke ?? null,
    video: lama?.video === "done" || baru.video === "done"
      ? "done"
      : baru.video ?? lama?.video ?? null,
    transfer: lama?.transfer === "done" || baru.transfer === "done"
      ? "done"
      : baru.transfer ?? lama?.transfer ?? null,
    transferNote: baru.transfer === "done" ? (baru.transferNote ?? "") : (lama?.transferNote ?? ""),
  };
}

// Sesi gabungan: riwayat Latihan (IndexedDB) + sesi lama localStorage
// yang belum termigrasi, unik per id. Sesi lama disalin ke IndexedDB
// tanpa menghapus aslinya.
async function mergedSessions(store: Store): Promise<SessionRow[]> {
  try {
    await latihanMigrateMissing(store.sessions, mediaGet);
  } catch { /* migrasi gagal: sesi lama tetap tampil dari localStorage */ }
  let latihan: SessionRow[] = [];
  try {
    latihan = await latihanAllSessions();
  } catch { /* IndexedDB tidak tersedia: pakai localStorage saja */ }
  const byId = new Map<number, SessionRow>();
  for (const row of store.sessions) byId.set(row.id, row);
  for (const row of latihan) byId.set(row.id, row);
  return [...byId.values()].sort((a, b) => b.id - a.id);
}

// Rekaman sesi: IndexedDB (localStorage terlalu kecil untuk video).
function idb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open("belajar-public-speaking-media", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("media");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function mediaPut(id: number, blob: Blob) {
  const db = await idb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("media", "readwrite");
    tx.objectStore("media").put(blob, id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
async function mediaGet(id: number): Promise<Blob | null> {
  const db = await idb();
  return new Promise((resolve) => {
    const req = db.transaction("media").objectStore("media").get(id);
    req.onsuccess = () => resolve((req.result as Blob) ?? null);
    req.onerror = () => resolve(null);
  });
}
async function mediaDelete(id: number) {
  try {
    const db = await idb();
    db.transaction("media", "readwrite").objectStore("media").delete(id);
  } catch { /* abaikan */ }
}

const SPACE_PROVIDER: Record<Provider, string> = {
  gemini: "gemini", openai: "openai", claude: "anthropic",
  groq: "groq", openrouter: "openrouter",
};
function keyId(k: SavedKey) { return `${k.provider}-${k.addedAt}`; }
function orderedSavedKeys(store: Store): SavedKey[] {
  const keys = loadKeys();
  const active = keys.find((k) => keyId(k) === store.activeKey);
  return active ? [active, ...keys.filter((k) => k !== active)] : keys;
}
const NO_KEY_MSG =
  "Guru AI bisa langsung dipakai. Kunci AI sendiri bisa dipasang di Profil → Pengaturan (opsional, untuk yang paham).";

const CHAT_SYSTEM = `Kamu adalah Guru AI, guru public speaking pribadi di aplikasi Belajar Public Speaking. Muridmu belajar dari nol (banyak yang introvert dan grogi) menuju public speaker handal lewat kuliah 8 semester, 13 mata kuliah, 100 pertemuan. Jawab dalam Bahasa Indonesia yang hangat, sederhana, dan konkret seperti guru: beri contoh kalimat dan satu latihan kecil yang bisa langsung dicoba. Jangan terlalu panjang.`;
const EVAL_SYSTEM = `Kamu adalah Guru AI Belajar Public Speaking, guru public speaking berbahasa Indonesia yang suportif dan jujur. Nilai latihan bicara dari transkrip dan metrik. Balas HANYA JSON valid tanpa markdown: {"overall":0-100,"structure":0-100,"clarity":0-100,"delivery":0-100,"strengths":["..."],"improvements":["..."],"advice":"..."}. strengths 2-4 kekuatan konkret, improvements 2-4 perbaikan dengan cara konkret, advice satu sesi latihan berikutnya yang spesifik.`;


// Mode tanpa AI (website tanpa API key): panduan lokal langkah demi
// langkah dari materi aplikasi. Jelas bukan AI — labelnya di UI
// "Mode bawaan (tanpa API key)". Belajar tetap jalan penuh.
function localTeacherReply(text: string, nextLevel: number): string {
  const t = text.toLowerCase();
  if (t.includes("[mode: tenang") || t.includes("grogi") || t.includes("cemas") || t.includes("takut")) {
    return [
      "Tarik napas bareng aku ya. Ini mode bawaan tanpa AI, panduannya dari materi aplikasi.",
      "1. Napas kotak: tarik 4 hitungan, tahan 4, buang 4, tahan 4. Ulangi 3 kali.",
      "2. Longgarkan bahu dan rahang, senyum kecil. Badan rileks = suara lebih stabil.",
      "3. Ucapkan kalimat pembukamu sekali dengan suara keras. Pembuka yang lancar membuat sisanya jauh lebih ringan.",
      "Sudah lebih tenang? Buka menu Latihan, rekam 30 detik saja. Kecil tapi berani.",
    ].join("\n");
  }
  if (t.includes("[mode: dadakan") || t.includes("dadakan") || t.includes("spontan")) {
    return [
      "Latihan dadakan mode bawaan: topikmu adalah \u201csatu kebiasaan kecil yang mengubah hariku\u201d.",
      "Pakai pola PREP: Pendapat (1 kalimat) \u2192 Alasan \u2192 Contoh nyata \u2192 Pendapat lagi sebagai penutup.",
      "Target 60 detik. Buka menu Latihan \u2192 Bicara Dadakan, tekan Mulai Rekam, dan bicara sekarang \u2014 jangan dihafal dulu.",
      "Selesai? Ceritakan di sini bagian mana yang paling macet, nanti kuberi langkah berikutnya.",
    ].join("\n");
  }
  if (t.includes("[mode: simulasi") || t.includes("simulasi") || t.includes("penonton")) {
    return [
      "Simulasi penonton mode bawaan. Aku jadi penontonmu, jawab dengan suara keras ya, bukan diketik saja.",
      "Pertanyaan 1 (mudah): \u201cBoleh perkenalkan diri dan topikmu dalam 30 detik?\u201d",
      "Tips: nama \u2192 asal/peran \u2192 topik \u2192 satu kalimat kenapa topik ini penting buat penonton.",
      "Sudah dijawab? Tulis \u201csudah\u201d di sini, kulanjutkan pertanyaan yang lebih sulit.",
    ].join("\n");
  }
  if (t.includes("[mode: naskah") || t.includes("naskah") || t.includes("kerangka") || t.includes("pidato")) {
    return [
      "Kerangka bicara mode bawaan \u2014 isi titik-titiknya dengan topikmu:",
      "Pembuka (30 detik): satu pertanyaan atau cerita pendek yang nyambung ke topik.",
      "Isi: 3 poin saja. Tiap poin = pendapat + contoh nyata dari hidupmu.",
      "Penutup: ulangi pesan utama dalam 1 kalimat + ajakan kecil yang bisa dilakukan penonton hari ini.",
      "Tulis topik dan acaranya di sini, kubantu urutkan poinnya. Atau buka menu Latihan untuk langsung merekam kerangka ini.",
    ].join("\n");
  }
  if (t.includes("[mode: kuis") || t.includes("kuis")) {
    return [
      "Kuis mode bawaan, satu soal:",
      "Saat lupa materi di tengah tampil, apa yang paling baik dilakukan?",
      "A. Minta maaf berkali-kali  B. Diam, tarik napas, ulangi kalimat terakhir  C. Bicara makin cepat",
      "Jawab hurufnya saja. Petunjuk: penonton hampir tidak pernah sadar kamu lupa kalau kamu tetap tenang.",
    ].join("\n");
  }
  if (t.trim() === "b" || t.includes("jawaban b")) {
    return "Benar! Diam sebentar + napas + ulangi kalimat terakhir memberi otakmu waktu menemukan jalan lagi, dan penonton mengira itu jeda yang disengaja. Latihan kecil: rekam 1 menit di menu Latihan dan sengaja berhenti 3 detik di tengah, lalu lanjut dengan tenang.";
  }
  if (t.trim() === "sudah") {
    return "Bagus, berani menjawab itu kemajuannya. Pertanyaan 2 (lebih sulit): \u201cKenapa penonton harus peduli dengan topikmu?\u201d Jawab 45 detik: mulai dengan \u201cBuat Bapak/Ibu, manfaatnya adalah\u2026\u201d. Selesai? Tulis \u201csudah\u201d lagi, atau rekam jawabanmu di menu Latihan supaya dapat penilaian.";
  }
  return [
    `Halo! Ini panduan dari aplikasi (tanpa AI) \u2014 panduanku dari materi aplikasi, bukan jawaban AI. Pertemuan berikutnya buatmu: Pertemuan ${nextLevel}.`,
    "Yang bisa kulakukan di mode ini: pilih mode di atas (Belajar, Latihan Dadakan, Simulasi Penonton, Buatkan Naskah, Tenangkan Grogi, Kuis), atau tulis kebutuhanmu, mis. \u201caku grogi\u201d atau \u201cbantu kerangka pidato\u201d.",
    "Mau jawaban AI sungguhan yang bebas bertanya apa saja? Coba tanya lagi beberapa menit lagi \u2014 kunci AI sendiri bisa dipasang di Profil \u2192 Pengaturan (opsional, untuk yang paham).",
    "Langkah terkecil sekarang: buka menu Belajar dan selesaikan satu pertemuan. Itu saja dulu.",
  ].join("\n");
}

// Penilaian tanpa AI: dari angka sesi + transkrip, jujur berlabel.
function localEvaluation(args: {
  topic: string; transcript?: string; seconds: number; targetSeconds?: number;
  words?: number; fillers?: number; anxietyBefore?: number; anxietyAfter?: number;
}) {
  const target = args.targetSeconds ?? 60;
  const words = args.words ?? (args.transcript ? args.transcript.trim().split(/\s+/).filter(Boolean).length : 0);
  const fillers = args.fillers ?? 0;
  const durRatio = Math.min(1, args.seconds / Math.max(1, target));
  const wpm = args.seconds > 0 ? Math.round((words / args.seconds) * 60) : 0;
  const fillerRate = words > 0 ? fillers / words : 0;
  const clamp = (v: number) => Math.max(20, Math.min(95, Math.round(v)));
  const structure = clamp(45 + durRatio * 35 + (words >= 60 ? 10 : words >= 30 ? 5 : 0));
  const clarity = clamp(80 - fillerRate * 220 - (wpm > 180 ? 12 : wpm > 0 && wpm < 70 ? 8 : 0));
  const delivery = clamp(45 + durRatio * 30 + ((args.anxietyAfter ?? -1) >= 0 && (args.anxietyBefore ?? -1) >= 0 && args.anxietyAfter! < args.anxietyBefore! ? 12 : 0));
  const overall = clamp((structure + clarity + delivery) / 3);
  const strengths: string[] = [];
  const improvements: string[] = [];
  if (durRatio >= 0.9) strengths.push(`Durasi tercapai: ${args.seconds} detik dari target ${target} detik. Konsistensi ini fondasi tampil percaya diri.`);
  else improvements.push(`Durasi baru ${args.seconds} dari target ${target} detik. Tambah satu contoh nyata di tengah supaya bicaramu lebih panjang tanpa mengarang.`);
  if (words > 0 && fillerRate <= 0.03) strengths.push(`Kata pengisi sedikit (${fillers} dari ${words} kata). Bicaramu terdengar bersih.`);
  if (fillerRate > 0.03) improvements.push(`Kata pengisi ${fillers} kali dari ${words} kata. Ganti \u201ceee\u201d dengan diam 1 detik \u2014 diam terdengar jauh lebih percaya diri.`);
  if (wpm >= 100 && wpm <= 160) strengths.push(`Tempo pas: sekitar ${wpm} kata per menit, enak diikuti penonton.`);
  if (wpm > 180) improvements.push(`Tempo terlalu cepat (${wpm} kata/menit). Beri jeda di akhir tiap kalimat, targetkan 120\u2013150 kata/menit.`);
  if (wpm > 0 && wpm < 70) improvements.push(`Tempo pelan (${wpm} kata/menit). Siapkan 3 poin sebelum mulai supaya tidak berhenti mencari kata.`);
  if (strengths.length === 0) strengths.push("Kamu sudah berani merekam dan menyelesaikan sesi. Itu langkah yang paling sulit buat pemula.");
  if (improvements.length === 0) improvements.push("Naikkan target durasi sesi berikutnya 30 detik dan pakai topik yang belum pernah kamu bawakan.");
  return {
    overall, structure, clarity, delivery, strengths, improvements,
    advice: "Penilaian tanpa AI, dihitung dari durasi, tempo, dan kata pengisi sesimu. Sesi berikutnya: ulangi topik yang sama sekali lagi dan perbaiki satu hal di atas saja. Mau penilaian AI dari isi transkrip? Coba minta penilaian lagi beberapa menit lagi.",
  };
}

export const api = {
  async getState(_args: Record<string, never>) {
    const s = loadStore();
    const sessionsAll = await mergedSessions(s);
    const dinilaiAiIds = new Set(
      s.evaluations
        .filter((e) => e.sessionId != null && evaluasiAiSungguhan(e.source))
        .map((e) => e.sessionId as number),
    );
    const keys = loadKeys();
    const active = keys.find((k) => keyId(k) === s.activeKey) ?? keys[0];
    const doneTimes = (rec: Record<string, DoneRow>) =>
      Object.values(rec).filter((r) => r.done).map((r) => r.at);
    return {
      profile: s.profile
        ? { ...s.profile, assessed: s.profile.assessed_at != null }
        : null,
      doneLessons: Object.entries(s.lessons).filter(([, v]) => v.done).map(([k]) => k),
      days: Object.entries(s.days).map(([day, v]) => ({
        day: Number(day), done: v.done,
        // Bukti per pertemuan; progres lama tanpa bukti = null
        // (Dipelajari saja, 0 bintang — lihat bukti.ts).
        bukti: v.bukti ?? null,
        anxietyBefore: v.anxietyBefore, anxietyAfter: v.anxietyAfter,
        // Sama seperti server Space: waktu level selesai, untuk
        // pengulangan terjadwal. Progres lama memakai waktu simpanannya.
        done_at: v.done ? (v.at ?? null) : null,
      })),
      ladder: Object.entries(s.ladder).map(([rung, v]) => ({
        rung: Number(rung), done: v.done, anxiety: v.anxiety,
      })),
      // Riwayat Latihan dari IndexedDB (+ sesi lama), unik per id.
      // dinilaiAi hanya penilaian AI sungguhan; penilaian lokal
      // "tanpa-ai" tetap berstatus belum dinilai AI.
      sessions: sessionsAll.slice(0, 200).map((x) => ({
        ...x,
        dinilaiAi: x.hasMedia && dinilaiAiIds.has(x.id),
      })),
      evaluations: [...s.evaluations].sort((a, b) => b.id - a.id).slice(0, 500),
      drafts: [...s.drafts].sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
      checkedItems: Object.entries(s.checklist).filter(([, v]) => v.done).map(([k]) => k),
      missions: Object.entries(s.missions).filter(([, v]) => v.done)
        .map(([key, v]) => ({ key, note: v.note })),
      exams: s.exams ?? {},
      chat: s.chat.slice(-60),
      activity: {
        lessons: doneTimes(s.lessons), days: doneTimes(s.days),
        ladder: doneTimes(s.ladder), missions: doneTimes(s.missions),
        checklist: doneTimes(s.checklist),
        sessions: sessionsAll.map((x) => ({ id: x.id, topic: x.topic, at: x.created_at, seconds: x.seconds, hasMedia: x.hasMedia })),
        evaluations: s.evaluations.map((x) => x.created_at),
        chat: s.chat.filter((m) => m.role === "user").map((m) => m.created_at),
      },
      daily: {
        targetMinutes: s.dailyTargetMinutes || 15,
        days: Object.entries(s.dailyDays ?? {})
          .map(([date, v]) => ({ date, seconds: v.seconds, targetMinutes: v.targetMinutes }))
          .sort((a, b) => a.date.localeCompare(b.date)),
      },
      totals: {
        sessions: sessionsAll.length,
        // XP sesi hanya rekaman terbukti, unik, berbatas anti-farming.
        sessionXp: Math.min(
          XP_BUKTI.sessionTotalCap,
          sessionsAll.reduce((a, x) => a + xpSesi(x), 0),
        ),
        evaluations: s.evaluations.length,
        chatUser: Math.max(s.chat.filter((m) => m.role === "user").length, s.chatTotalUser),
      },
      ai: {
        provider: s.aiMode === "key" && active ? SPACE_PROVIDER[active.provider] : "bawaan",
        model: active?.model ?? "",
        hasKey: keys.length > 0,
        keyHint: active ? maskKey(active.key) : "",
        mode: s.aiMode,
        lastPath: s.aiLastPath ?? null,
        keys: keys.map((k) => ({
          id: keyId(k), provider: SPACE_PROVIDER[k.provider],
          label: PROVIDER_LABEL[k.provider], model: k.model ?? "dipilih otomatis",
          keyHint: maskKey(k.key), active: active != null && keyId(k) === keyId(active),
        })),
      },
    };
  },

  async saveAssessment(args: {
    name?: string; baselineAnxiety: number; fearedSituation?: string;
    experience?: string; goal?: string; dailyMinutes?: number; startRung: number;
  }) {
    const s = loadStore();
    s.profile = {
      name: args.name ?? "", baselineAnxiety: args.baselineAnxiety,
      fearedSituation: args.fearedSituation ?? "", experience: args.experience ?? "",
      goal: args.goal ?? "", dailyMinutes: args.dailyMinutes ?? 10,
      startRung: args.startRung,
      assessed_at: s.profile?.assessed_at ?? nowIso(),
    };
    saveStore(s); return ok;
  },
  async setLessonDone(args: { lessonId: string; done: boolean }) {
    const s = loadStore();
    s.lessons[args.lessonId] = { done: args.done, at: completionAt(s.lessons[args.lessonId], args.done) };
    saveStore(s); return ok;
  },
  async setDayProgress(args: {
    day: number; done: boolean; anxietyBefore?: number; anxietyAfter?: number;
    bukti?: BuktiPertemuan;
  }) {
    const s = loadStore(); const k = String(args.day);
    s.days[k] = {
      done: args.done, at: completionAt(s.days[k], args.done),
      anxietyBefore: args.anxietyBefore ?? s.days[k]?.anxietyBefore ?? -1,
      anxietyAfter: args.anxietyAfter ?? s.days[k]?.anxietyAfter ?? -1,
      bukti: mergeBukti(s.days[k]?.bukti, args.bukti),
    };
    saveStore(s); return ok;
  },
  async saveSemesterExam(args: { semester: number; score: number }) {
    const s = loadStore();
    s.exams = s.exams ?? {};
    const best = Math.max(s.exams[String(args.semester)] ?? 0, args.score);
    s.exams[String(args.semester)] = best;
    saveStore(s); return { best };
  },
  async setLadderRung(args: { rung: number; done: boolean; anxiety?: number }) {
    const s = loadStore(); const k = String(args.rung);
    s.ladder[k] = { done: args.done, at: completionAt(s.ladder[k], args.done), anxiety: args.anxiety ?? -1 };
    saveStore(s); return ok;
  },
  async setChecklistItem(args: { itemKey: string; done: boolean }) {
    const s = loadStore();
    s.checklist[args.itemKey] = { done: args.done, at: completionAt(s.checklist[args.itemKey], args.done) };
    saveStore(s); return ok;
  },
  async setMissionDone(args: { missionKey: string; done: boolean; note?: string }) {
    const s = loadStore();
    s.missions[args.missionKey] = {
      done: args.done, at: completionAt(s.missions[args.missionKey], args.done),
      note: args.note ?? "",
    };
    saveStore(s); return ok;
  },
  async logSession(args: {
    topic: string; mode: "video" | "audio" | "tanpa-rekam"; seconds: number;
    targetSeconds?: number; words?: number; fillers?: number;
    anxietyBefore?: number; anxietyAfter?: number; ratingVoice?: number;
    ratingTempo?: number; ratingConfidence?: number; strength?: string;
    improvement?: string; transcript?: string;
    listenerRung?: string; scriptMode?: "naskah" | "kata-kunci" | "bebas";
    media?: { dataBase64: string; mimeType: string };
  }) {
    const s = loadStore(); const id = s.nextId++;
    let blob: Blob | null = null;
    if (args.media?.dataBase64) {
      const bytes = Uint8Array.from(atob(args.media.dataBase64), (c) => c.charCodeAt(0));
      blob = new Blob([bytes], { type: args.media.mimeType });
    }
    const row: SessionRow = {
      id, topic: args.topic, mode: args.mode, seconds: args.seconds,
      targetSeconds: args.targetSeconds ?? 60, words: args.words ?? 0,
      fillers: args.fillers ?? 0, anxietyBefore: args.anxietyBefore ?? -1,
      anxietyAfter: args.anxietyAfter ?? -1, ratingVoice: args.ratingVoice ?? 0,
      ratingTempo: args.ratingTempo ?? 0, ratingConfidence: args.ratingConfidence ?? 0,
      strength: args.strength ?? "", improvement: args.improvement ?? "",
      transcript: args.transcript ?? "", hasMedia: blob !== null,
      listenerRung: args.listenerRung, scriptMode: args.scriptMode,
      rubric: null, oneFocus: "", best: false,
      mediaMime: blob ? args.media!.mimeType : null, created_at: nowIso(),
    };
    // Riwayat Latihan hidup di IndexedDB sendiri; localStorage hanya
    // cadangan bila IndexedDB gagal, supaya sesi tidak hilang.
    try {
      await latihanPutSession(row, blob);
    } catch {
      if (blob) await mediaPut(id, blob);
      s.sessions.push(row);
    }
    saveStore(s); return { id };
  },
  /** Perbarui metadata sesi yang sama (grogi sesudah, rubrik diri,
   *  satu fokus, tanda terbaik) tanpa membuat sesi/XP ganda. */
  async updateSessionMeta(args: {
    id: number; anxietyAfter?: number;
    rubric?: Record<string, number> | null; oneFocus?: string; best?: boolean;
  }) {
    const rows = await latihanAllSessions().catch(() => [] as SessionRow[]);
    const row = rows.find((x) => x.id === args.id);
    const s = loadStore();
    const local = s.sessions.find((x) => x.id === args.id);
    const apply = (r: SessionRow) => {
      if (args.anxietyAfter !== undefined && args.anxietyAfter >= 0) r.anxietyAfter = args.anxietyAfter;
      if (args.rubric !== undefined) r.rubric = args.rubric;
      if (args.oneFocus !== undefined) r.oneFocus = args.oneFocus;
      if (args.best !== undefined) r.best = args.best;
    };
    if (args.best) {
      // Satu percobaan terbaik per topik.
      const topic = (row ?? local)?.topic;
      for (const r of rows) if (r.topic === topic && r.id !== args.id && r.best) { r.best = false; await latihanPutSession(r).catch(() => undefined); }
      for (const r of s.sessions) if (r.topic === topic && r.id !== args.id) r.best = false;
    }
    if (row) { apply(row); await latihanPutSession(row).catch(() => undefined); }
    if (local) { apply(local); saveStore(s); }
    return { ok: true };
  },
  async getSessionMediaUrl(args: { sessionId: number }) {
    const blob = (await latihanGetMedia(args.sessionId)) ?? (await mediaGet(args.sessionId));
    return { url: blob ? URL.createObjectURL(blob) : null };
  },
  async deleteSession(args: { id: number }) {
    const s = loadStore();
    s.sessions = s.sessions.filter((x) => x.id !== args.id);
    saveStore(s);
    // Hapus riwayat + rekaman di kedua tempat (IndexedDB Latihan dan
    // media lama), supaya tidak muncul lagi lewat migrasi salinan.
    try { await latihanDeleteSession(args.id); } catch { /* abaikan */ }
    await mediaDelete(args.id);
    return ok;
  },
  async saveDraft(args: {
    id?: number; kind?: "struktur" | "prep"; title: string;
    opening?: string; body?: string; closing?: string;
  }) {
    const s = loadStore();
    if (args.id) {
      const d = s.drafts.find((x) => x.id === args.id);
      if (d) Object.assign(d, {
        kind: args.kind ?? "struktur", title: args.title,
        opening: args.opening ?? "", body: args.body ?? "",
        closing: args.closing ?? "", updated_at: nowIso(),
      });
      saveStore(s); return { id: args.id };
    }
    const id = s.nextId++;
    s.drafts.push({
      id, kind: args.kind ?? "struktur", title: args.title,
      opening: args.opening ?? "", body: args.body ?? "",
      closing: args.closing ?? "", created_at: nowIso(), updated_at: nowIso(),
    });
    saveStore(s); return { id };
  },
  async deleteDraft(args: { id: number }) {
    const s = loadStore();
    s.drafts = s.drafts.filter((x) => x.id !== args.id);
    saveStore(s); return ok;
  },
  async addAiKey(args: { apiKey: string }) {
    const { testKey } = await providerMod();
    const { provider, key, model, models } = await testKey(args.apiKey);
    const existing = loadKeys().filter((k) => k.key !== key);
    const saved: SavedKey = { provider, key, addedAt: Date.now(), model, models };
    saveKeys([...existing, saved]);
    const s = loadStore(); s.aiMode = "key"; s.activeKey = keyId(saved); saveStore(s);
    return { provider: SPACE_PROVIDER[provider], label: PROVIDER_LABEL[provider], model, keyHint: maskKey(key) };
  },
  async removeAiKey(args: { id: string }) {
    const keys = loadKeys().filter((k) => keyId(k) !== args.id);
    saveKeys(keys);
    const s = loadStore();
    if (!keys.some((k) => keyId(k) === s.activeKey)) s.activeKey = keys[0] ? keyId(keys[0]) : "";
    if (keys.length === 0) s.aiMode = "bawaan";
    saveStore(s); return ok;
  },
  async setAiMode(args: { mode: "bawaan" | "key"; keyId?: string }) {
    const s = loadStore();
    if (args.mode === "key") {
      const keys = loadKeys();
      if (keys.length === 0) throw new Error("Belum ada kunci AI tersimpan. Pasang dulu di bagian ini, atau tetap pakai Guru AI bawaan.");
      const active = keys.find((k) => keyId(k) === args.keyId) ?? keys[0]!;
      s.activeKey = keyId(active);
    }
    s.aiMode = args.mode; saveStore(s); return ok;
  },
  async saveAiSettings(args: {
    provider?: string; model?: string; apiKey?: string; clearKey?: boolean;
  }) {
    if (args.clearKey) {
      saveKeys([]);
      const s = loadStore(); s.aiMode = "bawaan"; s.activeKey = ""; saveStore(s);
    } else if (args.apiKey) {
      await api.addAiKey({ apiKey: args.apiKey });
    } else if (!args.provider || args.provider === "bawaan") {
      const s = loadStore(); s.aiMode = "bawaan"; saveStore(s);
    } else {
      if (loadKeys().length === 0) throw new Error("Kunci AI belum diisi. Pasang dulu di bagian ini, atau pilih Guru AI bawaan yang langsung bisa dipakai.");
      const s = loadStore(); s.aiMode = "key"; saveStore(s);
    }
    return ok;
  },
  async evaluateWithAi(args: {
    sessionId?: number; topic: string; transcript?: string; seconds: number;
    targetSeconds?: number; words?: number; fillers?: number;
    anxietyBefore?: number; anxietyAfter?: number;
  }) {
    const s = loadStore();
    const keys = orderedSavedKeys(s);
    const prompt = `Topik: ${args.topic}\nDurasi: ${args.seconds} detik (target ${args.targetSeconds ?? 60})\nKata: ${args.words ?? 0}, kata pengisi: ${args.fillers ?? 0}\nGrogi sebelum/sesudah: ${args.anxietyBefore ?? -1}/${args.anxietyAfter ?? -1}\nTranskrip:\n${args.transcript || "(tidak ada transkrip)"}`;
    // Key pengguna didahulukan; tanpa key pakai AI bawaan server;
    // bila server belum dipasang, penilaian lokal jujur berlabel tanpa-ai.
    let text = "";
    let source = "";
    let keyFailure = "";
    if (s.aiMode === "key" && keys.length > 0) {
      try {
        const { askTeacher } = await providerMod();
        const r = await askTeacher(keys, EVAL_SYSTEM, [{ role: "user", text: prompt }]);
        text = r.text; source = SPACE_PROVIDER[r.provider];
      } catch (e) {
        // Key gagal (kuota/model/jaringan) bukan error total: lanjut ke
        // AI bawaan server, lalu penilaian lokal. Rekaman sudah tersimpan.
        keyFailure = e instanceof Error ? e.message : "kunci AI gagal dipakai.";
      }
    }
    if (!text) {
      try {
        const { askServerTeacher } = await providerMod();
        const r = await askServerTeacher(EVAL_SYSTEM, [{ role: "user", text: prompt }]);
        text = r.text; source = "bawaan-server";
      } catch {
        const local = localEvaluation(args);
        const evaluation: EvalRow = {
          id: s.nextId++, sessionId: args.sessionId ?? null, source: "tanpa-ai",
          ...local, created_at: nowIso(),
        };
        if (keyFailure) evaluation.advice = `${evaluation.advice} (Catatan: kunci AI sendirimu sedang tidak bisa dipakai. Rekamanmu tetap tersimpan. Kalau mau memeriksanya, buka Profil → Pengaturan.)`;
        s.aiLastPath = "lokal";
        s.evaluations.push(evaluation); saveStore(s);
        return { evaluation };
      }
    }
    s.aiLastPath = source === "bawaan-server" ? "server" : "key";
    let parsed: { overall: number; structure: number; clarity: number; delivery: number; strengths: string[]; improvements: string[]; advice: string };
    try {
      const cleaned = text.replace(/```json|```/g, "").trim();
      const a = cleaned.indexOf("{"), b = cleaned.lastIndexOf("}");
      parsed = JSON.parse(a >= 0 && b > a ? cleaned.slice(a, b + 1) : cleaned);
    } catch {
      // Penilaian AI gagal dibaca: rekaman tetap tersimpan dan
      // berstatus belum dinilai AI. Yang disimpan hanya penilaian
      // lokal berlabel jujur "tanpa-ai", bukan klaim dinilai AI.
      const local = localEvaluation(args);
      const evaluation: EvalRow = {
        id: s.nextId++, sessionId: args.sessionId ?? null, source: "tanpa-ai",
        ...local,
        advice: `${local.advice} (Catatan: jawaban Guru AI tidak bisa dibaca, jadi sesi ini belum dinilai AI. Rekamanmu tetap tersimpan — coba minta penilaian lagi sebentar lagi.)`,
        created_at: nowIso(),
      };
      s.aiLastPath = "lokal";
      s.evaluations.push(evaluation); saveStore(s);
      return { evaluation };
    }
    const jepit = (v: number) => Math.min(100, Math.max(0, Math.round(Number(v) || 0)));
    parsed = { ...parsed, overall: jepit(parsed.overall), structure: jepit(parsed.structure), clarity: jepit(parsed.clarity), delivery: jepit(parsed.delivery),
      strengths: (parsed.strengths ?? []).slice(0, 6), improvements: (parsed.improvements ?? []).slice(0, 6),
      advice: keyFailure ? `${parsed.advice ?? ""} (Catatan: kunci AI sendirimu sedang tidak bisa dipakai, jadi penilaian ini dari Guru AI bawaan. Kalau mau memeriksanya, buka Profil → Pengaturan.)` : (parsed.advice ?? "") };
    const evaluation: EvalRow = {
      id: s.nextId++, sessionId: args.sessionId ?? null,
      source,
      overall: Math.round(parsed.overall), structure: Math.round(parsed.structure),
      clarity: Math.round(parsed.clarity), delivery: Math.round(parsed.delivery),
      strengths: parsed.strengths ?? [], improvements: parsed.improvements ?? [],
      advice: parsed.advice ?? "", created_at: nowIso(),
    };
    s.evaluations.push(evaluation); saveStore(s);
    return { evaluation };
  },
  async sendChatMessage(args: { text: string }) {
    const s = loadStore();
    const keys = orderedSavedKeys(s);
    const done = Object.entries(s.days).filter(([, v]) => v.done).map(([k]) => Number(k));
    let nextLevel = 1;
    while (nextLevel <= 100 && done.includes(nextLevel)) nextLevel++;
    const profileLine = s.profile?.assessed_at
      ? `Profil murid: nama ${s.profile.name || "(tidak diisi)"}, cemas dasar ${s.profile.baselineAnxiety}/10, situasi paling ditakuti: ${s.profile.fearedSituation || "—"}, tujuan: ${s.profile.goal || "—"}, pertemuan berikutnya: ${nextLevel}, latihan ${s.profile.dailyMinutes} menit/hari.`
      : "Murid belum mengisi Penilaian Awal (ada di menu Profil).";
    const history = s.chat.slice(-10).map((m) => ({
      role: (m.role === "user" ? "user" : "assistant") as "user" | "assistant",
      text: m.text,
    }));
    // Key pengguna didahulukan; tanpa key pakai AI bawaan server;
    // bila server belum dipasang, panduan lokal jujur berlabel tanpa-ai.
    let reply = "";
    let source = "";
    let keyFailure = "";
    if (s.aiMode === "key" && keys.length > 0) {
      try {
        const { askTeacher } = await providerMod();
        const r = await askTeacher(keys, `${CHAT_SYSTEM}\n${profileLine}`, [...history, { role: "user", text: args.text }]);
        reply = r.text; source = SPACE_PROVIDER[r.provider];
      } catch (e) {
        // Key gagal bukan error total: AI bawaan server, lalu panduan lokal.
        keyFailure = e instanceof Error ? e.message : "kunci AI gagal dipakai.";
      }
    }
    if (!reply) {
      try {
        const { askServerTeacher } = await providerMod();
        const r = await askServerTeacher(`${CHAT_SYSTEM}\n${profileLine}`, [...history, { role: "user", text: args.text }]);
        reply = r.text; source = "bawaan-server";
      } catch {
        reply = localTeacherReply(args.text, Math.min(nextLevel, 100));
        source = "tanpa-ai";
      }
    }
    if (keyFailure && reply.trim()) reply = `${reply}\n\n(Catatan: kunci AI sendirimu sedang tidak bisa dipakai, jadi jawaban ini dari ${source === "tanpa-ai" ? "panduan aplikasi" : "Guru AI bawaan"} supaya belajarmu tidak berhenti. Kalau mau memeriksanya, buka Profil → Pengaturan.)`;
    if (!reply.trim()) throw new Error("Guru AI tidak mengembalikan jawaban. Coba kirim lagi.");
    s.aiLastPath = source === "bawaan-server" ? "server" : source === "tanpa-ai" ? "lokal" : "key";
    s.chatTotalUser = Math.max(s.chatTotalUser, s.chat.filter((m) => m.role === "user").length) + 1;
    s.chat.push({ id: s.nextId++, role: "user", text: args.text, created_at: nowIso() });
    s.chat.push({ id: s.nextId++, role: "coach", text: reply.trim(), created_at: nowIso() });
    saveStore(s);
    return { reply: reply.trim(), source };
  },
  async updateProfile(args: { name?: string; dailyMinutes?: number; goal?: string }) {
    const s = loadStore();
    if (s.profile) {
      s.profile.name = args.name ?? ""; s.profile.dailyMinutes = args.dailyMinutes ?? 10;
      s.profile.goal = args.goal ?? "";
    } else {
      s.profile = {
        name: args.name ?? "", baselineAnxiety: 0, fearedSituation: "",
        experience: "", goal: args.goal ?? "", dailyMinutes: args.dailyMinutes ?? 10,
        startRung: 1, assessed_at: null,
      };
    }
    saveStore(s); return ok;
  },
  async addActiveTime(args: { date: string; seconds: number }) {
    const s = loadStore();
    const row = s.dailyDays[args.date] ?? { seconds: 0, targetMinutes: s.dailyTargetMinutes || 15 };
    row.seconds = Math.min(86400, row.seconds + Math.max(0, Math.min(900, Math.floor(args.seconds))));
    s.dailyDays[args.date] = row;
    saveStore(s);
    return { date: args.date, seconds: row.seconds, targetMinutes: row.targetMinutes };
  },
  async setDailyTarget(args: { minutes: number; today: string }) {
    const s = loadStore();
    s.dailyTargetMinutes = Math.max(5, Math.min(120, Math.round(args.minutes)));
    const row = s.dailyDays[args.today];
    if (row) row.targetMinutes = s.dailyTargetMinutes;
    if (s.profile) s.profile.dailyMinutes = s.dailyTargetMinutes;
    saveStore(s);
    return { targetMinutes: s.dailyTargetMinutes };
  },
  async resetProgress(_args: Record<string, never>) {
    const s = loadStore();
    for (const sess of s.sessions) await mediaDelete(sess.id);
    try { await latihanClearAll(); } catch { /* abaikan */ }
    const fresh = emptyStore();
    fresh.aiMode = s.aiMode; fresh.activeKey = s.activeKey;
    fresh.dailyTargetMinutes = s.dailyTargetMinutes || 15;
    saveStore(fresh); return ok;
  },
  async speakText(args: { text: string }) {
    const { hasGeminiKey, synthesizeGeminiSpeech, synthesizeServerSpeech } = await providerMod();
    const blob = hasGeminiKey() ? await synthesizeGeminiSpeech(args.text) : await synthesizeServerSpeech(args.text);
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = "";
    for (let i = 0; i < bytes.length; i += 8192)
      binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return { audioBase64: btoa(binary), mimeType: "audio/wav" };
  },
  async clearChat(_args: Record<string, never>) {
    const s = loadStore(); s.chat = []; saveStore(s); return ok;
  },
};

export { detectProvider };
