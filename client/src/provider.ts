// API key: pengguna cukup menempel key, aplikasi mendeteksi providernya
// dari pola key, mengambil daftar model nyata dari endpoint resmi
// provider, memilih model chat yang cocok, dan mengetesnya secara nyata.
// Standar sama dengan Belajar Bahasa Inggris: paste-only, tanpa pilihan
// provider manual, tanpa nama model manual, tanpa batas jumlah key.
// Key hanya disimpan di localStorage browser pengguna dan dikirim lewat
// header ke providernya. Tidak pernah masuk URL, log, atau repository.

export type Provider = "gemini" | "openai" | "claude" | "groq" | "openrouter";

export interface SavedKey {
  provider: Provider;
  key: string;
  addedAt: number;
  model?: string;
  models?: string[];
}

export const PROVIDER_LABEL: Record<Provider, string> = {
  gemini: "Google Gemini",
  openai: "OpenAI",
  claude: "Anthropic Claude",
  groq: "Groq",
  openrouter: "OpenRouter",
};

const KEYS_STORAGE = "bicara-api-keys-v2";

export function detectProvider(raw: string): Provider | null {
  const key = raw.trim();
  if (key.startsWith("AQ.") || key.startsWith("AIza")) return "gemini";
  if (key.startsWith("sk-ant-")) return "claude";
  if (key.startsWith("sk-or-")) return "openrouter";
  if (key.startsWith("gsk_")) return "groq";
  if (key.startsWith("sk-")) return "openai";
  return null;
}

const KEY_PATTERNS: RegExp[] = [
  /AIza[0-9A-Za-z_-]{10,}/,
  /AQ\.[0-9A-Za-z._-]{10,}/,
  /sk-ant-[0-9A-Za-z_-]{10,}/,
  /sk-or-[0-9A-Za-z_-]{10,}/,
  /gsk_[0-9A-Za-z_-]{10,}/,
  /sk-[0-9A-Za-z_-]{10,}/,
];

/** Ambil key dari apa pun yang ditempel (mis. "API key: sk-…"). */
export function extractProviderKey(raw: string): string | null {
  const text = raw.trim();
  for (const pattern of KEY_PATTERNS) {
    const match = text.match(pattern);
    if (match) return match[0];
  }
  const compact = text.replace(/\s+/g, "");
  if (detectProvider(compact) && compact.length >= 20) return compact;
  return null;
}

export function loadKeys(): SavedKey[] {
  try {
    const raw = window.localStorage.getItem(KEYS_STORAGE);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedKey[];
    return Array.isArray(parsed)
      ? parsed
          .filter((k) => k && typeof k.key === "string" && detectProvider(k.key))
          .map((k) => ({ ...k, provider: detectProvider(k.key)! }))
      : [];
  } catch {
    return [];
  }
}

export function saveKeys(keys: SavedKey[]): void {
  window.localStorage.setItem(KEYS_STORAGE, JSON.stringify(keys));
}

export function maskKey(key: string): string {
  return key.length <= 8 ? "••••" : `${key.slice(0, 4)}••••${key.slice(-4)}`;
}

export class ProviderError extends Error {
  constructor(message: string, public status: number, public reason = "") {
    super(message);
  }
}

/** Key jelas-jelas tidak dikenali provider: tidak ada gunanya coba model lain. */
function isInvalidKeyError(err: unknown): boolean {
  return (
    err instanceof ProviderError &&
    (err.status === 401 ||
      err.reason === "API_KEY_INVALID" ||
      err.reason === "ACCESS_TOKEN_TYPE_UNSUPPORTED")
  );
}

/** Pilih error paling berguna untuk ditampilkan bila semua model/key gagal. */
function bestError(errors: Error[]): Error {
  const priority = (e: Error): number => {
    if (!(e instanceof ProviderError)) return 1;
    if (isInvalidKeyError(e)) return 100;
    if (e.status === 429) return 90;
    if (e.status === 403) return 80;
    if (e.status === 0) return 70;
    if (e.status === 404) return 60;
    if (e.status === 400) return 50;
    return 40;
  };
  return [...errors].sort((a, b) => priority(b) - priority(a))[0] ?? new Error("Guru AI gagal menjawab. Coba lagi.");
}

