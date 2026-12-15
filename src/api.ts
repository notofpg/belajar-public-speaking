// Lapisan data Bicara versi standalone (GitHub).
//
// Tidak ada server dan tidak ada akun: semua data pengguna disimpan lokal
// di browser perangkat ini saja.
// - localStorage: profil, progres, sesi (tanpa file rekaman), evaluasi,
//   naskah, riwayat Ngobrol AI, dan pengaturan AI termasuk API key pengguna.
// - IndexedDB: file rekaman video/audio tiap sesi latihan.
//
// Data ini TIDAK otomatis sinkron dengan Bicara di Muse atau perangkat
// lain. Menghapus data browser untuk situs ini akan menghapus progres.
//
// Evaluasi AI dan Ngobrol AI memanggil langsung API Gemini/OpenAI dari
// browser memakai API key milik pengguna yang dimasukkan di Pengaturan.
// Key tidak pernah ditulis di kode/repository. Untuk website publik,
// sebaiknya panggilan AI dilewatkan proxy server sendiri supaya key
// pengguna tidak terekspos di browser (lihat README).

export type AiProvider = "gemini" | "openai";

export interface ProfileState {
  name: string;
  baselineAnxiety: number;
  fearedSituation: string;
  experience: string;
  goal: string;
  dailyMinutes: number;
  startRung: number;
  assessed: boolean;
  assessed_at: string | null;
}

export interface SessionItem {
  id: number;
  topic: string;
  mode: string;
  seconds: number;
  targetSeconds: number;
  words: number;
  fillers: number;
  anxietyBefore: number;
  anxietyAfter: number;
  ratingVoice: number;
  ratingTempo: number;
  ratingConfidence: number;
  strength: string;
  improvement: string;
  transcript: string;
  hasMedia: boolean;
  mediaMime: string | null;
  created_at: string;
}

export interface EvaluationItem {
  id: number;
  sessionId: number | null;
  source: string;
  overall: number;
  structure: number;
  clarity: number;
  delivery: number;
  strengths: string[];
  improvements: string[];
  advice: string;
  created_at: string;
}

export interface DraftItem {
  id: number;
  kind: string;
  title: string;
  opening: string;
  body: string;
  closing: string;
  created_at: string;
  updated_at: string;
}

export interface ChatItem {
  id: number;
  role: string;
  text: string;
  created_at: string;
}

export interface AppState {
  profile: ProfileState | null;
  doneLessons: string[];
  days: { day: number; done: boolean; anxietyBefore: number; anxietyAfter: number }[];
  ladder: { rung: number; done: boolean; anxiety: number }[];
  sessions: SessionItem[];
  evaluations: EvaluationItem[];
  drafts: DraftItem[];
  checkedItems: string[];
  missions: { key: string; note: string }[];
  chat: ChatItem[];
  activity: {
    lessons: string[];
    days: string[];
    ladder: string[];
    missions: string[];
    checklist: string[];
    sessions: { id: number; topic: string; at: string; seconds: number }[];
    evaluations: string[];
    chat: string[];
  };
  totals: {
    sessions: number;
    sessionXp: number;
    evaluations: number;
    chatUser: number;
  };
  ai: {
    provider: string;
    model: string;
    hasKey: boolean;
    keyHint: string;
  };
}

// Batas isian formulir — satu sumber kebenaran untuk atribut input HTML.
// Nilainya sama dengan validasi di fungsi-fungsi api di bawah.
export const FIELDS = {
  saveAssessment: {
    name: { maxLength: 60 },
    goal: { maxLength: 200 },
  },
  updateProfile: {
    name: { maxLength: 60 },
    goal: { maxLength: 200 },
  },
  logSession: {
    topic: { maxLength: 200, required: true },
    strength: { maxLength: 500 },
    improvement: { maxLength: 500 },
    transcript: { maxLength: 20000 },
  },
  saveDraft: {
    title: { maxLength: 120, required: true },
    opening: { maxLength: 6000 },
    body: { maxLength: 16000 },
    closing: { maxLength: 6000 },
  },
  setMissionDone: {
    note: { maxLength: 500 },
  },
  sendChatMessage: {
    text: { maxLength: 2000, required: true },
  },
  saveAiSettings: {
    model: { maxLength: 120 },
    apiKey: { maxLength: 400 },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Penyimpanan lokal                                                   */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = "bicara-standalone-v1";
const MEDIA_DB = "bicara-standalone-media";
const MEDIA_STORE = "media";

interface StoredProfile extends Omit<ProfileState, "assessed"> {
  assessed_at: string | null;
}

interface StoredDb {
  profile: StoredProfile | null;
  lessons: Record<string, { done: boolean; updatedAt: string }>;
  days: Record<string, { done: boolean; anxietyBefore: number; anxietyAfter: number; updatedAt: string }>;
  ladder: Record<string, { done: boolean; anxiety: number; updatedAt: string }>;
  sessions: SessionItem[];
  evaluations: EvaluationItem[];
  drafts: DraftItem[];
  checklist: Record<string, { done: boolean; updatedAt: string }>;
  missions: Record<string, { done: boolean; note: string; updatedAt: string }>;
  chat: ChatItem[];
  settings: {
    provider: AiProvider;
    model: string;
    apiKey: string;
    chatTotalUser: number;
  };
  nextId: { session: number; evaluation: number; draft: number; chat: number };
}

function emptyDb(): StoredDb {
  return {
    profile: null,
    lessons: {},
    days: {},
    ladder: {},
    sessions: [],
    evaluations: [],
    drafts: [],
    checklist: {},
    missions: {},
    chat: [],
    settings: { provider: "gemini", model: "", apiKey: "", chatTotalUser: 0 },
    nextId: { session: 1, evaluation: 1, draft: 1, chat: 1 },
  };
}

function loadDb(): StoredDb {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyDb();
    const parsed = JSON.parse(raw) as Partial<StoredDb>;
    const base = emptyDb();
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
      nextId: { ...base.nextId, ...(parsed.nextId ?? {}) },
    };
  } catch {
    return emptyDb();
  }
}

