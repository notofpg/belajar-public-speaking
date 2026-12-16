import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen, Check, ChevronRight, Flag, Flame, Gem, Home, Lock, Mic, Play,
  Sparkles, Square, Trash2, Trophy, UserRound, Video, Volume2, VolumeX,
} from "lucide-react";
import { CHAPTERS, LEVELS, MATERIALS, RESOURCES, TOPIC_BANK, TOPIC_CATEGORIES, type PracticeTopic } from "./data";
import { AUDIENCE_NAMES, BiboAvatar, CAST, GuruAvatar, PersonAvatar, RakaAvatar, SintaAvatar, SpeechRow } from "./Avatar";
import { isInstalled, promptInstall } from "./pwa";
import {
  isSoundEnabled, playSound, setRecordingActive, setSoundEnabled,
  soundKindForElement,
} from "./sound";
import {
  askTeacher, detectProvider, loadKeys, maskKey, PROVIDER_LABEL,
  saveKeys, testKey, type SavedKey,
} from "./api";

type Tab = "belajar" | "materi" | "latihan" | "guru" | "profil";

interface Progress {
  doneLevels: number[];
  readMaterials: number[];
  xp: number;
  streak: number;
  lastDay: string;
  journal: { at: number; topic: string; seconds: number; rating: number; note: string }[];
  recentTopics: string[];
}

// Warna bab persis Space Belajar Public Speaking (UNIT_COLORS di game.ts Space):
// bg untuk node/banner, dark untuk border bawah 3D-nya. Warna di data.ts
// lebih terang, jadi tampilan memakai palet Space ini.
const CHAPTER_COLORS = [
  { bg: "#46a302", dark: "#357a01" },
  { bg: "#0f8fd0", dark: "#0b6fa3" },
  { bg: "#8b46c7", dark: "#6d33a0" },
  { bg: "#c77400", dark: "#9a5a00" },
  { bg: "#e0245e", dark: "#b81c4a" },
  { bg: "#0e9594", dark: "#0a7372" },
  { bg: "#3b5bdb", dark: "#2c46ad" },
  { bg: "#d9480f", dark: "#b03a0c" },
  { bg: "#5f3dc4", dark: "#4a2fa0" },
  { bg: "#b8860b", dark: "#8f6808" },
] as const;

// Kunci localStorage lama sengaja dipertahankan agar progres pengguna
// yang sudah tersimpan tidak hilang hanya karena nama aplikasi berubah.
const PROGRESS_KEY = "bicara-gunung-progress-v1";
const emptyProgress: Progress = { doneLevels: [], readMaterials: [], xp: 0, streak: 0, lastDay: "", journal: [], recentTopics: [] };

function loadProgress(): Progress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    return raw ? { ...emptyProgress, ...(JSON.parse(raw) as Progress) } : emptyProgress;
  } catch { return emptyProgress; }
}

