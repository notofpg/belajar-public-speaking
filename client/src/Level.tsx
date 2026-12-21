// Alur pemula Belajar Public Speaking: perkenalan singkat -> 3 pertanyaan mudah -> level
// terpandu 6 langkah (Tujuan, Materi, Contoh, Sesi Latihan, Nilai Diri,
// Selesai). Satu layar, satu tugas, satu tombol utama.
import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, ChevronRight, Mic, RotateCcw, Sparkles, Star, Wind } from "lucide-react";
import { api } from "./api";
import { TOTAL_LEVELS, VIDEOS, chapterOfLevel, levelDef } from "./curriculum";
import { BOSSES, XP, computeGame, dayStars } from "./game";
import { AudienceRow, CharacterAvatar, Mascot, SpeechBubble, Stars, type AvatarMood, type CharacterId } from "./game-ui";
import type { AppState } from "./types";
import { playSound, type SoundKind } from "./sound";
import { VideoPlayer } from "./VideoPlayer";

export { levelTitle } from "./curriculum";

function BigButton({
  children,
  onClick,
  disabled,
  tone = "green",
  sound = "primary",
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  tone?: "green" | "soft";
  sound?: SoundKind | "none";
}) {
  return (
    <button
      type="button"
      data-sound={sound}
      onClick={onClick}
      disabled={disabled}
      className={`btn-3d flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-base font-black tracking-wide uppercase disabled:opacity-60 ${
        tone === "green"
          ? "border-[var(--accent-strong)] bg-[var(--accent)] text-white"
          : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
      }`}
    >
      {children}
    </button>
  );
}

/* ---------- Perkenalan 3 layar + 3 pertanyaan mudah ---------- */

const INTRO: { title: string; text: string; character: CharacterId; mood: AvatarMood }[] = [
  {
    character: "bibo",
    mood: "senang",
    title: "Halo, aku Bibo!",
    text: "Aplikasi ini membantumu berani bicara di depan orang. Pelan-pelan saja, dari yang paling gampang.",
  },
  {
    character: "bibo",
    mood: "semangat",
    title: "Caranya gampang",
    text: "Kita naik gunung 100 level dari bawah ke atas, satu level kecil setiap hari. Selesai satu level, naik ke level berikutnya. Itu saja.",
  },
  {
    character: "raka",
    mood: "grogi",
    title: "Grogi itu normal",
    text: "Ini Raka, teman latihanmu. Dia juga grogi, sama sepertimu. Tidak apa-apa — di sini tidak ada hukuman dan tidak ada yang menertawakanmu.",
  },
];

const FEARED_SHORT = [
  "Presentasi di kelas / kantor",
  "Bicara di acara keluarga / komunitas",
  "Diminta bicara dadakan",
  "Bicara dengan orang baru / atasan",
];
const EXPERIENCE_SHORT = [
  "Belum pernah bicara di depan orang",
  "Pernah, tapi selalu sangat grogi",
  "Pernah, kadang lancar kadang tidak",
];