/** Diagnosis error bahasa Indonesia: penyebab + cara memperbaiki. */
export function providerDiagnostic(provider: Provider, status: number, reason = ""): string {
  const name = PROVIDER_LABEL[provider];
  if (reason === "API_KEY_INVALID" || reason === "ACCESS_TOKEN_TYPE_UNSUPPORTED")
    return `Google tidak mengenali API key ini (${status}). Key salah, terpotong saat disalin, sudah dihapus, atau key AQ. ini rusak di sisi Google. Salin ulang key utuh dari Google AI Studio lalu tempel dan tes lagi. Kalau tetap gagal, buat API key BARU di proyek baru di Google AI Studio — itu cara yang disarankan Google untuk key AQ. yang ditolak seperti ini. Jangan kirim key-mu ke chat mana pun.`;
  if (reason === "API_KEY_SERVICE_BLOCKED")
    return `Google memblokir key ini untuk layanan Gemini (${status}). Buka Google AI Studio → API Keys, periksa key ini masih aktif dan untuk Gemini API. Kalau ragu, buat key baru di proyek baru lalu tempel di sini.`;
  if (reason === "PERMISSION_DENIED" || reason === "SERVICE_DISABLED")
    return `Izin ditolak Google (${status}). Gemini API mungkin belum aktif di proyek key ini, atau key dibatasi. Buka Google AI Studio, buat key dari proyek yang mengaktifkan Gemini API, lalu tempel di sini.`;
  if (reason === "RESOURCE_EXHAUSTED")
    return `Kuota ${name} habis untuk saat ini (429). Key-mu mungkin benar. Tunggu beberapa menit lalu coba lagi, atau pakai key cadangan. Belajar tanpa AI tetap jalan.`;
  if (status === 0)
    return `Tidak bisa menghubungi ${name}. Internet terputus, provider lambat menjawab, atau browser memblokir permintaan. Periksa internetmu lalu coba lagi — belajar tanpa AI tetap bisa jalan.`;
  if (status === 400)
    return `Permintaan ditolak ${name} (400). Aplikasi sudah mencoba model lain yang tersedia untuk key ini. Salin ulang seluruh key dari halaman resmi ${name} untuk memastikan tidak terpotong, lalu tempel dan tes lagi.`;
  if (status === 401)
    return provider === "openai"
      ? `API key OpenAI tidak dikenali (401). Key salah/kedaluwarsa, atau ini key provider lain yang juga berawalan sk-. Periksa key di akun OpenAI kamu, atau buat key baru lalu tempel di sini.`
      : `API key ${name} tidak dikenali (401): salah, kedaluwarsa, atau belum aktif. Periksa key di akun ${name} kamu, atau buat key baru lalu tempel di sini.`;
  if (status === 403)
    return `Akses ditolak ${name} (403). Key dibatasi, API belum diaktifkan, atau saldo/izin proyek belum cukup. Buka dashboard ${name}, periksa izin dan saldo key ini, atau buat key baru.`;
  if (status === 404)
    return `Model ${name} tidak ditemukan (404). Model untuk key ini berubah di sisi provider. Tekan Simpan & Tes lagi — aplikasi mengambil daftar model terbaru dan memilih ulang otomatis.`;
  if (status === 429)
    return `Batas penggunaan ${name} tercapai (429). Kuota habis atau permintaan terlalu cepat; key-mu mungkin benar. Tunggu sebentar, tambah saldo bila perlu, atau pakai key cadangan. Belajar tanpa AI tetap jalan.`;
  if (status >= 500)
    return `Server ${name} sedang bermasalah (${status}), bukan key-mu. Tunggu beberapa menit lalu coba lagi.`;
  return `${name} menolak permintaan (${status}). Coba lagi; kalau terus gagal, buat key baru di ${name}.`;
}

// Cadangan terakhir bila daftar model tidak bisa diambil tapi key valid.
const FALLBACK_MODELS: Record<Provider, string[]> = {
  gemini: ["gemini-2.5-flash", "gemini-2.0-flash"],
  claude: ["claude-haiku-4-5-20251001", "claude-3-5-haiku-20241022"],
  groq: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"],
  openrouter: ["openai/gpt-4o-mini", "google/gemini-2.5-flash"],
  openai: ["gpt-4o-mini"],
};

