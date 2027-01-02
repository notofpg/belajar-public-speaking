import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ComponentType, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { OneScreen, SafeAreaTopScrim, setFailureNoticeText } from "@hatch/space-sdk/client";
import {
ArrowLeft,
BookOpen,
Flame,
Gem,
Home as HomeIcon,
Mic,
PartyPopper,
Sparkles,
Star,
UserRound,
Volume2,
VolumeX,
} from "lucide-react";
import { api } from "./api";
import { Home, type GoOpts } from "./Home";
import type { RencanaView } from "./Rencana";
import { RESUME_KEY, levelSteps } from "./curriculum";
import type { SayaView } from "./Saya";

// Menu berat dimuat malas per rute: Perpustakaan, Latihan, Guru AI,
// Profil, Pengaturan, pendukung, dan alur pertemuan tidak ikut chunk
// awal Beranda. Karakter/thumbnail video juga lazy di komponennya.
const MateriHub = lazy(() => import("./Learn").then((m) => ({ default: m.MateriHub })));
const Learn = lazy(() => import("./Learn").then((m) => ({ default: m.Learn })));
const Rencana = lazy(() => import("./Rencana").then((m) => ({ default: m.Rencana })));
const Studio = lazy(() => import("./Studio").then((m) => ({ default: m.Studio })));
const Chat = lazy(() => import("./Chat").then((m) => ({ default: m.Chat })));
const GuidedLevel = lazy(() => import("./Level").then((m) => ({ default: m.GuidedLevel })));
const Saya = lazy(() => import("./Saya").then((m) => ({ default: m.Saya })));
const Pengaturan = lazy(() => import("./More").then((m) => ({ default: m.Pengaturan })));
import { computeGame, levelForXp, nextStep } from "./game";
import { useDailyTracker, useLiveDaily } from "./daily";
import { Mascot, SpeechBubble } from "./game-ui";
import { installButtonSounds, isSoundEnabled, playSound, setSoundEnabled, subscribeSoundEnabled } from "./sound";
import type { TabId } from "./types";

setFailureNoticeText((_error, message) => `Ups, ada yang gagal: ${message}. Coba lagi sebentar lagi.`);

/* Beda runtime Muse vs website luar, ditandai sekali di <html>.
   Muse menyuntikkan --bottom-padding/--header-height (bilah host) dan
   menjalankan aplikasi di dalam bingkainya; website luar berjalan
   sebagai halaman atas tanpa variabel itu. theme.css memakai tanda ini
   untuk --bottom-safe: ekstra hanya di Muse HP, 0px di website. */
function tandaiRuntime() {
  try {
    const root = document.documentElement;
    const gaya = window.getComputedStyle(root);
    const adaBilahHost = ["--bottom-padding", "--header-height"].some(
      (nama) => gaya.getPropertyValue(nama).trim() !== "",
    );
    root.dataset.runtime = adaBilahHost || window.parent !== window ? "muse" : "web";
  } catch {
    /* biarkan bawaan: tanpa tanda = jarak bawah normal */
  }
}
tandaiRuntime();
window.addEventListener("load", tandaiRuntime, { once: true });

// Lima menu bawah, masing-masing satu tugas yang jelas:
// Belajar = peta kuliah 100 pertemuan, Perpustakaan = bacaan+video pendukung,
// Latihan = sesi rekam, Guru AI = guru pribadi, Profil = progres+pengaturan.
// Pengaturan ada di dalam Profil, bukan menu utama.
const TABS: { id: TabId; label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { id: "main", label: "Belajar", Icon: HomeIcon },
  { id: "materi", label: "Perpustakaan", Icon: BookOpen },
  { id: "latihan", label: "Latihan", Icon: Mic },
  { id: "ngobrol", label: "Guru AI", Icon: Sparkles },
  { id: "saya", label: "Profil", Icon: UserRound },
];

const XP_STORAGE_KEY = "bicara-game-xp";