export function StartFlow({
  state,
  onStartLevel1,
  onSkipAll,
  skipQuestions = false,
}: {
  state: AppState;
  onStartLevel1: () => void;
  onSkipAll: () => void;
  skipQuestions?: boolean;
}) {
  const queryClient = useQueryClient();
  const [screen, setScreen] = useState(0); // 0-2 perkenalan, 3-5 pertanyaan
  const [anxiety, setAnxiety] = useState<number | null>(null);
  const [feared, setFeared] = useState<string | null>(null);
  const [experience, setExperience] = useState<string | null>(null);
  const [error, setError] = useState("");

  const save = useMutation({
    mutationFn: (experience: string) =>
      api.saveAssessment({
        name: state.profile?.name ?? "",
        baselineAnxiety: anxiety ?? 5,
        fearedSituation: feared ?? FEARED_SHORT[0]!,
        experience,
        goal: state.profile?.goal ?? "",
        dailyMinutes: 10,
        startRung: (anxiety ?? 5) >= 8 ? 1 : (anxiety ?? 5) >= 6 ? 2 : (anxiety ?? 5) >= 4 ? 3 : 4,
      }),
    onSuccess: () => {
      setError("");
      setScreen(6);
    },
    onError: () => setError("Gagal menyimpan. Periksa koneksi, lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const dots = (
    <div className="flex justify-center gap-1.5" aria-hidden="true">
      {(skipQuestions ? [0, 1, 2] : [0, 1, 2, 3, 4, 5, 6]).map((i) => (
        <span key={i} className={`h-2 w-6 rounded-full ${i <= screen ? "bg-[var(--accent)]" : "bg-[var(--surface-2)]"}`} />
      ))}
    </div>
  );

  const optionBtn = (label: string, onClick: () => void, selected = false, mood?: AvatarMood) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`btn-3d flex w-full items-center justify-between gap-2 rounded-2xl px-4 py-3 text-left font-bold ${
        selected
          ? "border-[var(--accent-strong)] bg-[var(--accent-soft)] text-[var(--text)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
      }`}
    >
      {mood && <CharacterAvatar character="raka" mood={mood} size={40} decorative />}
      <span className="min-w-0 flex-1">{label}</span>
      {selected ? (
        <Check className="h-5 w-5 shrink-0 text-[var(--accent-text)]" strokeWidth={3} aria-hidden="true" />
      ) : (
        <ChevronRight className="h-5 w-5 shrink-0 text-[var(--dim)]" aria-hidden="true" />
      )}
    </button>
  );

  useEffect(() => {
    document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [screen]);

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col pt-2">
      <div className="flex items-center justify-between">
        {screen > 0 && screen < 6 ? (
          <button type="button" onClick={() => setScreen(screen - 1)} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
            <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali
          </button>
        ) : (
          <span />
        )}
        <button type="button" onClick={onSkipAll} className="py-2 font-bold text-[var(--dim)] underline">
          Lewati
        </button>
      </div>

      <div className="pop-in flex flex-1 flex-col justify-center py-4 text-center" key={screen}>
        {screen < 3 && (
          <>
            <SpeechBubble
              character={INTRO[screen]!.character}
              mood={INTRO[screen]!.mood}
              pose="bicara"
              avatarSize={76}
              className="mx-auto mt-3 w-full max-w-sm text-left"
            >
              <span className="font-display block text-2xl leading-tight font-black">{INTRO[screen]!.title}</span>
              <span className="mt-1 block text-[15px] leading-relaxed font-semibold text-[var(--dim)]">{INTRO[screen]!.text}</span>
            </SpeechBubble>
            <div className="mt-6">
              <BigButton onClick={() => (screen === 2 && skipQuestions ? onStartLevel1() : setScreen(screen + 1))}>{screen === 2 ? "Siap, Mulai" : "Lanjut"}</BigButton>
            </div>
          </>
        )}
        {screen === 3 && (
          <>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={56} name="Bu Laras · Gurumu" className="text-left">
              <span className="font-display block text-xl leading-tight font-black">3 pertanyaan mudah dulu ya</span>
              <span className="mt-0.5 block text-sm font-semibold text-[var(--dim)]">Supaya level pertamamu pas untukmu. Tidak ada jawaban salah.</span>
            </SpeechBubble>
            <p className="mt-5 text-lg font-extrabold text-[var(--text)]">1. Seberapa grogi kamu bicara di depan orang?</p>
            <div className="mt-3 space-y-2 text-left">
              {(
                [
                  ["Sedikit saja", 3, "senang"],
                  ["Lumayan grogi", 5, "netral"],
                  ["Grogi sekali", 7, "grogi"],
                  ["Sangat grogi / panik", 9, "grogi"],
                ] as [string, number, AvatarMood][]
              ).map(([label, value, mood]) =>
                optionBtn(
                  label,
                  () => {
                    setAnxiety(value);
                    setScreen(4);
                  },
                  anxiety === value,
                  mood,
                ),
              )}
            </div>
          </>
        )}
        {screen === 4 && (
          <>
            <SpeechBubble character="laras" mood="berpikir" pose="mendengar" avatarSize={52} name="Bu Laras · Gurumu" className="text-left">
              Pelan-pelan saja, jawab yang paling mirip denganmu.
            </SpeechBubble>
            <p className="mt-4 text-lg font-extrabold text-[var(--text)]">2. Yang paling membuatmu takut?</p>
            <div className="mt-3 space-y-2 text-left">
              {FEARED_SHORT.map((f) =>
                optionBtn(
                  f,
                  () => {
                    setFeared(f);
                    setScreen(5);
                  },
                  feared === f,
                  "grogi",
                ),
              )}
            </div>
          </>
        )}
        {screen === 5 && (
          <>
            <SpeechBubble character="laras" mood="senang" pose="mendengar" avatarSize={52} name="Bu Laras · Gurumu" className="text-left">
              Satu lagi, lalu kita mulai Level 1 bareng.
            </SpeechBubble>
            <p className="mt-4 text-lg font-extrabold text-[var(--text)]">3. Sudah pernah bicara di depan orang?</p>
            <div className="mt-3 space-y-2 text-left">
              {EXPERIENCE_SHORT.map((e) =>
                optionBtn(
                  e,
                  () => {
                    setExperience(e);
                    if (!save.isPending) save.mutate(e);
                  },
                  experience === e,
                  "senang",
                ),
              )}
            </div>
            {save.isPending && <p className="mt-3 font-semibold text-[var(--dim)]">Menyimpan…</p>}
            {error && (
              <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">
                {error}
              </p>
            )}
          </>
        )}
        {screen === 6 && (
          <>
            <SpeechBubble character="laras" mood="bangga" pose="tepuk" avatarSize={64} name="Bu Laras · Hasil cek levelmu" className="text-left">
              <span className="font-display block text-xl leading-tight font-black">
                {(anxiety ?? 5) >= 7
                  ? "Kita mulai dari yang paling aman"
                  : (anxiety ?? 5) >= 4
                    ? "Kita mulai pelan, lalu naik bertahap"
                    : "Modal awalmu sudah bagus"}
              </span>
              <span className="mt-1 block text-[15px] leading-relaxed font-semibold text-[var(--dim)]">
                {(anxiety ?? 5) >= 7
                  ? "Level 1 hanya bicara sendiri di kamar, tanpa penonton. Tidak ada yang menilai. Dari sana kita naik satu langkah kecil setiap level, sampai kamu berani di depan orang."
                  : (anxiety ?? 5) >= 4
                    ? "Level 1 bicara sendiri dulu, lalu perlahan ke satu orang terpercaya, baru ke penonton. Setiap level beda isi dan tantangannya, jadi tidak membosankan."
                    : "Kamu tetap mulai dari Level 1 supaya fondasinya kuat, tapi kamu akan cepat naik ke cerita, persuasi, dan panggung. 100 level, 88 materi, 120 topik latihan menunggumu."}
              </span>
            </SpeechBubble>
            <SpeechBubble character="raka" mood="senang" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu" className="mt-3 text-left">
              Aku mulai dari titik yang sama. Kita naik gunungnya bareng, ya.
            </SpeechBubble>
            <div className="mt-6">
              <BigButton onClick={onStartLevel1}>Mulai Level 1</BigButton>
            </div>
          </>
        )}
      </div>
      <div className="mt-4 pb-2">{dots}</div>
    </div>
  );
}