function saveDb(db: StoredDb): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    throw new Error(
      "Penyimpanan browser penuh atau tidak tersedia, jadi data gagal disimpan. Hapus sebagian rekaman lama di menu Profil, lalu coba lagi.",
    );
  }
}

function nowIso(): string {
  return new Date().toISOString();
}

// Waktu selesai hanya dicatat saat status berubah menjadi selesai.
// Mengedit item yang sudah selesai tidak menggeser waktunya, supaya
// XP hari ini dan hari beruntun tidak terhitung dari edit lama.
function completionTime(
  existing: { done: boolean; updatedAt: string } | undefined,
  done: boolean,
): string {
  if (done && existing?.done) return existing.updatedAt;
  return nowIso();
}

function clampInt(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function cleanText(value: string, max: number): string {
  return value.slice(0, max);
}

/* ---------------- IndexedDB untuk file rekaman ---------------- */

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB tidak tersedia di peramban ini."));
      return;
    }
    const req = indexedDB.open(MEDIA_DB, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(MEDIA_STORE)) {
        req.result.createObjectStore(MEDIA_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Gagal membuka penyimpanan rekaman."));
  });
}

async function mediaPut(sessionId: number, blob: Blob): Promise<void> {
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, "readwrite");
    tx.objectStore(MEDIA_STORE).put(blob, String(sessionId));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Gagal menyimpan rekaman."));
    tx.onabort = () => reject(tx.error ?? new Error("Penyimpanan rekaman dibatalkan."));
  });
  db.close();
}

async function mediaGet(sessionId: number): Promise<Blob | null> {
  const db = await openMediaDb();
  const blob = await new Promise<Blob | null>((resolve, reject) => {
    const req = db.transaction(MEDIA_STORE, "readonly").objectStore(MEDIA_STORE).get(String(sessionId));
    req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
    req.onerror = () => reject(req.error ?? new Error("Gagal membaca rekaman."));
  });
  db.close();
  return blob;
}

async function mediaDelete(sessionId: number): Promise<void> {
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, "readwrite");
    tx.objectStore(MEDIA_STORE).delete(String(sessionId));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Gagal menghapus rekaman."));
  });
  db.close();
}

async function mediaClear(): Promise<void> {
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(MEDIA_STORE, "readwrite");
    tx.objectStore(MEDIA_STORE).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Gagal menghapus rekaman."));
  });
  db.close();
}

function base64ToBlob(dataBase64: string, mimeType: string): Blob {
  const binary = atob(dataBase64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mimeType || "application/octet-stream" });
}

/* ------------------------------------------------------------------ */
/* AI milik pengguna (Gemini / OpenAI)                                 */
/* ------------------------------------------------------------------ */

const EVAL_SYSTEM =
  "Kamu adalah pelatih public speaking berbahasa Indonesia yang suportif untuk pemula introvert dengan kecemasan bicara. Nilai latihan bicara secara jujur tapi menyemangati, berdasarkan transkrip dan metrik sesi. Semua skor 0-100: overall (keseluruhan), structure (struktur: pembuka-isi-penutup / Pendapat-Alasan-Contoh-Penegasan), clarity (kejelasan isi dan kalimat), delivery (penyampaian: tempo dari kata per menit, kata pengisi, durasi vs target). strengths: 2-4 kekuatan konkret. improvements: 2-4 perbaikan paling penting, satu fokus utama disebut pertama. advice: satu saran latihan konkret untuk sesi berikutnya, dalam Bahasa Indonesia yang hangat. Balas HANYA dengan JSON berisi kunci: overall, structure, clarity, delivery, strengths, improvements, advice.";

