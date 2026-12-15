// Menu RENCANA — jadwal 28 hari yang sama dengan peta level di Belajar,
// plus pendukung perjalanan (berani bertahap, bantuan grogi, naskah, bacaan)
// dikelompokkan rapi di bawahnya dengan nama sederhana.
import { useEffect, useRef, useState, type ComponentType } from "react";
import { ArrowLeft, BookOpen, ChevronRight, Footprints, NotebookPen, Wind } from "lucide-react";
import { Learn } from "./Learn";
import { Scripts } from "./Scripts";
import type { AppState } from "./types";

export type RencanaView = "rencana" | "tangga" | "toolkit" | "naskah" | "teori";

const SUPPORT: { view: Exclude<RencanaView, "rencana">; title: string; desc: string; Icon: ComponentType<{ className?: string }>; chip: string }[] = [
  { view: "toolkit", title: "Bantuan Saat Grogi", desc: "Napas tenang dan daftar cek sebelum tampil. Buka saat grogi datang.", Icon: Wind, chip: "bg-[#e5f6d8] text-[#3f8f01]" },
  { view: "tangga", title: "Berani Bertahap", desc: "10 langkah kecil dari bicara sendiri sampai di depan banyak orang.", Icon: Footprints, chip: "bg-[#f3e8ff] text-[#8b46c7]" },
  { view: "naskah", title: "Naskah Saya", desc: "Tulis kerangka bicaramu supaya tidak bingung di tengah.", Icon: NotebookPen, chip: "bg-[#ffefd6] text-[#b97a00]" },
  { view: "teori", title: "Bacaan Tambahan", desc: "Kenapa grogi itu normal, dan cara mengatasinya.", Icon: BookOpen, chip: "bg-[#ddf4ff] text-[#0f7fb8]" },
];

export function Rencana({
  state,
  initialView,
  onPractice,
  onStartLevel,
}: {
  state: AppState;
  initialView: RencanaView;
  onPractice: (topic?: string) => void;
  onStartLevel: (day: number) => void;
}) {
  const [view, setView] = useState<RencanaView>(initialView);
  const topRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    requestAnimationFrame(() => document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }));
  }, [view]);

  if (view !== "rencana") {
    return (
      <div ref={topRef} className="w-full">
        <button type="button" onClick={() => setView("rencana")} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali ke Rencana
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
      <Learn state={state} onPractice={onPractice} onStartLevel={onStartLevel} initialSection="rencana" />

      <h2 className="font-display mt-9 text-xl font-black text-[var(--text)]">Butuh yang lain?</h2>
      <p className="mb-3 text-sm font-semibold text-[var(--dim)]">Buka hanya saat kamu butuh. Untuk belajar harian, cukup ikuti level di menu Belajar.</p>
      <ul className="space-y-2.5">
        {SUPPORT.map(({ view: v, title, desc, Icon, chip }) => (
          <li key={v}>
            <button type="button" onClick={() => setView(v)} className="btn-3d game-card flex w-full items-center gap-3 p-4 text-left">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${chip}`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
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