/* ---------- Level terpandu 6 langkah ----------
   Tujuan -> Materi -> Contoh -> Sesi Latihan -> Nilai Diri -> Selesai.
   Satu layar, satu tugas, satu tombol utama. Sesi latihan bisa direkam
   sungguhan di menu Latihan dengan topik & target durasi level ini. */
/* ---------- Umpan balik Bu Laras per bab ----------
   Satu fokus perbaikan yang benar untuk bab itu — bukan pujian
   umum. Dipakai di langkah 5 sesudah latihan, sebelum memilih rasa. */
const CHAPTER_FOCUS: Record<number, string> = {
  1: "Fokus berikutnya: napas 3 putaran dulu, lalu bicara pelan-pelan. Yang dilatih keberanian bersuara, bukan kesempurnaan.",
  2: "Fokus berikutnya: ganti kata “eee…” dengan diam 2 detik, dan akhiri setiap kalimat sampai tuntas. Jeda terdengar lebih percaya diri daripada kata pengisi.",
  3: "Fokus berikutnya: pegang satu ide inti dan maksimal 3 poin, dengan rambu “pertama… selain itu… terakhir…”. Kalau tersesat, kembali ke kartu poinmu.",
  4: "Fokus berikutnya: latih 30 detik pertama sampai hafal alurnya. Pembuka yang lancar menurunkan separuh grogi, sisanya mengikuti.",
  5: "Fokus berikutnya: beri jeda tepat sebelum titik balik ceritamu, dan potong detail yang tidak menggerakkan cerita.",
  6: "Fokus berikutnya: tutup dengan satu ajakan kecil yang bisa dilakukan hari ini, bukan “semoga bermanfaat”.",
  7: "Fokus berikutnya: sampaikan kesimpulan dulu, baru buktinya — dan berhenti tepat waktu. Potong isi, jangan mempercepat tempo.",
  8: "Fokus berikutnya: datang lebih awal, coba mikrofon, dan tatap kiri–tengah–kanan bergantian per pikiran.",
  9: "Fokus berikutnya: dengarkan sampai selesai, ulangi inti pertanyaannya, baru jawab 1–2 kalimat. Mengulang memberi otakmu waktu berpikir.",
  10: "Fokus berikutnya: penutup yang kembali ke pembuka, lalu berhenti. Jangan merusak kalimat terakhir dengan tambahan sesudahnya.",
};