const CHAT_SYSTEM =
  "Kamu adalah pelatih public speaking pribadi di aplikasi Bicara, berbahasa Indonesia, untuk pemula introvert dengan kecemasan bicara. Gaya bicaramu hangat, konkret, dan seperti guru yang sabar: jawab singkat-padat (umumnya 2-5 kalimat atau daftar pendek), selalu akhiri dengan satu langkah kecil yang bisa dilakukan sekarang atau satu pertanyaan lanjutan yang ringan. Kamu boleh: menjawab pertanyaan teknik bicara, memberi contoh kalimat pembuka/penutup, membuatkan kerangka naskah singkat (struktur 3 bagian atau Pendapat-Alasan-Contoh-Penegasan), menenangkan grogi dengan teknik yang terbukti (napas kotak 4-4-4-4, pernapasan perut, reframing, grounding 5-4-3-2-1), dan menyarankan latihan di menu Latihan atau langkah Berani Bertahap berikutnya. Selalu pakai istilah sederhana ini; jangan pakai istilah exposure, PREP, Studio, checklist, badge, streak, boss, atau quest. Jangan memberi diagnosis medis/psikologis; bila pengguna tampak sangat tertekan, sarankan dengan lembut bicara ke profesional. Jangan mengarang data progres pengguna di luar konteks yang diberikan.";

interface EvalResult {
  overall: number;
  structure: number;
  clarity: number;
  delivery: number;
  strengths: string[];
  improvements: string[];
  advice: string;
}

function requireAi(db: StoredDb): { provider: AiProvider; model: string; apiKey: string } {
  const { provider, model, apiKey } = db.settings;
  if (!apiKey) {
    throw new Error(
      "Fitur AI di versi ini memakai API key milikmu sendiri, dan key-nya belum diisi. Buka menu Pengaturan, bagian AI, tempel API key Gemini atau OpenAI kamu, lalu coba lagi. Latihan tanpa AI tetap bisa dipakai.",
    );
  }
  return {
    provider,
    model: model || (provider === "gemini" ? "gemini-2.0-flash" : "gpt-4o-mini"),
    apiKey,
  };
}

function aiHttpErrorMessage(providerLabel: string, status: number): string {
  if (status === 401 || status === 403) {
    return `${providerLabel} menolak API key kamu (HTTP ${status}). Key-nya mungkin salah salin, sudah kedaluwarsa/dicabut, atau belum diizinkan untuk layanan ini. Buat key baru di ${providerLabel === "Gemini" ? "Google AI Studio" : "dashboard OpenAI"}, tempel ulang di menu Pengaturan bagian AI, lalu tekan Tes API Key.`;
  }
  if (status === 429) {
    return `Kuota ${providerLabel} kamu habis atau terlalu banyak permintaan dalam waktu singkat (HTTP 429). Tunggu sebentar lalu coba lagi, atau periksa kuota/billing akun ${providerLabel} kamu. Latihan tanpa AI tetap bisa dipakai.`;
  }
  if (status === 404) {
    return `Nama model ${providerLabel} tidak ditemukan (HTTP 404). Periksa nama model di menu Pengaturan bagian AI — kosongkan kolom model untuk memakai model bawaan Bicara.`;
  }
  if (status === 400) {
    return `${providerLabel} menolak permintaan ini (HTTP 400). Biasanya karena nama model tidak cocok dengan key/akunmu. Kosongkan kolom model di Pengaturan untuk memakai model bawaan, lalu tekan Tes API Key.`;
  }
  if (status >= 500) {
    return `Server ${providerLabel} sedang bermasalah (HTTP ${status}). Ini bukan salah key kamu — tunggu beberapa menit lalu coba lagi.`;
  }
  return `${providerLabel} menolak permintaan (HTTP ${status}). Periksa API key dan nama model di menu Pengaturan bagian AI, lalu tekan Tes API Key.`;
}

/**
 * Validasi format dasar API key. Sengaja longgar supaya key sah dari
 * penyedia mana pun tidak tertolak: hanya menolak yang jelas-jelas
 * bukan key (kosong, ada spasi di tengah, terlalu pendek/panjang).
 * Mengembalikan pesan error, atau null bila formatnya masuk akal.
 */
export function validateApiKeyFormat(provider: AiProvider, rawKey: string): string | null {
  const key = rawKey.trim();
  const label = provider === "gemini" ? "Gemini" : "OpenAI";
  if (!key) {
    return `API key ${label} masih kosong. Tempel API key milikmu dulu, lalu simpan.`;
  }
  if (/\s/.test(key)) {
    return `API key ${label} tidak boleh mengandung spasi atau baris baru. Kemungkinan kamu menyalin teks lain ikut terbawa — salin ulang key-nya saja, tanpa spasi.`;
  }
  if (key.length < 10) {
    return `API key ${label} yang kamu tempel terlalu pendek (${key.length} karakter), jadi sepertinya belum tersalin utuh. Salin ulang seluruh key-nya.`;
  }
  if (key.length > 400) {
    return `Teks yang kamu tempel terlalu panjang untuk API key ${label}. Tempel key-nya saja, bukan seluruh halaman/kode lain.`;
  }
  return null;
}