export function App() {
  const [tab, setTab] = useState<Tab>("belajar");
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [openLevel, setOpenLevel] = useState<number | null>(null);
  const [openMaterial, setOpenMaterial] = useState<number | null>(null);
  const [keys, setKeys] = useState<SavedKey[]>(loadKeys);
  const [lockedMsg, setLockedMsg] = useState("");
  const [latihanTopic, setLatihanTopic] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(isSoundEnabled);

  // Suara ketuk untuk semua tombol: satu pendengar global, jenis bunyi
  // dari data-sound atau kelas tombol. Throttle di sound.ts mencegah
  // bunyi dobel saat ketuk cepat.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement).closest<HTMLElement>(
        "button, a.list-item, summary",
      );
      if (!el || (el as HTMLButtonElement).disabled) return;
      if (el.closest(".bottom-nav") && el.classList.contains("active")) return;
      const kind = soundKindForElement(el);
      if (kind) playSound(kind);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!lockedMsg) return;
    const t = window.setTimeout(() => setLockedMsg(""), 3500);
    return () => window.clearTimeout(t);
  }, [lockedMsg]);
  function keLevelku() {
    document.getElementById("node-aktif")?.scrollIntoView({ block: "center" });
  }

  useEffect(() => {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const currentLevel = useMemo(() => {
    const next = LEVELS.find((l) => !progress.doneLevels.includes(l.id));
    return next ? next.id : 100;
  }, [progress.doneLevels]);
  const current = LEVELS[currentLevel - 1]!;
  const chapter = CHAPTERS[current.chapter - 1]!;

  function completeLevel(id: number, note = "") {
    setLockedMsg("");
    const today = new Date().toLocaleDateString("en-CA");
    setProgress((p) => {
      if (p.doneLevels.includes(id)) return p;
      const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
      return {
        ...p,
        doneLevels: [...p.doneLevels, id],
        xp: p.xp + LEVELS[id - 1]!.xp,
        journal: note ? [{ at: Date.now(), topic: `Level ${id}: ${LEVELS[id - 1]!.title}`, seconds: LEVELS[id - 1]!.minutes * 60, rating: 0, note }, ...p.journal].slice(0, 50) : p.journal,
        streak: p.lastDay === today ? p.streak : p.lastDay === yesterday ? p.streak + 1 : 1,
        lastDay: today,
      };
    });
    setOpenLevel(null);
  }

  return (
    <div className="app">
      {/* HUD persis Space: tanpa brand, pill streak oranye + pill XP biru
          di kiri, hitungan level + tombol suara bulat di kanan. */}
      <header className="hud">
        <div className="hud-stats" aria-label="Ringkasan progresmu">
          <span className="hud-pill streak" aria-label={`${progress.streak} hari beruntun`}>
            <Flame size={20} fill="#ff9600" color="#ff9600" /> {progress.streak} hari
          </span>
          <span className="hud-pill xp" aria-label={`${progress.xp} XP`}>
            <Gem size={20} /> {progress.xp} XP
          </span>
        </div>
        <div className="hud-right">
          <span className="hud-levels" aria-label={`${progress.doneLevels.length} dari 100 level selesai`}>
            {progress.doneLevels.length}/100
          </span>
          <button
            type="button"
            data-sound="none"
            aria-pressed={soundOn}
            aria-label={soundOn ? "Suara tombol menyala. Ketuk untuk mematikan suara" : "Suara tombol mati. Ketuk untuk menyalakan suara"}
            title={soundOn ? "Matikan suara tombol" : "Nyalakan suara tombol"}
            className={soundOn ? "hud-sound on" : "hud-sound"}
            onClick={() => {
              setSoundEnabled(!soundOn);
              setSoundOn(!soundOn);
              if (!soundOn) playSound("correct");
            }}
          >
            {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
        </div>
      </header>

      <main className="main">
        {tab === "belajar" && (
          <section>
            {/* Kartu lanjut persis Space: putih, border abu, bar progres,
                gelembung Bibo, satu tombol hijau 52px selebar kartu. */}
            <div className="hero">
              <div className="hero-top">
                <p className="eyebrow hero-eyebrow">Bab {chapter.id} · {chapter.title}</p>
                <p className="hero-meta">±{current.minutes} menit · {progress.doneLevels.length}/100</p>
              </div>
              <div
                className="hero-progress"
                role="progressbar"
                aria-valuenow={progress.doneLevels.length}
                aria-valuemax={100}
                aria-label={`${progress.doneLevels.length} dari 100 level selesai`}
              >
                <div className="progress-fill" style={{ width: `${progress.doneLevels.length}%` }} />
              </div>
              <SpeechRow avatar={<BiboAvatar mood={progress.doneLevels.length === 0 ? "senang" : "semangat"} pose="bicara" size={48} />} name="Bibo">
                <strong className="hero-level">Level {currentLevel}: {current.title}</strong>
                <span className="hero-sub">
                  {progress.doneLevels.length === 0
                    ? "Halo! Kita naik Gunung Belajar Public Speaking pelan-pelan dari bawah. Ketuk tombol hijau, kita mulai bareng."
                    : "Ketuk tombol hijau, kita naik satu langkah bareng."}
                </span>
              </SpeechRow>
              <button className="big-btn hero-btn" onClick={() => { setLockedMsg(""); setOpenLevel(currentLevel); }}>
                <Play size={20} fill="currentColor" /> {progress.doneLevels.length === 0 ? "Mulai Level 1" : `Lanjut Level ${currentLevel}`}
              </button>
            </div>
            <div className="map-head">
              <h2>Peta Gunung Belajar Public Speaking</h2>
              <p className="hint map-note">Naik dari bawah (Level 1) ke puncak (Level 100) ↑</p>
              <button className="ghost-btn slim-btn" onClick={keLevelku}>Ke levelku</button>
            </div>
            {/* Puncak di paling atas, persis Space. */}
            <div className="peak">
              <span className="peak-node"><Trophy size={32} /></span>
              <p className="peak-title">Puncak: Public Speaker Handal</p>
              <SpeechRow avatar={<SintaAvatar mood="bangga" pose="tepuk" size={48} />} name="Sinta · Di puncak">
                Di sinilah kamu akan berdiri nanti. Naiknya satu level sekali jalan, ya.
              </SpeechRow>
            </div>
            {/* Peta digambar dari puncak (atas) ke kaki gunung (bawah):
                level 1 di paling bawah, level 100 di paling atas. Papan
                nama bab ada di kaki segmennya seperti Space, jadi urutan
                naiknya: papan bab → level-level → bab berikutnya. */}
            {[...CHAPTERS].reverse().map((ch) => {
              const color = CHAPTER_COLORS[ch.id - 1]!;
              const chapterLevels = LEVELS.filter((l) => l.chapter === ch.id);
              const chapterDone = chapterLevels.filter((l) => progress.doneLevels.includes(l.id)).length;
              return (
              <div key={ch.id} className="chapter">
                <div className="path">
                  {[...chapterLevels].reverse().map((l) => {
                    const done = progress.doneLevels.includes(l.id);
                    const isCurrent = l.id === currentLevel;
                    const locked = l.id > currentLevel;
                    const offset = [0, -38, -56, -38, 0, 38, 56, 38][(l.id - 1) % 8];
                    return (
                      <button
                        key={l.id}
                        id={isCurrent ? "node-aktif" : undefined}
                        className={`node ${done ? "done" : ""} ${isCurrent ? "current" : ""} ${locked ? "locked" : ""}`}
                        style={{
                          transform: `translateX(${offset}px)`,
                          background: done ? "#ffc800" : isCurrent ? color.bg : undefined,
                          borderBottomColor: done ? "#e6a800" : isCurrent ? color.dark : undefined,
                        }}
                        onClick={() => locked ? setLockedMsg(`Selesaikan Level ${currentLevel} dulu ya, baru Level ${l.id} terbuka.`) : (setLockedMsg(""), setOpenLevel(l.id))}
                        aria-label={`Level ${l.id}: ${l.title}${done ? ", selesai" : isCurrent ? ", level berikutnya" : locked ? ", terkunci" : ""}`}
                      >
                        {done ? <Check size={36} strokeWidth={3.5} /> : locked ? <Lock size={28} /> : l.id}
                        {isCurrent && <span className="here">{progress.doneLevels.length === 0 ? "Mulai di sini" : "Kamu di sini"}</span>}
                        {isCurrent && <small>{l.id}. {l.title}</small>}
                      </button>
                    );
                  })}
                </div>
                <div className="chapter-head" style={{ background: color.bg, borderBottomColor: color.dark }}>
                  {[
                    <BiboAvatar key="b" mood="semangat" pose="bicara" size={44} />,
                    <GuruAvatar key="g" mood="senang" pose="bicara" size={44} />,
                    <RakaAvatar key="n" mood="semangat" pose="bicara" size={44} />,
                    <SintaAvatar key="r" mood="bangga" pose="tepuk" size={44} />,
                  ][(ch.id - 1) % 4]}
                  <div className="chapter-head-text">
                    <span className="chapter-meta">
                      Bab {ch.id} · Level {chapterLevels[0]!.id}–{chapterLevels[chapterLevels.length - 1]!.id} · {chapterDone}/{chapterLevels.length} selesai
                      {chapter.id === ch.id ? " · kamu di bab ini" : ""}
                    </span>
                    <strong>{ch.title}</strong>
                    <span>{ch.goal}</span>
                  </div>
                </div>
              </div>
              );
            })}
            {/* Kaki gunung di paling bawah, persis Space. */}
            <div className="foot">
              <span className="foot-node"><Flag size={28} /></span>
              <p className="peak-title">Di sinilah semuanya dimulai</p>
              <SpeechRow avatar={<RakaAvatar mood="senang" pose="bicara" size={48} />} name="Raka · Teman latihanmu">
                Level 1 ada tepat di atas papan Bab 1. Semua pembicara handal pernah berdiri di titik ini — termasuk kita.
              </SpeechRow>
            </div>
          </section>
        )}

        {tab === "materi" && (
          <Materi
            read={progress.readMaterials}
            open={openMaterial}
            setOpen={setOpenMaterial}
            onRead={(id) => setProgress((p) => p.readMaterials.includes(id) ? p : { ...p, readMaterials: [...p.readMaterials, id], xp: p.xp + 5 })}
          />
        )}
        {tab === "latihan" && (
          <Latihan key={latihanTopic ?? "bebas"} initialTopic={latihanTopic ?? undefined} recentTopics={progress.recentTopics ?? []} onTopicUsed={(t) => setProgress((p) => ({ ...p, recentTopics: [t, ...(p.recentTopics ?? []).filter((x) => x !== t)].slice(0, 12) }))} onSave={(entry) => setProgress((p) => ({ ...p, journal: [entry, ...p.journal].slice(0, 50), xp: p.xp + 10 }))} journal={progress.journal} />
        )}
        {tab === "guru" && (
          <GuruAI keys={keys} setKeys={setKeys} level={currentLevel} chapterTitle={chapter.title} done={progress.doneLevels.length} xp={progress.xp} />
        )}
        {tab === "profil" && (
          <Profil progress={progress} keys={keys} soundOn={soundOn} onSoundChange={(on) => { setSoundEnabled(on); setSoundOn(on); if (on) playSound("correct"); }} onReset={() => { setProgress(emptyProgress); }} />
        )}
      </main>

      {openLevel !== null && (
        <LevelSheet
          id={openLevel}
          done={progress.doneLevels.includes(openLevel)}
          onClose={() => setOpenLevel(null)}
          onComplete={(note) => completeLevel(openLevel, note)}
          goLatihan={() => { setLatihanTopic(`Misi Level ${openLevel}: ${LEVELS[openLevel - 1]!.title}`); setOpenLevel(null); setTab("latihan"); }}
        />
      )}

      {lockedMsg && tab === "belajar" && (
        <div className="toast" role="status">
          <BiboAvatar mood="grogi" pose="bicara" size={44} />
          <span>{lockedMsg}</span>
        </div>
      )}
      <nav className="bottom-nav" aria-label="Navigasi utama Belajar Public Speaking">
        {([
          ["belajar", Home, "Belajar"],
          ["materi", BookOpen, "Materi"],
          ["latihan", Mic, "Latihan"],
          ["guru", Sparkles, "Guru AI"],
          ["profil", UserRound, "Profil"],
        ] as const).map(([id, Icon, label]) => (
          <button
            key={id}
            className={tab === id ? "active" : ""}
            aria-current={tab === id ? "page" : undefined}
            onClick={() => { setTab(id); window.scrollTo(0, 0); }}
          >
            <span className="nav-icon"><Icon size={22} /></span><span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function LevelSheet({ id, done, onClose, onComplete, goLatihan }: {
  id: number; done: boolean; onClose: () => void; onComplete: (note: string) => void; goLatihan: () => void;
}) {
  const level = LEVELS[id - 1]!;
  const ch = CHAPTERS[level.chapter - 1]!;
  const [step, setStep] = useState(0);
  const [practiced, setPracticed] = useState(done);
  const [note, setNote] = useState("");
  const [celebrate, setCelebrate] = useState(false);
  const total = level.steps.length + 2; // intro + semua langkah + layar selesai
  const last = step === total - 1;
  return (
    <div className="lesson" role="dialog" aria-label={`Level ${level.id}: ${level.title}`}>
      <div className="lesson-top">
        <button className="icon-btn lesson-x" onClick={onClose} aria-label="Tutup pelajaran">✕</button>
        <div className="progress-track" aria-label={`Langkah ${step + 1} dari ${total}`}>
          <div className="progress-fill" style={{ width: `${((step + 1) / total) * 100}%` }} />
        </div>
        <span className="hint">{step + 1}/{total}</span>
      </div>
      <div className="lesson-body">
        {step === 0 && (
          <>
            <div className="mascot-wrap"><BiboAvatar mood="semangat" size={76} /></div>
            <p className="eyebrow">Level {level.id} · Bab {ch.id}</p>
            <h1>{level.title}</h1>
            <SpeechRow avatar={<GuruAvatar mood="senang" pose="bicara" size={48} />} name="Bu Laras">
              {level.mission}
            </SpeechRow>
            <p className="hint">Sekitar {level.minutes} menit · +{level.xp} XP</p>
          </>
        )}
        {step > 0 && !last && (
          <>
            <p className="eyebrow">Langkah {step} dari {level.steps.length}</p>
            <SpeechRow
              avatar={
                step === 1 ? <GuruAvatar mood="senang" pose="bicara" size={52} />
                : step === 2 ? <RakaAvatar mood="semangat" pose="bicara" size={52} />
                : step === 4 ? <SintaAvatar mood="bangga" pose="tepuk" size={52} />
                : <BiboAvatar mood="semangat" pose="bicara" size={52} />
              }
              name={step === 1 ? "Bu Laras · tekniknya" : step === 2 ? "Raka · contoh bicara" : step === 4 ? "Sinta · tanda berhasil" : "Bibo · giliranmu"}
              me={step === 2}
            >
              <span className="lesson-step-text">{level.steps[step - 1]}</span>
            </SpeechRow>
            {step === level.steps.length && (
              <button className="ghost-btn" onClick={goLatihan}><Mic size={18} /> Rekam di menu Latihan</button>
            )}
          </>
        )}
        {last && (
          <>
            <div className="mascot-wrap">
              <BiboAvatar mood={celebrate ? "bangga" : practiced ? "semangat" : "grogi"} pose={celebrate ? "tepuk" : "diam"} size={76} />
              {celebrate && <SintaAvatar mood="bangga" pose="tepuk" size={56} />}
            </div>
            <h1>{celebrate ? `Level ${level.id} selesai! +${level.xp} XP` : "Hampir sampai!"}</h1>
            <SpeechRow avatar={<GuruAvatar mood={celebrate ? "bangga" : "semangat"} pose="bicara" size={48} />} name="Bu Laras">
              {celebrate
                ? "Kerja bagus! Suaramu makin berani. Satu level lagi terlewati menuju puncak."
                : practiced
                  ? "Bagus, kamu sudah bicara keras. Centang di bawah, lalu kita rayakan."
                  : "Grogi itu wajar. Tarik napas, lalu bicara keras sekali saja — Bibo menemanimu."}
            </SpeechRow>
            <label className="check-row">
              <input type="checkbox" checked={practiced} onChange={(e) => { setPracticed(e.target.checked); playSound(e.target.checked ? "correct" : "choice"); }} />
              Saya sudah latihan bicara keras
            </label>
            <input className="text-input" value={note} onChange={(e) => setNote(e.target.value)}
              placeholder="1 hal bagus, 1 hal diperbaiki…" />
          </>
        )}
      </div>
      <div className="lesson-foot">
        {step > 0 && <button className="ghost-btn" data-sound="back" onClick={() => setStep(step - 1)}>Kembali</button>}
        {!last ? (
          <button className="big-btn hero-btn" onClick={() => setStep(step + 1)}>
            {step === 0 ? "MULAI LATIHAN" : "LANJUT"}
          </button>
        ) : (
          celebrate ? (
            <button className="big-btn hero-btn" data-sound="correct" onClick={() => onComplete(note)}>KEMBALI KE PETA</button>
          ) : (
            <button className="big-btn hero-btn" data-sound="complete" onClick={() => setCelebrate(true)} disabled={done || !practiced}>
              {done ? "SUDAH SELESAI ✓" : "SELESAI, NAIK LEVEL"}
            </button>
          )
        )}
      </div>
    </div>
  );
}

function Materi({ read, open, setOpen, onRead }: {
  read: number[]; open: number | null; setOpen: (id: number | null) => void; onRead: (id: number) => void;
}) {
  const stages = [...new Set(MATERIALS.map((m) => m.stage))];
  const material = open !== null ? MATERIALS.find((m) => m.id === open) ?? null : null;
  const ordered = [...MATERIALS].sort((a, b) => a.stage - b.stage || a.id - b.id);
  const nextMaterial = material ? ordered[ordered.findIndex((m) => m.id === material.id) + 1] : undefined;
  const listScroll = useRef(0);
  useEffect(() => {
    if (!material && listScroll.current > 0) window.scrollTo(0, listScroll.current);
  }, [material]);
  if (material) {
    return (
      <section className="card">
        <p className="eyebrow">Tahap {material.stage}: {material.stageTitle} · Materi {material.id}/{MATERIALS.length}</p>
        <h1>{material.title}</h1>
        <SpeechRow avatar={<GuruAvatar mood="senang" pose="bicara" size={52} />} name="Bu Laras">
          {material.body[0]}
        </SpeechRow>
        {material.body.slice(1).map((p) => <p key={p}>{p}</p>)}
        <SpeechRow avatar={<RakaAvatar mood="semangat" pose="bicara" size={48} />} name="Raka · contoh bicara" me>
          {material.contoh}
        </SpeechRow>
        <SpeechRow avatar={<GuruAvatar mood="semangat" pose="bicara" size={48} />} name="Bu Laras · praktik hari ini">
          {material.practice}
        </SpeechRow>
        <button className="big-btn" data-sound="correct" onClick={() => { onRead(material.id); setOpen(null); }}>
          {read.includes(material.id) ? "Sudah dibaca ✓ Kembali" : "Selesai membaca (+5 XP)"}
        </button>
        {nextMaterial && (
          <button className="ghost-btn" onClick={() => { onRead(material.id); setOpen(nextMaterial.id); window.scrollTo(0, 0); }}>
            Materi berikutnya: {nextMaterial.title}
          </button>
        )}
        <button className="ghost-btn" data-sound="back" onClick={() => setOpen(null)}>Kembali ke daftar materi</button>
      </section>
    );
  }
  return (
    <section>
      <div className="guru-head">
        <GuruAvatar mood="senang" pose="bicara" size={56} />
        <div>
          <h1>Materi Belajar Public Speaking</h1>
          <p className="hint guru-sub">Bu Laras menemanimu membaca, satu materi kecil setiap hari.</p>
        </div>
      </div>
      <p className="hint">{MATERIALS.length} materi dalam 11 tahap, dari fondasi berani sampai jadi pembicara handal. {read.length}/{MATERIALS.length} sudah dibaca.</p>
      {stages.map((stage) => (
        <div key={stage}>
          <h2 className="stage-title">
            {[
              <BiboAvatar key="b" mood="senang" pose="bicara" size={42} />,
              <GuruAvatar key="g" mood="senang" pose="bicara" size={42} />,
              <RakaAvatar key="n" mood="semangat" pose="bicara" size={42} />,
              <SintaAvatar key="r" mood="bangga" pose="tepuk" size={42} />,
            ][(stage - 1) % 4]}
            <span>Tahap {stage}: {MATERIALS.find((m) => m.stage === stage)?.stageTitle}</span>
          </h2>
          {MATERIALS.filter((m) => m.stage === stage).map((m) => (
            <button key={m.id} className="list-item" onClick={() => { listScroll.current = window.scrollY; setOpen(m.id); window.scrollTo(0, 0); }}>
              <span className={read.includes(m.id) ? "dot done" : "dot"}>{read.includes(m.id) ? <Check size={16} /> : m.id}</span>
              <span className="grow">{m.title}</span>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>
      ))}
      <h2 className="stage-title">
        <SintaAvatar mood="bangga" pose="tepuk" size={42} />
        <span>Video &amp; bacaan pilihan</span>
      </h2>
      <SpeechRow avatar={<SintaAvatar mood="semangat" pose="bicara" size={48} />} name="Sinta">
        Tonton satu video saja, lalu tirukan satu tekniknya di sesi latihanmu hari ini.
      </SpeechRow>
      {RESOURCES.map((r) => (
        <a key={r.url} className="list-item" href={r.url} target="_blank" rel="noreferrer">
          <Video size={20} /><span className="grow">{r.title}</span><span className="hint">{r.kind}</span>
        </a>
      ))}
    </section>
  );
}

function formatDurasi(detik: number): string {
  if (detik < 60) return `${detik} detik`;
  const m = detik / 60;
  return `${Number.isInteger(m) ? m : m.toFixed(1).replace(".", ",")} menit`;
}

function Latihan({ onSave, journal, initialTopic, recentTopics, onTopicUsed }: {
  onSave: (e: Progress["journal"][number]) => void;
  journal: Progress["journal"];
  initialTopic?: string;
  recentTopics: string[];
  onTopicUsed: (topik: string) => void;
}) {
  const [kategori, setKategori] = useState("Semua");
  const [topicObj, setTopicObj] = useState<PracticeTopic | null>(() =>
    initialTopic ? null : TOPIC_BANK.find((t) => !recentTopics.includes(t.topik)) ?? TOPIC_BANK[0]!);
  const [missionTopic, setMissionTopic] = useState<string | null>(initialTopic ?? null);
  const topic = missionTopic ?? topicObj?.topik ?? TOPIC_BANK[0]!.topik;
  const targetDetik = topicObj?.targetDetik ?? 60;
  const [siap, setSiap] = useState<boolean[]>([false, false, false]);
  function gantiTopik(kat: string) {
    const pool = TOPIC_BANK.filter((t) => kat === "Semua" || t.kategori === kat);
    const segar = pool.filter((t) => t.topik !== topic && !recentTopics.includes(t.topik));
    const pilihan = segar.length > 0 ? segar : pool.filter((t) => t.topik !== topic);
    const next = pilihan[Math.floor(Math.random() * pilihan.length)] ?? pool[0]!;
    setMissionTopic(null);
    setTopicObj(next);
    setSiap([false, false, false]);
    onTopicUsed(next.topik);
  }
  const reviewTopic = journal.length >= 3
    ? [...journal].reverse().find((j) => j.topic !== topic && !recentTopics.includes(j.topic))
    : undefined;
  const [seconds, setSeconds] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isVideo, setIsVideo] = useState(false);
  const [timerOnly, setTimerOnly] = useState(false);
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recogRef = useRef<{ stop: () => void } | null>(null);
  const savedRef = useRef(false);
  const [transcript, setTranscript] = useState("");
  const [rating, setRating] = useState(3);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<number | null>(null);

  const fillers = useMemo(() => {
    const words = transcript.toLowerCase().split(/\s+/).filter(Boolean);
    const fillerWords = ["eh", "emm", "anu"];
    return words.filter((w) => fillerWords.includes(w)).length;
  }, [transcript]);

  async function start(video: boolean) {
    savedRef.current = false;
    setError(""); setTranscript(""); setSeconds(0); setIsVideo(video);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia(video ? { audio: true, video: true } : { audio: true });
      const rec = new MediaRecorder(stream);
      chunks.current = [];
      rec.ondataavailable = (e) => chunks.current.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setAudioUrl(URL.createObjectURL(new Blob(chunks.current, { type: rec.mimeType })));
      };
      recorder.current = rec;
      streamRef.current = stream;
      rec.start();
      setRecording(true);
      timer.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
      const SR = (window as unknown as { SpeechRecognition?: new () => {
        lang: string; continuous: boolean; interimResults: boolean;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        start: () => void; stop: () => void;
      }; webkitSpeechRecognition?: unknown }).SpeechRecognition
        ?? (window as unknown as { webkitSpeechRecognition?: new () => {
          lang: string; continuous: boolean; interimResults: boolean;
          onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
          start: () => void; stop: () => void;
        } }).webkitSpeechRecognition;
      if (SR) {
        const recog = new SR();
        recog.lang = "id-ID"; recog.continuous = true; recog.interimResults = true;
        recog.onresult = (e) => {
          let text = "";
          for (let i = 0; i < e.results.length; i++) text += e.results[i]![0]!.transcript + " ";
          setTranscript(text.trim());
        };
        recogRef.current = recog;
        try { recog.start(); } catch { /* transkrip opsional */ }
      }
    } catch {
      setError("Kamera/mikrofon tidak bisa diakses. Izinkan aksesnya di browser, dan pastikan Belajar Public Speaking dibuka lewat HTTPS. Kamu tetap bisa latihan tanpa rekaman memakai timer di bawah.");
    }
  }

  function stop() {
    recogRef.current?.stop();
    recogRef.current = null;
    if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (previewRef.current) previewRef.current.srcObject = null;
    setRecording(false);
    setTimerOnly(false);
    if (timer.current) window.clearInterval(timer.current);
  }
  function startTimerOnly() {
    savedRef.current = false;
    setError(""); setSeconds(0); setTimerOnly(true); setRecording(true);
    timer.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
  }
  useEffect(() => {
    setRecordingActive(recording);
    return () => setRecordingActive(false);
  }, [recording]);
  useEffect(() => {
    if (recording && isVideo && previewRef.current && streamRef.current) {
      previewRef.current.srcObject = streamRef.current;
    }
  }, [recording, isVideo]);
  // Pindah menu saat merekam: mikrofon/kamera WAJIB mati.
  useEffect(() => () => {
    recogRef.current?.stop();
    if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    if (timer.current) window.clearInterval(timer.current);
  }, []);

  return (
    <section>
      <div className="guru-head">
        <SintaAvatar mood="semangat" pose="bicara" size={56} />
        <div>
          <h1>Sesi Latihan</h1>
          <p className="hint guru-sub">Sinta menyemangatimu: satu sesi jelas, tanpa ribet.</p>
        </div>
      </div>
      <p className="hint">Pilih kategori, ambil topik, bicara keras, rekam, dengarkan, nilai dirimu. {TOPIC_BANK.length} topik dalam {TOPIC_CATEGORIES.length} kategori, berganti-ganti.</p>
      <div className="chip-row" role="tablist" aria-label="Kategori topik latihan">
        {["Semua", ...TOPIC_CATEGORIES].map((k) => (
          <button key={k} role="tab" aria-selected={kategori === k} className={kategori === k ? "chip active" : "chip"}
            onClick={() => { setKategori(k); gantiTopik(k); }}>{k}</button>
        ))}
      </div>
      <div className="card">
        <p className="eyebrow">{missionTopic ? "Misi levelmu" : `Topik · ${topicObj?.kategori ?? ""}`} · target ±{formatDurasi(targetDetik)}</p>
        <h2>{topic}</h2>
        <button className="ghost-btn" onClick={() => gantiTopik(kategori)}>
          🎲 Ganti topik
        </button>
        {reviewTopic && (
          <button className="ghost-btn" onClick={() => { setMissionTopic(reviewTopic.topic); setTopicObj(null); setSiap([false, false, false]); onTopicUsed(reviewTopic.topic); }}>
            🔁 Review topik lama: {reviewTopic.topic}
          </button>
        )}
        {topicObj && (
          <div className="practice-box">
            <strong>Panduan isi bicara</strong>
            <ol className="panduan">
              {topicObj.panduan.map((p) => <li key={p}>{p}</li>)}
            </ol>
          </div>
        )}
        <SpeechRow avatar={<GuruAvatar mood="senang" pose="bicara" size={44} />} name="Bu Laras">
          Raka juga pemalu, tapi dia berani mencoba. Coba mulai begini, lalu lanjutkan dengan kalimatmu sendiri:
        </SpeechRow>
        <SpeechRow avatar={<RakaAvatar mood="semangat" pose="bicara" size={48} />} name="Raka · contoh pembuka" me>
          {topicObj ? topicObj.pembuka : `“Halo semuanya, hari ini saya mau bercerita tentang ${topic.charAt(0).toLowerCase() + topic.slice(1)}.”`}
        </SpeechRow>
        <div className="practice-box">
          <strong>Sebelum bicara, cek 3 hal ini</strong>
          {["Napas pelan 4 hitungan, bahu turun", "Berdiri tegak santai, tangan terlihat", "Ingat kalimat pembukamu"].map((label, i) => (
            <label key={label} className="check-row">
              <input type="checkbox" checked={siap[i]!} onChange={(e) => setSiap(siap.map((v, j) => j === i ? e.target.checked : v))} />
              {label}
            </label>
          ))}
        </div>
        <div className="audience" aria-label="Simulasi penonton">
          {[0, 1, 2, 3, 4].map((v) => (
            <figure key={v}>
              <PersonAvatar
                variant={v}
                mood={recording ? "senang" : audioUrl ? "bangga" : "senang"}
                pose={recording ? "mendengar" : audioUrl ? "tepuk" : "diam"}
                size={48}
              />
              <figcaption>{AUDIENCE_NAMES[v]}</figcaption>
            </figure>
          ))}
        </div>
        <p className="hint center">
          {recording
            ? "Penonton mendengarkanmu. Tatap mereka bergantian, bicara pelan dan jelas."
            : audioUrl
              ? "Penonton tersenyum. Dengarkan rekamanmu sekali, lalu nilai dirimu di bawah."
              : "Bayangkan lima penonton ini duduk di depanmu, ramah dan menunggu ceritamu."}
        </p>
        <div className="timer">{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</div>
        <div className="target-track" aria-label={`Target bicara ${formatDurasi(targetDetik)}`}>
          <div className="target-fill" style={{ width: `${Math.min(100, (seconds / targetDetik) * 100)}%` }} />
        </div>
        <p className="hint center">{seconds >= targetDetik ? "🎉 Target durasi tercapai! Boleh berhenti, atau lanjutkan sedikit lagi." : `Target bicara ±${formatDurasi(targetDetik)} — tidak harus persis, yang penting berani sampai akhir.`}</p>
        {!recording ? (
          <div className="row">
            <button className="big-btn grow" data-sound="none" onClick={() => start(false)}><Mic size={20} /> Rekam suara</button>
            <button className="ghost-btn grow" data-sound="none" onClick={() => start(true)}><Video size={20} /> Rekam video</button>
          </div>
        ) : null}
        {!recording ? (
          <button className="ghost-btn" data-sound="tap" onClick={startTimerOnly}>Latihan tanpa rekaman (timer saja)</button>
        ) : (
          <button className="big-btn danger" data-sound="none" onClick={stop}><Square size={20} /> Berhenti{timerOnly ? " timer" : ""}</button>
        )}
        {error && <p className="error">{error}</p>}
        {recording && isVideo && <video ref={previewRef} autoPlay muted playsInline className="player" />}
        {audioUrl && (isVideo
          ? <video controls src={audioUrl} className="player" />
          : <audio controls src={audioUrl} className="player" />)}
        <p className="hint">Rekaman hanya ada di perangkat ini dan tidak disimpan permanen. Transkrip otomatis memakai layanan browser; di Chrome, suara dikirim ke Google untuk diubah jadi teks.</p>
        {transcript && (
          <div className="practice-box">
            <strong>Transkrip (otomatis, bisa tidak sempurna)</strong>
            <p>{transcript}</p>
            <p className="hint">Kata pengisi terdeteksi: {fillers}. Makin sedikit makin bagus.</p>
          </div>
        )}
        <p><strong>Nilai dirimu:</strong> {["", "1 = masih grogi banget", "2 = grogi tapi jalan", "3 = lumayan", "4 = cukup lancar", "5 = lancar"][rating]}</p>
        <div className="row">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} className={rating === n ? "chip active" : "chip"} data-sound={n <= 2 ? "retry" : n === 3 ? "choice" : "correct"} onClick={() => setRating(n)}>{n}</button>
          ))}
        </div>
        <SpeechRow
          avatar={<BiboAvatar mood={recording ? "semangat" : rating <= 2 ? "grogi" : rating === 3 ? "senang" : "bangga"} pose={recording ? "bicara" : rating >= 4 ? "tepuk" : "mendengar"} size={48} />}
          name="Bibo"
        >
          {recording
            ? "Terus bicara, kamu bisa! Satu kalimat lagi."
            : rating <= 2
              ? "Masih grogi tidak apa-apa. Semua pembicara handal mulai dari sini — ulangi sekali lagi, lebih pelan."
              : rating === 3
                ? "Lumayan! Suaramu sudah keluar. Besok kita buat lebih lancar lagi."
                : "Bangga! Kamu bicara dengan berani. Simpan sesi ini dan rayakan kemajuanmu."}
        </SpeechRow>
        <button
          className="big-btn"
          data-sound="correct"
          disabled={recording || seconds < 5}
          onClick={() => { if (savedRef.current || seconds < 5) return; savedRef.current = true; onSave({ at: Date.now(), topic, seconds, rating, note: transcript.slice(0, 200) }); setSeconds(0); setTranscript(""); if (audioUrl) URL.revokeObjectURL(audioUrl); setAudioUrl(null); }}
        >
          {seconds < 5 ? "Latihan dulu minimal 5 detik" : "Simpan sesi latihan (+10 XP)"}
        </button>
      </div>
      <h2 className="stage-title">Jurnal latihan</h2>
      {journal.length === 0 && (
        <SpeechRow avatar={<BiboAvatar mood="senang" pose="bicara" size={44} />} name="Bibo">
          Belum ada sesi tersimpan. Sesi pertamamu menunggu — lima detik saja sudah hebat.
        </SpeechRow>
      )}
      {journal.map((j) => (
        <div key={j.at} className="list-item">
          <span className="grow">{j.topic}<br /><small>{new Date(j.at).toLocaleString("id-ID")} · {j.seconds} detik · nilai {j.rating}/5{j.note ? ` · “${j.note}”` : ""}</small></span>
        </div>
      ))}
    </section>
  );
}

function GuruAI({ keys, setKeys, level, chapterTitle, done, xp }: {
  keys: SavedKey[]; setKeys: (k: SavedKey[]) => void;
  level: number; chapterTitle: string; done: number; xp: number;
}) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<{ role: "user" | "assistant"; text: string }[]>(() => {
    try {
      const saved = window.localStorage.getItem("bicara-guru-chat-v1");
      if (saved) return JSON.parse(saved) as { role: "user" | "assistant"; text: string }[];
    } catch { /* abaikan */ }
    return [{ role: "assistant", text: `Halo! Aku Guru AI Belajar Public Speaking. Kamu sekarang di Level ${level} (${chapterTitle}), ${done}/100 level selesai, ${xp} XP. Ceritakan latihan terakhirmu, atau minta aku beri latihan dan evaluasi. Kita naik gunung ini pelan-pelan, satu level setiap hari.` }];
  });
  useEffect(() => {
    window.localStorage.setItem("bicara-guru-chat-v1", JSON.stringify(chat.slice(-30)));
  }, [chat]);
  const detected = draft.trim() ? detectProvider(draft) : null;

  async function addKey() {
    setBusy(true); setStatus("Mendeteksi dan mengetes key…");
    try {
      const { provider } = await testKey(draft);
      const next = [...keys.filter((k) => k.key !== draft.trim()), { provider, key: draft.trim(), addedAt: Date.now() }];
      saveKeys(next); setKeys(next); setDraft("");
      playSound("correct");
      setStatus(`Berhasil! Key ${PROVIDER_LABEL[provider]} terdeteksi dan tersimpan di perangkat ini. Kamu bisa menambah key cadangan lain kapan saja.`);
    } catch (err) {
      playSound("retry");
      setStatus(err instanceof Error ? err.message : "Key gagal dites dan tidak disimpan.");
    } finally { setBusy(false); }
  }

  function removeKey(key: string) {
    const next = keys.filter((k) => k.key !== key);
    saveKeys(next); setKeys(next);
  }

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    const history = [...chat, { role: "user" as const, text }];
    setChat(history); setInput(""); setBusy(true);
    const system = `Kamu Guru AI Belajar Public Speaking, guru public speaking yang sabar untuk introvert yang grogi. Muridmu di Level ${level} dari 100 (bab: ${chapterTitle}), ${done} level selesai, ${xp} XP. Jawab dalam Bahasa Indonesia sederhana dan hangat. Selalu beri: 1) apresiasi spesifik, 2) satu koreksi terpenting saja, 3) satu latihan kecil konkret untuk hari ini. Jangan meremehkan, jangan terlalu panjang. Tetap di topik public speaking; jangan pernah meminta data pribadi, kesehatan, keuangan, kata sandi, atau API key.`;
    try {
      if (keys.length === 0) throw new Error("no-key");
      const { text: reply, provider } = await askTeacher(keys, system, history);
      setChat([...history, { role: "assistant", text: `${reply}\n\n— dijawab ${PROVIDER_LABEL[provider]}` }]);
    } catch (err) {
      const local = keys.length === 0
        ? `Aku dengar kamu. Di Level ${level}, fokus kita: ${chapterTitle.toLowerCase()}. Latihan kecil hari ini: bicara keras 2 menit tentang topik favoritmu, rekam di menu Latihan, lalu dengarkan sekali. Untuk evaluasi AI penuh, tempel API key kamu di Pengaturan Guru AI di bawah — cukup tempel, aku yang mendeteksi providernya.`
        : `Maaf, AI sedang tidak bisa dihubungi (${err instanceof Error ? err.message : "error"}). Sambil menunggu, latihan kecil hari ini: ulangi level ${level} sekali lagi dan rekam.`;
      setChat([...history, { role: "assistant", text: local }]);
    } finally { setBusy(false); }
  }

  return (
    <section>
      <div className="guru-head">
        <GuruAvatar mood={busy ? "berpikir" : "senang"} pose={busy ? "mendengar" : "bicara"} size={56} />
        <div>
          <h1>Guru AI</h1>
          <p className="hint guru-sub">Bu Laras, guru hangatmu — siap mendengar dan memberi latihan kecil.</p>
        </div>
      </div>
      <p className="hint">Isi chat dikirim ke provider AI dari API key kamu. Bila provider utama sedang gangguan, chat yang sama dicoba ke key cadanganmu. Jangan kirim data pribadi, kata sandi, atau API key di chat.</p>
      <div className="chat">
        {chat.map((m, i) => (
          <div key={i} className={m.role === "user" ? "chat-row me" : "chat-row"}>
            {m.role === "user"
              ? <RakaAvatar mood="semangat" pose="bicara" size={44} />
              : <GuruAvatar mood="senang" pose="bicara" size={44} />}
            <div className={m.role === "user" ? "bubble user" : "bubble guru"}><span className="speech-name">{m.role === "user" ? "Raka · kamu" : "Bu Laras"}</span>{m.text}</div>
          </div>
        ))}
        {busy && (
          <div className="chat-row">
            <GuruAvatar mood="berpikir" pose="mendengar" size={44} />
            <div className="bubble guru"><span className="speech-name">Bu Laras</span>Guru sedang berpikir…</div>
          </div>
        )}
      </div>
      <div className="row">
        <input
          className="text-input grow" value={input} placeholder="Tanya Guru AI…"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="big-btn slim" onClick={send} disabled={busy}>Kirim</button>
      </div>
      <details className="card"><summary><strong>Pengaturan Guru AI (opsional)</strong> — tempel API key</summary>
        <p className="eyebrow">API key — cukup tempel</p>
        <p className="hint">Tidak perlu isi nama atau pilih provider. Belajar Public Speaking mendeteksi sendiri: Gemini (AQ. / AIza), OpenAI (sk-), Claude (sk-ant-), Groq (gsk_), OpenRouter (sk-or-). Boleh simpan banyak key sebagai cadangan. Key hanya tersimpan di perangkat ini.</p>
        <input
          className="text-input" type="password" value={draft} autoComplete="off"
          placeholder="Tempel API key di sini…"
          onChange={(e) => setDraft(e.target.value)}
        />
        {draft.trim() && (
          <p className="hint">{detected ? `Terdeteksi: ${PROVIDER_LABEL[detected]}` : "Format belum dikenali."}</p>
        )}
        <button className="big-btn" onClick={addKey} disabled={busy || !draft.trim()}>
          {busy ? "Mengetes…" : "Tes & simpan key"}
        </button>
        {status && (
          <SpeechRow avatar={<GuruAvatar mood="senang" pose="bicara" size={44} />} name="Bu Laras">
            {status}
          </SpeechRow>
        )}
        {keys.map((k) => (
          <div key={k.key} className="list-item">
            <span className="grow">{PROVIDER_LABEL[k.provider]} · {maskKey(k.key)}{keys[0]?.key === k.key ? " · utama" : ""}</span>
            {keys[0]?.key !== k.key && (
              <button className="ghost-btn slim" onClick={() => { const next = [k, ...keys.filter((x) => x.key !== k.key)]; saveKeys(next); setKeys(next); }}>Jadikan utama</button>
            )}
            <button className="icon-btn" onClick={() => removeKey(k.key)} aria-label="Hapus key"><Trash2 size={18} /></button>
          </div>
        ))}
        {keys.length === 0 && <p className="hint">Tanpa key pun Belajar Public Speaking tetap jalan penuh; Guru AI memakai mode lokal sederhana.</p>}
      </details>
    </section>
  );
}

function Profil({ progress, keys, soundOn, onSoundChange, onReset }: {
  progress: Progress; keys: SavedKey[]; soundOn: boolean;
  onSoundChange: (on: boolean) => void; onReset: () => void;
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [installMsg, setInstallMsg] = useState("");
  async function install() {
    const outcome = await promptInstall();
    if (outcome === "accepted") { setInstallMsg("Belajar Public Speaking terinstall. Cek layar utama HP kamu."); return; }
    setInstallMsg("Di Chrome HP: ketuk menu ⋮ lalu 'Install aplikasi' / 'Tambahkan ke layar utama'. Di laptop: ikon install di kanan alamat website.");
  }
  return (
    <section>
      <div className="guru-head">
        <BiboAvatar mood={progress.doneLevels.length > 0 ? "bangga" : "senang"} size={56} />
        <div>
          <h1>Profil</h1>
          <p className="hint guru-sub">Bibo bangga menemani perjalananmu naik gunung.</p>
        </div>
      </div>
      <div className="card">
        <p><Trophy size={20} /> <strong>{progress.doneLevels.length}/100 level</strong> selesai</p>
        <p><Gem size={20} /> {progress.xp} XP · <Flame size={20} fill="#ff9600" color="#ff9600" /> streak {progress.streak} hari</p>
        <p><BookOpen size={20} /> {progress.readMaterials.length}/{MATERIALS.length} materi dibaca</p>
        <p><Mic size={20} /> {progress.journal.length} sesi latihan tersimpan</p>
        <p className="hint">API key tersimpan: {keys.length} (di perangkat ini saja). Progres tersimpan lokal di browser ini dan tidak sinkron antar perangkat.</p>
      </div>
      <div className="card">
        <p className="eyebrow">Pengaturan suara</p>
        <div className="sound-row">
          <span className="grow">
            <strong>Suara tombol</strong>
            <br />
            <span className="hint">Bunyi ketuk lembut saat menekan tombol dan menyelesaikan level.</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={soundOn}
            aria-label="Suara tombol"
            data-sound="none"
            className={soundOn ? "switch on" : "switch"}
            onClick={() => onSoundChange(!soundOn)}
          >
            <span className="switch-knob">{soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}</span>
          </button>
        </div>
        <p className="hint">
          {soundOn ? "Suara menyala." : "Suara mati — Belajar Public Speaking senyap."} Pilihan ini tersimpan di HP ini.
          Suara juga diam saat kamu merekam, dan mengikuti mode senyap HP sebisa mungkin.
        </p>
      </div>
      <div className="card">
        <p className="eyebrow">Teman-teman Belajar Public Speaking</p>
        <div className="cast-row">
          <figure><BiboAvatar mood="semangat" pose="bicara" size={52} /><figcaption><strong>{CAST[0].name}</strong><span>{CAST[0].role}</span></figcaption></figure>
          <figure><GuruAvatar mood="senang" pose="mendengar" size={52} /><figcaption><strong>{CAST[1].name}</strong><span>{CAST[1].role}</span></figcaption></figure>
          <figure><RakaAvatar mood="grogi" pose="bicara" size={52} /><figcaption><strong>{CAST[2].name}</strong><span>{CAST[2].role}</span></figcaption></figure>
          <figure><SintaAvatar mood="bangga" pose="tepuk" size={52} /><figcaption><strong>{CAST[3].name}</strong><span>{CAST[3].role}</span></figcaption></figure>
        </div>
        <p className="hint">Ditambah penonton ramah di menu Latihan: Tini, Nadia, dan Pak Dedi.</p>
      </div>
      {!isInstalled() && <button className="big-btn" onClick={install}>Install Belajar Public Speaking di HP</button>}
      {installMsg && <p className="hint">{installMsg}</p>}
      {!confirmReset ? (
        <button className="ghost-btn danger-text" onClick={() => setConfirmReset(true)}>Reset semua progres</button>
      ) : (
        <div className="card">
          <p>Yakin reset? Level, XP, materi, dan jurnal kembali ke nol. API key tidak dihapus.</p>
          <button className="big-btn danger" data-sound="retry" onClick={() => { onReset(); setConfirmReset(false); }}>Ya, reset progres</button>
          <button className="ghost-btn" data-sound="back" onClick={() => setConfirmReset(false)}>Batal</button>
        </div>
      )}
    </section>
  );
}