function formatDurasi(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const d = seconds % 60;
  if (m === 0) return `${d} detik`;
  return d === 0 ? `${m} menit` : `${m} menit ${d} detik`;
}

/* Napas singkat 3 putaran sebelum latihan Bab 1 — introvert tidak
   langsung disuruh bicara tanpa menenangkan diri dulu. Boleh dilewati. */
function NapasSingkat() {
  const phases = [
    { label: "Tarik napas", seconds: 4, scale: 1 },
    { label: "Tahan", seconds: 2, scale: 1 },
    { label: "Hembuskan pelan", seconds: 6, scale: 0.62 },
  ];
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [round, setRound] = useState(1);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [count, setCount] = useState(4);
  const phase = phases[phaseIdx]!;

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      if (count > 1) {
        setCount(count - 1);
        return;
      }
      const next = (phaseIdx + 1) % phases.length;
      if (next === 0) {
        if (round >= 3) {
          setRunning(false);
          setDone(true);
          setPhaseIdx(0);
          setCount(4);
          setRound(1);
          return;
        }
        setRound(round + 1);
      }
      setPhaseIdx(next);
      setCount(phases[next]!.seconds);
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, count, phaseIdx, round]);

  if (done) {
    return (
      <p className="mt-3 flex items-center gap-2 rounded-2xl bg-[var(--accent-soft)] px-3.5 py-2.5 text-[14px] font-extrabold text-[var(--accent-text)]" role="status">
        <Check className="h-5 w-5 shrink-0" aria-hidden="true" /> Napas selesai. Sekarang latihan, pelan-pelan saja.
      </p>
    );
  }
  return (
    <div className="game-card mt-3 p-3.5">
      <p className="flex items-center gap-2 text-[14.5px] font-extrabold text-[var(--text)]">
        <Wind className="h-5 w-5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
        Dulu, tenangkan napas 3 putaran
      </p>
      {running ? (
        <div className="mt-2 flex items-center gap-4">
          <span className="flex h-[84px] w-[84px] shrink-0 items-center justify-center" aria-hidden="true">
            <span
              className="block h-[76px] w-[76px] rounded-full bg-[var(--accent)] opacity-80"
              style={{ transform: `scale(${phase.scale})`, transition: `transform ${phase.seconds}s ease-in-out` }}
            />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[17px] font-extrabold text-[var(--text)]" role="status">
              {phase.label}… {count}
            </p>
            <p className="text-[13px] font-bold text-[var(--dim)]">Putaran {round} dari 3 · ikuti lingkarannya</p>
            <button type="button" onClick={() => setRunning(false)} className="py-1.5 font-bold text-[var(--dim)] underline">
              Berhenti
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
          <p className="min-w-0 flex-1 text-[13.5px] leading-snug font-semibold text-[var(--dim)]">
            Tarik 4, tahan 2, hembuskan 6. Boleh dilewati.
          </p>
          <button
            type="button"
            onClick={() => setRunning(true)}
            className="btn-3d shrink-0 rounded-2xl border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 font-black text-[var(--text)]"
          >
            Mulai Napas
          </button>
        </div>
      )}
    </div>
  );
}