/** Peringatan lembut (tidak menolak) bila awalan key tidak seperti biasanya. */
export function apiKeyFormatWarning(provider: AiProvider, rawKey: string): string {
  const key = rawKey.trim();
  if (!key) return "";
  if (provider === "gemini" && !key.startsWith("AIza")) {
    return "Catatan: API key Gemini biasanya diawali “AIza”. Kalau key ini memang dari Google AI Studio, lanjut saja dan tekan Tes API Key untuk memastikan.";
  }
  if (provider === "openai" && !key.startsWith("sk-")) {
    return "Catatan: API key OpenAI biasanya diawali “sk-”. Kalau key ini memang dari OpenAI, lanjut saja dan tekan Tes API Key untuk memastikan.";
  }
  return "";
}

async function fetchAi(url: string, init: RequestInit, providerLabel: string): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, signal: AbortSignal.timeout(60000) });
  } catch {
    throw new Error(
      `Tidak bisa menghubungi ${providerLabel} dari peramban ini. Periksa koneksi internetmu, lalu coba lagi. Bila terus gagal, layanan AI mungkin memblokir panggilan langsung dari browser — untuk website publik sebaiknya memakai proxy server (lihat README).`,
    );
  }
  if (!res.ok) {
    // Isi respons error tidak ditampilkan ke pengguna dan tidak dicatat,
    // supaya tidak ada risiko key ikut terbawa. Pesannya dibuat dari
    // kode status saja, dengan bahasa yang bisa dipahami pemula.
    await res.text().catch(() => "");
    throw new Error(aiHttpErrorMessage(providerLabel, res.status));
  }
  return res;
}

async function geminiText(
  apiKey: string,
  model: string,
  system: string,
  turns: { role: "user" | "coach"; text: string }[],
  json: boolean,
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const res = await fetchAi(
    url,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: turns.map((t) => ({
          role: t.role === "user" ? "user" : "model",
          parts: [{ text: t.text }],
        })),
        generationConfig: json
          ? { responseMimeType: "application/json", temperature: 0.4 }
          : { temperature: 0.6, maxOutputTokens: 900 },
      }),
    },
    "Gemini",
  );
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  return data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
}

async function openAiText(
  apiKey: string,
  model: string,
  system: string,
  turns: { role: "user" | "coach"; text: string }[],
  json: boolean,
): Promise<string> {
  const res = await fetchAi(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        temperature: json ? 0.4 : 0.6,
        ...(json ? { response_format: { type: "json_object" } } : { max_tokens: 900 }),
        messages: [
          { role: "system", content: system },
          ...turns.map((t) => ({
            role: t.role === "user" ? "user" : "assistant",
            content: t.text,
          })),
        ],
      }),
    },
    "OpenAI",
  );
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return data.choices?.[0]?.message?.content ?? "";
}

function parseEvalJson(text: string, providerLabel: string): EvalResult {
  const cleaned = text.replace(/```json|```/g, "").trim();
  let raw: unknown;
  try {
    raw = JSON.parse(cleaned);
  } catch {
    throw new Error(
      `${providerLabel} tidak mengembalikan format evaluasi yang bisa dibaca. Coba lagi sebentar lagi.`,
    );
  }
  const r = raw as Record<string, unknown>;
  const score = (v: unknown): number | null =>
    typeof v === "number" && Number.isFinite(v) ? clampInt(v, 0, 100, 0) : null;
  const list = (v: unknown): string[] =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, 6) : [];
  const overall = score(r.overall);
  const structure = score(r.structure);
  const clarity = score(r.clarity);
  const delivery = score(r.delivery);
  if (overall === null || structure === null || clarity === null || delivery === null) {
    throw new Error(`${providerLabel} mengembalikan evaluasi yang tidak lengkap. Coba lagi sebentar lagi.`);
  }
  return {
    overall,
    structure,
    clarity,
    delivery,
    strengths: list(r.strengths),
    improvements: list(r.improvements),
    advice: typeof r.advice === "string" ? r.advice : "",
  };
}

function buildEvalPrompt(args: {
  topic: string;
  transcript: string;
  seconds: number;
  targetSeconds: number;
  words: number;
  fillers: number;
  anxietyBefore: number;
  anxietyAfter: number;
}): string {
  const wpm = args.seconds > 0 ? Math.round((args.words / args.seconds) * 60) : 0;
  const lines = [
    `Topik latihan: ${args.topic}`,
    `Durasi bicara: ${args.seconds} detik (target ${args.targetSeconds} detik).`,
    `Jumlah kata: ${args.words}. Tempo: sekitar ${wpm} kata per menit (nyaman: 120-150).`,
    `Kata pengisi terdeteksi: ${args.fillers}.`,
  ];
  if (args.anxietyBefore >= 0 && args.anxietyAfter >= 0) {
    lines.push(`Skor cemas pengguna: ${args.anxietyBefore}/10 sebelum, ${args.anxietyAfter}/10 sesudah.`);
  }
  lines.push(
    args.transcript.trim()
      ? `Transkrip bicara:\n"""\n${args.transcript.slice(0, 6000)}\n"""`
      : "Tidak ada transkrip (pengguna tidak mengaktifkan transkrip dan tidak mengetiknya). Nilai hanya dari metrik: beri skor structure dan clarity konservatif di kisaran menengah, jelaskan di improvements bahwa evaluasi akan jauh lebih akurat dengan transkrip, dan fokuskan strengths/improvements pada durasi, tempo, dan kata pengisi.",
  );
  return lines.join("\n");
}

