// Kartu pengulangan terjadwal di Beranda — dimuat malas, hanya
// tampil bila ada yang jatuh tempo. Dibatasi kecil, tidak menekan,
// bisa ditunda, hilang setelah buktinya membaik.
import { useState } from "react";
import { antreanPengulangan } from "./pengulangan";
import { pengulanganDitunda, tundaPengulangan } from "./akademik-store";
import type { AppState } from "./types";

export function PengulanganCard({
  state,
  onStartLevel,
  onPractice,
}: {
  state: AppState;
  onStartLevel: (day: number) => void;
  onPractice: (topic: string, targetSeconds?: number) => void;
}) {
  const [, setNonce] = useState(0);
  const topics =
    "activity" in state && state.activity
      ? state.activity.sessions.map((x: { topic: string }) => x.topic)
      : ((state as { sessions?: { topic: string }[] }).sessions ?? []).map((x) => x.topic);
  const items = antreanPengulangan(state.days, topics).filter((i) => !pengulanganDitunda(i.id));
  if (items.length === 0) return null;
  return (
    <section aria-label="Pengulangan yang jatuh tempo" className="mt-3 rounded-[20px] border-2 border-[var(--border)] bg-[var(--surface)] p-3.5">
      <h2 className="font-display text-[16px] font-black text-[var(--text)]">Pengulangan jatuh tempo</h2>
      <p className="mt-0.5 text-[12.5px] font-semibold text-[var(--dim)]">Sedikit saja, dari yang kemarin dilewati/belum tepat. Boleh ditunda, tanpa hukuman.</p>
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item.id} className="rounded-2xl bg-[var(--surface-2)] px-3.5 py-2.5">
            <p className="text-[14.5px] font-black text-[var(--text)]">{item.judul}</p>
            <p className="mt-0.5 text-[13px] leading-snug font-semibold text-[var(--dim)]">{item.desc}</p>
            <p className="mt-1">
              <button
                type="button"
                onClick={() => (item.day ? onStartLevel(item.day) : onPractice(item.topic ?? item.judul, item.targetSeconds))}
                className="min-h-[44px] px-1 font-black text-[var(--accent-text)] underline"
              >
                Kerjakan sekarang
              </button>
              {" · "}
              <button
                type="button"
                onClick={() => { tundaPengulangan(item.id, 2); setNonce((n) => n + 1); }}
                className="min-h-[44px] px-1 font-bold text-[var(--dim)] underline"
              >
                Tunda 2 hari
              </button>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