function scrollTop() {
  document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

interface Celebration {
  gain: number;
  levelUp: boolean;
  level: number;
  levelTitle: string;
  // "cek-level": XP dari cek level awal (+20), bukan bukti kuis/rekaman/misi.
  source: "cek-level" | "bukti";
}

interface StudioPreset {
  topic?: string;
  target?: number;
  mode?: "video" | "audio";
}


/* Error boundary lazy-load: chunk gagal dimuat (offline/jaringan)
   menampilkan tombol coba lagi, bukan layar kosong. */
class LazyBoundary extends Component<{ children: ReactNode }, { gagal: boolean }> {
  override state = { gagal: false };
  static getDerivedStateFromError() {
    return { gagal: true };
  }
  override render() {
    if (!this.state.gagal) return this.props.children;
    return (
      <div className="flex flex-1 flex-col items-center justify-center py-16 text-center" role="alert">
        <p className="max-w-sm font-bold text-[var(--text)]">
          Menu ini gagal dimuat. Ini biasanya soal jaringan/offline, bukan datamu yang hilang.
        </p>
        <button
          type="button"
          onClick={() => this.setState({ gagal: false })}
          className="btn-3d mt-4 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white"
        >
          Coba Lagi
        </button>
      </div>
    );
  }
}

function useOnline() {
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine));
  useEffect(() => {
    const naik = () => setOnline(true);
    const turun = () => setOnline(false);
    window.addEventListener("online", naik);
    window.addEventListener("offline", turun);
    return () => {
      window.removeEventListener("online", naik);
      window.removeEventListener("offline", turun);
    };
  }, []);
  return online;
}

