// Menu BELAJAR — layar utama seperti Duolingo, dibuat sesederhana mungkin:
// 1) kartu poin (api hari beruntun, XP, bintang) dengan label kata,
// 2) SATU tombol besar LANJUT untuk level berikutnya,
// 3) peta jalan level minggu ini saja (minggu lain dilipat, bisa dibuka),
// 4) tombol pendukung berlabel jelas: Materi, Rencana, Video, Bantuan Grogi.
// Pemula cukup menekan tombol hijau besar. Tidak ada istilah asing.
import { useMemo, useState, type ComponentType } from "react";
import {
BookOpen,
CalendarDays,
Check,
ChevronDown,
Clapperboard,
Clock,
Crown,
Flame,
Gem,
Lock,
Play,
Star,
Wind,
} from "lucide-react";
import { WEEKS } from "./curriculum";
import { BOSSES, UNIT_COLORS, computeGame, dayStars } from "./game";
import { Mascot, Stars } from "./game-ui";
import { StartFlow, levelTitle } from "./Level";
import type { AppState, TabId } from "./types";

export interface GoOpts {
  studioTopic?: string;
  day?: number;
  sayaView?: "menu" | "progres" | "penilaian" | "pengaturan";
  rencanaView?: "rencana" | "tangga" | "toolkit" | "naskah" | "teori";
}

// Geseran node membentuk jalan berliku yang simetris (px dari tengah).
const OFFSETS = [0, -44, -68, -44, 0, 44, 68, 44];