const OPENAI_COMPATIBLE: Partial<Record<Provider, string>> = {
  openai: "https://api.openai.com/v1",
  groq: "https://api.groq.com/openai/v1",
  openrouter: "https://openrouter.ai/api/v1",
};

function headersFor(provider: Provider, key: string): Record<string, string> {
  if (provider === "gemini")
    return { "Content-Type": "application/json", "x-goog-api-key": key };
  if (provider === "claude")
    return {
      "Content-Type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    };
  return { "Content-Type": "application/json", Authorization: `Bearer ${key}` };
}

async function providerFetch(
  provider: Provider,
  url: string,
  init: RequestInit,
  timeoutMs = 25000,
): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(timeoutMs),
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
  } catch {
    throw new ProviderError(providerDiagnostic(provider, 0), 0);
  }
  if (!res.ok) {
    // Baca alasan resmi provider (mis. API_KEY_INVALID dari Google) supaya
    // pesan ke pengguna tepat. Isi error tidak pernah memuat key.
    let reason = "";
    try {
      const data = (await res.clone().json()) as {
        error?: { status?: string; details?: { reason?: string }[] };
      };
      reason =
        data.error?.details?.find((d) => d.reason)?.reason ?? data.error?.status ?? "";
    } catch {
      /* badan error bukan JSON: pakai status HTTP saja */
    }
    throw new ProviderError(providerDiagnostic(provider, res.status, reason), res.status, reason);
  }
  return res;
}

/** Urutkan model chat: utamakan kecil/cepat/hemat, hindari bukan-chat. */
export function rankChatModels(ids: string[]): string[] {
  const usable = ids.filter(
    (id) =>
      !/embedding|whisper|tts|audio|dall-e|image|moderation|rerank|guard|imagen|veo|lyria|live|robotics|deep-research|computer-use|nano-banana|aqa/i.test(
        id,
      ),
  );
  const score = (id: string): number => {
    const s = id.toLowerCase();
    let v = 0;
    if (/mini|flash|haiku|lite|small|8b|instant/.test(s)) v += 40;
    if (/sonnet|gpt-4o|llama-3\.3|70b/.test(s)) v += 20;
    if (/opus|pro|405b|120b/.test(s)) v -= 15;
    if (/preview|exp|beta|alpha/.test(s)) v -= 25;
    if (/:free$/.test(s)) v += 10;
    const version = s.match(/(\d+(?:\.\d+)?)/);
    if (version?.[1]) v += Math.min(20, parseFloat(version[1]));
    return v;
  };
  return [...new Set(usable)].sort((a, b) => score(b) - score(a));
}

