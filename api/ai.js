// AI bawaan server Belajar Public Speaking (Vercel Function).
//
// Pengguna tanpa API key tetap bisa memakai Guru AI memakai key pemilik
// aplikasi yang disimpan di environment variable Vercel GEMINI_API_KEY.
// Key itu HANYA dibaca di server ini: tidak pernah dikirim ke browser,
// tidak masuk bundle, tidak masuk repository, tidak ditulis ke log.
// Key pengguna sendiri yang dipasang di aplikasi tetap didahulukan oleh
// klien; endpoint ini hanya dipakai bila pengguna tidak punya key.
//
// Pasang di Vercel: Project belajar-public-speaking → Settings →
// Environment Variables → GEMINI_API_KEY_1, GEMINI_API_KEY_2,
// GEMINI_API_KEY_3 (Production) → Save → Redeploy. GEMINI_API_KEY
// tunggal juga diterima. Key dipakai bergantian (rotasi) supaya hemat
// kuota gratis; bila satu key kena 429/kuota, otomatis pindah key lain.

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT_CHAT = 120; // per IP per 10 menit — longgar, pemakai belum banyak
const LIMIT_TTS = 200;
const hits = new Map();

function rateLimited(ip, kind) {
  const now = Date.now();
  const key = `${kind}:${ip}`;
  const rows = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const limit = kind === "tts" ? LIMIT_TTS : LIMIT_CHAT;
  if (rows.length >= limit) return true;
  rows.push(now);
  hits.set(key, rows);
  if (hits.size > 5000) hits.clear();
  return false;
}

function diagnostic(status, reason) {
  if (reason === "API_KEY_INVALID" || reason === "ACCESS_TOKEN_TYPE_UNSUPPORTED")
    return "AI bawaan server belum bisa dipakai: key server ditolak Google. Pemilik aplikasi perlu memasang GEMINI_API_KEY baru di Vercel. Kamu tetap bisa belajar dengan panduan lokal, atau pasang API key kamu sendiri di Profil → Pengaturan.";
  if (status === 429 || reason === "RESOURCE_EXHAUSTED")
    return "AI bawaan server sedang penuh kuotanya. Tunggu beberapa menit lalu coba lagi, atau pasang API key kamu sendiri di Profil → Pengaturan supaya tidak antre.";
  if (status === 403 || reason === "PERMISSION_DENIED" || reason === "SERVICE_DISABLED")
    return "AI bawaan server belum diizinkan Google. Pemilik aplikasi perlu memeriksa GEMINI_API_KEY di Vercel. Kamu tetap bisa belajar dengan panduan lokal.";
  if (status === 0)
    return "AI bawaan server lambat menjawab. Periksa internetmu lalu coba lagi.";
  return `AI bawaan server gagal menjawab (${status}). Coba lagi sebentar lagi, atau pasang API key kamu sendiri di Profil → Pengaturan.`;
}

