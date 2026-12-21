// Menu BELAJAR — satu alur yang jelas, tidak berantakan:
// 1) sapaan singkat Bibo, 2) kartu LANJUT yang menempel di atas
// (selalu terlihat), 3) PETA GUNUNG 100 level yang naik DARI BAWAH
// KE ATAS: Level 1 di kaki gunung, Level 100 di puncak. Layar
// otomatis bergeser ke levelmu saat ini. Ketuk lingkaran mana pun
// untuk melihat isi levelnya sebelum mulai.
import { useEffect, useMemo, useState } from "react";
import {
ArrowUp,
Check,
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
import { StartFlow, levelSteps, readResume } from "./Level";
import { DailyTargetBar } from "./DailyTarget";
import { useLiveDaily } from "./daily";
import { CharacterAvatar, QoriAvatar, SakaAvatar, SpeechBubble } from "./game-ui";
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
  onStartLevel: (day: number, step?: number) => void;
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
  // SATU PINTU: tombol utama selalu membawa ke langkah berikutnya yang
  // tepat — termasuk langkah yang belum selesai di tengah level.
  // Menu lain tetap ada di bawah, tapi tidak bersaing dengan tombol ini.
  const resume = readResume();
  const doorDay = resume?.day ?? nextDay;
  const currentChapter = doorDay !== null ? chapterOfLevel(doorDay) : null;

  // Beranda selalu terbuka dari atas, satu layar rapi seperti Belajar
  // Bahasa Inggris. Peta gunung ada di bawahnya; tombol "Ke levelmu"
  // menggeser ke node saat ini hanya bila diketuk.
  const scrollToCurrent = () => {
    const id = nextDay !== null ? `level-node-${nextDay}` : nextBossChapter !== null ? `boss-node-${nextBossChapter + 1}` : "puncak-gunung";
    document.getElementById(id)?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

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
      {/* Sapaan Bibo — pola Beranda keluarga (Qori/Saka): maskot besar + gelembung */}
      <div className="flex items-start gap-2">
        <div className="flex shrink-0 flex-col items-center">
          <CharacterAvatar character="bibo" mood="semangat" pose="bicara" size={72} decorative />
          <span className="text-[12px] font-black text-[var(--dim)]">Bibo</span>
        </div>
        <div className="relative min-w-0 flex-1 rounded-[20px] border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <span aria-hidden="true" className="absolute top-6 -left-[7px] h-3 w-3 rotate-45 border-b-2 border-l-2 border-[var(--border)] bg-[var(--surface)]" />
          <p className="font-display text-[18px] leading-tight font-extrabold text-[var(--text)]">Halo! Satu ketukan, kita berani bicara.</p>
          <p className="mt-0.5 text-[13.5px] leading-snug font-semibold text-[var(--dim)]">Satu langkah kecil hari ini. Grogi itu normal, kita latih pelan-pelan.</p>
        </div>
      </div>

      {/* Kartu utama berwarna bab: satu tombol besar, seperti Belajar Bahasa Inggris */}
      <section aria-label="Level berikutnya" className="mt-3">
        {doorDay !== null && currentChapter ? (() => {
          const color = UNIT_COLORS[currentChapter.id - 1]!;
          const def = levelDef(doorDay);
          return (
            <div className="relative overflow-hidden rounded-[24px] border-b-[6px] p-4 text-white" style={{ background: color.bg, borderColor: color.dark }}>
              <span aria-hidden="true" className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/15" />
              <div className="relative flex items-start justify-between gap-2">
                <span className="rounded-full bg-white/25 px-3 py-1 text-[11.5px] font-black tracking-wide uppercase">
                  Bab {currentChapter.id} · Level {doorDay}/100
                </span>
                <span className="flex shrink-0 flex-col items-center"><CharacterAvatar character="kamu" mood="semangat" pose="bicara" size={54} /><span className="text-[11px] font-black text-white">Kamu</span></span>
              </div>
              <h1 className="font-display relative mt-1 text-[25px] leading-[1.08] font-extrabold">{def.title}</h1>
              <p className="relative mt-1 text-[14px] leading-snug font-bold text-white/90">
                {resume
                  ? `Teruskan persis dari terakhir: langkah ${resume.step} dari ${levelSteps(doorDay).length} · ${levelSteps(doorDay)[resume.step - 1]}`
                  : `${currentChapter.title} · ±${def.minutes} menit · ${def.kind}`}
              </p>
              <div className="relative mt-3 flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-black/20" role="progressbar" aria-valuenow={doneCount} aria-valuemax={TOTAL_LEVELS} aria-label={`${doneCount} dari ${TOTAL_LEVELS} level selesai`}>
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
                <Play className="h-5 w-5 shrink-0" style={{ fill: color.dark }} aria-hidden="true" /> {resume ? `Lanjut Level ${doorDay} · ${levelSteps(doorDay)[resume.step - 1]}` : doneCount === 0 ? "Mulai Level 1" : `Lanjut Level ${doorDay}`}
              </button>
              {!assessed && doneCount === 0 && (
                <button type="button" onClick={() => setShowQuestions(true)} className="relative mt-1 w-full py-1 text-[13px] font-bold text-white underline">
                  Atau jawab 3 pertanyaan mudah dulu
                </button>
              )}
            </div>
          );
        })() : nextBossChapter !== null ? (
          <div className="relative overflow-hidden rounded-[24px] border-b-[6px] border-[#9a5a00] bg-[#c77400] p-4 text-white">
            <span aria-hidden="true" className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/15" />
            <span className="relative rounded-full bg-white/25 px-3 py-1 text-[11.5px] font-black tracking-wide uppercase">Bab {nextBossChapter + 1} selesai</span>
            <h1 className="font-display relative mt-2 text-[26px] leading-tight font-extrabold">{BOSSES[nextBossChapter]!.title}</h1>
            <p className="relative mt-1 text-[14px] leading-snug font-bold text-white/90">{BOSSES[nextBossChapter]!.challenge}</p>
            <button
              type="button"
              onClick={() => go("latihan", { studioTopic: BOSSES[nextBossChapter]!.topic, studioTarget: BOSSES[nextBossChapter]!.minSeconds })}
              className="btn-3d relative mt-3.5 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl border-black/20 bg-white px-5 py-3 text-[17px] font-extrabold tracking-wide text-[#9a5a00] uppercase"
            >
              <Crown className="h-5 w-5 shrink-0" aria-hidden="true" /> Mulai Tantangan
            </button>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-[24px] border-b-[6px] border-[#2b45b0] bg-[#3b5bdb] p-4 text-white">
            <h1 className="font-display text-[26px] leading-tight font-extrabold">Puncak tercapai — 100 level selesai!</h1>
            <p className="mt-1 text-[14px] font-bold text-white/90">Kamu public speaker handal sekarang. Jaga jam terbangmu hari ini.</p>
            <button type="button" onClick={() => go("latihan")} className="btn-3d mt-3.5 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl border-black/20 bg-white px-5 py-3 text-[17px] font-extrabold tracking-wide text-[#2b45b0] uppercase">
              <Play className="h-5 w-5 shrink-0 fill-[#2b45b0]" aria-hidden="true" /> Latihan Bebas
            </button>
          </div>
        )}
        <DailyTargetBar game={game} />
        {/* Pintu ke dua aplikasi keluarga */}
        <div className="mt-2 grid grid-cols-2 gap-2">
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
      </section>

      <div className="mt-5 flex items-center justify-between gap-2">
        <h2 className="font-display text-[19px] font-extrabold text-[var(--text)]">Gunung Belajar Public Speaking</h2>
        <button type="button" onClick={scrollToCurrent} className="btn-3d shrink-0 rounded-xl border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[13px] font-extrabold text-[var(--accent-text)]">
          Ke levelmu
        </button>
      </div>
      <p className="text-[13px] font-bold text-[var(--dim)]">Naik dari bawah (Level 1) ke puncak (Level 100) ↑</p>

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
                Jalur gurumu masih di Level {nextDay ?? selectedDef.level - 1} — naik gunung satu langkah sekali jalan itu yang tercepat. Tapi kalau kamu memang sudah bisa, level ini tidak dikunci darimu.
              </SpeechBubble>
            ) : null}
            {(
              <button
                type="button"
                autoFocus
                onClick={() => {
                  setSelected(null);
                  onStartLevel(selectedDef.level);
                }}
                className="btn-3d mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 text-base font-black tracking-wide text-white uppercase"
              >
                <Play className="h-5 w-5 fill-white" aria-hidden="true" /> {selectedDone ? "Ulangi Level Ini" : selectedLocked ? "Sudah Bisa? Coba Level Ini" : "Mulai Level Ini"}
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
