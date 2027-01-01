// Penyimpanan API key (ringan, masuk chunk awal karena getState
// membacanya). Panggilan AI-nya sendiri di provider.ts, dimuat malas.
// Key hanya di localStorage browser pengguna; tidak pernah masuk
// URL, log, atau repository.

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

