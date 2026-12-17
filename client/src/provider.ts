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
  constructor(message: string, public status: number) {
    super(message);
  }
}

/** Diagnosis error bahasa Indonesia: penyebab + cara memperbaiki. */
export function providerDiagnostic(provider: Provider, status: number): string {
  const name = PROVIDER_LABEL[provider];
  if (status === 0)
    return `Tidak bisa menghubungi ${name}. Internet terputus, provider lambat menjawab (lebih dari 30 detik), atau browser memblokir permintaan. Periksa internetmu lalu coba lagi — belajar tanpa AI tetap bisa jalan.`;
  if (status === 400)
    return `Permintaan ditolak ${name} (400). Key mungkin terpotong saat ditempel. Salin ulang seluruh key dari halaman resmi ${name}, lalu tempel dan tes lagi.`;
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

async function providerFetch(provider: Provider, url: string, init: RequestInit): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(30000),
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
  } catch {
    throw new ProviderError(providerDiagnostic(provider, 0), 0);
  }
  if (!res.ok) throw new ProviderError(providerDiagnostic(provider, res.status), res.status);
  return res;
}

/** Urutkan model chat: utamakan kecil/cepat/hemat, hindari bukan-chat. */
export function rankChatModels(ids: string[]): string[] {
  const usable = ids.filter(
    (id) => !/embedding|whisper|tts|audio|dall-e|image|moderation|rerank|guard|imagen|veo|lyria/i.test(id),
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
  const res = await providerFetch(provider, url, { headers: headersFor(provider, key) });
  const data = (await res.json().catch(() => ({}))) as { data?: { id?: string }[] };
  return rankChatModels((data.data ?? []).map((m) => m.id ?? "").filter(Boolean));
}

async function callOnce(
  provider: Provider,
  key: string,
  system: string,
  user: string,
  model: string,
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
        }),
      },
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
        max_tokens: 1024,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });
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
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = (data.choices?.[0]?.message?.content ?? "").trim();
  if (!text) throw new ProviderError(`${PROVIDER_LABEL[provider]} menjawab kosong. Coba kirim lagi.`, 503);
  return text;
}

/** Panggil provider dengan urutan model; 404/5xx turun ke model berikut. */
async function callWithModels(
  provider: Provider,
  key: string,
  system: string,
  user: string,
  models: string[],
): Promise<{ text: string; model: string }> {
  let last: Error = new Error(providerDiagnostic(provider, 404));
  for (const model of models.slice(0, 4)) {
    try {
      return { text: await callOnce(provider, key, system, user, model), model };
    } catch (err) {
      last = err instanceof Error ? err : new Error(String(err));
      const status = err instanceof ProviderError ? err.status : -1;
      if ([400, 401, 403, 429].includes(status)) throw last;
    }
  }
  throw last;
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
  );
  return { provider, key, model, models: models.slice(0, 40), reply: text };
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
  let lastError: Error | null = null;
  for (const saved of keys) {
    try {
      let models = [...new Set([saved.model, ...(saved.models ?? [])].filter(Boolean) as string[])];
      if (models.length === 0) models = await listModels(saved.provider, saved.key);
      try {
        const r = await callWithModels(saved.provider, saved.key, system, transcript, [
          ...models,
          ...FALLBACK_MODELS[saved.provider],
        ]);
        return { ...r, provider: saved.provider };
      } catch (err) {
        if (err instanceof ProviderError && err.status === 404) {
          const fresh = await listModels(saved.provider, saved.key);
          const r = await callWithModels(saved.provider, saved.key, system, transcript, fresh);
          return { ...r, provider: saved.provider };
        }
        throw err;
      }
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      const status = err instanceof ProviderError ? err.status : -1;
      if (!(status === 0 || status === 429 || status >= 500)) throw lastError;
    }
  }
  throw lastError ?? new Error("Belum ada API key tersimpan.");
}