/** Ambil daftar model nyata dari endpoint resmi provider. */
export async function listModels(provider: Provider, key: string): Promise<string[]> {
  if (provider === "gemini") {
    const res = await providerFetch(
      provider,
      "https://generativelanguage.googleapis.com/v1beta/models?pageSize=100",
      { headers: headersFor(provider, key) },
      15000,
    );
    const data = (await res.json().catch(() => ({}))) as {
      models?: { name?: string; supportedGenerationMethods?: string[] }[];
    };
    const ids = (data.models ?? [])
      .filter((m) => (m.supportedGenerationMethods ?? []).includes("generateContent"))
      .map((m) => (m.name ?? "").replace(/^models\//, ""))
      .filter(Boolean);
    return rankChatModels(ids);
  }
  const url =
    provider === "claude"
      ? "https://api.anthropic.com/v1/models?limit=100"
      : `${OPENAI_COMPATIBLE[provider]}/models`;
  const res = await providerFetch(provider, url, { headers: headersFor(provider, key) }, 15000);
  const data = (await res.json().catch(() => ({}))) as { data?: { id?: string }[] };
  return rankChatModels((data.data ?? []).map((m) => m.id ?? "").filter(Boolean));
}

async function callOnce(
  provider: Provider,
  key: string,
  system: string,
  user: string,
  model: string,
  timeoutMs = 25000,
): Promise<string> {
  if (provider === "gemini") {
    const res = await providerFetch(
      provider,
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: headersFor(provider, key),
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: user }] }],
          generationConfig: {
            maxOutputTokens: 4096, // 1024 memotong evaluasi JSON di tengah; model thinking bisa kosong
            temperature: 0.7,
            ...(/2\.5.*flash/i.test(model)
              ? { thinkingConfig: { thinkingBudget: 0 } }
              : {}),
          },
        }),
      },
      timeoutMs,
    );
    const data = (await res.json().catch(() => ({}))) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim() ?? "";
    if (!text) throw new ProviderError("Gemini menjawab kosong. Coba kirim lagi.", 503);
    return text;
  }
  if (provider === "claude") {
    const res = await providerFetch(provider, "https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: headersFor(provider, key),
      body: JSON.stringify({
        model,
        max_tokens: 4096,
        system,
        messages: [{ role: "user", content: user }],
      }),
    }, timeoutMs);
    const data = (await res.json().catch(() => ({}))) as { content?: { text?: string }[] };
    const text = (data.content ?? []).map((c) => c.text ?? "").join("").trim();
    if (!text) throw new ProviderError("Claude menjawab kosong. Coba kirim lagi.", 503);
    return text;
  }
  const res = await providerFetch(provider, `${OPENAI_COMPATIBLE[provider]}/chat/completions`, {
    method: "POST",
    headers: headersFor(provider, key),
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  }, timeoutMs);
  const data = (await res.json().catch(() => ({}))) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = (data.choices?.[0]?.message?.content ?? "").trim();
  if (!text) throw new ProviderError(`${PROVIDER_LABEL[provider]} menjawab kosong. Coba kirim lagi.`, 503);
  return text;
}

/**
 * Panggil provider dengan urutan model sampai ada yang jalan.
 * Kuota Gemini dihitung per model dan izin bisa beda per model, jadi
 * 400/403/404/429/5xx turun ke model berikut — hanya key yang jelas
 * tidak dikenali (401/API_KEY_INVALID) yang langsung berhenti.
 */
async function callWithModels(
  provider: Provider,
  key: string,
  system: string,
  user: string,
  models: string[],
  timeoutMs = 25000,
): Promise<{ text: string; model: string }> {
  const errors: Error[] = [];
  for (const model of [...new Set(models)].slice(0, 5)) {
    try {
      return { text: await callOnce(provider, key, system, user, model, timeoutMs), model };
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      if (isInvalidKeyError(error)) throw error;
      errors.push(error);
    }
  }
  throw errors.length ? bestError(errors) : new Error(providerDiagnostic(provider, 404));
}

/**
 * Tes key nyata: ekstrak dari tempelan, deteksi provider, ambil daftar
 * model resmi, pilih model chat, buktikan satu panggilan kecil.
 * Hanya key yang lolos tes yang boleh disimpan pemanggil.
 */
export async function testKey(
  raw: string,
): Promise<{ provider: Provider; key: string; model: string; models: string[]; reply: string }> {
  const key = extractProviderKey(raw);
  if (!key) {
    throw new Error(
      "Format key tidak dikenali, jadi providernya tidak ditebak. Yang didukung: Gemini (AIza… atau AQ.…), OpenAI (sk-…), Claude (sk-ant-…), Groq (gsk_…), OpenRouter (sk-or-…). Salin key utuh dari providernya lalu tempel lagi.",
    );
  }
  const provider = detectProvider(key)!;
  const discovered = await listModels(provider, key);
  const models = [...new Set([...discovered, ...FALLBACK_MODELS[provider]])];
  if (discovered.length === 0) {
    throw new ProviderError(
      `Tidak ada model chat untuk key ${PROVIDER_LABEL[provider]} ini. Periksa izin key di dashboard ${PROVIDER_LABEL[provider]}, atau buat key baru.`,
      404,
    );
  }
  const { text, model } = await callWithModels(
    provider,
    key,
    "Kamu asisten tes koneksi. Jawab sangat singkat dalam Bahasa Indonesia.",
    "Balas persis: Siap, Guru AI Belajar Public Speaking terhubung.",
    models,
    15000,
  );
  return { provider, key, model, models: models.slice(0, 40), reply: text };
}

