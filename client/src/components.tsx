import type { ReactNode } from "react";
import type { EvaluationItem } from "./types";
import { CharacterAvatar, SpeechBubble, type AvatarMood, type CharacterId } from "./game-ui";

export function fmtDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export function fmtDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return m > 0 ? `${m} mnt ${s} dtk` : `${s} dtk`;
}

// Kepala halaman per tab: avatar karakter relevan + gelembung bicara berisi
// judul & instruksi singkat. Dipakai semua layar belajar supaya tidak ada
// layar tanpa avatar, dan polanya sama persis di mana-mana.
export function PageHeader({
  title,
  sub,
  character = "bibo",
  mood = "semangat",
  guideName,
}: {
  title: string;
  sub?: string;
  character?: CharacterId;
  mood?: AvatarMood;
  guideName?: string;
}) {
  return (
    <header className="pt-2 pb-1">
      <SpeechBubble character={character} mood={mood} pose="bicara" avatarSize={52} name={guideName}>
        <span className="font-display block text-[22px] leading-tight font-black text-[var(--text)]">{title}</span>
        {sub && <span className="mt-0.5 block text-sm leading-relaxed font-semibold text-[var(--dim)]">{sub}</span>}
      </SpeechBubble>
    </header>
  );
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mt-8 mb-3 first:mt-0">
      <h2 className="font-display text-xl font-black text-[var(--text)]">{children}</h2>
      {sub && <p className="mt-0.5 text-sm text-[var(--dim)]">{sub}</p>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`game-card p-4 sm:p-5 ${className}`}>
      {children}
    </div>
  );
}

