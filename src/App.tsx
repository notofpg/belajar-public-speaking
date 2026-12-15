import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Clapperboard, Flame, Gem, Home as HomeIcon, Mic, PartyPopper, Settings, Star, UserRound } from "lucide-react";
import { api } from "./api";
import { Home, type GoOpts } from "./Home";
import { Learn } from "./Learn";
import { Rencana, type RencanaView } from "./Rencana";
import { Studio } from "./Studio";
import { Chat } from "./Chat";
import { GuidedLevel } from "./Level";
import { Saya, type SayaView } from "./Saya";
import { Pengaturan } from "./More";
import { computeGame, levelForXp, nextStep } from "./game";
import { Mascot } from "./game-ui";
import type { TabId } from "./types";

// Lima menu utama di bawah, semuanya berlabel teks jelas seperti Duolingo:
// Belajar, Video, Latihan, Profil, Pengaturan. Tidak ada menu tersembunyi:
// Materi/Rencana dibuka dari tombol berlabel di menu Belajar, Ngobrol AI
// dari tombol besar di menu Latihan.
const TABS: { id: TabId; label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { id: "main", label: "Belajar", Icon: HomeIcon },
  { id: "video", label: "Video", Icon: Clapperboard },
  { id: "latihan", label: "Latihan", Icon: Mic },
  { id: "saya", label: "Profil", Icon: UserRound },
  { id: "pengaturan", label: "Pengaturan", Icon: Settings },
];

const XP_STORAGE_KEY = "bicara-game-xp";

