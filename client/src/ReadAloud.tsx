// Dengar Sambil Baca: materi dibacakan kalimat demi kalimat, dan kalimat
// yang sedang dibaca disorot supaya mata mengikuti suara.
//
// Dua jalur suara, tidak ada yang dipaksakan:
// 1. Suara perangkat (gratis, tanpa key): suara Bahasa Indonesia terbaik
//    yang tersedia di HP/laptop dipilih otomatis. Jujur: kualitasnya
//    tergantung perangkat — sebagian HP tidak punya suara Indonesia
//    yang bagus, bahkan tidak punya sama sekali.
// 2. Suara AI Gemini (bila pengguna sudah memasang API key Gemini):
//    suara yang jauh lebih manusiawi, dibayar kuota key pengguna sendiri.
//
// Suara manusia sungguhan memang butuh layanan/key; jalur perangkat
// selalu tersedia gratis sebagai bawaan.
//
// Aturan pengguna: soal pilihan jawaban TIDAK boleh ada suara. Komponen
// ini tidak pernah dipasang di soal, dan stopAllNarration() dipanggil
// begitu masuk langkah soal supaya narasi materi pasti berhenti.

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Square, Volume2 } from "lucide-react";
import { api } from "./api";

const stoppers = new Set<() => void>();

export function stopAllNarration(): void {
  try {
    window.speechSynthesis?.cancel();
  } catch {
    /* abaikan */
  }
  for (const stop of [...stoppers]) stop();
}

export interface ReadPart {
  label: string;
  text: string;
}