export function ProgressBar({ value, max, color = "var(--accent)" }: { value: number; max: number; color?: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="h-4 w-full overflow-hidden rounded-full bg-[var(--surface-2)]" role="progressbar" aria-valuenow={value} aria-valuemax={max}>
      <div className="progress-fill h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

// Penggeser seberapa grogi 0-10 dengan label ujung.
export function AnxietySlider({
  label,
  value,
  onChange,
  id,
}: {
  label: string;
  value: number; // -1 = belum diisi
  onChange: (v: number) => void;
  id: string;
}) {
  const mood: AvatarMood = value < 0 ? "netral" : value <= 3 ? "senang" : value <= 6 ? "netral" : "grogi";
  return (
    <div className="flex items-start gap-2.5">
      <CharacterAvatar character="raka" mood={mood} pose="mendengar" size={44} decorative />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor={id} className="text-sm font-medium text-[var(--text)]">
            {label}
          </label>
          <span className="font-display shrink-0 text-lg font-semibold text-[var(--text)]">
            {value >= 0 ? `${value}/10` : "—"}
          </span>
        </div>
        <input
          id={id}
          type="range"
          min={0}
          max={10}
          step={1}
          value={value >= 0 ? value : 0}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-[var(--accent)]"
          aria-label={label}
        />
        <div className="flex justify-between text-xs text-[var(--dim)]">
          <span>0 · tenang</span>
          {value < 0 && <span className="font-bold text-[var(--accent-text)]">geser untuk mengisi</span>}
          <span>10 · panik</span>
        </div>
      </div>
    </div>
  );
}

// Penilaian bintang 1-5 untuk penilaian mandiri.
export function StarRating({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-[var(--text)]">{label}</span>
      <div className="flex gap-1" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${label}: ${n} dari 5`}
            onClick={() => onChange(n)}
            className={`flex h-11 w-11 items-center justify-center rounded-full text-lg ${
              value >= n ? "bg-[var(--amber-soft)] text-[var(--amber)]" : "bg-[var(--surface-2)] text-[var(--dim)]"
            }`}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  );
}

export function ScoreBadge({ score }: { score: number }) {
  const color = score >= 75 ? "var(--accent)" : score >= 50 ? "var(--amber)" : "var(--record)";
  return (
    <span
      className="font-display inline-flex min-w-12 items-center justify-center rounded-full px-2.5 py-1 text-base font-bold text-white"
      style={{ background: color }}
    >
      {score}
    </span>
  );
}

export function EvaluationCard({ ev, topic }: { ev: EvaluationItem; topic?: string }) {
  const sourceLabel =
    ev.source === "gemini"
      ? "Guru AI Gemini (API key kamu)"
      : ev.source === "openai"
        ? "Guru AI OpenAI (API key kamu)"
        : ev.source === "anthropic"
          ? "Guru AI Claude (API key kamu)"
          : ev.source === "groq"
            ? "Guru AI Groq (API key kamu)"
            : ev.source === "openrouter"
              ? "Guru AI OpenRouter (API key kamu)"
              : "Guru AI bawaan";
  return (
    <Card>
      <div className="flex items-center gap-3">
        <CharacterAvatar
          character="laras"
          mood={ev.overall >= 75 ? "bangga" : ev.overall >= 50 ? "senang" : "semangat"}
          pose="bicara"
          size={52}
          decorative
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold break-words text-[var(--text)]">{topic ?? "Evaluasi latihan"}</p>
          <p className="text-xs text-[var(--dim)]">
            {fmtDate(ev.created_at)} · {sourceLabel}
          </p>
        </div>
        <ScoreBadge score={ev.overall} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          ["Struktur", ev.structure],
          ["Kejelasan", ev.clarity],
          ["Penyampaian", ev.delivery],
        ].map(([label, v]) => (
          <div key={label as string} className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
            <p className="font-display text-base font-semibold text-[var(--text)]">{v}</p>
            <p className="text-xs text-[var(--dim)]">{label}</p>
          </div>
        ))}
      </div>
      {ev.strengths.length > 0 && (
        <div className="mt-3">
          <p className="text-sm font-semibold text-[var(--accent-text)]">Yang sudah kuat</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[var(--text)]">
            {ev.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
      {ev.improvements.length > 0 && (
        <div className="mt-3">
          <p className="text-sm font-semibold text-[var(--amber)]">Fokus perbaikan</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[var(--text)]">
            {ev.improvements.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
      {ev.advice && (
        <SpeechBubble character="laras" mood="semangat" pose="bicara" avatarSize={44} name="Bu Laras · Saran latihan berikutnya" className="mt-3">
          {ev.advice}
        </SpeechBubble>
      )}
    </Card>
  );
}

// Koreksi gaya guru berdasarkan penilaian mandiri (dari aplikasi sebelumnya):
// membandingkan rating pengguna dengan metrik objektif sesi.
export function teacherFeedback(s: {
  ratingVoice: number;
  ratingTempo: number;
  ratingConfidence: number;
  fillers: number;
  seconds: number;
  words: number;
}): string[] {
  const notes: string[] = [];
  const wpm = s.seconds > 0 ? Math.round((s.words / s.seconds) * 60) : 0;
  if (s.ratingTempo >= 4 && wpm > 165 && s.words > 0) {
    notes.push(
      `Kamu menilai tempomu sudah baik, tapi rekamanmu berjalan sekitar ${wpm} kata per menit — itu tergolong cepat. Coba pelankan sedikit dan beri jeda di setiap titik; pendengar butuh waktu mencerna.`,
    );
  }
  if (s.ratingTempo > 0 && s.ratingTempo <= 2) {
    notes.push(
      "Kamu merasa tempomu belum baik — itu kesadaran yang bagus. Latih jeda 2 detik menggantikan kata pengisi; diam terdengar jauh lebih percaya diri daripada 'eee'.",
    );
  }
  if (s.fillers >= 8) {
    notes.push(
      `Kata pengisi keluar ${s.fillers} kali sesi ini. Jangan targetkan nol sekaligus: sesi berikutnya, fokus hanya mengurangi sepertiganya dengan mengganti 'eee/anu' menjadi diam sejenak.`,
    );
  } else if (s.fillers > 0 && s.fillers <= 3 && s.seconds >= 45) {
    notes.push(
      `Kata pengisimu hanya ${s.fillers} kali — sudah sangat terkendali untuk sesi sepanjang ini. Pertahankan.`,
    );
  }
  if (s.ratingVoice > 0 && s.ratingVoice <= 2) {
    notes.push(
      "Untuk kejelasan suara: buka mulut lebih lebar terutama pada vokal a, e, o, dan ucapkan akhiran kata sampai tuntas. Latihan pembelit lidah 5 menit di menu Latihan (bagian Pemanasan) sangat membantu.",
    );
  }
  if (s.ratingConfidence >= 4) {
    notes.push(
      "Rasa percayamu sedang tinggi — manfaatkan momentum ini untuk naik satu langkah Berani Bertahap minggu ini.",
    );
  } else if (s.ratingConfidence > 0 && s.ratingConfidence <= 2) {
    notes.push(
      "Kepercayaan diri tumbuh dari bukti, bukan dari motivasi. Putar rekaman pertamamu dan bandingkan dengan sesi ini — kamu akan melihat sendiri kemajuannya.",
    );
  }
  if (notes.length === 0) {
    notes.push(
      "Sesi yang seimbang. Teruskan siklusnya: satu pesan, ucapkan keras, rekam, perbaiki satu hal. Besok ulangi lagi.",
    );
  }
  return notes;
}