/* ------------------------------------------------------------------ */
/* API lokal — nama & bentuknya sama seperti yang dipakai tampilan     */
/* ------------------------------------------------------------------ */

export const api = {
  async getState(_args: Record<string, never>): Promise<AppState> {
    const db = loadDb();
    const p = db.profile;
    const sessionsDesc = [...db.sessions].sort((a, b) => b.id - a.id);
    const evalsDesc = [...db.evaluations].sort((a, b) => b.id - a.id);
    const chatUser = db.chat.filter((m) => m.role === "user");
    const key = db.settings.apiKey;
    return {
      profile: p ? { ...p, assessed: p.assessed_at != null } : null,
      doneLessons: Object.entries(db.lessons)
        .filter(([, v]) => v.done)
        .map(([k]) => k),
      days: Object.entries(db.days).map(([day, v]) => ({
        day: Number(day),
        done: v.done,
        anxietyBefore: v.anxietyBefore,
        anxietyAfter: v.anxietyAfter,
      })),
      ladder: Object.entries(db.ladder).map(([rung, v]) => ({
        rung: Number(rung),
        done: v.done,
        anxiety: v.anxiety,
      })),
      sessions: sessionsDesc.slice(0, 100),
      evaluations: evalsDesc.slice(0, 100),
      drafts: [...db.drafts].sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
      checkedItems: Object.entries(db.checklist)
        .filter(([, v]) => v.done)
        .map(([k]) => k),
      missions: Object.entries(db.missions)
        .filter(([, v]) => v.done)
        .map(([missionKey, v]) => ({ key: missionKey, note: v.note })),
      chat: db.chat.slice(-60),
      activity: {
        lessons: Object.values(db.lessons).filter((v) => v.done).map((v) => v.updatedAt),
        days: Object.values(db.days).filter((v) => v.done).map((v) => v.updatedAt),
        ladder: Object.values(db.ladder).filter((v) => v.done).map((v) => v.updatedAt),
        missions: Object.values(db.missions).filter((v) => v.done).map((v) => v.updatedAt),
        checklist: Object.values(db.checklist).filter((v) => v.done).map((v) => v.updatedAt),
        sessions: db.sessions.map((s) => ({
          id: s.id,
          topic: s.topic,
          at: s.created_at,
          seconds: s.seconds,
        })),
        evaluations: db.evaluations.map((e) => e.created_at),
        chat: chatUser.map((m) => m.created_at),
      },
      totals: {
        sessions: db.sessions.length,
        sessionXp: db.sessions.reduce(
          (a, s) => a + 20 + Math.min(20, Math.floor(s.seconds / 60) * 5),
          0,
        ),
        evaluations: db.evaluations.length,
        chatUser: Math.max(chatUser.length, db.settings.chatTotalUser),
      },
      ai: {
        provider: db.settings.provider,
        model: db.settings.model,
        hasKey: key.length > 0,
        keyHint: key.length >= 4 ? `••••${key.slice(-4)}` : "",
      },
    };
  },

  async saveAssessment(args: {
    name?: string;
    baselineAnxiety: number;
    fearedSituation?: string;
    experience?: string;
    goal?: string;
    dailyMinutes?: number;
    startRung: number;
  }): Promise<{ ok: true }> {
    const db = loadDb();
    // Tanggal penilaian pertama tidak digeser saat jawaban diubah.
    const assessedAt = db.profile?.assessed_at ?? nowIso();
    db.profile = {
      name: cleanText((args.name ?? "").trim(), 60),
      baselineAnxiety: clampInt(args.baselineAnxiety, 0, 10, 0),
      fearedSituation: cleanText((args.fearedSituation ?? "").trim(), 120),
      experience: cleanText((args.experience ?? "").trim(), 120),
      goal: cleanText((args.goal ?? "").trim(), 200),
      dailyMinutes: clampInt(args.dailyMinutes ?? 10, 5, 60, 10),
      startRung: clampInt(args.startRung, 1, 10, 1),
      assessed_at: assessedAt,
    };
    saveDb(db);
    return { ok: true };
  },

  async updateProfile(args: {
    name?: string;
    dailyMinutes?: number;
    goal?: string;
  }): Promise<{ ok: true }> {
    const db = loadDb();
    const base: StoredProfile = db.profile ?? {
      name: "",
      baselineAnxiety: 0,
      fearedSituation: "",
      experience: "",
      goal: "",
      dailyMinutes: 10,
      startRung: 1,
      assessed_at: null,
    };
    db.profile = {
      ...base,
      name: cleanText((args.name ?? "").trim(), 60),
      dailyMinutes: clampInt(args.dailyMinutes ?? 10, 5, 60, 10),
      goal: cleanText((args.goal ?? "").trim(), 200),
    };
    saveDb(db);
    return { ok: true };
  },

  async setLessonDone(args: { lessonId: string; done: boolean }): Promise<{ ok: true }> {
    const db = loadDb();
    const id = cleanText(args.lessonId, 64);
    db.lessons[id] = { done: args.done, updatedAt: completionTime(db.lessons[id], args.done) };
    saveDb(db);
    return { ok: true };
  },

  async setDayProgress(args: {
    day: number;
    done: boolean;
    anxietyBefore?: number;
    anxietyAfter?: number;
  }): Promise<{ ok: true }> {
    const db = loadDb();
    const day = clampInt(args.day, 1, 28, 1);
    const key = String(day);
    db.days[key] = {
      done: args.done,
      anxietyBefore: clampInt(args.anxietyBefore ?? -1, -1, 10, -1),
      anxietyAfter: clampInt(args.anxietyAfter ?? -1, -1, 10, -1),
      updatedAt: completionTime(db.days[key], args.done),
    };
    saveDb(db);
    return { ok: true };
  },

  async setLadderRung(args: {
    rung: number;
    done: boolean;
    anxiety?: number;
  }): Promise<{ ok: true }> {
    const db = loadDb();
    const rung = clampInt(args.rung, 1, 10, 1);
    const key = String(rung);
    db.ladder[key] = {
      done: args.done,
      anxiety: clampInt(args.anxiety ?? -1, -1, 10, -1),
      updatedAt: completionTime(db.ladder[key], args.done),
    };
    saveDb(db);
    return { ok: true };
  },

  async setChecklistItem(args: { itemKey: string; done: boolean }): Promise<{ ok: true }> {
    const db = loadDb();
    const key = cleanText(args.itemKey, 64);
    db.checklist[key] = { done: args.done, updatedAt: completionTime(db.checklist[key], args.done) };
    saveDb(db);
    return { ok: true };
  },

  async setMissionDone(args: {
    missionKey: string;
    done: boolean;
    note?: string;
  }): Promise<{ ok: true }> {
    const db = loadDb();
    const key = cleanText(args.missionKey, 64);
    db.missions[key] = {
      done: args.done,
      note: cleanText((args.note ?? "").trim(), 500),
      updatedAt: completionTime(db.missions[key], args.done),
    };
    saveDb(db);
    return { ok: true };
  },

  async logSession(args: {
    topic: string;
    mode: "video" | "audio" | "tanpa-rekam";
    seconds: number;
    targetSeconds?: number;
    words?: number;
    fillers?: number;
    anxietyBefore?: number;
    anxietyAfter?: number;
    ratingVoice?: number;
    ratingTempo?: number;
    ratingConfidence?: number;
    strength?: string;
    improvement?: string;
    transcript?: string;
    media?: { dataBase64: string; mimeType: string };
  }): Promise<{ id: number; mediaSkipped: boolean }> {
    const topic = args.topic.trim();
    if (!topic) throw new Error("Isi topik latihan dulu, lalu simpan sesinya.");
    const db = loadDb();
    const id = db.nextId.session++;
    let hasMedia = false;
    let mediaMime: string | null = null;
    let mediaSkipped = false;
    if (args.media && args.media.dataBase64.length > 0) {
      try {
        const blob = base64ToBlob(args.media.dataBase64, args.media.mimeType);
        await mediaPut(id, blob);
        hasMedia = true;
        mediaMime = args.media.mimeType || blob.type || null;
      } catch {
        // Sesi tetap tersimpan; hanya file rekamannya yang tidak ikut.
        mediaSkipped = true;
      }
    }
    db.sessions.push({
      id,
      topic: cleanText(topic, 200),
      mode: args.mode,
      seconds: clampInt(args.seconds, 0, 7200, 0),
      targetSeconds: clampInt(args.targetSeconds ?? 60, 10, 3600, 60),
      words: clampInt(args.words ?? 0, 0, 100000, 0),
      fillers: clampInt(args.fillers ?? 0, 0, 9999, 0),
      anxietyBefore: clampInt(args.anxietyBefore ?? -1, -1, 10, -1),
      anxietyAfter: clampInt(args.anxietyAfter ?? -1, -1, 10, -1),
      ratingVoice: clampInt(args.ratingVoice ?? 0, 0, 5, 0),
      ratingTempo: clampInt(args.ratingTempo ?? 0, 0, 5, 0),
      ratingConfidence: clampInt(args.ratingConfidence ?? 0, 0, 5, 0),
      strength: cleanText((args.strength ?? "").trim(), 500),
      improvement: cleanText((args.improvement ?? "").trim(), 500),
      transcript: cleanText(args.transcript ?? "", 20000),
      hasMedia,
      mediaMime,
      created_at: nowIso(),
    });
    saveDb(db);
    return { id, mediaSkipped };
  },

  async getSessionMediaUrl(args: { sessionId: number }): Promise<{ url: string | null }> {
    const blob = await mediaGet(args.sessionId).catch(() => null);
    return { url: blob ? URL.createObjectURL(blob) : null };
  },

  async deleteSession(args: { id: number }): Promise<{ ok: true }> {
    const db = loadDb();
    db.sessions = db.sessions.filter((s) => s.id !== args.id);
    saveDb(db);
    await mediaDelete(args.id).catch(() => undefined);
    return { ok: true };
  },

  async saveDraft(args: {
    id?: number;
    kind?: "struktur" | "prep";
    title: string;
    opening?: string;
    body?: string;
    closing?: string;
  }): Promise<{ id: number }> {
    const title = args.title.trim();
    if (!title) throw new Error("Isi judul naskah dulu, lalu simpan.");
    const db = loadDb();
    const fields = {
      kind: args.kind ?? "struktur",
      title: cleanText(title, 120),
      opening: cleanText(args.opening ?? "", 6000),
      body: cleanText(args.body ?? "", 16000),
      closing: cleanText(args.closing ?? "", 6000),
    };
    if (args.id) {
      const existing = db.drafts.find((d) => d.id === args.id);
      if (existing) {
        Object.assign(existing, fields, { updated_at: nowIso() });
        saveDb(db);
        return { id: existing.id };
      }
    }
    const id = db.nextId.draft++;
    const at = nowIso();
    db.drafts.push({ id, ...fields, created_at: at, updated_at: at });
    saveDb(db);
    return { id };
  },

  async deleteDraft(args: { id: number }): Promise<{ ok: true }> {
    const db = loadDb();
    db.drafts = db.drafts.filter((d) => d.id !== args.id);
    saveDb(db);
    return { ok: true };
  },

  async saveAiSettings(args: {
    provider: AiProvider;
    model?: string;
    apiKey?: string;
    clearKey?: boolean;
  }): Promise<{ ok: true }> {
    const db = loadDb();
    const provider: AiProvider = args.provider === "openai" ? "openai" : "gemini";
    if (args.clearKey) {
      db.settings.provider = provider;
      db.settings.model = cleanText((args.model ?? "").trim(), 120);
      db.settings.apiKey = "";
      saveDb(db);
      return { ok: true };
    }
    const newKey = (args.apiKey ?? "").trim();
    if (newKey) {
      const formatError = validateApiKeyFormat(provider, newKey);
      if (formatError) throw new Error(formatError);
    }
    if (!newKey && !db.settings.apiKey) {
      throw new Error(
        "API key belum diisi. Tempel API key Gemini atau OpenAI milikmu dulu, lalu simpan. Tanpa key, fitur AI belum bisa dipakai — latihan lainnya tetap jalan.",
      );
    }
    db.settings.provider = provider;
    db.settings.model = cleanText((args.model ?? "").trim(), 120);
    if (newKey) db.settings.apiKey = cleanText(newKey, 400);
    saveDb(db);
    return { ok: true };
  },

/**
   * Menguji API key dengan satu permintaan sangat kecil ke penyedia
   * terpilih. Memakai key yang sedang diketik bila ada, selain itu key
   * yang sudah tersimpan. Key hanya dikirim lewat header otorisasi,
   * tidak pernah di URL, dan tidak ditampilkan kembali.
   */
  async testAiKey(args: {
    provider: AiProvider;
    model?: string;
    apiKey?: string;
  }): Promise<{ ok: true; provider: AiProvider; model: string }> {
    const db = loadDb();
    const provider: AiProvider = args.provider === "openai" ? "openai" : "gemini";
    const typedKey = (args.apiKey ?? "").trim();
    const key = typedKey || db.settings.apiKey;
    const label = provider === "gemini" ? "Gemini" : "OpenAI";
    if (!key) {
      throw new Error(
        `Belum ada API key ${label} untuk dites. Tempel key milikmu di kolom API key, lalu tekan Tes API Key lagi.`,
      );
    }
    const formatError = validateApiKeyFormat(provider, key);
    if (formatError) throw new Error(formatError);
    const model =
      (args.model ?? "").trim() || (provider === "gemini" ? "gemini-2.0-flash" : "gpt-4o-mini");
    const reply =
      provider === "gemini"
        ? await geminiText(key, model, "Kamu asisten uji koneksi.", [
            { role: "user", text: "Balas hanya dengan kata: OK" },
          ], false)
        : await openAiText(key, model, "Kamu asisten uji koneksi.", [
            { role: "user", text: "Balas hanya dengan kata: OK" },
          ], false);
    if (!reply.trim()) {
      throw new Error(
        `${label} menjawab kosong saat dites. Key mungkin sah, tapi model “${model}” tidak mengembalikan jawaban. Kosongkan kolom model untuk memakai model bawaan, lalu tes lagi.`,
      );
    }
    return { ok: true, provider, model };
  },

  async evaluateWithAi(args: {
    sessionId?: number;
    topic: string;
    transcript?: string;
    seconds: number;
    targetSeconds?: number;
    words?: number;
    fillers?: number;
    anxietyBefore?: number;
    anxietyAfter?: number;
  }): Promise<{ evaluation: EvaluationItem }> {
    const db = loadDb();
    const ai = requireAi(db);
    const prompt = buildEvalPrompt({
      topic: args.topic,
      transcript: args.transcript ?? "",
      seconds: args.seconds,
      targetSeconds: args.targetSeconds ?? 60,
      words: args.words ?? 0,
      fillers: args.fillers ?? 0,
      anxietyBefore: args.anxietyBefore ?? -1,
      anxietyAfter: args.anxietyAfter ?? -1,
    });
    const label = ai.provider === "gemini" ? "Gemini" : "OpenAI";
    const text =
      ai.provider === "gemini"
        ? await geminiText(ai.apiKey, ai.model, EVAL_SYSTEM, [{ role: "user", text: prompt }], true)
        : await openAiText(ai.apiKey, ai.model, EVAL_SYSTEM, [{ role: "user", text: prompt }], true);
    const result = parseEvalJson(text, label);
    const fresh = loadDb();
    const evaluation: EvaluationItem = {
      id: fresh.nextId.evaluation++,
      sessionId: args.sessionId ?? null,
      source: ai.provider,
      ...result,
      created_at: nowIso(),
    };
    fresh.evaluations.push(evaluation);
    saveDb(fresh);
    return { evaluation };
  },

  async sendChatMessage(args: { text: string }): Promise<{ reply: string; source: string }> {
    const text = args.text.trim();
    if (!text) throw new Error("Tulis pesan dulu, lalu kirim.");
    const db = loadDb();
    const ai = requireAi(db);

    const ctxLines: string[] = [];
    const p = db.profile;
    if (p?.assessed_at) {
      ctxLines.push(
        `Profil pengguna: nama ${p.name || "(tidak diisi)"}, cemas dasar ${p.baselineAnxiety}/10, situasi paling ditakuti: ${p.fearedSituation || "—"}, tujuan: ${p.goal || "—"}, mulai dari Tangga ${p.startRung}, latihan ${p.dailyMinutes} menit/hari.`,
      );
    } else {
      ctxLines.push("Pengguna belum mengisi Penilaian Awal (ada di menu Profil).");
    }
    ctxLines.push(
      `Progres saat ini: ${Object.values(db.lessons).filter((l) => l.done).length}/19 pelajaran selesai, ${Object.values(db.days).filter((d) => d.done).length}/28 hari rencana selesai, ${Object.values(db.ladder).filter((l) => l.done).length}/10 langkah Berani Bertahap terasa aman.`,
    );
    const lastSession = db.sessions[db.sessions.length - 1];
    if (lastSession) {
      ctxLines.push(
        `Sesi latihan terakhir: topik "${lastSession.topic}", ${lastSession.seconds} detik, ${lastSession.words} kata, ${lastSession.fillers} kata pengisi.`,
      );
    }
    const lastEval = db.evaluations[db.evaluations.length - 1];
    if (lastEval) {
      ctxLines.push(
        `Evaluasi AI terakhir: skor keseluruhan ${lastEval.overall}/100. Saran saat itu: ${lastEval.advice}`,
      );
    }
    const system = `${CHAT_SYSTEM}\n\nKonteks pengguna saat ini:\n${ctxLines.join("\n")}`;

    const turns = [
      ...db.chat.slice(-16).map((m) => ({
        role: (m.role === "user" ? "user" : "coach") as "user" | "coach",
        text: m.text,
      })),
      { role: "user" as const, text: cleanText(text, 2000) },
    ];
    const replyRaw =
      ai.provider === "gemini"
        ? await geminiText(ai.apiKey, ai.model, system, turns, false)
        : await openAiText(ai.apiKey, ai.model, system, turns, false);
    const reply = replyRaw.trim();
    if (!reply) throw new Error("Pelatih AI tidak mengembalikan jawaban. Coba kirim lagi.");

    const fresh = loadDb();
    fresh.settings.chatTotalUser =
      Math.max(fresh.settings.chatTotalUser, fresh.chat.filter((m) => m.role === "user").length) + 1;
    fresh.chat.push({
      id: fresh.nextId.chat++,
      role: "user",
      text: cleanText(text, 2000),
      created_at: nowIso(),
    });
    fresh.chat.push({
      id: fresh.nextId.chat++,
      role: "coach",
      text: reply,
      created_at: nowIso(),
    });
    saveDb(fresh);
    return { reply, source: ai.provider };
  },

  async clearChat(_args: Record<string, never>): Promise<{ ok: true }> {
    const db = loadDb();
    db.chat = [];
    saveDb(db);
    return { ok: true };
  },

  async resetProgress(_args: Record<string, never>): Promise<{ ok: true }> {
    const db = loadDb();
    const fresh = emptyDb();
    // Pengaturan AI dan API key pengguna tidak ikut terhapus.
    fresh.settings.provider = db.settings.provider;
    fresh.settings.model = db.settings.model;
    fresh.settings.apiKey = db.settings.apiKey;
    saveDb(fresh);
    await mediaClear().catch(() => undefined);
    return { ok: true };
  },
};

export type Api = typeof api;
