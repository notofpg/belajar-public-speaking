import { useEffect, useRef, useState } from "react";
import { SpeechBubble } from "./game-ui";

interface BreathPattern {
  id: string;
  name: string;
  source: string;
  desc: string;
  phases: { label: string; seconds: number; from: number; to: number }[];
}

export const BREATH_PATTERNS: BreathPattern[] = [
  {
    id: "kotak",
    name: "Napas Kotak 4-4-4-4",
    source: "Dari laporan Belajar Public Speaking · juga dipakai di video @max.nata",
    desc: "Tarik 4, tahan 4, hembus 4, tahan 4. Ulangi 4–5 putaran sebelum tampil untuk menurunkan detak jantung.",
    phases: [
      { label: "Tarik napas", seconds: 4, from: 0.62, to: 1 },
      { label: "Tahan", seconds: 4, from: 1, to: 1 },
      { label: "Hembuskan", seconds: 4, from: 1, to: 0.62 },
      { label: "Tahan", seconds: 4, from: 0.62, to: 0.62 },
    ],
  },
  {
    id: "perut",
    name: "Napas Perut",
    source: "Talkactive — teknik napas perut anti-grogi",
    desc: "Tarik lewat hidung 4 hitungan sampai perut mengembang, tahan 2, hembus pelan 6 lewat mulut. Ulangi 5 kali sebelum tampil.",
    phases: [
      { label: "Tarik napas (perut mengembang)", seconds: 4, from: 0.62, to: 1 },
      { label: "Tahan", seconds: 2, from: 1, to: 1 },
      { label: "Hembuskan pelan", seconds: 6, from: 1, to: 0.62 },
    ],
  },
  {
    id: "478",
    name: "Teknik 4-7-8",
    source: "Talenta Mastery Academy — teknik pernapasan untuk presentasi",
    desc: "Tarik 4, tahan 7, hembus 8. Menenangkan sistem saraf; cocok malam sebelum tampil atau saat cemas memuncak.",
    phases: [
      { label: "Tarik napas", seconds: 4, from: 0.62, to: 1 },
      { label: "Tahan", seconds: 7, from: 1, to: 1 },
      { label: "Hembuskan", seconds: 8, from: 1, to: 0.62 },
    ],
  },
];

const TOTAL_ROUNDS = 5;

export function BreathingTool({ compact = false }: { compact?: boolean }) {
  const [patternId, setPatternId] = useState("kotak");
  const pattern = BREATH_PATTERNS.find((p) => p.id === patternId) ?? BREATH_PATTERNS[0]!;
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [countdown, setCountdown] = useState(pattern.phases[0]!.seconds);
  const [rounds, setRounds] = useState(0);
  const timerRef = useRef<number | null>(null);

  // Cermin state terbaru untuk dipakai interval tanpa closure basi.
  const liveRef = useRef({ phaseIdx, countdown, rounds, pattern });
  liveRef.current = { phaseIdx, countdown, rounds, pattern };

  const stop = () => {
    setRunning(false);
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    if (!running) return;
    timerRef.current = window.setInterval(() => {
      const s = liveRef.current;
      if (s.countdown > 1) {
        setCountdown(s.countdown - 1);
        return;
      }
      // Countdown habis: pindah fase.
      const next = (s.phaseIdx + 1) % s.pattern.phases.length;
      const newRounds = next === 0 ? s.rounds + 1 : s.rounds;
      if (next === 0 && newRounds >= TOTAL_ROUNDS) {
        // Selesai 5 putaran: berhenti sendiri.
        setRounds(newRounds);
        setPhaseIdx(0);
        setCountdown(s.pattern.phases[0]!.seconds);
        setRunning(false);
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        return;
      }
      setRounds(newRounds);
      setPhaseIdx(next);
      setCountdown(s.pattern.phases[next]!.seconds);
    }, 1000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [running, patternId]);

  const phase = pattern.phases[phaseIdx]!;
  const totalRounds = TOTAL_ROUNDS;

  return (
    <div>
      <SpeechBubble character="laras" mood={running ? "senang" : "semangat"} pose="mendengar" avatarSize={48} name="Bu Laras · Napas bareng" className="mb-3">
        {running ? `${phase.label}… ikuti lingkarannya, pelan-pelan saja.` : "Pilih pola napas, tekan Mulai, lalu ikuti lingkaran yang membesar dan mengecil."}
      </SpeechBubble>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pola pernapasan">
        {BREATH_PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={patternId === p.id}
            onClick={() => {
              stop();
              setPatternId(p.id);
              setPhaseIdx(0);
              setRounds(0);
              setCountdown(p.phases[0]!.seconds);
            }}
            className={`rounded-full px-3.5 py-2 text-sm font-medium ${
              patternId === p.id
                ? "bg-[var(--accent)] text-[var(--on-accent)]"
                : "bg-[var(--surface-2)] text-[var(--text)]"
            }`}
          >
            {p.id === "kotak" ? "Napas Kotak" : p.id === "perut" ? "Napas Perut" : "4-7-8"}
          </button>
        ))}
      </div>

      {!compact && (
        <>
          <h3 className="font-display mt-4 text-lg font-semibold text-[var(--text)]">{pattern.name}</h3>
          <p className="text-xs font-medium tracking-wide text-[var(--accent-text)]">{pattern.source}</p>
          <p className="mt-1 text-sm text-[var(--dim)]">{pattern.desc}</p>
        </>
      )}

      <div className="mt-5 flex flex-col items-center">
        <div className="relative flex h-44 w-44 items-center justify-center">
          <div
            className="absolute h-40 w-40 rounded-full"
            style={{
              background: "var(--accent-soft)",
              border: "2px solid var(--accent)",
              // Lingkaran bergerak persis mengikuti fase: membesar saat tarik,
              // diam saat tahan, mengecil saat hembus.
              transform: `scale(${running ? phase.to : phase.from})`,
              transition: running ? `transform ${phase.seconds}s ease-in-out` : "transform 0.3s ease-out",
            }}
            aria-hidden="true"
          />
          <div className="relative text-center">
            <p className="font-display text-4xl font-bold text-[var(--text)]">{running ? countdown : "•"}</p>
            <p className="px-6 text-sm font-medium text-[var(--text)]">{running ? phase.label : "Siap?"}</p>
          </div>
        </div>
        <p className="mt-2 text-sm text-[var(--dim)]">
          Putaran {Math.min(rounds + (running ? 1 : 0), totalRounds)} dari {totalRounds}
        </p>
        {running ? (
          <button
            type="button"
            onClick={stop}
            className="btn-3d border-[var(--border)] mt-3 rounded-2xl bg-[var(--surface-2)] px-6 py-2.5 font-extrabold text-[var(--text)] uppercase tracking-wide"
          >
            Berhenti
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setPhaseIdx(0);
              setRounds(0);
              setCountdown(pattern.phases[0]!.seconds);
              setRunning(true);
            }}
            className="btn-3d border-[var(--accent-strong)] mt-3 rounded-2xl bg-[var(--accent)] px-6 py-2.5 font-extrabold text-[var(--on-accent)] uppercase tracking-wide"
          >
            Mulai Latihan Napas
          </button>
        )}
        {rounds >= totalRounds && !running && (
          <SpeechBubble character="bibo" mood="bangga" pose="tepuk" avatarSize={44} name="Bibo" className="mt-3 w-full text-left">
            Lima putaran selesai. Rasakan detak jantungmu — sekarang lanjutkan ke latihan bicaramu.
          </SpeechBubble>
        )}
      </div>
    </div>
  );
}