export function App() {
  const [tab, setTab] = useState<TabId>("main");
  const [sayaView, setSayaView] = useState<SayaView>("menu");
  const [rencanaView, setRencanaView] = useState<RencanaView>("rencana");
  const [materiView, setMateriView] = useState<"pelajaran" | "video" | "teori">("pelajaran");
  const [studioPreset, setStudioPreset] = useState<StudioPreset>({});
  const [chatPrompt, setChatPrompt] = useState<string | undefined>(undefined);
  const [levelDay, setLevelDay] = useState<number | null>(null);
  const [levelStep, setLevelStep] = useState(1);
  const [examSem, setExamSem] = useState<number | null>(null);
  const [navNonce, setNavNonce] = useState(0);
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const [studioRecording, setStudioRecording] = useState(false);
  const [pendingTab, setPendingTab] = useState<TabId | null>(null);
  const [targetCelebration, setTargetCelebration] = useState(false);
  const wasMetRef = useRef<boolean | null>(null);
  const celebrationShownRef = useRef(false);
  const prevAssessedRef = useRef<boolean | null>(null);
  const online = useOnline();
  const firstLoadDone = useRef(false);

  const state = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const soundOn = useSyncExternalStore(subscribeSoundEnabled, isSoundEnabled, () => false);

  // Target harian: hitung waktu belajar aktif selama aplikasi terbuka
  // (berhenti saat ditutup/diam lama; rekaman tetap dihitung). Lihat daily.ts.
  useDailyTracker(!!state.data, studioRecording);
  const liveDaily = useLiveDaily(state.data);

  // Bunyi ketuk tombol lembut untuk seluruh aplikasi (lihat sound.ts).
  useEffect(() => installButtonSounds(), []);

  // Kartu perayaan selesai level: tiga nada pelan, sekali saja.
  useEffect(() => {
    if (celebration) {
      celebrationShownRef.current = true;
      setTargetCelebration(false);
      playSound("complete");
    }
  }, [celebration]);

  const go = useCallback((next: TabId, opts?: GoOpts) => {
    if (opts?.sayaView === "pengaturan") next = "pengaturan";
    else if (opts?.sayaView) setSayaView(opts.sayaView);
    if (next === "saya" && !opts?.sayaView) setSayaView("menu");
    if (opts?.rencanaView) setRencanaView(opts.rencanaView);
    if (opts?.materiView) setMateriView(opts.materiView);
    if (opts?.day) {
      setLevelDay(opts.day);
      setLevelStep(1);
    }
    if (opts?.studioTopic !== undefined || opts?.studioTarget !== undefined || opts?.studioMode !== undefined) {
      setStudioPreset({ topic: opts.studioTopic, target: opts.studioTarget, mode: opts.studioMode });
    }
    if (opts?.chatPrompt !== undefined) setChatPrompt(opts.chatPrompt);
    setTab(next);
    setNavNonce((n) => n + 1);
    requestAnimationFrame(scrollTop);
  }, []);

  const startLevel = useCallback((day: number, step = 1) => {
    setLevelDay(day);
    setLevelStep(step);
    setTab("main");
    requestAnimationFrame(scrollTop);
  }, []);

  const onPractice = useCallback((topic?: string, targetSeconds?: number) => {
    setStudioPreset({ topic, target: targetSeconds });
    setTab("latihan");
    setNavNonce((n) => n + 1);
    requestAnimationFrame(scrollTop);
  }, []);

  const askTeacher = useCallback(
    (prompt: string) => {
      setChatPrompt(prompt);
      setTab("ngobrol");
      setNavNonce((n) => n + 1);
      requestAnimationFrame(scrollTop);
    },
    [],
  );

  // Perayaan game: XP bertambah >= 15 memunculkan kartu "Level selesai!".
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
      prevAssessedRef.current = state.data.profile?.assessed ?? false;
      firstLoadDone.current = true;
      return;
    }
    const prev = Number(stored);
    const assessedNow = state.data.profile?.assessed ?? false;
    const baruCekLevel = prevAssessedRef.current === false && assessedNow;
    prevAssessedRef.current = assessedNow;
    if (
      Number.isFinite(prev) &&
      game.xp - prev >= 10 &&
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
        source: baruCekLevel ? "cek-level" : "bukti",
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

  // Satu pintu: simpan langkah yang sedang berjalan di tengah level,
  // hapus begitu levelnya selesai. Tombol utama Beranda membacanya.
  useEffect(() => {
    try {
      if (levelDay === null) return;
      if (levelStep >= levelSteps(levelDay).length) window.localStorage.removeItem(RESUME_KEY);
      else if (levelStep > 1) window.localStorage.setItem(RESUME_KEY, JSON.stringify({ day: levelDay, step: levelStep }));
    } catch {
      /* abaikan */
    }
  }, [levelDay, levelStep]);

  useEffect(() => {
    // Semua layar terbuka dari atas, rapi satu layar (tidak ada auto-scroll).
    scrollTop();
  }, [tab]);

  // Api baru saja menyala di sesi ini: rayakan sekali, jangan saat merekam
  // dan jangan untuk target yang memang sudah tercapai sebelum aplikasi dibuka.
  const game = state.data ? computeGame(state.data, liveDaily) : null;
  const todayMetNow = game ? game.todayMet : null;
  useEffect(() => {
    if (todayMetNow === null) return;
    if (wasMetRef.current === null) {
      wasMetRef.current = todayMetNow;
      return;
    }
    if (todayMetNow && !wasMetRef.current && !studioRecording && !celebration && !celebrationShownRef.current) {
      setTargetCelebration(true);
      celebrationShownRef.current = true;
      playSound("complete");
    }
    wasMetRef.current = todayMetNow;
  }, [todayMetNow, studioRecording]);

  const isChat = tab === "ngobrol";
  const fokusPenuh = levelDay !== null || tab === "latihan" || tab === "ngobrol";
  const next = state.data && game ? nextStep(state.data, game) : null;

  return (
    <div className="game-bg w-full text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <OneScreen maxWidth="100%" className="game-bg">
        {!online && (
          <p role="status" className="w-full shrink-0 bg-[var(--amber-soft)] px-4 py-1.5 text-center text-[12.5px] font-black text-[var(--text)]">
            Kamu sedang offline. Belajar dan latihan lokal tetap jalan; sinkronisasi dan Guru AI menunggu koneksi.
          </p>
        )}
        {!fokusPenuh && (
        <header className="w-full shrink-0">
          <div className="mx-auto flex min-h-[50px] w-full max-w-xl lg:max-w-5xl items-center justify-between gap-2 px-4 pt-1.5 pb-0.5">
            {game ? (
              <>
                <div className="flex min-w-0 items-center gap-1.5 text-sm font-black" aria-label="Ringkasan progresmu">
                  <span
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 whitespace-nowrap ${
                      game.todayMet ? "bg-[#fff3d6] text-[#9a5a00]" : "bg-[var(--surface-2)] text-[var(--dim)]"
                    }`}
                    aria-label={
                      game.todayMet
                        ? `${game.streak} hari beruntun, target hari ini tercapai`
                        : `${game.streak} hari beruntun, target hari ini ${Math.floor(game.todaySeconds / 60)} dari ${game.targetMinutes} menit`
                    }
                  >
                    <Flame
                      className={`h-5 w-5 ${game.todayMet ? "fill-[#ff9600] text-[#ff9600]" : "text-[var(--dim)]"}`}
                      aria-hidden="true"
                    />{" "}
                    {game.streak} hari
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-[#ddf4ff] px-2.5 py-1.5 whitespace-nowrap text-[#0b6fa3]" aria-label={`${game.xp} XP`}>
                    <Gem className="h-5 w-5" aria-hidden="true" /> {game.xp} XP
                  </span>
                </div>
              </>
            ) : (
              <span aria-hidden="true" />
            )}
            <div className="flex shrink-0 items-center gap-1.5">
              {game && (
                <span
                  className="shrink-0 text-sm font-black whitespace-nowrap text-[var(--dim)]"
                  aria-label={`${state.data?.days.filter((d) => d.done).length ?? 0} dari 100 pertemuan dipelajari`}
                >
                  {state.data?.days.filter((d) => d.done).length ?? 0}/100<span className="hidden min-[430px]:inline"> pertemuan</span>
                </span>
              )}
              <button
                type="button"
                data-sound="none"
                aria-pressed={soundOn}
                aria-label={soundOn ? "Suara tombol menyala. Ketuk untuk mematikan suara" : "Suara tombol mati. Ketuk untuk menyalakan suara"}
                title={soundOn ? "Matikan suara tombol" : "Nyalakan suara tombol"}
                onClick={() => {
                  if (soundOn) {
                    setSoundEnabled(false);
                  } else {
                    setSoundEnabled(true);
                    playSound("select");
                  }
                }}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  soundOn ? "bg-[var(--accent-soft)] text-[var(--accent-text)]" : "bg-[var(--surface-2)] text-[var(--dim)]"
                }`}
              >
                {soundOn ? (
                  <Volume2 className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </header>
        )}

        <OneScreen.Fill scroll={!isChat} id="bicara-scroll" className="w-full">
          <main className={`mx-auto flex min-h-full w-full min-w-0 max-w-xl lg:max-w-5xl flex-col px-4 pt-2 ${isChat ? "h-full pb-3" : "scroll-bottom-safe"}`}>
            {state.isPending && (
              <div className="flex flex-1 flex-col items-center justify-center py-16 text-center" role="status">
                <Mascot size={80} mood="berpikir" />
                <p className="mt-2 font-bold text-[var(--dim)]">Sebentar ya, Bibo menyiapkan gunungmu…</p>
              </div>
            )}
            {state.error && (
              <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
                <SpeechBubble character="bibo" mood="grogi" pose="bicara" avatarSize={72} name="Bibo" className="w-full max-w-sm text-left">
                  Data gagal dimuat. Periksa koneksi, lalu coba lagi ya.
                </SpeechBubble>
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
              <LazyBoundary key={`${tab}-${navNonce}`}>
              <Suspense
                fallback={
                  <div className="flex flex-1 flex-col items-center justify-center py-16 text-center" role="status">
                    <Mascot size={72} mood="berpikir" />
                    <p className="mt-2 font-bold text-[var(--dim)]">Sebentar ya, Bibo membukakan menunya…</p>
                  </div>
                }
              >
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
                      onAskTeacher={askTeacher}
                      onExam={(semester) => {
                        setLevelDay(null);
                        setExamSem(semester);
                      }}
                    />
                  ) : (
                    <Home
                      state={state.data}
                      go={go}
                      onStartLevel={startLevel}
                      examSem={examSem}
                      onExamConsumed={() => setExamSem(null)}
                    />
                  ))}
                {tab === "materi" && (
                  <MateriHub
                    key={`materi-${navNonce}`}
                    state={state.data}
                    initialView={materiView}
                    onPractice={onPractice}
                    onAskTeacher={askTeacher}
                  />
                )}
                {tab === "video" && (
                  <div className="w-full">
                    <Learn state={state.data} onPractice={onPractice} onStartLevel={startLevel} initialSection="video" />
                  </div>
                )}
                {tab === "latihan" && (
                  <div className="w-full">
                    {levelDay !== null && !state.data.days.find((d) => d.day === levelDay)?.done && (
                      <button
                        type="button"
                        onClick={() => go("main")}
                        className="btn-3d mb-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13.5px] font-extrabold text-[var(--accent-text)]"
                      >
                        <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Selesai? Kembali ke Pertemuan {levelDay}
                      </button>
                    )}
                    <Studio
                      key={`studio-${navNonce}`}
                      initialTopic={studioPreset.topic}
                      initialTarget={studioPreset.target}
                      initialMode={studioPreset.mode}
                      onRecordingChange={setStudioRecording}
                      onChat={() => go("ngobrol")}
                      onSupport={(view) => go("rencana", { rencanaView: view })}
                    />
                  </div>
                )}
                {tab === "rencana" && (
                  <div className="w-full">
                    <Rencana
                      key={`rencana-${navNonce}`}
                      state={state.data}
                      initialView={rencanaView}
                      onPractice={onPractice}
                      onStartLevel={startLevel}
                      onBack={() => go(rencanaView === "rencana" || rencanaView === "toolkit" ? "main" : "latihan")}
                    />
                  </div>
                )}
                {tab === "ngobrol" && (
                  <div className="flex min-h-0 flex-1 flex-col">
                    <Chat
                      state={state.data}
                      goSettings={() => go("pengaturan")}
                      initialPrompt={chatPrompt}
                      onPromptConsumed={() => setChatPrompt(undefined)}
                    />
                  </div>
                )}
                {tab === "saya" && (
                  <Saya
                    key={`saya-${navNonce}`}
                    state={state.data}
                    initialView={sayaView}
                    onPractice={onPractice}
                    onOpenSupport={(view) => go("rencana", { rencanaView: view })}
                    onOpenSettings={() => go("pengaturan")}
                    onResetDone={() => {
                      setLevelDay(null);
                      go("main");
                    }}
                  />
                )}
                {tab === "pengaturan" && (
                  <div className="w-full">
                    <button type="button" onClick={() => go("saya")} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
                      <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali ke Profil
                    </button>
                    <Pengaturan
                      key={`pengaturan-${navNonce}`}
                      state={state.data}
                      onResetDone={() => {
                        setLevelDay(null);
                        go("main");
                      }}
                    />
                  </div>
                )}
              </div>
              </Suspense>
              </LazyBoundary>
            )}
          </main>
        </OneScreen.Fill>

        {celebration && (
          <div
            className="modal-bottom-safe fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-label={celebration.levelUp ? `Naik ke level pemain ${celebration.level}` : celebration.source === "cek-level" ? "Cek level awal selesai" : "Kemajuan tercatat"}
          >
            <div className="pop-in relative w-full max-w-sm overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-6 text-center">
              {["#58cc02", "#1cb0f6", "#ffc800", "#ff9600", "#ff4b4b", "#a560e8", "#58cc02", "#ffc800"].map((c, i) => (
                <span key={i} className="confetti-dot" style={{ left: `${8 + i * 12}%`, background: c, animationDelay: `${i * 0.07}s` }} aria-hidden="true" />
              ))}
              <div className="flex justify-center">
                <Mascot size={80} mood="bangga" pose="tepuk" />
              </div>
              <div className="mt-1 flex justify-center" role="img" aria-label="Kemajuan dari bukti tercatat">
                <Star aria-hidden="true" className="star-pop h-9 w-9 fill-[#ffc800] text-[#e6a800]" />
              </div>
              <h2 className="font-display mt-2 flex items-center justify-center gap-2 text-2xl font-extrabold text-[var(--text)]">
                <PartyPopper className="h-6 w-6 text-[var(--amber)]" aria-hidden="true" />
                {celebration.levelUp ? `Naik Level Pemain ${celebration.level}!` : celebration.source === "cek-level" ? "Cek Level Selesai!" : "Kemajuan Tercatat!"}
              </h2>
              <SpeechBubble character="tini" mood="semangat" pose="tepuk" avatarSize={44} name="Tini · Penontonmu" className="mt-2 text-left">
                {celebration.source === "cek-level"
                  ? celebration.gain === 20
                    ? "XP ini dari cek level awal yang baru kamu selesaikan — bukan dari kuis, rekaman, atau misi. Itu langkah pertamamu; bintang bukti menyusul saat kamu belajar dan berani bicara."
                    : "XP ini termasuk dari cek level awal yang baru kamu selesaikan. Bintang bukti menyusul saat kamu belajar dan berani bicara."
                  : celebration.levelUp
                    ? `Kamu sekarang ${celebration.levelTitle}. Aku bangga padamu!`
                    : "XP ini dari bukti yang baru tercatat — kuis benar, rekaman, atau misi nyata. Satu langkah lagi menuju puncak."}
              </SpeechBubble>
              <p className="mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-full bg-[#ddf4ff] px-4 py-1.5 text-lg font-extrabold text-[#0f7fb8]">
                <Gem className="h-5 w-5" aria-hidden="true" /> +{celebration.gain} XP
              </p>
              {next && <p className="mt-3 text-sm font-semibold text-[var(--text)]">Berikutnya: {next.label}</p>}
              <button
                type="button"
                autoFocus
                onClick={() => {
                  setCelebration(null);
                  if (next?.exam) {
                    setLevelDay(null);
                    setExamSem(next.exam);
                    go("main");
                  } else if (next?.day) startLevel(next.day);
                  else if (next) go(next.tab, { studioTopic: next.studioTopic, sayaView: next.learn === "penilaian" ? "penilaian" : undefined });
                }}
                className="btn-3d mt-4 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-4 text-base font-black tracking-widest text-white uppercase"
              >
                Lanjut
              </button>
              <button type="button" onClick={() => setCelebration(null)} className="mt-2 w-full rounded-full px-6 py-2.5 font-bold text-[var(--dim)]">
                Istirahat Dulu di Sini
              </button>
            </div>
          </div>
        )}

        {targetCelebration && game && (
          <div
            className="modal-bottom-safe fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-label="Target harian tercapai"
          >
            <div className="pop-in w-full max-w-sm rounded-3xl border-2 border-[var(--border)] bg-[var(--surface)] p-6 text-center">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] border-[#c77400] bg-[#ff9600] text-white">
                <Flame className="h-11 w-11 fill-white" aria-hidden="true" />
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold text-[var(--text)]">
                Api Hari Ini Menyala!
              </h2>
              <p className="mt-1 font-bold text-[var(--dim)]">
                {game.targetMinutes} menit belajar tercapai · {game.streak} hari beruntun
              </p>
              <SpeechBubble character="bibo" mood="bangga" pose="tepuk" avatarSize={48} name="Bibo" className="mt-3 text-left">
                Itu dia. Bukan soal lamanya, tapi kamu datang lagi hari ini dan menyelesaikannya. Boleh berhenti
                sekarang dengan tenang — besok kita nyalakan lagi.
              </SpeechBubble>
              <button
                type="button"
                autoFocus
                onClick={() => setTargetCelebration(false)}
                className="btn-3d mt-4 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-4 text-base font-black tracking-widest text-white uppercase"
              >
                Lanjut
              </button>
            </div>
          </div>
        )}

        {pendingTab && (
          <div
            className="modal-bottom-safe fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 sm:items-center"
            role="alertdialog"
            aria-modal="true"
            aria-label="Rekaman sedang berjalan"
          >
            <div className="pop-in w-full max-w-sm rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-5 text-center">
              <h2 className="font-display text-xl font-black text-[var(--text)]">Rekaman sedang berjalan</h2>
              <SpeechBubble character="raka" mood="grogi" pose="bicara" avatarSize={44} name="Raka" className="mt-2 text-left">
                Kalau kamu pindah menu sekarang, rekaman ini berhenti dan tidak tersimpan. Tetap di sini untuk menyelesaikannya?
              </SpeechBubble>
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

        <nav className="bottom-nav-safe w-full shrink-0 border-t-2 border-[var(--border)] bg-[var(--surface)]" aria-label="Navigasi utama Belajar Public Speaking">
          <div className="mx-auto grid w-full max-w-2xl grid-cols-5 px-1">
            {TABS.map(({ id, label, Icon }) => {
              const active =
                tab === id ||
                (id === "materi" && tab === "video") ||
                (id === "latihan" && tab === "rencana") ||
                (id === "saya" && tab === "pengaturan");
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
                    if (id === "materi") setMateriView("pelajaran");
                    go(id);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-w-0 flex-col items-center gap-0.5 px-0 py-2 text-[11px] leading-tight font-black whitespace-nowrap ${
                    active ? "text-[var(--accent-text)]" : "text-[var(--dim)]"
                  }`}
                >
                  <span className={`flex items-center justify-center rounded-[14px] border-2 px-3.5 py-1 ${active ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-transparent"}`}>
                    <Icon className="h-[22px] w-[22px]" />
                  </span>
                  {label}
                </button>
              );
            })}
          </div>
        </nav>
      </OneScreen>
    </div>
  );
}