export function Home({
  state,
  go,
  onStartLevel,
}: {
  state: AppState;
  go: (tab: TabId, opts?: GoOpts) => void;
  onStartLevel: (day: number) => void;
}) {
  const game = useMemo(() => computeGame(state), [state]);
  const assessed = state.profile?.assessed ?? false;
  const [showQuestions, setShowQuestions] = useState(false);
  const [lockedNote, setLockedNote] = useState("");

  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  const doneDays = state.days.filter((d) => d.done).length;

  // Langkah berikutnya: level pertama yang belum selesai; bila satu minggu
  // tuntas tapi tantangannya belum, itu yang ditawarkan.
  let nextDay: number | null = null;
  let nextBossWeek: number | null = null;
  for (let wi = 0; wi < WEEKS.length; wi++) {
    const week = WEEKS[wi]!;
    const undone = week.days.find((d) => !dayMap.get(d.day)?.done);
    if (undone) {
      nextDay = undone.day;
      break;
    }
    if (!game.bossDone[wi]) {
      nextBossWeek = wi;
      break;
    }
  }
  const currentWeek =
    nextDay !== null ? Math.floor((nextDay - 1) / 7) : nextBossWeek !== null ? nextBossWeek : 3;
  // Hanya minggu yang sedang dijalani yang terbuka; minggu lain dilipat
  // supaya layar tidak penuh. Pengguna boleh membuka minggu mana pun.
  const [openWeek, setOpenWeek] = useState<number | null>(currentWeek);

  if (showQuestions) {
    return (
      <StartFlow
        state={state}
        skipQuestions={assessed}
        onStartLevel1={() => {
          setShowQuestions(false);
          if (nextDay !== null) onStartLevel(nextDay);
        }}
        onSkipAll={() => setShowQuestions(false)}
      />
    );
  }

  const greeting =
    doneDays === 0
      ? "Halo, aku Bibo! Tekan tombol hijau besar di bawah untuk mulai Level 1. Cuma 10 menit."
      : game.xpToday > 0
        ? "Bagus, hari ini kamu sudah belajar. Boleh lanjut satu level lagi, boleh istirahat."
        : "Halo! Satu level kecil hari ini saja sudah cukup. Tekan tombol hijau ya.";

  const dailyPct = Math.min(100, Math.round((game.xpToday / game.dailyGoalXp) * 100));

  const support: {
    label: string;
    desc: string;
    Icon: ComponentType<{ className?: string }>;
    chip: string;
    onClick: () => void;
  }[] = [
    {
      label: "Materi",
      desc: "Baca dulu, 5 menit",
      Icon: BookOpen,
      chip: "bg-[#ddf4ff] text-[#0f7fb8]",
      onClick: () => go("materi"),
    },
    {
      label: "Video",
      desc: "Tonton contohnya",
      Icon: Clapperboard,
      chip: "bg-[#ffe3e3] text-[#d92d20]",
      onClick: () => go("video"),
    },
    {
      label: "Rencana",
      desc: "Jadwal 28 harimu",
      Icon: CalendarDays,
      chip: "bg-[#f3e8ff] text-[#8b46c7]",
      onClick: () => go("rencana", { rencanaView: "rencana" }),
    },
    {
      label: "Bantuan Grogi",
      desc: "Tenangkan napas",
      Icon: Wind,
      chip: "bg-[var(--accent-soft)] text-[var(--accent-text)]",
      onClick: () => go("rencana", { rencanaView: "toolkit" }),
    },
  ];

  return (
    <div className="w-full">
      {/* Sapaan Bibo: satu kalimat penjelas */}
      <div className="flex items-center gap-3 pt-1">
        <Mascot size={76} />
        <p className="min-w-0 flex-1 rounded-3xl rounded-bl-md border-2 border-[var(--border)] bg-[var(--surface)] p-3.5 font-semibold text-[var(--text)]">
          <span className="font-black text-[var(--accent-text)]">Bibo: </span>
          {greeting}
        </p>
      </div>

      {/* Poin game — selalu dengan label kata, bukan angka misterius */}
      <section className="game-card mt-4 p-4" aria-label="Poin dan target hari ini">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-[#fff3d6] px-2 py-2.5">
            <p className="flex items-center justify-center gap-1 text-xl font-black text-[#9a5a00]">
              <Flame className="h-6 w-6 fill-[#ff9600] text-[#ff9600]" aria-hidden="true" /> {game.streak}
            </p>
            <p className="text-xs font-extrabold text-[#9a5a00]">hari beruntun</p>
          </div>
          <div className="rounded-2xl bg-[#ddf4ff] px-2 py-2.5">
            <p className="flex items-center justify-center gap-1 text-xl font-black text-[#0b6fa3]">
              <Gem className="h-6 w-6" aria-hidden="true" /> {game.xp}
            </p>
            <p className="text-xs font-extrabold text-[#0b6fa3]">XP (poin)</p>
          </div>
          <div className="rounded-2xl bg-[#fff3d6] px-2 py-2.5">
            <p className="flex items-center justify-center gap-1 text-xl font-black text-[#9a6500]">
              <Star className="h-6 w-6 fill-[#ffc800] text-[#e6a800]" aria-hidden="true" /> {game.totalStars}
            </p>
            <p className="text-xs font-extrabold text-[#9a6500]">bintang</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 text-sm font-extrabold text-[var(--text)]">
          <span>Target hari ini</span>
          <span className="text-[var(--dim)]">
            {game.xpToday} dari {game.dailyGoalXp} XP
          </span>
        </div>
        <div
          className="mt-1.5 h-4 overflow-hidden rounded-full bg-[var(--surface-2)]"
          role="progressbar"
          aria-valuenow={dailyPct}
          aria-valuemax={100}
          aria-label={`Target hari ini: ${game.xpToday} dari ${game.dailyGoalXp} XP`}
        >
          <div className="progress-fill h-full rounded-full bg-[var(--accent)]" style={{ width: `${dailyPct}%` }} />
        </div>
        <p className="mt-1.5 text-sm font-semibold text-[var(--dim)]">
          {dailyPct >= 100
            ? "Target hari ini tercapai. Hebat!"
            : "Selesaikan 1 level untuk dapat XP dan bintang. Level pemainmu: " +
              `${game.level} (${game.levelTitle}).`}
        </p>
      </section>

      {/* Hari ini: satu tombol besar */}
      <section className="game-card mt-4 p-5 text-center" aria-label="Level hari ini">
        {nextDay !== null ? (
          <>
            <p className="text-sm font-extrabold tracking-wide text-[var(--dim)] uppercase">
              Level berikutnya · {doneDays} dari 28 selesai
            </p>
            <h1 className="font-display mt-1 text-2xl leading-tight font-black text-[var(--text)]">
              Level {nextDay}: {levelTitle(nextDay)}
            </h1>
            <p className="mt-1.5 flex items-center justify-center gap-1.5 text-sm font-bold text-[var(--dim)]">
              <Clock className="h-4 w-4" aria-hidden="true" /> Sekitar 10 menit · dipandu langkah demi langkah
            </p>
            <button
              type="button"
              onClick={() => onStartLevel(nextDay)}
              className="btn-3d mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-5 text-xl font-black tracking-widest text-white uppercase"
            >
              <Play className="h-6 w-6 fill-white" aria-hidden="true" /> {doneDays === 0 ? "Mulai Level 1" : "Lanjut"}
            </button>
            {!assessed && doneDays === 0 && (
              <button
                type="button"
                onClick={() => setShowQuestions(true)}
                className="mt-2 w-full py-2 font-bold text-[var(--accent-text)] underline"
              >
                Atau jawab 3 pertanyaan mudah dulu
              </button>
            )}
          </>
        ) : nextBossWeek !== null ? (
          <>
            <p className="text-sm font-extrabold tracking-wide text-[var(--dim)] uppercase">Tantangan minggu ini</p>
            <h1 className="font-display mt-1 text-2xl leading-tight font-black text-[var(--text)]">
              {BOSSES[nextBossWeek]!.title}
            </h1>
            <p className="mt-1.5 text-sm font-bold text-[var(--dim)]">{BOSSES[nextBossWeek]!.challenge}</p>
            <button
              type="button"
              onClick={() => go("latihan", { studioTopic: BOSSES[nextBossWeek]!.topic })}
              className="btn-3d mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-[#e6a800] bg-[#ffc800] px-6 py-5 text-xl font-black tracking-widest text-[#7a5200] uppercase"
            >
              <Crown className="h-6 w-6" aria-hidden="true" /> Mulai Tantangan
            </button>
          </>
        ) : (
          <>
            <h1 className="font-display text-2xl font-black text-[var(--text)]">Semua 28 level selesai!</h1>
            <p className="mt-1.5 text-sm font-bold text-[var(--dim)]">
              Jaga keberanianmu dengan satu latihan bicara hari ini.
            </p>
            <button
              type="button"
              onClick={() => go("latihan")}
              className="btn-3d mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-5 text-xl font-black tracking-widest text-white uppercase"
            >
              <Play className="h-6 w-6 fill-white" aria-hidden="true" /> Latihan Bebas
            </button>
          </>
        )}
      </section>

      {/* Cara main — hanya untuk pemula yang baru mulai */}
      {doneDays < 3 && (
        <section className="mt-4 rounded-3xl border-2 border-dashed border-[var(--border)] bg-[var(--surface)] p-4" aria-label="Cara main">
          <h2 className="font-display text-lg font-black text-[var(--text)]">Cara mainnya gampang</h2>
          <ol className="mt-2 space-y-1.5 font-semibold text-[var(--text)]">
            <li><strong>1.</strong> Tekan tombol hijau besar di atas.</li>
            <li><strong>2.</strong> Ikuti 5 langkah kecilnya. Bibo memandu.</li>
            <li><strong>3.</strong> Selesai, kamu dapat XP dan bintang. Besok lanjut level berikutnya.</li>
          </ol>
        </section>
      )}

      {/* Peta jalan level — minggu ini terbuka, minggu lain dilipat */}
      <h2 className="font-display mt-8 text-center text-xl font-black text-[var(--text)]">Jalan Belajarmu</h2>
      <p className="text-center text-sm font-semibold text-[var(--dim)]">
        Ikuti lingkaran dari atas. Yang berwarna = bisa dimainkan. Yang abu-abu = masih terkunci.
      </p>

      {lockedNote && (
        <p role="status" className="mt-3 rounded-2xl bg-[var(--amber-soft)] p-3 text-center font-semibold text-[var(--text)]">
          {lockedNote}
        </p>
      )}

      {WEEKS.map((week, wi) => {
        const color = UNIT_COLORS[wi]!;
        const weekDone = week.days.filter((d) => dayMap.get(d.day)?.done).length;
        const bossDone = game.bossDone[wi] ?? false;
        const open = openWeek === wi;
        const isCurrent = wi === currentWeek && (nextDay !== null || nextBossWeek !== null);
        return (
          <section key={week.week} className="mt-5" aria-label={`Minggu ${week.week}: ${week.title}`}>
            <button
              type="button"
              onClick={() => setOpenWeek(open ? null : wi)}
              aria-expanded={open}
              aria-label={`Minggu ${week.week}: ${week.title}. ${weekDone + (bossDone ? 1 : 0)} dari 8 selesai. ${open ? "Tutup" : "Buka"} peta minggu ini`}
              className="btn-3d flex w-full items-center gap-3 rounded-3xl p-4 text-left text-white"
              style={{ background: color.bg, borderColor: color.dark }}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-black tracking-widest text-white/85 uppercase">
                  Minggu {week.week} · {weekDone + (bossDone ? 1 : 0)}/8 selesai{isCurrent ? " · kamu di sini" : ""}
                </span>
                <span className="font-display block text-xl leading-tight font-black">{week.title}</span>
                <span className="block text-sm font-semibold text-white/90">{week.focus}</span>
              </span>
              <ChevronDown
                className={`h-7 w-7 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {open && (
              <ol className="mt-2">
                {week.days.map(({ day }, di) => {
                  const rec = dayMap.get(day);
                  const done = rec?.done ?? false;
                  const isNext = day === nextDay;
                  const locked = !done && !isNext && (nextDay === null || day > nextDay);
                  const offset = OFFSETS[di % OFFSETS.length]!;
                  return (
                    <li key={day} className={`relative flex justify-center ${isNext ? "pt-10 pb-1.5" : "py-1.5"}`}>
                      <span aria-hidden="true" className="absolute top-0 bottom-0 left-1/2 w-2 -translate-x-1/2 rounded-full bg-[var(--surface-2)]" />
                      <div className="relative flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
                        {isNext && (
                          <span className="bubble-bob absolute -top-7 left-1/2 z-10 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-black tracking-widest whitespace-nowrap text-[var(--accent-text)] uppercase">
                            Mulai di sini
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            locked
                              ? setLockedNote(
                                  `Level ${day} masih terkunci. Selesaikan Level ${nextDay ?? day - 1} dulu ya — satu-satu saja.`,
                                )
                              : onStartLevel(day)
                          }
                          aria-label={`Level ${day}: ${levelTitle(day)}${done ? ", selesai" : isNext ? ", level berikutnya" : locked ? ", terkunci" : ""}`}
                          className={`relative flex h-[68px] w-[68px] items-center justify-center rounded-full border-b-[6px] text-xl font-black text-white ${isNext ? "node-pulse" : ""}`}
                          style={
                            locked
                              ? { background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--dim)" }
                              : done
                                ? { background: "#ffc800", borderColor: "#e6a800" }
                                : { background: color.bg, borderColor: color.dark }
                          }
                        >
                          {locked ? (
                            <Lock className="h-7 w-7" aria-hidden="true" />
                          ) : done ? (
                            <Check className="h-9 w-9" strokeWidth={3.5} aria-hidden="true" />
                          ) : (
                            day
                          )}
                        </button>
                        <span className={`mt-1 max-w-[132px] text-center text-[13px] leading-tight font-extrabold ${locked ? "text-[var(--dim)]" : "text-[var(--text)]"}`}>
                          {levelTitle(day)}
                        </span>
                        {done && <Stars value={dayStars(rec)} size="h-3.5 w-3.5" />}
                      </div>
                    </li>
                  );
                })}

                {/* Tantangan akhir minggu */}
                <li className="relative flex justify-center py-2">
                  <span aria-hidden="true" className="absolute top-0 bottom-0 left-1/2 w-2 -translate-x-1/2 rounded-full bg-[var(--surface-2)]" />
                  <div className="relative flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() =>
                        weekDone < 7
                          ? setLockedNote(`Tantangan akhir Minggu ${week.week} terbuka setelah 7 level minggu ini selesai.`)
                          : go("latihan", { studioTopic: BOSSES[wi]!.topic })
                      }
                      aria-label={`${BOSSES[wi]!.title}${bossDone ? ", selesai" : weekDone < 7 ? ", terkunci" : ""}`}
                      className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full border-b-[6px] text-white"
                      style={
                        bossDone
                          ? { background: "#ffc800", borderColor: "#e6a800" }
                          : weekDone < 7
                            ? { background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--dim)" }
                            : { background: "#c77400", borderColor: "#9a5a00" }
                      }
                    >
                      {bossDone ? (
                        <Check className="h-10 w-10" strokeWidth={3.5} aria-hidden="true" />
                      ) : (
                        <Crown className="h-10 w-10" aria-hidden="true" />
                      )}
                    </button>
                    <span className={`mt-1 max-w-[220px] text-center text-[13px] leading-tight font-extrabold ${weekDone < 7 && !bossDone ? "text-[var(--dim)]" : "text-[var(--text)]"}`}>
                      Tantangan Akhir Minggu {week.week}
                    </span>
                    <span className="max-w-[240px] text-center text-xs font-semibold text-[var(--dim)]">
                      {BOSSES[wi]!.challenge}
                    </span>
                    {bossDone && (
                      <span className="mt-0.5 flex items-center gap-1 text-xs font-black text-[var(--amber)]">
                        <Star className="h-3.5 w-3.5 fill-[#ffc800] text-[#e6a800]" aria-hidden="true" /> Selesai
                      </span>
                    )}
                  </div>
                </li>
              </ol>
            )}
          </section>
        );
      })}

      {/* Pendukung — tombol besar berlabel, bukan menu tersembunyi */}
      <h2 className="font-display mt-9 text-xl font-black text-[var(--text)]">Butuh yang lain?</h2>
      <p className="mb-3 text-sm font-semibold text-[var(--dim)]">
        Untuk belajar harian, cukup tombol hijau di atas. Ini hanya pendukung.
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {support.map(({ label, desc, Icon, chip, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            aria-label={`${label}: ${desc}`}
            className="btn-3d game-card flex flex-col items-start gap-2 p-4 text-left"
          >
            <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${chip}`}>
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="font-extrabold text-[var(--text)]">{label}</span>
            <span className="-mt-1.5 text-sm font-medium text-[var(--dim)]">{desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
