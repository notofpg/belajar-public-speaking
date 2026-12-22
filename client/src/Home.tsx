// Beranda Jurusan Public Speaking & Ilmu Komunikasi.
// Satu layar, satu keputusan: tombol LANJUT besar yang mengingat langkah
// terakhir. Di bawahnya kurikulum 8 semester / 13 mata kuliah yang rapi —
// bukan peta 100 lingkaran yang membingungkan. Ketuk mata kuliah untuk
// melihat pertemuannya; tidak ada yang dikunci dari pengguna.
import { useMemo, useState } from "react";
import { Check, ChevronDown, Crown, Play } from "lucide-react";
import { LEVELS, TOTAL_LEVELS, levelDef } from "./curriculum";
import { MATA_KULIAH, SEMESTER_JUDUL, mataKuliahOf } from "./kuliah";
import { pendalamanOf } from "./pendalaman";
import { BOSSES, UNIT_COLORS, computeGame } from "./game";
import { StartFlow, levelSteps, readResume } from "./Level";
import { DailyTargetBar } from "./DailyTarget";
import { useLiveDaily } from "./daily";
import { CharacterAvatar, QoriAvatar, SakaAvatar } from "./game-ui";
import type { AppState, TabId } from "./types";

export interface GoOpts {
  studioTopic?: string;
  studioTarget?: number;
  studioMode?: "video" | "audio";
  day?: number;
  sayaView?: "menu" | "progres" | "penilaian" | "pengaturan";
  rencanaView?: "rencana" | "tangga" | "toolkit" | "naskah" | "teori";
  chatPrompt?: string;
  materiView?: "pelajaran" | "video" | "teori";
}

