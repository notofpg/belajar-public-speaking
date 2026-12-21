// Menu BELAJAR — satu alur yang jelas, tidak berantakan:
// 1) sapaan singkat Bibo, 2) kartu LANJUT yang menempel di atas
// (selalu terlihat), 3) PETA GUNUNG 100 level yang naik DARI BAWAH
// KE ATAS: Level 1 di kaki gunung, Level 100 di puncak. Layar
// otomatis bergeser ke levelmu saat ini. Ketuk lingkaran mana pun
// untuk melihat isi levelnya sebelum mulai.
import { useEffect, useMemo, useRef, useState } from "react";
import {
ArrowUp,
Check,
ChevronRight,
Clock,
Crown,
Flag,
Lock,
Play,
Trophy,
X,
} from "lucide-react";
import { CHAPTERS, LEVELS, TOTAL_LEVELS, chapterOfLevel, levelDef } from "./curriculum";
import { BOSSES, UNIT_COLORS, computeGame } from "./game";
import { StartFlow } from "./Level";
import { DailyTargetBar } from "./DailyTarget";
import { useLiveDaily } from "./daily";
import { CharacterAvatar, QoriAvatar, SpeechBubble } from "./game-ui";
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

// Geseran node membentuk jalan berliku naik gunung (px dari tengah).
const OFFSETS = [0, -38, -56, -38, 0, 38, 56, 38];