export function GuidedLevel({
  state,
  day,
  step,
  setStep,
  onBack,
  onNextDay,
  onPractice,
  onToolkit,
  onAskTeacher,
}: {
  state: AppState;
  day: number;
  step: number;
  setStep: (s: number) => void;
  onBack: () => void;
  onNextDay: (day: number) => void;
  onPractice: (topic: string, targetSeconds?: number) => void;
  onToolkit: () => void;
  onAskTeacher?: (prompt: string) => void;
}) {
  const queryClient = useQueryClient();
  const def = levelDef(day);
  const chapter = chapterOfLevel(day);
  const rec = state.days.find((d) => d.day === day);
  const [wasDone] = useState(() => rec?.done ?? false);
  const [completedThisVisit, setCompletedThisVisit] = useState(false);
  const [repeatMessage, setRepeatMessage] = useState(wasDone);
  const [feeling, setFeeling] = useState<number | null>(null);
  const [error, setError] = useState("");
  // Satu video yang BENAR untuk bab ini (Bab 1 introvert, Bab 2 suara,
  // Bab 3 struktur, dan seterusnya — lihat curriculum.ts), dan hanya
  // di level PERTAMA bab itu. Level lain tidak mengulang video yang
  // sama; videonya selalu ada di Materi > Video. Artikel/reels tidak
  // pernah tampil di sini sebagai "video bantuan".
  const video = day === chapter.from ? VIDEOS.find((v) => v.chapter === chapter.id) : undefined;
  // Sesi rekaman terakhir untuk level ini (bila ada) — bahan umpan
  // balik yang jujur di langkah 5: durasi dan kata pengisi sungguhan.
  const levelSession = state.sessions.find((x) => x.topic === `Level ${day}: ${def.title}`);
  const boss = BOSSES[chapter.id - 1]!;
  const isChapterEnd = day === chapter.to;
  const bossDone = computeGame(state).bossDone[chapter.id - 1] ?? false;
  const effectiveBefore = rec && rec.anxietyBefore >= 0 ? rec.anxietyBefore : (state.profile?.baselineAnxiety ?? 5);
  const totalSteps = 6;

  const save = useMutation({
    mutationFn: (after: number) =>
      api.setDayProgress({ day, done: true, anxietyBefore: effectiveBefore, anxietyAfter: after }),
    onSuccess: () => {
      setError("");
      setRepeatMessage(wasDone || completedThisVisit);
      setCompletedThisVisit(true);
      setStep(6);
    },
    onError: () => {
      playSound("retry");
      setError("Gagal menyimpan. Periksa koneksi, lalu coba lagi.");
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  useEffect(() => {
    document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [step]);

  // Layar Selesai: bunyi selesai level sekali, hanya saat baru masuk
  // langkah 6 (bukan saat layar ini dibuka ulang).
  const prevStep = useRef(step);
  useEffect(() => {
    if (step === 6 && prevStep.current !== 6) playSound("complete");
    prevStep.current = step;
  }, [step]);

  const stepNames = ["Tujuan", "Materi", "Contoh", "Latihan", "Umpan Balik", "Selesai"];
  const practiceTopic = `Level ${day}: ${def.title}`;
  const feedbackGood = levelSession
    ? `Rekaman terakhirmu untuk level ini tercatat ${formatDurasi(levelSession.seconds)}${
        levelSession.seconds >= def.targetSeconds * 0.9
          ? ` — target ${formatDurasi(def.targetSeconds)} tercapai. Yang sudah bagus: kamu mulai, dan kamu menyelesaikannya.`
          : ` dari target ${formatDurasi(def.targetSeconds)}. Belum penuh, dan itu tidak apa-apa — yang sudah bagus: kamu berani mulai dan suaramu terekam.`
      }${levelSession.words > 0 ? ` Transkripnya ${levelSession.words} kata dengan ${levelSession.fillers} kata pengisi (“eee/anu”).` : ""}`
    : "Yang sudah bagus: kamu benar-benar melakukan latihannya sampai selesai, bukan cuma membacanya. Di public speaking, itu bedanya tahu dan bisa.";
  const feedbackFocus =
    levelSession && levelSession.seconds < def.targetSeconds * 0.6
      ? `Fokus berikutnya: tambah durasinya sedikit saja, menuju ${formatDurasi(def.targetSeconds)}. Tambah satu contoh atau satu cerita pendek — jangan mempercepat tempo.`
      : (CHAPTER_FOCUS[chapter.id] ?? CHAPTER_FOCUS[1]!);

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 pt-1">
        <button type="button" onClick={onBack} aria-label="Kembali ke Gunung" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] font-bold text-[var(--dim)]">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)]" role="progressbar" aria-valuenow={step} aria-valuemax={totalSteps} aria-label={`Langkah ${step} dari ${totalSteps}: ${stepNames[step - 1]}`}>
          <div className="progress-fill h-full rounded-full bg-[var(--accent)]" style={{ width: `${(step / totalSteps) * 100}%` }} />
        </div>
        <span className="shrink-0 text-sm font-black text-[var(--dim)]">{step}/{totalSteps}</span>
      </div>
      <ol className="mt-2 flex flex-wrap gap-1.5" aria-label={`Langkah ${step} dari 6: ${stepNames[step - 1]}`}>
        {stepNames.map((n, i) => (
          <li key={n} aria-current={i + 1 === step ? "step" : undefined} className={`rounded-full px-2.5 py-1 text-[11.5px] font-black ${i + 1 === step ? "bg-[var(--accent)] text-white" : i + 1 < step ? "bg-[var(--accent-soft)] text-[var(--accent-text)]" : "bg-[var(--surface-2)] text-[var(--dim)]"}`}>
            {i + 1}. {n}
          </li>
        ))}
      </ol>
      <p className="mt-2 text-[13px] font-extrabold text-[var(--accent-text)]">
        Level {day} · Langkah {step} dari 6 · {stepNames[step - 1]}
      </p>
      <h1 className="font-display text-[24px] leading-tight font-black text-[var(--text)]">{def.title}</h1>

      <div className="pop-in mt-3" key={step}>
        {step === 1 && (
          <div className="text-center">
            <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={72} name="Bibo · Tujuan level ini" className="text-left">
              <span className="text-[17px] leading-relaxed">{def.goal}</span>
            </SpeechBubble>
            <div className="game-card mt-3 p-3.5 text-left">
              <p className="font-display text-[15px] font-extrabold text-[var(--text)]">Yang akan kamu lakukan · ±{def.minutes} menit</p>
              <ol className="mt-1.5 space-y-1 text-[14px] font-semibold text-[var(--text)]">
                <li>1. Baca materi singkat dari Bu Laras</li>
                <li>2. Lihat contohnya dari Sinta{video ? ", plus video bab ini" : ""}</li>
                <li>3. Latihan bicara — boleh rekam, boleh tanpa rekam</li>
                <li>4. Umpan balik Bu Laras, pilih rasamu, selesai dan dapat XP</li>
              </ol>
              <p className="mt-2 text-[13px] font-bold text-[var(--dim)]">
                {def.kind === "Misi Nyata"
                  ? "Level ini latihan di dunia nyata dengan orang sungguhan. Kecil saja langkahnya — selesai saja sudah menang."
                  : def.kind === "Ujian Bab"
                    ? "Ini ujian bab: pakai semua yang sudah kamu latih di bab ini. Bukan soal sempurna, tapi selesai dengan tenang."
                    : "Sendirian saja, tidak ada yang menilai. Berhenti di tengah juga boleh."}
              </p>
            </div>
            <div className="mt-4">
              <BigButton onClick={() => setStep(2)}>Mulai</BigButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={56} name="Bu Laras · Materi singkat" className="mt-1">
              {def.lesson}
            </SpeechBubble>
            {onAskTeacher && (
              <button
                type="button"
                onClick={() =>
                  onAskTeacher(
                    `[Mode: Belajar] Aku sedang di Level ${day}: ${def.title} (Bab ${chapter.id}: ${chapter.title}). Ajari aku materi level ini langkah demi langkah dengan contoh kalimat, lalu beri aku satu latihan kecil.`,
                  )
                }
                className="mt-3 flex w-full items-center justify-center gap-1.5 py-2 font-bold text-[#0f7fb8] underline"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Belum paham? Minta Guru AI mengajari
              </button>
            )}
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(3)}>Lanjut</BigButton>
              <button type="button" onClick={() => setStep(1)} className="w-full py-2 font-bold text-[var(--dim)] underline">Kembali</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={56} name="Sinta · Contohnya begini" className="mt-1">
              {def.example}
            </SpeechBubble>
            {!video && (
              <SpeechBubble character="tini" mood="senang" pose="tepuk" avatarSize={44} name="Tini · Penonton" className="mt-3">
                Jelas dan tenang. Aku bisa mengikuti maksudnya!
              </SpeechBubble>
            )}
            {video && (
              <div className="game-card mt-3 p-3.5">
                <p className="font-display text-[15.5px] font-extrabold text-[var(--text)]">
                  Video Bab {chapter.id} · {chapter.title}
                </p>
                <p className="mb-2.5 text-[13px] leading-snug font-semibold text-[var(--dim)]">
                  {video.title} · kanal {video.creator}. Subtitle menyala, boleh dilewati.
                </p>
                <VideoPlayer video={video} />
              </div>
            )}
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(4)}>Lanjut ke Latihan</BigButton>
              <button type="button" onClick={() => setStep(2)} className="w-full py-2 font-bold text-[var(--dim)] underline">Kembali ke Materi</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <SpeechBubble character="laras" mood="semangat" pose="bicara" avatarSize={52} name="Bu Laras · Instruksi latihan" className="mt-1">
              Pelan-pelan saja, tidak perlu sempurna. Target sekitar {Math.max(1, Math.round(def.targetSeconds / 60))} menit.
            </SpeechBubble>
            {chapter.id === 1 && <NapasSingkat />}
            {chapter.id >= 3 && (
              <AudienceRow size={46} caption="Bayangkan Tini, Nadia, Pak Dedi & Raka mendengarkanmu." className="mt-3" />
            )}
            <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={48} name="Bibo · Tugasmu" className="mt-3">
              <span className="text-[17px] leading-relaxed font-bold">{def.task}</span>
            </SpeechBubble>
            <div className="mt-4 space-y-2">
              <BigButton
                onClick={() => {
                  setStep(5);
                  onPractice(practiceTopic, def.targetSeconds);
                }}
              >
                <Mic className="h-5 w-5" aria-hidden="true" /> Rekam Latihan Ini
              </BigButton>
              <button type="button" onClick={() => setStep(5)} className="btn-3d flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 font-black tracking-wide text-[var(--text)] uppercase">
                <Check className="h-5 w-5" aria-hidden="true" /> Sudah Kulakukan
              </button>
              {chapter.id > 1 && (
                <button type="button" onClick={onToolkit} className="flex w-full items-center justify-center gap-1.5 py-1 font-bold text-[var(--accent-text)] underline">
                  <Wind className="h-4 w-4" aria-hidden="true" /> Grogi? Tenangkan napas dulu
                </button>
              )}
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={52} name="Bu Laras · Umpan balik untukmu" className="mt-1">
              <span className="block">{feedbackGood}</span>
              <span className="mt-1.5 block">{feedbackFocus}</span>
            </SpeechBubble>
            <p className="mt-4 text-[15px] font-extrabold text-[var(--text)]">Gimana rasanya sekarang?</p>
            <p className="text-[13px] font-semibold text-[var(--dim)]">Pilih wajah Raka yang paling mirip rasamu. Jujur saja.</p>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {(
                [
                  ["senang", "Tenang", 2],
                  ["netral", "Lumayan", 4],
                  ["grogi", "Masih grogi", 6],
                  ["grogi-banget", "Grogi banget", 8],
                ] as [AvatarMood, string, number][]
              ).map(([mood, label, value]) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={feeling === value}
                  onClick={() => setFeeling(value)}
                  className={`btn-3d flex min-w-0 flex-col items-center gap-1 rounded-2xl px-1 py-2.5 text-[11.5px] leading-tight font-extrabold ${
                    feeling === value
                      ? "border-[var(--accent-strong)] bg-[var(--accent)] text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
                  }`}
                >
                  <CharacterAvatar character="raka" mood={mood} size={56} decorative />
                  {label}
                </button>
              ))}
            </div>
            {error && (
              <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">
                {error}
              </p>
            )}
            <div className="mt-4 space-y-2">
              {/* Tanpa bunyi ketuk: bunyi selesai level menyusul saat tersimpan. */}
              <BigButton sound="none" disabled={feeling === null || save.isPending} onClick={() => feeling !== null && save.mutate(feeling)}>
                {save.isPending ? "Menyimpan…" : "Selesai"}
              </BigButton>
              <button type="button" onClick={() => setStep(4)} className="w-full py-2 font-bold text-[var(--dim)] underline">Kembali ke Latihan</button>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="text-center">
            <div className="flex items-end justify-center gap-2">
              <CharacterAvatar character="tini" mood="semangat" pose="tepuk" size={56} decorative />
              <Mascot size={80} mood="bangga" pose="tepuk" />
              <CharacterAvatar character="raka" mood="bangga" pose="tepuk" size={56} decorative />
            </div>
            <div className="mt-1 flex justify-center">
              <Stars value={Math.max(1, dayStars({ done: true, anxietyBefore: effectiveBefore, anxietyAfter: feeling ?? rec?.anxietyAfter ?? -1 }))} size="h-9 w-9" />
            </div>
            <h2 className="font-display mt-2 text-3xl font-black text-[var(--text)]">Level {day} Selesai!</h2>
            <SpeechBubble character="laras" mood="bangga" pose="tepuk" avatarSize={52} name="Bu Laras · Gurumu" className="mx-auto mt-3 max-w-sm text-left">
              {repeatMessage
                ? "Kamu mengulang level ini. Pengulangan membuatmu makin berani."
                : `Kerja bagus! Kamu dapat +${XP.day} XP dan naik satu langkah di gunung.`}
            </SpeechBubble>
            {isChapterEnd && !bossDone && (
              <SpeechBubble character="tini" mood="semangat" pose="tepuk" avatarSize={48} name="Tini · Penontonmu" className="mx-auto mt-3 max-w-sm text-left">
                Bab {chapter.id} selesai! Berikutnya: <strong>{boss.title}</strong> — {boss.challenge}
              </SpeechBubble>
            )}
            {day === TOTAL_LEVELS && (
              <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={48} name="Sinta" className="mx-auto mt-3 max-w-sm text-left">
                Puncak tercapai! Kamu menyelesaikan 100 level. Kamu public speaker handal.
              </SpeechBubble>
            )}
            <div className="mt-5 space-y-2">
              {isChapterEnd && !bossDone ? (
                <BigButton onClick={() => onPractice(boss.topic, boss.minSeconds)}>
                  Mulai Tantangan Akhir Bab
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </BigButton>
              ) : day < TOTAL_LEVELS ? (
                <BigButton onClick={() => onNextDay(day + 1)}>
                  Naik ke Level {day + 1}
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </BigButton>
              ) : (
                <BigButton onClick={onBack}>
                  <Star className="h-5 w-5" aria-hidden="true" /> Lihat Puncak Gunung
                </BigButton>
              )}
              <button type="button" onClick={() => setStep(1)} className="flex w-full items-center justify-center gap-1.5 py-2 font-bold text-[var(--dim)] underline">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Ulangi Level Ini
              </button>
              <button type="button" onClick={onBack} className="w-full py-2 font-bold text-[var(--dim)] underline">
                Kembali ke Gunung
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
