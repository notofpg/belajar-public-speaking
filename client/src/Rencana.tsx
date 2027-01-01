// Layar pendukung: Daftar 100 Pertemuan (8 semester, 13 mata kuliah)
// plus pendukung perjalanan (berani bertahap, bantuan grogi, naskah, bacaan).
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Learn } from "./Learn";
import { CharacterAvatar, SpeechBubble, type CharacterId } from "./game-ui";
import { Scripts } from "./Scripts";
import type { AppState } from "./types";

export type RencanaView = "rencana" | "tangga" | "toolkit" | "naskah" | "teori";

const SUPPORT: { view: Exclude<RencanaView, "rencana">; title: string; desc: string; character: CharacterId }[] = [
  { view: "toolkit", title: "Bantuan Saat Grogi", desc: "Napas tenang dan daftar cek sebelum tampil. Buka saat grogi datang.", character: "laras" },
  { view: "tangga", title: "Berani Bertahap", desc: "10 langkah kecil dari bicara sendiri sampai di depan banyak orang.", character: "raka" },
  { view: "naskah", title: "Naskah Saya", desc: "Tulis kerangka bicaramu supaya tidak bingung di tengah.", character: "sinta" },
  { view: "teori", title: "Bacaan Tambahan", desc: "Kenapa grogi itu normal, dan cara mengatasinya.", character: "bibo" },
];

export function Rencana({
  state,
  initialView,
  onPractice,
  onStartLevel,
  onBack,
}: {
  state: AppState;
  initialView: RencanaView;
  onPractice: (topic?: string, targetSeconds?: number) => void;
  onStartLevel: (day: number) => void;
  onBack?: () => void;
}) {
  const [view, setView] = useState<RencanaView>(initialView);
  const topRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    requestAnimationFrame(() => document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }));
  }, [view]);

  if (view !== "rencana") {
    return (
      <div ref={topRef} className="w-full">
        <button type="button" onClick={() => (onBack ? onBack() : setView("rencana"))} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali
        </button>
        {view === "naskah" ? (
          <Scripts state={state} onPractice={onPractice} />
        ) : (
          <Learn state={state} onPractice={onPractice} onStartLevel={onStartLevel} initialSection={view} />
        )}
      </div>
    );
  }

  return (
    <div ref={topRef} className="w-full">
      {onBack && (
        <button type="button" onClick={onBack} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali ke Peta Kuliah
        </button>
      )}
      <Learn state={state} onPractice={onPractice} onStartLevel={onStartLevel} initialSection="rencana" />

      <SpeechBubble character="bibo" mood="senang" pose="bicara" avatarSize={48} name="Bibo" className="mt-9 mb-3">
        <span className="font-display block text-xl font-black">Pendukung perjalananmu</span>
        <span className="block text-sm font-semibold text-[var(--dim)]">Buka hanya saat kamu butuh. Untuk belajar harian, cukup ikuti peta kuliah di menu Belajar.</span>
      </SpeechBubble>
      <ul className="space-y-2.5">
        {SUPPORT.map(({ view: v, title, desc, character }) => (
          <li key={v}>
            <button type="button" onClick={() => setView(v)} className="btn-3d game-card flex w-full items-center gap-3 p-4 text-left">
              <CharacterAvatar character={character} mood="senang" pose="bicara" size={52} decorative />
              <span className="min-w-0 flex-1">
                <span className="block font-extrabold text-[var(--text)]">{title}</span>
                <span className="block text-sm leading-snug font-medium text-[var(--dim)]">{desc}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-[var(--dim)]" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
