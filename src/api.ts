// API key: pengguna cukup menempel key, Bicara mendeteksi providernya.
// Key hanya disimpan di localStorage perangkat pengguna dan dikirim lewat
// header ke providernya. Tidak pernah masuk URL, log, atau repository.

export type Provider = "gemini" | "openai" | "claude" | "groq" | "openrouter";

export interface SavedKey {
  provider: Provider;
  key: string;
  addedAt: number;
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

function friendlyError(status: number, provider: Provider): string {
  const name = PROVIDER_LABEL[provider];
  if (status === 400) return `Permintaan ke ${name} ditolak. Periksa lagi key yang kamu tempel.`;
  if (status === 401 || status === 403) return `Key ${name} tidak diterima: salah, kedaluwarsa, atau belum aktif. `;
  if (status === 404) return `Model ${name} yang dicoba tidak tersedia untuk key ini. Ini bukan berarti key kamu salah; Belajar Public Speaking sudah mencoba model cadangan. Coba lagi nanti.`;
  if (status === 429) return `Kuota ${name} habis atau terlalu cepat. Key kamu mungkin benar; tunggu sebentar atau pakai key cadangan.`;
  if (status >= 500) return `Server ${name} sedang bermasalah (${status}). Coba lagi nanti.`;
  return `${name} menolak permintaan (${status}). `;
}


export class ProviderError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

// Model utama + cadangan. Bila model utama sudah pensiun (404),
// Bicara otomatis mencoba model berikutnya, bukan menyalahkan key.
const MODELS: Record<Provider, string[]> = {
  gemini: ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-2.0-flash"],
  claude: ["claude-haiku-4-5-20251001", "claude-3-5-haiku-20241022"],
  groq: ["openai/gpt-oss-120b", "llama-3.3-70b-versatile"],
  openrouter: ["openai/gpt-4o-mini", "google/gemini-2.5-flash"],
  openai: ["gpt-6-luna", "gpt-4o-mini"],
};

async function callProviderOnce(
  provider: Provider,
  key: string,
  system: string,
  user: string,
  model: string,
): Promise<string> {
  let res: Response;
  try {
    if (provider === "gemini") {
      res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST", signal: AbortSignal.timeout(30000),
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: [{ role: "user", parts: [{ text: user }] }],
          }),
        },
      );
      if (!res.ok) throw new ProviderError(friendlyError(res.status, provider), res.status);
      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
      if (!text) throw new Error("Gemini menjawab kosong. Coba lagi.");
      return text;
    }
    if (provider === "claude") {
      res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", signal: AbortSignal.timeout(30000),
        headers: {
          "Content-Type": "application/json",
          "x-api-key": key,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model,
          max_tokens: 1024,
          system,
          messages: [{ role: "user", content: user }],
        }),
      });
      if (!res.ok) throw new ProviderError(friendlyError(res.status, provider), res.status);
      const data = (await res.json()) as { content?: { text?: string }[] };
      const text = data.content?.map((c) => c.text ?? "").join("") ?? "";
      if (!text) throw new Error("Claude menjawab kosong. Coba lagi.");
      return text;
    }
    const endpoint =
      provider === "groq"
        ? "https://api.groq.com/openai/v1/chat/completions"
        : provider === "openrouter"
          ? "https://openrouter.ai/api/v1/chat/completions"
          : "https://api.openai.com/v1/chat/completions";
    res = await fetch(endpoint, {
      method: "POST", signal: AbortSignal.timeout(30000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) throw new ProviderError(friendlyError(res.status, provider), res.status);
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content ?? "";
    if (!text) throw new Error(`${PROVIDER_LABEL[provider]} menjawab kosong. Coba lagi.`);
    return text;
  } catch (err) {
    if (err instanceof DOMException && err.name === "TimeoutError") {
      throw new ProviderError("Provider AI terlalu lama menjawab. Periksa internet kamu, lalu coba lagi.", 0);
    }
    if (err instanceof TypeError) {
      throw new ProviderError("Tidak bisa menghubungi provider AI. Periksa internet kamu, lalu coba lagi.", 0);
    }
    throw err;
  }
}

async function callProvider(provider: Provider, key: string, system: string, user: string): Promise<string> {
  let last: Error | null = null;
  for (const model of MODELS[provider]) {
    try { return await callProviderOnce(provider, key, system, user, model); }
    catch (err) {
      last = err instanceof Error ? err : new Error(String(err));
      // Hanya lanjut ke model cadangan bila modelnya yang tidak ada.
      if (!(err instanceof ProviderError) || err.status !== 404) throw err;
    }
  }
  throw last ?? new Error("Model AI tidak tersedia.");
}

/** Tes key dulu; hanya key yang lolos tes yang boleh disimpan pemanggil. */
export async function testKey(raw: string): Promise<{ provider: Provider; reply: string }> {
  const key = raw.trim();
  const provider = detectProvider(key);
  if (!provider) {
    throw new Error(
      "Format key tidak dikenali. Belajar Public Speaking mendukung Gemini (AQ. atau AIza), OpenAI (sk-), Claude (sk-ant-), Groq (gsk_), dan OpenRouter (sk-or-).",
    );
  }
  const reply = await callProvider(
    provider,
    key,
    "Kamu asisten tes koneksi. Jawab sangat singkat dalam Bahasa Indonesia.",
    "Balas persis: Siap, Guru AI Belajar Public Speaking terhubung.",
  );
  return { provider, reply };
}

/** Tanya Guru AI; mencoba key tersimpan berurutan sebagai cadangan. */
export async function askTeacher(
  keys: SavedKey[],
  system: string,
  history: { role: "user" | "assistant"; text: string }[],
): Promise<{ text: string; provider: Provider }> {
  const transcript = history.slice(-10)
    .map((m) => `${m.role === "user" ? "Murid" : "Guru"}: ${m.text}`)
    .join("\n");
  let lastError: Error | null = null;
  for (const saved of keys) {
    try {
      return { text: await callProvider(saved.provider, saved.key, system, transcript), provider: saved.provider };
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      // Pindah provider hanya untuk gangguan sementara (kuota/server/jaringan),
      // bukan key salah, agar isi chat tidak menyebar tanpa perlu.
      const status = err instanceof ProviderError ? err.status : -1;
      if (!(status === 0 || status === 429 || status >= 500)) throw lastError;
    }
  }
  throw lastError ?? new Error("Belum ada API key tersimpan.");
}