function splitSentences(text: string): string[] {
  const raw = text.replace(/\s+/g, " ").trim();
  if (!raw) return [];
  const found = raw.match(/[^.!?]+[.!?]+["”')\]]*\s*|[^.!?]+$/g) ?? [raw];
  return found.map((s) => s.trim()).filter(Boolean);
}

function indonesianVoices(): SpeechSynthesisVoice[] {
  if (!("speechSynthesis" in window)) return [];
  const score = (v: SpeechSynthesisVoice) =>
    (/natural|neural|online/i.test(v.name) ? 3 : 0) + (/google/i.test(v.name) ? 2 : 0) + (v.lang.toLowerCase() === "id-id" ? 1 : 0);
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith("id"))
    .sort((a, b) => score(b) - score(a));
}

export function ReadAloud({
  parts,
  hasGeminiKey,
}: {
  parts: ReadPart[];
  hasGeminiKey: boolean;
}) {
  const sentences = useMemo(
    () => parts.flatMap((p, pi) => splitSentences(p.text).map((text) => ({ part: pi, text }))),
    [parts],
  );
  const [source, setSource] = useState<"perangkat" | "gemini">("perangkat");
  const [idx, setIdx] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rate, setRate] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceName, setVoiceName] = useState("");
  const [error, setError] = useState("");
  const session = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cache = useRef(new Map<number, string>());
  const spanRefs = useRef(new Map<number, HTMLSpanElement>());

  useEffect(() => {
    const load = () => setVoices(indonesianVoices());
    load();
    window.speechSynthesis?.addEventListener?.("voiceschanged", load);
    return () => window.speechSynthesis?.removeEventListener?.("voiceschanged", load);
  }, []);

  const stop = () => {
    session.current++;
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* abaikan */
    }
    audioRef.current?.pause();
    audioRef.current = null;
    setPlaying(false);
    setPaused(false);
    setLoading(false);
    setIdx(-1);
  };

  useEffect(() => {
    const s = () => stop();
    stoppers.add(s);
    return () => {
      stoppers.delete(s);
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (idx >= 0) spanRefs.current.get(idx)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [idx]);

  const speakDevice = (i: number, my: number) => {
    const sentence = sentences[i];
    if (!sentence) return stop();
    setIdx(i);
    const u = new SpeechSynthesisUtterance(sentence.text);
    u.lang = "id-ID";
    u.rate = rate;
    const voice = voices.find((v) => v.name === voiceName) ?? voices[0];
    if (voice) u.voice = voice;
    u.onend = () => {
      if (session.current === my) speakDevice(i + 1, my);
    };
    u.onerror = (e) => {
      if (session.current !== my || e.error === "canceled" || e.error === "interrupted") return;
      setError("Suara perangkat gagal bunyi. Periksa volume, atau pasang suara Bahasa Indonesia di pengaturan HP (Text-to-speech).");
      stop();
    };
    window.speechSynthesis.speak(u);
  };

  const speakGemini = async (i: number, my: number) => {
    const sentence = sentences[i];
    if (!sentence) return stop();
    setIdx(i);
    try {
      let url = cache.current.get(i);
      if (!url) {
        setLoading(true);
        const res = await api.speakText({ text: sentence.text });
        url = `data:${res.mimeType};base64,${res.audioBase64}`;
        cache.current.set(i, url);
      }
      if (session.current !== my) return;
      setLoading(false);
      const audio = new Audio(url);
      audio.playbackRate = rate;
      audioRef.current = audio;
      audio.onended = () => {
        if (session.current === my) void speakGemini(i + 1, my);
      };
      await audio.play();
    } catch (e) {
      if (session.current !== my) return;
      setLoading(false);
      setError("Suara AI gagal dibuat. Suara perangkat gratis tetap bisa dipakai. Kalau kunci AI sendirimu bermasalah, periksanya di Profil \u2192 Pengaturan.");
      stop();
    }
  };

  const play = () => {
    setError("");
    if (paused) {
      setPaused(false);
      if (source === "gemini") void audioRef.current?.play();
      else window.speechSynthesis?.resume();
      return;
    }
    stopAllNarration();
    const my = ++session.current;
    setPlaying(true);
    setPaused(false);
    if (source === "gemini") void speakGemini(0, my);
    else if ("speechSynthesis" in window) speakDevice(0, my);
    else {
      setError("Perangkat ini tidak punya suara bacaan. Coba di Chrome, atau pakai suara AI bila kunci AI sendiri sudah dipasang di Profil → Pengaturan (opsional, untuk yang paham).");
      setPlaying(false);
    }
  };

  const pause = () => {
    setPaused(true);
    if (source === "gemini") audioRef.current?.pause();
    else window.speechSynthesis?.pause();
  };

  return (
    <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-3.5">
      <p className="flex items-center gap-1.5 text-[15px] font-black text-[var(--text)]">
        <Volume2 className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" /> Dengar Sambil Baca
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        {!playing || paused ? (
          <button
            type="button"
            data-sound="none"
            onClick={play}
            className="btn-3d flex min-h-[48px] items-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-2.5 font-black text-white uppercase"
          >
            <Play className="h-5 w-5" aria-hidden="true" /> {paused ? "Lanjut" : "Putar"}
          </button>
        ) : (
          <button
            type="button"
            data-sound="none"
            onClick={pause}
            className="btn-3d flex min-h-[48px] items-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-2.5 font-black text-white uppercase"
          >
            <Pause className="h-5 w-5" aria-hidden="true" /> Jeda
          </button>
        )}
        <button
          type="button"
          data-sound="none"
          onClick={stop}
          disabled={!playing}
          className="btn-3d flex min-h-[48px] items-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 font-black text-[var(--text)] uppercase disabled:opacity-50"
        >
          <Square className="h-4 w-4" aria-hidden="true" /> Berhenti
        </button>
        <label className="flex items-center gap-1.5 text-[13px] font-extrabold text-[var(--dim)]">
          Kecepatan
          <select
            aria-label="Kecepatan suara"
            value={rate}
            onChange={(e) => {
              const r = Number(e.target.value);
              setRate(r);
              if (audioRef.current) audioRef.current.playbackRate = r;
            }}
            className="rounded-xl px-2 py-1.5 font-bold"
          >
            <option value={0.8}>Pelan</option>
            <option value={1}>Normal</option>
            <option value={1.15}>Cepat</option>
          </select>
        </label>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Pilihan suara">
        <button
          type="button"
          data-sound="none"
          aria-pressed={source === "perangkat"}
          onClick={() => {
            stop();
            setSource("perangkat");
          }}
          className={`rounded-full border-2 px-3.5 py-1.5 text-[13px] font-extrabold ${source === "perangkat" ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]" : "border-[var(--border)] text-[var(--dim)]"}`}
        >
          Suara perangkat · gratis
        </button>
        {hasGeminiKey && (
          <button
            type="button"
            data-sound="none"
            aria-pressed={source === "gemini"}
            onClick={() => {
              stop();
              setSource("gemini");
            }}
            className={`rounded-full border-2 px-3.5 py-1.5 text-[13px] font-extrabold ${source === "gemini" ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]" : "border-[var(--border)] text-[var(--dim)]"}`}
          >
            Suara AI
          </button>
        )}
      </div>
      {source === "perangkat" && voices.length > 1 && (
        <label className="mt-2 flex items-center gap-1.5 text-[13px] font-extrabold text-[var(--dim)]">
          Suara
          <select
            aria-label="Suara Bahasa Indonesia perangkat"
            value={voiceName || voices[0]?.name || ""}
            onChange={(e) => setVoiceName(e.target.value)}
            className="min-w-0 flex-1 rounded-xl px-2 py-1.5 font-bold"
          >
            {voices.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <p className="mt-2 text-[12.5px] leading-snug font-semibold text-[var(--dim)]">
        {source === "gemini"
          ? "Suara AI dibuat per kalimat, jadi kalimat pertama butuh sebentar."
          : voices.length > 0
            ? `Memakai suara Bahasa Indonesia perangkatmu (${(voices.find((v) => v.name === voiceName) ?? voices[0])?.name}). Suara yang lebih mirip manusia bisa memakai suara AI — kunci AI sendiri bisa dipasang di Profil → Pengaturan (opsional, untuk yang paham).`
            : "Perangkat ini belum punya suara Bahasa Indonesia, jadi bacaan mungkin berbunyi asing atau tidak bunyi. Pasang suara Indonesia di pengaturan HP (Text-to-speech), atau pakai suara AI bila kunci AI sendiri sudah dipasang di Profil \u2192 Pengaturan (opsional, untuk yang paham)."}
      </p>
      {loading && <p role="status" className="mt-2 text-[13px] font-extrabold text-[var(--accent-text)]">Menyiapkan suara AI…</p>}
      {error && (
        <p role="alert" className="mt-2 rounded-xl bg-[var(--amber-soft)] p-3 text-[13px] font-semibold text-[var(--text)]">
          {error}
        </p>
      )}

      <div className="mt-3 space-y-3">
        {parts.map((p, pi) => (
          <div key={pi}>
            <p className="text-[11px] font-black tracking-wide text-[var(--accent-text)] uppercase">{p.label}</p>
            <p className="mt-0.5 text-[15.5px] leading-relaxed font-semibold text-[var(--text)]">
              {sentences.map((s, i) =>
                s.part === pi ? (
                  <span
                    key={i}
                    ref={(el) => {
                      if (el) spanRefs.current.set(i, el);
                    }}
                    className={i === idx ? "rounded-md bg-[#ffe08a] px-0.5 text-[#3a2c00]" : undefined}
                  >
                    {s.text}{" "}
                  </span>
                ) : null,
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