export function Home({
  state,
  go,
  onStartLevel,
}: {
  state: AppState;
  go: (tab: TabId, opts?: GoOpts) => void;
  onStartLevel: (day: number) => void;
}) {
  const live = useLiveDaily(state);
  const game = useMemo(() => computeGame(state, live), [state, live]);
  const assessed = state.profile?.assessed ?? false;
  // Sambutan + cek level otomatis hanya untuk pemula yang benar-benar
  // baru (belum dinilai dan belum ada progres apa pun). Pengguna lama
  // langsung ke gunung; progres mereka tidak disentuh.
  const welcomeSeen = (() => {
    try {
      return window.sessionStorage.getItem("bicara-welcome-seen") === "1";
    } catch {
      return false;
    }
  })();
  const isBrandNew =
    !welcomeSeen &&
    !assessed &&
    state.days.every((d) => !d.done) &&
    state.doneLessons.length === 0 &&
    state.totals.sessions === 0;
  const [showQuestions, setShowQuestions] = useState(isBrandNew);
  const closeWelcome = () => {
    try {
      window.sessionStorage.setItem("bicara-welcome-seen", "1");
    } catch {
      /* abaikan */
    }
    setShowQuestions(false);
  };
  const [selected, setSelected] = useState<number | null>(null);
  const [selectedBoss, setSelectedBoss] = useState<number | null>(null);
  const scrolledRef = useRef(false);

  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  const doneCount = state.days.filter((d) => d.done).length;

  // Langkah berikutnya: level pertama yang belum selesai; bila satu bab
  // tuntas tapi tantangannya belum, itu yang ditawarkan.
  let nextDay: number | null = null;
  let nextBossChapter: number | null = null;
  for (let ci = 0; ci < CHAPTERS.length; ci++) {
    const chapter = CHAPTERS[ci]!;
    let undone: number | null = null;
    for (let level = chapter.from; level <= chapter.to; level++) {
      if (!dayMap.get(level)?.done) {
        undone = level;
        break;
      }
    }
    if (undone !== null) {
      nextDay = undone;
      break;
    }
    if (!game.bossDone[ci]) {
      nextBossChapter = ci;
      break;
    }
  }
  const currentChapter = nextDay !== null ? chapterOfLevel(nextDay) : null;

  // Layar langsung bergeser ke levelmu di gunung (sekali per kunjungan),
  // supaya kamu tidak perlu mencari-cari di peta 100 level.
  useEffect(() => {
    if (scrolledRef.current || showQuestions) return;
    scrolledRef.current = true;
    const targetId =
      nextDay !== null
        ? `level-node-${nextDay}`
        : nextBossChapter !== null
          ? `boss-node-${nextBossChapter + 1}`
          : "puncak-gunung";
    const t = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
      // Beri ruang di bawah kartu LANJUT yang menempel, supaya label level di atasnya tidak tertutup.
      document.getElementById("bicara-scroll")?.scrollBy({ top: -320, behavior: "instant" as ScrollBehavior });
    }, 60);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showQuestions]);

  useEffect(() => {
    if (selected === null && selectedBoss === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        setSelectedBoss(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, selectedBoss]);

  if (showQuestions) {
    return (
      <StartFlow
        state={state}
        skipQuestions={assessed}
        onStartLevel1={() => {
          closeWelcome();
          if (nextDay !== null) onStartLevel(nextDay);
        }}
        onSkipAll={closeWelcome}
      />
    );
  }


  const selectedDef = selected !== null ? levelDef(selected) : null;
  const selectedDone = selected !== null && (dayMap.get(selected)?.done ?? false);
  const selectedLocked =
    selected !== null && !selectedDone && selected !== nextDay && (nextDay === null || selected > nextDay);

  return (
    <div className="w-full">
      {/* Kartu LANJUT menempel di atas: selalu terlihat walau peta digeser */}
      <section
        className="sticky top-2 z-30 rounded-[18px] border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 shadow-[0_6px_20px_rgba(0,0,0,0.10)]"
        aria-label="Level berikutnya"
      >
        {nextDay !== null && currentChapter ? (
          <>
            <div className="flex items-baseline justify-between gap-x-2">
              <p className="min-w-0 flex-1 truncate text-[11px] font-black tracking-wide text-[var(--dim)] uppercase">
                Bab {currentChapter.id} · {currentChapter.title}
              </p>
              <p className="shrink-0 text-[11px] font-black whitespace-nowrap text-[var(--dim)]">±{levelDef(nextDay).minutes} mnt · {doneCount}/100</p>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[var(--surface-2)]" role="progressbar" aria-valuenow={doneCount} aria-valuemax={TOTAL_LEVELS} aria-label={`${doneCount} dari ${TOTAL_LEVELS} level selesai`}>
              <div className="progress-fill h-full rounded-full bg-[var(--accent)]" style={{ width: `${doneCount}%` }} />
            </div>
            <div className="mt-2 flex items-center gap-2.5">
              <CharacterAvatar character="bibo" mood="semangat" pose="bicara" size={44} decorative />
              <div data-speech-bubble="bibo" className="relative min-w-0 flex-1 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                <span aria-hidden="true" className="absolute top-4 -left-[7px] h-3 w-3 rotate-45 border-b-2 border-l-2 border-[var(--border)] bg-[var(--surface)]" />
                <p className="text-[11px] font-black tracking-wide text-[#3b5bdb] uppercase">Bibo</p>
                <h1 className="font-display text-[16px] leading-tight font-black text-[var(--text)]">
                  Level {nextDay}: {levelDef(nextDay).title}
                </h1>
                <p className="text-[12.5px] leading-snug font-semibold text-[var(--dim)]">Satu langkah kecil hari ini.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onStartLevel(nextDay)}
              className="btn-3d mt-2.5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 text-base font-black tracking-wide text-white uppercase"
            >
              <Play className="h-5 w-5 shrink-0 fill-white" aria-hidden="true" /> {doneCount === 0 ? "Mulai Level 1" : `Lanjut Level ${nextDay}`}
            </button>
            {!assessed && doneCount === 0 && (
              <button
                type="button"
                onClick={() => setShowQuestions(true)}
                className="mt-0.5 w-full py-1 text-[13px] font-bold text-[var(--accent-text)] underline"
              >
                Atau jawab 3 pertanyaan mudah dulu
              </button>
            )}
          </>
        ) : nextBossChapter !== null ? (
          <>
            <p className="text-xs font-black tracking-widest text-[var(--dim)] uppercase">
              Bab {nextBossChapter + 1} selesai · tantangan menunggumu di atas
            </p>
            <SpeechBubble character="tini" mood="semangat" pose="tepuk" avatarSize={48} name="Tini · Penontonmu" className="mt-2">
              <span className="font-display block text-lg leading-tight font-black">{BOSSES[nextBossChapter]!.title}</span>
              <span className="block text-sm font-semibold text-[var(--dim)]">{BOSSES[nextBossChapter]!.challenge}</span>
            </SpeechBubble>
            <button
              type="button"
              onClick={() =>
                go("latihan", {
                  studioTopic: BOSSES[nextBossChapter]!.topic,
                  studioTarget: BOSSES[nextBossChapter]!.minSeconds,
                })
              }
              className="btn-3d mt-2.5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[#e6a800] bg-[#ffc800] px-5 py-3 text-base font-black tracking-wide text-[#7a5200] uppercase"
            >
              <Crown className="h-5 w-5 shrink-0" aria-hidden="true" /> Mulai Tantangan
            </button>
          </>
        ) : (
          <>
            <SpeechBubble character="bibo" mood="bangga" pose="tepuk" avatarSize={48} name="Bibo">
              <span className="font-display block text-lg leading-tight font-black">Puncak tercapai — 100 level selesai!</span>
              <span className="block text-sm font-semibold text-[var(--dim)]">Kamu public speaker handal sekarang. Jaga jam terbangmu dengan satu latihan hari ini.</span>
            </SpeechBubble>
            <button
              type="button"
              onClick={() => go("latihan")}
              className="btn-3d mt-2.5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 text-base font-black tracking-wide text-white uppercase"
            >
              <Play className="h-5 w-5 shrink-0 fill-white" aria-hidden="true" /> Latihan Bebas
            </button>
          </>
        )}
        <DailyTargetBar game={game} />
        {/* Pintu pindah ke aplikasi satunya: selalu terlihat di bawah tombol
            utama, tidak menghalangi LANJUT dan tidak menyentuh progres. */}
        <a
          href="https://belajar-bahasa-inggris-app.vercel.app"
          target="_blank"
          rel="noreferrer"
          aria-label="Pindah ke aplikasi Belajar Bahasa Inggris bareng Qori"
          className="btn-3d mt-2 flex min-h-[44px] w-full items-center gap-2.5 rounded-2xl border-2 border-b-4 border-[#f3c48f] bg-[#fff7ec] px-3 py-1.5 text-left"
        >
          <QoriAvatar size={32} />
          <span className="min-w-0 flex-1">
            <span className="font-display block text-[14px] leading-tight font-black text-[#8a4b00]">Belajar Bahasa Inggris</span>
            <span className="block text-[11.5px] leading-snug font-semibold text-[#a06a2c]">Pindah aplikasi bareng Qori</span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-[#c77400]" aria-hidden="true" />
        </a>
      </section>

      <p className="mt-4 text-center text-[13px] font-bold text-[var(--dim)]">Naik dari bawah (Level 1) ke puncak (Level 100) ↑</p>

      {/* Puncak */}
      <div id="puncak-gunung" className="mt-4 flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border-b-[6px] border-[#e6a800] bg-[#ffc800] text-white">
          <Trophy className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="font-display mt-2 text-lg font-black text-[var(--text)]">Puncak: Public Speaker Handal</p>
        <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={48} name="Sinta · Di puncak" className="mt-3 w-full max-w-sm text-left">
          Di sinilah kamu akan berdiri nanti. Naiknya satu level sekali jalan, ya.
        </SpeechBubble>

      </div>

      {/* Bab dari yang tertinggi (atas) ke Bab 1 (bawah).
          Di dalam bab: tantangan di atas, lalu level menurun ke bawah,
          dan papan nama bab di kaki segmennya — jadi perjalanan naik
          selalu: papan bab → level-level → tantangan → bab berikutnya. */}
      {[...CHAPTERS].reverse().map((chapter) => {
        const ci = chapter.id - 1;
        const color = UNIT_COLORS[ci]!;
        const boss = BOSSES[ci]!;
        const bossDone = game.bossDone[ci] ?? false;
        const chapterDone = LEVELS.slice(chapter.from - 1, chapter.to).filter((l) => dayMap.get(l.level)?.done).length;
        const chapterTotal = chapter.to - chapter.from + 1;
        const bossUnlocked = chapterDone >= chapterTotal;
        return (
          <section key={chapter.id} aria-label={`Bab ${chapter.id}: ${chapter.title}, level ${chapter.from} sampai ${chapter.to}`}>
            {/* Tantangan akhir bab (di atas level tertinggi bab ini) */}
            <div className="relative flex justify-center py-2">
              <span aria-hidden="true" className="absolute top-0 bottom-0 left-1/2 w-2 -translate-x-1/2 rounded-full bg-[var(--surface-2)]" />
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  id={`boss-node-${chapter.id}`}
                  onClick={() => setSelectedBoss(ci)}
                  aria-label={`${boss.title}${bossDone ? ", selesai" : bossUnlocked ? ", terbuka" : ", terkunci"}`}
                  className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full border-b-[6px] text-white"
                  style={
                    bossDone
                      ? { background: "#ffc800", borderColor: "#e6a800" }
                      : bossUnlocked
                        ? { background: "#c77400", borderColor: "#9a5a00" }
                        : { background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--dim)" }
                  }
                >
                  {bossDone ? (
                    <Check className="h-10 w-10" strokeWidth={3.5} aria-hidden="true" />
                  ) : (
                    <Crown className="h-10 w-10" aria-hidden="true" />
                  )}
                </button>
                <span className={`mt-1 max-w-[230px] text-center text-[13px] leading-tight font-extrabold ${bossUnlocked || bossDone ? "text-[var(--text)]" : "text-[var(--dim)]"}`}>
                  Tantangan Bab {chapter.id}
                </span>
              </div>
            </div>

            {/* Level bab ini, tertinggi di atas */}
            <ol>
              {LEVELS.slice(chapter.from - 1, chapter.to)
                .slice()
                .reverse()
                .map((def) => {
                  const rec = dayMap.get(def.level);
                  const done = rec?.done ?? false;
                  const isNext = def.level === nextDay;
                  const locked = !done && !isNext && (nextDay === null || def.level > nextDay);
                  const offset = OFFSETS[(def.level - 1) % OFFSETS.length]!;
                  return (
                    <li key={def.level} className={`relative flex justify-center ${isNext ? "pt-10 pb-2" : "py-2"}`}>
                      <span aria-hidden="true" className="absolute top-0 bottom-0 left-1/2 w-2 -translate-x-1/2 rounded-full bg-[var(--surface-2)]" />
                      <div className="relative flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
                        {isNext && (
                          <span className="bubble-bob absolute -top-7 left-1/2 z-10 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-black tracking-widest whitespace-nowrap text-[var(--accent-text)] uppercase">
                            {doneCount === 0 ? "Mulai di sini" : "Kamu di sini"}
                          </span>
                        )}
                        <button
                          type="button"
                          id={`level-node-${def.level}`}
                          onClick={() => setSelected(def.level)}
                          aria-label={`Level ${def.level}: ${def.title}${done ? ", selesai" : isNext ? ", level berikutnya" : locked ? ", terkunci" : ""}. Ketuk untuk melihat isinya`}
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
                            def.level
                          )}
                        </button>
                        {isNext && (
                          <span className="mt-1 max-w-[148px] text-center text-sm leading-tight font-extrabold text-[var(--text)] min-[400px]:max-w-[170px]">
                            {def.level}. {def.title}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
            </ol>

            {/* Papan nama bab di kaki segmen */}
            <div
              className="mx-auto mt-2 mb-5 flex w-full max-w-md items-center gap-3 rounded-[18px] border-b-[6px] p-3.5 text-white"
              style={{ background: color.bg, borderColor: color.dark }}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/25">
                <ArrowUp className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-black tracking-widest text-white/85 uppercase">
                  Bab {chapter.id} · Level {chapter.from}–{chapter.to} · {chapterDone}/{chapterTotal} selesai
                  {currentChapter?.id === chapter.id ? " · kamu di bab ini" : ""}
                </span>
                <span className="font-display block text-[18px] leading-tight font-black">{chapter.title}</span>
              </span>
            </div>
          </section>
        );
      })}

      {/* Kaki gunung */}
      <div className="flex flex-col items-center pb-6 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)]">
          <Flag className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="font-display mt-2 text-lg font-black text-[var(--text)]">Di sinilah semuanya dimulai</p>
        <SpeechBubble character="raka" mood="senang" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu" className="mt-3 w-full max-w-sm text-left">
          Level 1 ada tepat di atas papan Bab 1. Semua pembicara handal pernah berdiri di titik ini — termasuk kita.
        </SpeechBubble>
      </div>

      {/* Detail level (ketuk lingkaran mana pun) */}
      {selectedDef && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 pb-safe sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={`Level ${selectedDef.level}: ${selectedDef.title}`}
          onClick={() => setSelected(null)}
        >
          <div
            className="pop-in max-h-[88dvh] w-full max-w-sm overflow-y-auto rounded-3xl border-2 border-[var(--border)] bg-[var(--surface)] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black tracking-widest text-[var(--dim)] uppercase">
                  Bab {chapterOfLevel(selectedDef.level).id} · {chapterOfLevel(selectedDef.level).title}
                </p>
                <h2 className="font-display mt-0.5 text-[22px] leading-tight font-black text-[var(--text)]">
                  Level {selectedDef.level}: {selectedDef.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup detail level"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm font-bold text-[var(--dim)]">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-4 w-4" aria-hidden="true" /> ±{selectedDef.minutes} menit
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedDef.kind}</span>
              {selectedDone && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--accent-text)]">Sudah selesai ✓</span>
                </>
              )}
            </p>
            <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={48} name="Bibo · Tujuan level ini" className="mt-3">
              {selectedDef.goal}
            </SpeechBubble>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={44} name="Bu Laras · Sesi latihannya" className="mt-2.5">
              {selectedDef.task}
            </SpeechBubble>
            {selectedLocked ? (
              <SpeechBubble character="raka" mood="grogi" pose="mendengar" avatarSize={44} className="mt-4">
                Level ini masih terkunci. Selesaikan Level {nextDay ?? selectedDef.level - 1} dulu ya — naik gunung satu langkah sekali jalan.
              </SpeechBubble>
            ) : (
              <button
                type="button"
                autoFocus
                onClick={() => {
                  setSelected(null);
                  onStartLevel(selectedDef.level);
                }}
                className="btn-3d mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 text-base font-black tracking-wide text-white uppercase"
              >
                <Play className="h-5 w-5 fill-white" aria-hidden="true" /> {selectedDone ? "Ulangi Level Ini" : "Mulai Level Ini"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Detail tantangan bab */}
      {selectedBoss !== null && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 pb-safe sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={BOSSES[selectedBoss]!.title}
          onClick={() => setSelectedBoss(null)}
        >
          <div
            className="pop-in w-full max-w-sm rounded-3xl border-2 border-[var(--border)] bg-[var(--surface)] p-5 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-b-[6px] border-[#e6a800] bg-[#ffc800] text-white">
              <Crown className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2 className="font-display mt-2 text-2xl leading-tight font-black text-[var(--text)]">{BOSSES[selectedBoss]!.title}</h2>
            <SpeechBubble character="tini" mood="semangat" pose="tepuk" avatarSize={48} name="Tini · Penontonmu" className="mt-3 text-left">
              {BOSSES[selectedBoss]!.challenge}
            </SpeechBubble>
            {(() => {
              const chapter = CHAPTERS[selectedBoss]!;
              const doneInChapter = LEVELS.slice(chapter.from - 1, chapter.to).filter((l) => dayMap.get(l.level)?.done).length;
              const total = chapter.to - chapter.from + 1;
              const unlocked = doneInChapter >= total;
              const done = game.bossDone[selectedBoss] ?? false;
              if (done) {
                return (
                  <SpeechBubble character="bibo" mood="bangga" pose="tepuk" avatarSize={44} name="Bibo" className="mt-4 text-left">
                    Tantangan ini sudah kamu taklukkan ✓
                  </SpeechBubble>
                );
              }
              if (!unlocked) {
                return (
                  <SpeechBubble character="raka" mood="grogi" pose="mendengar" avatarSize={44} name="Raka" className="mt-4 text-left">
                    Terbuka setelah {total} level Bab {chapter.id} selesai ({doneInChapter}/{total} sekarang). Kita selesaikan levelnya dulu, ya.
                  </SpeechBubble>
                );
              }
              return (
                <button
                  type="button"
                  autoFocus
                  onClick={() => {
                    const boss = BOSSES[selectedBoss]!;
                    setSelectedBoss(null);
                    go("latihan", { studioTopic: boss.topic, studioTarget: boss.minSeconds });
                  }}
                  className="btn-3d mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[#e6a800] bg-[#ffc800] px-5 py-3 text-base font-black tracking-wide text-[#7a5200] uppercase"
                >
                  <Crown className="h-5 w-5" aria-hidden="true" /> Mulai Tantangan
                </button>
              );
            })()}
            <button type="button" onClick={() => setSelectedBoss(null)} className="mt-2 w-full rounded-full px-6 py-2.5 font-bold text-[var(--dim)]">
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