/** Ingat model yang terbukti jalan untuk key ini, biar berikutnya cepat. */
function rememberWorkingModel(saved: SavedKey, model: string, models?: string[]): void {
  try {
    const keys = loadKeys().map((k) =>
      k.key === saved.key ? { ...k, model, models: models?.slice(0, 40) ?? k.models } : k,
    );
    saveKeys(keys);
  } catch {
    /* penyimpanan lokal gagal: jawaban AI tetap dikembalikan */
  }
}

/**
 * Tanya Guru AI dengan key tersimpan berurutan sebagai cadangan.
 * Model tersimpan dipakai dulu; bila 404, daftar model diambil ulang.
 */
export async function askTeacher(
  keys: SavedKey[],
  system: string,
  history: { role: "user" | "assistant"; text: string }[],
): Promise<{ text: string; provider: Provider; model: string }> {
  const transcript = history
    .slice(-10)
    .map((m) => `${m.role === "user" ? "Murid" : "Guru"}: ${m.text}`)
    .join("\n");
  const errors: Error[] = [];
  for (const saved of keys) {
    try {
      let models = [...new Set([saved.model, ...(saved.models ?? [])].filter(Boolean) as string[])];
      if (models.length === 0) models = await listModels(saved.provider, saved.key);
      try {
        const r = await callWithModels(saved.provider, saved.key, system, transcript, [
          ...models,
          ...FALLBACK_MODELS[saved.provider],
        ]);
        rememberWorkingModel(saved, r.model);
        return { ...r, provider: saved.provider };
      } catch (err) {
        if (err instanceof ProviderError && err.status === 404) {
          const fresh = await listModels(saved.provider, saved.key);
          const r = await callWithModels(saved.provider, saved.key, system, transcript, fresh);
          rememberWorkingModel(saved, r.model, fresh);
          return { ...r, provider: saved.provider };
        }
        throw err;
      }
    } catch (err) {
      // Key aktif gagal (kuota, izin, key rusak, jaringan): coba key
      // cadangan berikutnya sebelum menyerah.
      errors.push(err instanceof Error ? err : new Error(String(err)));
    }
  }
  throw errors.length ? bestError(errors) : new Error("Belum ada API key tersimpan.");
}

/** Ada key Gemini tersimpan? Untuk menawarkan suara AI manusiawi. */
export function hasGeminiKey(): boolean {
  return loadKeys().some((k) => k.provider === "gemini");
}

function pcm16ToWav(pcm: Uint8Array, sampleRate: number): Blob {
  const header = new ArrayBuffer(44);
  const view = new DataView(header);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + pcm.length, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, pcm.length, true);
  return new Blob([header, pcm.buffer as ArrayBuffer], { type: "audio/wav" });
}

/**
 * Suara AI manusiawi lewat key Gemini milik pengguna sendiri.
 * Model TTS ditemukan dari daftar model key itu (tidak di-hardcode
 * sebagai satu-satunya jalur), memakai kuota key pengguna.
 */
