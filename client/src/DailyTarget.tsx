// Target harian: berapa menit belajar aktif sehari yang menyalakan api
// hari beruntun. Tampil ringkas di kartu atas Beranda (selalu terlihat),
// ketuk "Atur" untuk mengganti target dan melihat 7 hari terakhir.
// Belum tercapai bukan hukuman: tidak ada hati hilang, tidak ada liga,
// XP dan level tetap punyamu — api hari ini tinggal belum menyala.
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Flame, X } from "lucide-react";
import { api } from "./api";
import { dateKeyOffset, todayKey, type GameState } from "./game";
import { SpeechBubble } from "./game-ui";

export const TARGET_CHOICES = [5, 10, 15, 30, 45, 60];
const DAY_NAMES = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function minutesText(seconds: number): number {
  return Math.floor(seconds / 60);
}

export function DailyTargetBar({ game }: { game: GameState }) {
  const [open, setOpen] = useState(false);
  const done = minutesText(game.todaySeconds);
  const pct = Math.min(100, Math.round((game.todaySeconds / (game.targetMinutes * 60)) * 100));
  const left = Math.max(0, Math.ceil((game.targetMinutes * 60 - game.todaySeconds) / 60));

  return (
    <>
      <div
        className={`mt-2 flex items-center gap-2.5 rounded-2xl border-2 px-3 py-2 ${
          game.todayMet ? "border-[#f3c48f] bg-[#fff7ec]" : "border-[var(--border)] bg-[var(--surface)]"
        }`}
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            game.todayMet ? "bg-[#ff9600] text-white" : "bg-[var(--surface-2)] text-[var(--dim)]"
          }`}
          aria-hidden="true"
        >
          <Flame className={`h-6 w-6 ${game.todayMet ? "fill-white" : ""}`} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] leading-tight font-black text-[var(--text)]">
            {game.todayMet
              ? `Api menyala · ${game.streak} hari beruntun`
              : `Target: ${done}/${game.targetMinutes} menit hari ini`}
          </p>
          <div
            className="mt-1 h-2.5 overflow-hidden rounded-full bg-[var(--surface-2)]"
            role="progressbar"
            aria-valuenow={Math.min(done, game.targetMinutes)}
            aria-valuemax={game.targetMinutes}
            aria-label={`Belajar aktif hari ini ${done} dari ${game.targetMinutes} menit`}
          >
            <div
              className={`progress-fill h-full rounded-full ${game.todayMet ? "bg-[#ff9600]" : "bg-[var(--blue)]"}`}
              style={{ width: `${Math.max(game.todaySeconds > 0 ? 3 : 0, pct)}%` }}
            />
          </div>
          <p className="mt-0.5 text-[11.5px] leading-snug font-semibold text-[var(--dim)]">
            {game.todayMet
              ? `${done} menit hari ini. Boleh berhenti, boleh lanjut.`
              : game.todaySeconds > 0
                ? `${left} menit lagi, api hari ini menyala.`
                : `Belajar ${game.targetMinutes} menit, api menyala.`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Atur target harian, sekarang ${game.targetMinutes} menit sehari`}
          className="btn-3d shrink-0 rounded-xl border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-[13px] font-black text-[var(--text)]"
        >
          Atur
        </button>
      </div>
      {open && <DailyTargetDialog game={game} onClose={() => setOpen(false)} />}
    </>
  );
}