export function Home({
  state,
  go,
  onStartLevel,
}: {
  state: AppState;
  go: (tab: TabId, opts?: GoOpts) => void;
  onStartLevel: (day: number, step?: number) => void;
}) {
  const live = useLiveDaily(state);
  const game = useMemo(() => computeGame(state, live), [state, live]);
  const assessed = state.profile?.assessed ?? false;
  const welcomeSeen = (() => {
    try {
      return window.sessionStorage.getItem("bicara-welcome-seen") === "1";
    } catch {
      return false;
    }
  })();
  const isBrandNew =
    !welcomeSeen && !assessed && state.days.every((d) => !d.done) &&
    state.doneLessons.length === 0 && state.totals.sessions === 0;
  const [showQuestions, setShowQuestions] = useState(isBrandNew);
  const closeWelcome = () => {
    try {
      window.sessionStorage.setItem("bicara-welcome-seen", "1");
    } catch { /* abaikan */ }
    setShowQuestions(false);
  };

  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  const doneCount = state.days.filter((d) => d.done).length;
  const nextDay = LEVELS.find((l) => !dayMap.get(l.level)?.done)?.level ?? null;
  const resume = readResume();
  const doorDay = resume?.day ?? nextDay;
  const mk = doorDay !== null ? mataKuliahOf(doorDay) : null;
  const [openMk, setOpenMk] = useState<number | null>(mk?.id ?? 1);

  if (showQuestions) {
    return (
      <StartFlow
        state={state}
        skipQuestions={assessed}
        onStartLevel1={() => { closeWelcome(); if (nextDay !== null) onStartLevel(nextDay); }}
        onSkipAll={closeWelcome}
      />
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-3">
        <CharacterAvatar character="bibo" mood="semangat" size={48} decorative />
        <div className="min-w-0">
          <p className="font-display text-[19px] leading-tight font-black text-[var(--text)]">Halo! Satu pertemuan hari ini.</p>
          <p className="text-[13px] font-semibold text-[var(--dim)]">Bibo menemanimu dari warung sampai panggung.</p>
        </div>
      </div>

      <section aria-label="Pertemuan berikutnya" className="mt-3">
        {doorDay !== null && mk ? (() => {
          const color = UNIT_COLORS[mk.id - 1]!;
          const def = levelDef(doorDay);
          return (
            <div className="relative overflow-hidden rounded-[24px] border-b-[6px] p-4 text-white" style={{ background: color.bg, borderColor: color.dark }}>
              <span aria-hidden="true" className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/15" />
              <span className="relative inline-block rounded-full bg-white/25 px-3 py-1 text-[11.5px] font-black tracking-wide uppercase">
                Semester {mk.semester} · {mk.kode}
              </span>
              <h1 className="font-display relative mt-2 text-[23px] leading-[1.12] font-extrabold">
                Pertemuan {doorDay}: {def.title}
              </h1>
              <p className="relative mt-1 text-[13.5px] leading-snug font-bold text-white/90">
                {resume
                  ? `Teruskan persis dari terakhir: ${levelSteps(doorDay)[resume.step - 1]} (langkah ${resume.step}/${levelSteps(doorDay).length})`
                  : `${mk.title} · ±${def.minutes} menit · bisa ${mk.kemampuan.toLowerCase()}`}
              </p>
              <div className="relative mt-3 flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-black/20" role="progressbar" aria-valuenow={doneCount} aria-valuemax={TOTAL_LEVELS} aria-label={`${doneCount} dari ${TOTAL_LEVELS} pertemuan selesai`}>
                  <div className="progress-fill h-full rounded-full bg-[#ffc800]" style={{ width: `${Math.max(doneCount, 2)}%` }} />
                </div>
                <span className="text-[13px] font-black whitespace-nowrap">{doneCount}/100</span>
              </div>
              <button
                type="button"
                onClick={() => onStartLevel(doorDay, resume?.step ?? 1)}
                className="btn-3d relative mt-3.5 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl border-black/20 bg-white px-5 py-3 text-[17px] font-extrabold tracking-wide uppercase"
                style={{ color: color.dark }}
              >
                <Play className="h-5 w-5 shrink-0" style={{ fill: color.dark }} aria-hidden="true" />
                {doneCount === 0 && !resume ? "Mulai Kuliah" : `Lanjut Pertemuan ${doorDay}`}
              </button>
            </div>
          );
        })() : (
          <div className="relative overflow-hidden rounded-[24px] border-b-[6px] border-[#2b45b0] bg-[#3b5bdb] p-4 text-white">
            <h1 className="font-display text-[24px] leading-tight font-extrabold">Wisuda! 100 pertemuan selesai.</h1>
            <p className="mt-1 text-[14px] font-bold text-white/90">Dari gemetar di warung sampai master komunikasi. Jaga jam terbangmu hari ini.</p>
            <button type="button" onClick={() => go("latihan")} className="btn-3d mt-3.5 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl border-black/20 bg-white px-5 py-3 text-[17px] font-extrabold tracking-wide text-[#2b45b0] uppercase">
              <Play className="h-5 w-5 shrink-0 fill-[#2b45b0]" aria-hidden="true" /> Latihan Bebas
            </button>
          </div>
        )}
        <DailyTargetBar game={game} />
      </section>

      <h2 className="font-display mt-6 text-[19px] font-extrabold text-[var(--text)]">Kurikulum Jurusanmu</h2>
      <p className="text-[13px] font-semibold text-[var(--dim)]">8 semester · 13 mata kuliah · urut dari atas.</p>

      {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
        <section key={sem} aria-label={`Semester ${sem}: ${SEMESTER_JUDUL[sem]}`} className="mt-4">
          <h3 className="text-[13px] font-black tracking-wide text-[var(--dim)] uppercase">
            Semester {sem} · {SEMESTER_JUDUL[sem]}
          </h3>
          <div className="mt-2 space-y-2">
            {MATA_KULIAH.filter((c) => c.semester === sem).map((c) => {
              const color = UNIT_COLORS[c.id - 1]!;
              const levels = LEVELS.slice(c.from - 1, c.to);
              const done = levels.filter((l) => dayMap.get(l.level)?.done).length;
              const open = openMk === c.id;
              const boss = BOSSES[c.id - 1]!;
              const bossDone = game.bossDone[c.id - 1] ?? false;
              return (
                <div key={c.id} className="game-card overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenMk(open ? null : c.id)}
                    className="flex w-full items-center gap-3 p-3 text-left"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-b-4 text-[13px] font-black text-white" style={{ background: color.bg, borderColor: color.dark }}>
                      {done === levels.length ? <Check className="h-5 w-5" strokeWidth={3.5} aria-hidden="true" /> : c.id}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-display block text-[16px] leading-tight font-extrabold text-[var(--text)]">{c.kode} · {c.title}</span>
                      <span className="block text-[12.5px] leading-snug font-semibold text-[var(--dim)]">
                        Bisa: {c.kemampuan} · {done}/{levels.length} pertemuan{mk?.id === c.id ? " · kamu di sini" : ""}
                      </span>
                    </span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {open && (
                    <div className="border-t-2 border-[var(--border)] px-3 py-2.5">
                      <p className="text-[13px] leading-snug font-semibold text-[var(--dim)]">{c.focus} Tujuan: {c.target}</p>
                      <details className="mt-2 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                        <summary className="min-h-[44px] cursor-pointer py-2 text-[14px] font-black text-[var(--text)]" aria-label={`Pendalaman ${c.kode} ${c.title}`}>Pendalaman {c.kode} — konsep, kesalahan umum, latihan mingguan</summary>
                        <div className="space-y-2.5 pb-2">
                          {pendalamanOf(c.id).konsep.map((k) => (
                            <p key={k.nama} className="text-[13.5px] leading-relaxed font-semibold text-[var(--text)]"><span className="font-black">{k.nama}.</span> {k.isi}</p>
                          ))}
                          <div>
                            <p className="text-[12px] font-black tracking-wide text-[var(--dim)] uppercase">Kesalahan umum</p>
                            <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-[13.5px] leading-snug font-semibold text-[var(--text)]">
                              {pendalamanOf(c.id).kesalahan.map((k) => <li key={k}>{k}</li>)}
                            </ul>
                          </div>
                          <p className="rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-[13.5px] leading-relaxed font-bold text-[var(--text)]"><span className="font-black">Target latihan mingguan:</span> {pendalamanOf(c.id).latihanMingguan}</p>
                        </div>
                      </details>
                      <ol className="mt-2 space-y-1">
                        {levels.map((l) => {
                          const isDone = dayMap.get(l.level)?.done ?? false;
                          const isNext = l.level === doorDay;
                          return (
                            <li key={l.level}>
                              <button
                                type="button"
                                onClick={() => onStartLevel(l.level, isNext && resume ? resume.step : 1)}
                                aria-label={`Pertemuan ${l.level}: ${l.title}${isDone ? ", selesai" : isNext ? ", berikutnya" : ""}`}
                                className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left ${isNext ? "bg-[var(--accent-soft)]" : ""}`}
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-black text-white" style={{ background: isDone ? "#e6a800" : isNext ? color.bg : "var(--surface-2)", color: isDone || isNext ? "#fff" : "var(--dim)" }}>
                                  {isDone ? <Check className="h-4 w-4" strokeWidth={3.5} aria-hidden="true" /> : l.level}
                                </span>
                                <span className={`min-w-0 flex-1 text-[14px] leading-tight font-bold ${isNext ? "text-[var(--text)]" : "text-[var(--dim)]"}`}>{l.title}</span>
                                {isNext && <span className="shrink-0 rounded-full bg-[var(--accent)] px-2 py-0.5 text-[11px] font-black text-white">LANJUT</span>}
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                      <button
                        type="button"
                        disabled={done < levels.length && !bossDone}
                        onClick={() => go("latihan", { studioTopic: boss.topic, studioTarget: boss.minSeconds })}
                        className="btn-3d mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-[13.5px] font-extrabold text-[var(--text)] disabled:opacity-50"
                      >
                        <Crown className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {bossDone ? `${boss.title} ✓` : done < levels.length ? `${boss.title} — sesudah ${levels.length} pertemuan` : boss.title}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <h3 className="font-display mt-6 text-[16px] font-extrabold text-[var(--text)]">Jurusan lain</h3>
      <div className="mt-2 grid grid-cols-2 gap-2 pb-4">
        <a href="https://belajar-bahasa-inggris-app.vercel.app" target="_blank" rel="noreferrer" aria-label="Pindah ke aplikasi Belajar Bahasa Inggris bareng Qori" className="btn-3d flex min-h-[52px] items-center gap-2 rounded-2xl border-2 border-b-4 border-[#f3c48f] bg-[#fff7ec] px-2.5 py-1.5">
          <QoriAvatar size={40} />
          <span className="min-w-0">
            <span className="font-display block text-[13.5px] leading-tight font-extrabold text-[#8a4b00]">Bahasa Inggris</span>
            <span className="block text-[11px] font-bold text-[#a06a2c]">bareng Qori</span>
          </span>
        </a>
        <a href="https://belajar-psikologi.vercel.app" target="_blank" rel="noreferrer" aria-label="Pindah ke aplikasi Belajar Psikologi bareng Saka" className="btn-3d flex min-h-[52px] items-center gap-2 rounded-2xl border-2 border-b-4 border-[#c9b8f2] bg-[#f3f0fc] px-2.5 py-1.5">
          <SakaAvatar size={40} />
          <span className="min-w-0">
            <span className="font-display block text-[13.5px] leading-tight font-extrabold text-[#4a2f8f]">Psikologi</span>
            <span className="block text-[11px] font-bold text-[#726a8f]">bareng Saka</span>
          </span>
        </a>
      </div>
    </div>
  );
}