async function geminiFetch(key, path, body, timeoutMs) {
  let res;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta${path}`, {
      method: body ? "POST" : "GET",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    const err = new Error(diagnostic(0, ""));
    err.status = 0;
    throw err;
  }
  if (!res.ok) {
    let reason = "";
    try {
      const data = await res.clone().json();
      reason = data?.error?.details?.find((d) => d.reason)?.reason ?? data?.error?.status ?? "";
    } catch { /* abaikan */ }
    const err = new Error(diagnostic(res.status, reason));
    err.status = res.status;
    err.reason = reason;
    throw err;
  }
  return res.json();
}

function serverKeys() {
  return [
    process.env.GEMINI_API_KEY_1,
    process.env.GEMINI_API_KEY_2,
    process.env.GEMINI_API_KEY_3,
    process.env.GEMINI_API_KEY,
    process.env.GOOGLE_API_KEY,
  ].filter((k, i, arr) => k && arr.indexOf(k) === i);
}

let rotation = 0;
// Ingat key+model terakhir yang berhasil dan key yang sedang bermasalah,
// supaya permintaan berikutnya tidak menggantung mencoba key lambat/ditolak
// berulang-ulang (timeout bertumpuk membuat Guru AI terasa macet >60 detik).
let goodKey = null;
let goodChatModel = null;
let goodTtsModel = null;
const keyCooldown = new Map(); // key -> waktu boleh dicoba lagi
function markKeyBad(key, err) {
  const ms = err?.status === 429 ? 2 * 60 * 1000
    : [400, 401, 403].includes(err?.status) ? 10 * 60 * 1000
    : 60 * 1000;
  keyCooldown.set(key, Date.now() + ms);
  if (goodKey === key) goodKey = null;
}
/** Key yang terakhir berhasil didahulukan, sisanya bergiliran; key dalam
 *  masa cooldown dilewati kecuali semua key sedang cooldown. */
function rotatedKeys() {
  const keys = serverKeys();
  if (!keys.length) return keys;
  const start = rotation++ % keys.length;
  const rotated = [...keys.slice(start), ...keys.slice(0, start)];
  const ordered = goodKey && rotated.includes(goodKey)
    ? [goodKey, ...rotated.filter((k) => k !== goodKey)] : rotated;
  const now = Date.now();
  const ready = ordered.filter((k) => (keyCooldown.get(k) ?? 0) <= now);
  return ready.length ? ready : ordered;
}

let modelCache = { at: 0, chat: [], tts: [] };
async function discoverModels(key, force = false) {
  if (!force && Date.now() - modelCache.at < 30 * 60 * 1000 && modelCache.chat.length) return modelCache;
  const data = await geminiFetch(key, "/models?pageSize=100", null, 6000);
  const ids = (data.models ?? [])
    .filter((m) => (m.supportedGenerationMethods ?? []).includes("generateContent"))
    .map((m) => String(m.name ?? "").replace(/^models\//, ""))
    .filter(Boolean);
  const bad = /embedding|whisper|audio|dall-e|image|moderation|imagen|veo|lyria|live|robotics|deep-research|computer-use|nano-banana|aqa/i;
  const chat = ids
    .filter((id) => !bad.test(id) && !/tts/i.test(id))
    .sort((a, b) => {
      const score = (id) =>
        (/flash-lite/i.test(id) ? 50 : 0) + (/flash/i.test(id) ? 40 : 0) +
        (/preview|exp|beta/i.test(id) ? -30 : 0) + (/pro/i.test(id) ? -15 : 0);
      return score(b) - score(a);
    });
  const tts = ids.filter((id) => /tts/i.test(id))
    .sort((a, b) => Number(/flash/i.test(b)) - Number(/flash/i.test(a)));
  modelCache = { at: Date.now(), chat, tts };
  return modelCache;
}

async function chat(keys, system, user) {
  const deadline = Date.now() + 30000; // klien menunggu maks 45 detik
  const errorsAll = [];
  for (const key of keys) {
    if (Date.now() > deadline - 4000) break;
    let models = modelCache.chat;
    if (!models.length) {
      try { models = (await discoverModels(key)).chat; }
      catch (err) { errorsAll.push(err); markKeyBad(key, err); continue; }
    }
    const candidates = [...new Set([goodChatModel, ...models].filter(Boolean))].slice(0, 3);
    for (const model of candidates) {
      const left = deadline - Date.now();
      if (left < 4000) break;
      try {
        const data = await geminiFetch(key, `/models/${encodeURIComponent(model)}:generateContent`, {
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: user }] }],
          generationConfig: {
            maxOutputTokens: 2048,
            temperature: 0.7,
            ...(/2\.5.*flash/i.test(model) ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
          },
        }, Math.min(12000, left));
        const text = (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("").trim();
        if (!text) throw Object.assign(new Error(diagnostic(503, "")), { status: 503 });
        goodKey = key; goodChatModel = model; keyCooldown.delete(key);
        return { text, model };
      } catch (err) {
        errorsAll.push(err);
        if (err.status === 404) { // model tidak tersedia untuk key ini
          modelCache.chat = modelCache.chat.filter((m) => m !== model);
          if (goodChatModel === model) goodChatModel = null;
          continue;
        }
        if ([400, 401, 403, 429].includes(err.status)) { markKeyBad(key, err); break; }
      }
    }
  }
  throw errorsAll.find((e) => e.status === 429) ?? errorsAll[0] ?? new Error(diagnostic(503, ""));
}

function pcm16ToWavBase64(pcm, sampleRate) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0); header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8); header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24); header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34);
  header.write("data", 36); header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]).toString("base64");
}

async function tts(keys, text) {
  const deadline = Date.now() + 45000; // klien menunggu maks 60 detik
  const errorsAll = [];
  for (const key of keys) {
    if (Date.now() > deadline - 8000) break;
    let models = modelCache.tts;
    if (!models.length) {
      try { models = (await discoverModels(key)).tts; }
      catch (err) { errorsAll.push(err); markKeyBad(key, err); continue; }
    }
    if (!models.length) {
      const err = new Error("Suara AI bawaan server belum tersedia untuk key server ini. Pakai suara perangkat yang gratis.");
      err.status = 404;
      errorsAll.push(err);
      continue;
    }
    const candidates = [...new Set([goodTtsModel, ...models].filter(Boolean))].slice(0, 2);
    for (const model of candidates) {
      const left = deadline - Date.now();
      if (left < 8000) break;
      try {
        const data = await geminiFetch(key, `/models/${encodeURIComponent(model)}:generateContent`, {
          contents: [{ role: "user", parts: [{ text: `Bacakan teks Bahasa Indonesia berikut dengan suara guru yang hangat, jelas, dan pelan:\n\n${text.slice(0, 1200)}` }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } },
          },
        }, Math.min(30000, left));
        const inline = (data.candidates?.[0]?.content?.parts ?? []).find((p) => p.inlineData?.data)?.inlineData;
        if (!inline?.data) throw Object.assign(new Error(diagnostic(503, "")), { status: 503 });
        const rate = Number(String(inline.mimeType ?? "").match(/rate=(\d+)/)?.[1] ?? 24000);
        goodKey = key; goodTtsModel = model; keyCooldown.delete(key);
        return { audioBase64: pcm16ToWavBase64(Buffer.from(inline.data, "base64"), rate), mimeType: "audio/wav", model };
      } catch (err) {
        errorsAll.push(err);
        if ([400, 401, 403, 429].includes(err.status)) { markKeyBad(key, err); break; }
      }
    }
  }
  throw errorsAll.find((e) => e.status === 429) ?? errorsAll[0] ?? new Error(diagnostic(503, ""));
}

/** Batas keras: server selalu menjawab, tidak pernah menggantung klien. */
function withDeadline(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => {
      const err = new Error(diagnostic(0, ""));
      err.status = 504;
      reject(err);
    }, ms)),
  ]);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") {
    // Cek status jujur untuk label UI: server AI terpasang atau belum.
    return res.status(200).json({ serverAi: serverKeys().length > 0 });
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Gunakan POST." });
  }
  const keys = rotatedKeys();
  if (!keys.length) {
    return res.status(501).json({
      error: "AI bawaan server belum dipasang pemilik aplikasi (GEMINI_API_KEY_1/2/3 di Vercel belum ada). Kamu tetap bisa belajar dengan panduan lokal, atau pasang API key kamu sendiri di Profil → Pengaturan.",
      code: "SERVER_KEY_MISSING",
    });
  }
  const body = typeof req.body === "string" ? safeJson(req.body) : (req.body ?? {});
  const kind = body.kind === "tts" ? "tts" : "chat";
  const ip = String(req.headers["x-forwarded-for"] ?? req.socket?.remoteAddress ?? "unknown").split(",")[0].trim();
  if (rateLimited(ip, kind)) {
    return res.status(429).json({
      error: "Terlalu banyak permintaan AI bawaan dalam waktu singkat. Tunggu beberapa menit, atau pasang API key kamu sendiri di Profil → Pengaturan.",
      code: "RATE_LIMITED",
    });
  }
  try {
    if (kind === "tts") {
      const text = String(body.text ?? "").trim();
      if (!text) return res.status(400).json({ error: "Teks kosong." });
      return res.status(200).json(await withDeadline(tts(keys, text), 50000));
    }
    const system = String(body.system ?? "").slice(0, 8000);
    const user = String(body.user ?? "").slice(0, 8000);
    if (!user.trim()) return res.status(400).json({ error: "Pesan kosong." });
    return res.status(200).json(await withDeadline(chat(keys, system, user), 35000));
  } catch (err) {
    return res.status(err.status && err.status >= 400 ? err.status : 502).json({ error: err.message });
  }
}

function safeJson(s) {
  try { return JSON.parse(s); } catch { return {}; }
}