function DailyTargetDialog({ game, onClose }: { game: GameState; onClose: () => void }) {
  const queryClient = useQueryClient();
  const [error, setError] = useState("");
  const save = useMutation({
    mutationFn: (minutes: number) => api.setDailyTarget({ minutes, today: todayKey() }),
    onSuccess: () => setError(""),
    onError: (e) => setError(e instanceof Error ? e.message : "Target gagal disimpan. Coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const met = new Set(game.metDates);
  const week = Array.from({ length: 7 }, (_, i) => {
    const offset = i - 6;
    const date = dateKeyOffset(offset);
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return {
      date,
      name: offset === 0 ? "Hari ini" : (DAY_NAMES[d.getDay()] ?? ""),
      short: DAY_NAMES[d.getDay()] ?? "",
      isToday: offset === 0,
      met: met.has(date),
      minutes: minutesText(game.dailySeconds[date] ?? 0),
    };
  });

  return (
    <div
      className="modal-bottom-safe fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Target harian"
      onClick={onClose}
    >
      <div
        className="pop-in max-h-[88dvh] w-full max-w-sm overflow-y-auto rounded-3xl border-2 border-[var(--border)] bg-[var(--surface)] p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-[22px] leading-tight font-black text-[var(--text)]">Target Harian</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup target harian"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={48} name="Bibo" className="mt-2">
          {game.todayMet
            ? `Api hari ini sudah menyala, ${game.streak} hari beruntun. Besok kita nyalakan lagi, ya.`
            : "Satu level praktik sungguhan itu sekitar 15 menit — itu target yang kusarankan. Kecil tapi tiap hari jauh lebih kuat daripada besar sekali lalu berhenti."}
        </SpeechBubble>

        <p className="mt-4 text-sm font-extrabold text-[var(--text)]">Berapa menit sehari?</p>
        <div className="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Pilih target menit per hari">
          {TARGET_CHOICES.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={game.targetMinutes === m}
              disabled={save.isPending}
              onClick={() => save.mutate(m)}
              className={`btn-3d flex items-center justify-center gap-1 rounded-2xl px-2 py-3 font-black ${
                game.targetMinutes === m
                  ? "border-[#c77400] bg-[#ff9600] text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
              }`}
            >
              {game.targetMinutes === m && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              {m} mnt
            </button>
          ))}
        </div>
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-semibold text-[var(--text)]">
            {error}
          </p>
        )}

        <p className="mt-5 text-sm font-extrabold text-[var(--text)]">7 hari terakhir</p>
        <ol className="mt-2 grid grid-cols-7 gap-1" aria-label="Api 7 hari terakhir">
          {week.map((d) => (
            <li key={d.date} className="flex flex-col items-center gap-1">
              <span
                role="img"
                aria-label={
                  d.met
                    ? `${d.name}: target tercapai${d.minutes > 0 ? `, ${d.minutes} menit` : ""}`
                    : `${d.name}: ${d.minutes > 0 ? `${d.minutes} menit, belum tercapai` : "belum ada belajar tercatat"}`
                }
                className={`flex h-10 w-10 items-center justify-center rounded-full text-[11px] font-black ${
                  d.met
                    ? "bg-[#ff9600] text-white"
                    : d.minutes > 0
                      ? "bg-[var(--blue-soft)] text-[#0b6fa3]"
                      : "bg-[var(--surface-2)] text-[var(--dim)]"
                } ${d.isToday ? "ring-2 ring-[var(--blue)] ring-offset-2 ring-offset-[var(--surface)]" : ""}`}
              >
                {d.met ? <Flame className="h-5 w-5 fill-white" aria-hidden="true" /> : d.minutes > 0 ? d.minutes : "·"}
              </span>
              <span className={`text-[10.5px] leading-none font-bold ${d.isToday ? "text-[var(--text)]" : "text-[var(--dim)]"}`}>
                {d.isToday ? "Kini" : d.short}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-4 space-y-1.5 text-[13px] leading-snug font-semibold text-[var(--dim)]">
          <p>
            Waktu dihitung jujur: hanya saat aplikasi terbuka dan kamu aktif belajar — membaca materi, menonton
            video, merekam latihan, atau ngobrol dengan Guru AI. Aplikasi ditutup atau HP ditinggal diam, hitungan
            berhenti sendiri.
          </p>
          <p>
            Belum tercapai tidak dihukum. XP, level, dan bintangmu tetap utuh, dan api bisa dinyalakan lagi hari
            berikutnya. Mengganti target berlaku mulai hari ini; hari yang sudah lewat tidak diubah.
          </p>
        </div>

        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="btn-3d mt-4 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-3.5 font-black tracking-wide text-white uppercase"
        >
          Siap, Lanjut Belajar
        </button>
      </div>
    </div>
  );
}