// Satu-satunya area gulir aplikasi adalah bagian tengah rangka
// (id="bicara-scroll"). Jendela/root tidak ikut bergulir, jadi tidak ada
// scroll ganda dan menu bawah tidak pernah melayang atau tertutup.
function scrollTop() {
  document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

interface Celebration {
  gain: number;
  levelUp: boolean;
  level: number;
  levelTitle: string;
}

export function App() {
  const [tab, setTab] = useState<TabId>("main");
  const [sayaView, setSayaView] = useState<SayaView>("menu");
  const [rencanaView, setRencanaView] = useState<RencanaView>("rencana");
  const [studioTopic, setStudioTopic] = useState<string | undefined>(undefined);
  const [levelDay, setLevelDay] = useState<number | null>(null);
  const [levelStep, setLevelStep] = useState(1);
  const [navNonce, setNavNonce] = useState(0);
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const [studioRecording, setStudioRecording] = useState(false);
  const [pendingTab, setPendingTab] = useState<TabId | null>(null);
  const firstLoadDone = useRef(false);

  const state = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });

  const go = useCallback((next: TabId, opts?: GoOpts) => {
    if (opts?.sayaView === "pengaturan") next = "pengaturan";
    else if (opts?.sayaView) setSayaView(opts.sayaView);
    if (next === "saya" && !opts?.sayaView) setSayaView("menu");
    if (opts?.rencanaView) setRencanaView(opts.rencanaView);
    if (opts?.day) { setLevelDay(opts.day); setLevelStep(1); }
    if (opts?.studioTopic !== undefined) setStudioTopic(opts.studioTopic);
    setTab(next);
    setNavNonce((n) => n + 1);
    requestAnimationFrame(scrollTop);
  }, []);

  const startLevel = useCallback((day: number) => {
    setLevelDay(day);
    setLevelStep(1);
    setTab("main");
    requestAnimationFrame(scrollTop);
  }, []);

  const onPractice = useCallback((topic?: string) => {
    if (topic !== undefined) setStudioTopic(topic);
    setTab("latihan");
    setNavNonce((n) => n + 1);
    requestAnimationFrame(scrollTop);
  }, []);

  // Perayaan game: XP bertambah >= 15 (level/pelajaran/hari/tangga/misi/sesi
  // selesai) memunculkan kartu "Level selesai!". XP kecil (chat, checklist)
  // tidak mengganggu. Kunjungan pertama hanya mencatat XP awal dari progres
  // lama — tidak ada perayaan mundur.
  useEffect(() => {
    if (!state.data) return;
    const game = computeGame(state.data);
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(XP_STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (stored == null) {
      try {
        window.localStorage.setItem(XP_STORAGE_KEY, String(game.xp));
      } catch {
        /* abaikan */
      }
      firstLoadDone.current = true;
      return;
    }
    const prev = Number(stored);
    if (
      Number.isFinite(prev) &&
      game.xp - prev >= 15 &&
      firstLoadDone.current &&
      levelDay === null &&
      tab !== "latihan" &&
      tab !== "ngobrol"
    ) {
      setCelebration({
        gain: game.xp - prev,
        levelUp: game.level > levelForXp(prev),
        level: game.level,
        levelTitle: game.levelTitle,
      });
    }
    if (game.xp !== prev) {
      try {
        window.localStorage.setItem(XP_STORAGE_KEY, String(game.xp));
      } catch {
        /* abaikan */
      }
    }
    firstLoadDone.current = true;
  }, [state.data, levelDay, tab]);

  useEffect(() => {
    if (!celebration && !pendingTab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCelebration(null);
        setPendingTab(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [celebration, pendingTab]);

  // Setiap pindah tab mulai dari atas — tidak mewarisi posisi scroll tab lain.
  useEffect(() => {
    scrollTop();
  }, [tab]);

  const isChat = tab === "ngobrol";
  const next = state.data ? nextStep(state.data, computeGame(state.data)) : null;

  const game = state.data ? computeGame(state.data) : null;

  return (
    <div className="game-bg h-dvh w-full text-[var(--text)]">
      {/* Rangka aplikasi full-screen versi website mandiri: tinggi penuh
          layar (100dvh), HUD menempel di atas (dengan safe-area notch),
          isi di tengah bergulir, menu bawah menempel di bawah (dengan
          safe-area gesture bar). Latar selalu full, isi tetap terbaca
          dengan batas lebar di layar besar. */}
      <div className="game-bg flex h-full w-full flex-col">
        <header className="pt-safe w-full shrink-0">
          <div className="mx-auto flex min-h-[60px] w-full max-w-xl items-center justify-between gap-2 px-4 pt-2 pb-1">
            {game ? (
              <>
                <div className="flex items-center gap-2 text-[13px] font-black" aria-label="Ringkasan progresmu">
                  <span className="flex items-center gap-1 rounded-full bg-[#fff3d6] px-2.5 py-1 text-[#9a5a00]" aria-label={`${game.streak} hari beruntun`}>
                    <Flame className="h-5 w-5 fill-[#ff9600] text-[#ff9600]" aria-hidden="true" /> {game.streak} hari
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-[#ddf4ff] px-2.5 py-1 text-[#0b6fa3]" aria-label={`${game.xp} XP`}>
                    <Gem className="h-5 w-5" aria-hidden="true" /> {game.xp} XP
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-[#fff3d6] px-2.5 py-1 text-[var(--amber)]" aria-label={`${game.totalStars} bintang`}>
                    <Star className="h-5 w-5 fill-[#ffc800] text-[#e6a800]" aria-hidden="true" /> {game.totalStars}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => { setSayaView("menu"); go("saya"); }}
                  aria-label="Buka menu Profil"
                  aria-current={tab === "saya" ? "page" : undefined}
                  className={`flex h-11 shrink-0 items-center gap-1.5 rounded-full border-2 px-3 font-black ${tab === "saya" ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]"}`}
                >
                  <UserRound className="h-6 w-6" aria-hidden="true" /> Profil
                </button>
              </>
            ) : (
              <span aria-hidden="true" />
            )}
          </div>
        </header>

        <div id="bicara-scroll" className={`min-h-0 w-full flex-1 ${isChat ? "overflow-hidden" : "overflow-y-auto"}`}>
          <main className={`mx-auto flex min-h-full w-full max-w-xl flex-col px-4 pt-2 ${isChat ? "h-full pb-3" : "pb-8"}`}>
        {state.isPending && (
          <div className="flex flex-1 flex-col items-center justify-center py-16 text-center" role="status">
            <Mascot size={96} />
            <p className="mt-2 font-bold text-[var(--dim)]">Sebentar ya, Bibo menyiapkan levelmu…</p>
          </div>
        )}
        {state.error && (
          <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
            <p className="font-medium text-[var(--text)]">Data gagal dimuat.</p>
            <p className="mt-1 text-sm text-[var(--dim)]">Coba muat ulang. Progresmu tersimpan di perangkat ini.</p>
            <button
              type="button"
              onClick={() => state.refetch()}
              className="btn-3d mt-4 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-2.5 font-black tracking-wide text-white uppercase"
            >
              Muat Ulang
            </button>
          </div>
        )}
        {state.data && (
          <>
            <div key={`${tab}-${navNonce}`} className="page-enter flex min-h-0 flex-1 flex-col">
              {tab === "main" &&
                (levelDay !== null ? (
                  <GuidedLevel
                    key={`level-${levelDay}`}
                    state={state.data}
                    day={levelDay}
                    step={levelStep}
                    setStep={setLevelStep}
                    onBack={() => setLevelDay(null)}
                    onNextDay={startLevel}
                    onPractice={onPractice}
                    onToolkit={() => go("rencana", { rencanaView: "toolkit" })}
                  />
                ) : (
                  <Home state={state.data} go={go} onStartLevel={startLevel} />
                ))}
              {tab === "materi" && (
                <div className="w-full">
                  <button type="button" onClick={() => go("main")} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali ke Belajar
                  </button>
                  <Learn state={state.data} onPractice={onPractice} onStartLevel={startLevel} initialSection="pelajaran" />
                </div>
              )}
              {tab === "video" && (
                <div className="w-full">
                  <Learn state={state.data} onPractice={onPractice} onStartLevel={startLevel} initialSection="video" />
                </div>
              )}
              {tab === "latihan" && (
                <div className="w-full">
                  {levelDay !== null && (
                    <button
                      type="button"
                      onClick={() => go("main")}
                      className="btn-3d mb-3 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3.5 font-black tracking-wide text-white uppercase"
                    >
                      <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Selesai? Kembali ke Level {levelDay}
                    </button>
                  )}
                  <Studio key={`studio-${navNonce}`} initialTopic={studioTopic} onRecordingChange={setStudioRecording} onChat={() => go("ngobrol")} />
                </div>
              )}
              {tab === "rencana" && (
                <div className="w-full">
                  <button type="button" onClick={() => go("main")} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali ke Belajar
                  </button>
                  <Rencana key={`rencana-${navNonce}`} state={state.data} initialView={rencanaView} onPractice={onPractice} onStartLevel={startLevel} />
                </div>
              )}
              {tab === "ngobrol" && (
                <div className="flex min-h-0 flex-1 flex-col">
                  <button type="button" onClick={() => go("latihan")} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali ke Latihan
                  </button>
                  <Chat state={state.data} goSettings={() => go("saya", { sayaView: "pengaturan" })} />
                </div>
              )}
              {tab === "saya" && (
                <Saya
                  key={`saya-${navNonce}`}
                  state={state.data}
                  initialView={sayaView}
                  onPractice={onPractice}
                  onOpenSettings={() => go("pengaturan")}
                  onResetDone={() => {
                    setLevelDay(null);
                    go("main");
                  }}
                />
              )}
              {tab === "pengaturan" && (
                <Pengaturan
                  key={`pengaturan-${navNonce}`}
                  state={state.data}
                  onResetDone={() => {
                    setLevelDay(null);
                    go("main");
                  }}
                />
              )}
            </div>
          </>
        )}
          </main>
        </div>

      {celebration && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 pb-safe sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={celebration.levelUp ? `Naik ke level ${celebration.level}` : "Level selesai"}
        >
          <div className="pop-in relative w-full max-w-sm overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-6 text-center">
            {["#58cc02", "#1cb0f6", "#ffc800", "#ff9600", "#ff4b4b", "#a560e8", "#58cc02", "#ffc800"].map(
              (c, i) => (
                <span
                  key={i}
                  className="confetti-dot"
                  style={{ left: `${8 + i * 12}%`, background: c, animationDelay: `${i * 0.07}s` }}
                  aria-hidden="true"
                />
              ),
            )}
            <div className="flex justify-center">
              <Mascot size={110} />
            </div>
            <div className="mt-1 flex justify-center gap-1" role="img" aria-label="3 dari 3 bintang">
              {[0, 1, 2].map((i) => (
                <Star
                  key={i}
                  aria-hidden="true"
                  className="star-pop h-9 w-9 fill-[#ffc800] text-[#e6a800]"
                  style={{ animationDelay: `${0.15 + i * 0.15}s` }}
                />
              ))}
            </div>
            <h2 className="font-display mt-2 flex items-center justify-center gap-2 text-2xl font-extrabold text-[var(--text)]">
              <PartyPopper className="h-6 w-6 text-[var(--amber)]" aria-hidden="true" />
              {celebration.levelUp ? `Naik Level ${celebration.level}!` : "Level Selesai!"}
            </h2>
            <p className="mt-1 text-sm text-[var(--dim)]">
              {celebration.levelUp
                ? `Kamu sekarang ${celebration.levelTitle}. Bibo bangga padamu!`
                : "Kerja bagus! Satu langkah kecil lagi menuju berani tampil."}
            </p>
            <p className="mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-full bg-[#ddf4ff] px-4 py-1.5 text-lg font-extrabold text-[#0f7fb8]">
              <Gem className="h-5 w-5" aria-hidden="true" /> +{celebration.gain} XP
            </p>
            {next && <p className="mt-3 text-sm font-semibold text-[var(--text)]">Berikutnya: {next.label}</p>}
            <button
              type="button"
              autoFocus
              onClick={() => {
                setCelebration(null);
                if (next?.day) startLevel(next.day);
                else if (next) go(next.tab, { studioTopic: next.studioTopic, sayaView: next.learn === "penilaian" ? "penilaian" : undefined });
              }}
              className="btn-3d mt-4 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-4 text-base font-black tracking-widest text-white uppercase"
            >
              Lanjut
            </button>
            <button
              type="button"
              onClick={() => setCelebration(null)}
              className="mt-2 w-full rounded-full px-6 py-2.5 font-bold text-[var(--dim)]"
            >
              Istirahat Dulu di Sini
            </button>
          </div>
        </div>
      )}

      {pendingTab && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 pb-safe sm:items-center"
          role="alertdialog"
          aria-modal="true"
          aria-label="Rekaman sedang berjalan"
        >
          <div className="pop-in w-full max-w-sm rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-5 text-center">
            <h2 className="font-display text-xl font-black text-[var(--text)]">Rekaman sedang berjalan</h2>
            <p className="mt-1.5 text-sm font-semibold text-[var(--dim)]">
              Kalau kamu pindah menu sekarang, rekaman ini berhenti dan tidak tersimpan. Tetap di sini untuk menyelesaikannya?
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => setPendingTab(null)}
              className="btn-3d mt-4 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-3.5 font-black tracking-wide text-white uppercase"
            >
              Tetap Merekam
            </button>
            <button
              type="button"
              onClick={() => {
                const target = pendingTab;
                setPendingTab(null);
                if (target === "main") setLevelDay(null);
                go(target);
              }}
              className="mt-2 w-full rounded-full px-6 py-2.5 font-bold text-[var(--record)]"
            >
              Pindah &amp; Hentikan Rekaman
            </button>
          </div>
        </div>
      )}

        {/* Menu bawah adalah baris terakhir rangka full-screen: selalu
            menempel di bawah layar, di atas gesture bar HP, tidak melayang. */}
        <nav
          className="pb-nav-safe w-full shrink-0 border-t-2 border-[var(--border)] bg-[var(--surface)]"
          aria-label="Navigasi utama Bicara"
        >
          <div className="mx-auto grid w-full max-w-2xl grid-cols-5 px-1">
          {TABS.map(({ id, label, Icon }) => {
            const active =
              tab === id ||
              (id === "latihan" && tab === "ngobrol") ||
              (id === "main" && (tab === "materi" || tab === "rencana"));
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (studioRecording && tab === "latihan" && id !== "latihan") {
                    setPendingTab(id);
                    return;
                  }
                  if (id === "main") setLevelDay(null);
                  if (id === "saya") setSayaView("menu");
                  go(id);
                }}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 px-0 py-2 text-[10px] font-black whitespace-nowrap sm:text-[11px] ${
                  active ? "text-[var(--accent-text)]" : "text-[var(--dim)]"
                }`}
              >
                <span
                  className={`flex items-center justify-center rounded-full px-3 py-1 ${
                    active ? "bg-[var(--accent-soft)]" : ""
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </button>
            );
          })}
          </div>
        </nav>
      </div>
    </div>
  );
}