export async function synthesizeGeminiSpeech(text: string): Promise<Blob> {
  const keys = loadKeys().filter((k) => k.provider === "gemini");
  if (keys.length === 0)
    throw new Error("Belum ada API key Gemini tersimpan. Tempel key di Profil → Pengaturan, atau pakai suara perangkat yang gratis.");
  const errors: Error[] = [];
  for (const saved of keys) {
    try {
      const listRes = await providerFetch(
        "gemini",
        "https://generativelanguage.googleapis.com/v1beta/models?pageSize=100",
        { headers: headersFor("gemini", saved.key) },
        15000,
      );
      const list = (await listRes.json().catch(() => ({}))) as {
        models?: { name?: string; supportedGenerationMethods?: string[] }[];
      };
      const ttsModels = (list.models ?? [])
        .filter((m) => (m.supportedGenerationMethods ?? []).includes("generateContent"))
        .map((m) => (m.name ?? "").replace(/^models\//, ""))
        .filter((id) => /tts/i.test(id))
        .sort((a, b) => Number(/flash/i.test(b)) - Number(/flash/i.test(a)));
      if (ttsModels.length === 0)
        throw new ProviderError(
          "Key Gemini ini tidak punya model suara (TTS). Pakai suara perangkat yang gratis, atau buat key baru di Google AI Studio.",
          404,
        );
      for (const model of ttsModels.slice(0, 3)) {
        try {
          const res = await providerFetch(
            "gemini",
            `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
            {
              method: "POST",
              headers: headersFor("gemini", saved.key),
              body: JSON.stringify({
                contents: [{ role: "user", parts: [{ text: `Bacakan teks Bahasa Indonesia berikut dengan suara guru yang hangat, jelas, dan pelan:\n\n${text.slice(0, 2500)}` }] }],
                generationConfig: {
                  responseModalities: ["AUDIO"],
                  speechConfig: {
                    voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } },
                  },
                },
              }),
            },
            45000,
          );
          const data = (await res.json().catch(() => ({}))) as {
            candidates?: { content?: { parts?: { inlineData?: { data?: string; mimeType?: string } }[] } }[];
          };
          const inline = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
          if (!inline?.data) throw new ProviderError("Suara AI kosong. Coba lagi, atau pakai suara perangkat.", 503);
          const bytes = Uint8Array.from(atob(inline.data), (c) => c.charCodeAt(0));
          const rate = Number(inline.mimeType?.match(/rate=(\d+)/)?.[1] ?? 24000);
          return pcm16ToWav(bytes, rate);
        } catch (err) {
          const error = err instanceof Error ? err : new Error(String(err));
          if (isInvalidKeyError(error)) throw error;
          errors.push(error);
        }
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      if (isInvalidKeyError(error)) throw error;
      errors.push(error);
    }
  }
  throw errors.length ? bestError(errors) : new Error("Suara AI gagal dibuat. Pakai suara perangkat yang gratis.");
}

/**
 * AI bawaan server (website): endpoint /api/ai memakai GEMINI_API_KEY
 * pemilik aplikasi di env Vercel. Key server tidak pernah sampai browser.
 * Dipakai hanya bila pengguna tidak memasang key sendiri.
 */
export async function askServerTeacher(
  system: string,
  history: { role: "user" | "assistant"; text: string }[],
): Promise<{ text: string; model: string }> {
  const user = history
    .slice(-10)
    .map((m) => `${m.role === "user" ? "Murid" : "Guru"}: ${m.text}`)
    .join("\n");
  let res: Response;
  try {
    res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "chat", system, user }),
      signal: AbortSignal.timeout(45000),
      credentials: "omit",
    });
  } catch {
    throw new ProviderError("Tidak bisa menghubungi AI bawaan server. Periksa internetmu lalu coba lagi.", 0);
  }
  const data = (await res.json().catch(() => ({}))) as { text?: string; model?: string; error?: string };
  if (!res.ok || !data.text)
    throw new ProviderError(data.error || `AI bawaan server gagal menjawab (${res.status}).`, res.status);
  return { text: data.text, model: data.model ?? "AI bawaan server" };
}

/** Suara AI manusiawi lewat server bila pengguna tidak punya key sendiri. */
export async function synthesizeServerSpeech(text: string): Promise<Blob> {
  let res: Response;
  try {
    res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "tts", text: text.slice(0, 1200) }),
      signal: AbortSignal.timeout(60000),
      credentials: "omit",
    });
  } catch {
    throw new ProviderError("Tidak bisa menghubungi suara AI bawaan server. Pakai suara perangkat yang gratis.", 0);
  }
  const data = (await res.json().catch(() => ({}))) as { audioBase64?: string; mimeType?: string; error?: string };
  if (!res.ok || !data.audioBase64)
    throw new ProviderError(data.error || "Suara AI bawaan server gagal dibuat. Pakai suara perangkat yang gratis.", res.status);
  const bytes = Uint8Array.from(atob(data.audioBase64), (c) => c.charCodeAt(0));
  return new Blob([bytes.buffer as ArrayBuffer], { type: data.mimeType ?? "audio/wav" });
}
