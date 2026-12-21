// Alur pemula Belajar Public Speaking: perkenalan singkat -> 3 pertanyaan mudah -> level
// terpandu satu langkah per layar (Tujuan, Teknik, Video bila ada, Contoh,
// Selesai). Satu layar, satu tugas, satu tombol utama.
import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, ChevronRight, Mic, RotateCcw, Sparkles, Star, Volume2, Wind, Zap } from "lucide-react";
import { api } from "./api";
import { TOTAL_LEVELS, VIDEOS, chapterOfLevel, levelDef } from "./curriculum";
import { BOSSES, XP, computeGame, dayStars } from "./game";
import { AudienceRow, CharacterAvatar, Mascot, SpeechBubble, Stars, type AvatarMood, type CharacterId } from "./game-ui";
import type { AppState } from "./types";
import { playSound, type SoundKind } from "./sound";
import { VideoChoice, biboSummary } from "./VideoBibo";
import { randomTopic } from "./content";
import { ReadAloud, stopAllNarration } from "./ReadAloud";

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
    text: "Ini kuliah jurusan Public Speaking dan Ilmu Komunikasi. Dari berani beli kuota di warung, sampai jualan mobil dan pidato panggung.",
  },
  {
    character: "bibo",
    mood: "semangat",
    title: "Caranya gampang",
    text: "8 semester, 13 mata kuliah, 100 pertemuan. Satu tombol Lanjut, satu pertemuan kecil setiap hari. Itu saja.",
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
              Aku mulai dari titik yang sama. Kita kuliah bareng, ya.
            </SpeechBubble>
            <div className="mt-6">
              <BigButton onClick={onStartLevel1}>Mulai Kuliah</BigButton>
            </div>
          </>
        )}
      </div>
      <div className="mt-4 pb-2">{dots}</div>
    </div>
  );
}


/* ---------- Level terpandu, satu langkah per layar ----------
   Tujuan -> Materi -> Contoh -> Sesi Latihan -> Nilai Diri -> Selesai.
   Satu layar, satu tugas, satu tombol utama. Sesi latihan bisa direkam
   sungguhan di menu Latihan dengan topik & target durasi level ini. */
/* ---------- Umpan balik Bu Laras per bab ----------
   Satu fokus perbaikan yang benar untuk bab itu — bukan pujian
   umum. Dipakai di langkah 5 sesudah latihan, sebelum memilih rasa. */
const CHAPTER_FOCUS: Record<number, string> = {
  1: "Fokus berikutnya: napas 3 putaran, lalu bicara pelan. Yang dilatih keberanian bersuara, bukan kesempurnaan.",
  2: "Fokus berikutnya: hafalkan satu kalimat lengkapmu (sapa, kebutuhan, terima kasih) sampai keluar tanpa berpikir.",
  3: "Fokus berikutnya: satu pertanyaan jelas, dengarkan, ulangi intinya. Jangan minta maaf berlebihan.",
  4: "Fokus berikutnya: tanya pertanyaan terbuka lalu dengarkan sampai selesai. Pendengar baik selalu disukai.",
  5: "Fokus berikutnya: tulis tiga baris sebelum menelepon — siapa kamu, keperluan, yang kamu butuhkan.",
  6: "Fokus berikutnya: satu ide inti, maksimal tiga poin, jeda sebelum kalimat penting.",
  7: "Fokus berikutnya: kesimpulan dulu, bukti menyusul, berhenti tepat waktu.",
  8: "Fokus berikutnya: cerita nyata (STAR) mengalahkan kata sifat. Siapkan dua cerita andalan.",
  9: "Fokus berikutnya: gali kepentingan dulu, konsesi selalu bersyarat, diam sesudah menyebut angka.",
  10: "Fokus berikutnya: bertanya lebih banyak daripada bicara. Keberatan digali, bukan dilawan.",
  11: "Fokus berikutnya: kualifikasi lima hal, ajak test drive, follow-up disiplin. Sistem mengalahkan semangat sesaat.",
  12: "Fokus berikutnya: kalimat pertama hafal alurnya, jeda berani, tatap orang paling belakang.",
  13: "Fokus berikutnya: dengar, ulangi, jawab singkat. Penutup yang kembali ke pembuka, lalu berhenti.",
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

/* ---------- Kuis cek paham PER LEVEL ----------
   Satu soal tentang teknik level INI yang baru saja dipraktikkan:
   inti tekniknya melawan inti teknik level lain yang jauh. Tidak
   pernah berulang antarlevel, jawaban langsung dibahas dengan
   contoh level ini, dan salah pun tidak menghalangi lanjut. */
function intiTeknik(lesson: string): string {
  const parts = lesson.split(/(?<=\.)\s+/);
  let out = parts[0] ?? lesson;
  if (out.length < 45 && parts[1]) out = `${out} ${parts[1]}`;
  return out;
}
function quizFor(day: number): { q: string; options: string[]; correct: number; why: string } {
  const def = levelDef(day);
  const other = (n: number) => levelDef(((day + n - 1) % TOTAL_LEVELS) + 1);
  const correctText = intiTeknik(def.lesson);
  const pool = [correctText, intiTeknik(other(23).lesson), intiTeknik(other(57).lesson)];
  const shift = day % 3;
  const options = pool.map((_, i) => pool[(i + shift) % 3]!);
  return {
    q: `Mana inti materi Pertemuan ${day} yang barusan kamu praktikkan?`,
    options,
    correct: options.indexOf(correctText),
    why: `Inti level ini: ${correctText} Contohnya tadi: ${def.example}`,
  };
}

/** Langkah level ini, urut. Video hanya bila bab ini memang punya
 *  video teknik dan ini level pertamanya — tidak ada langkah kosong. */
export function levelSteps(day: number): string[] {
  const chapter = chapterOfLevel(day);
  const hasVideo = VIDEOS.some((v) => v.level === day);
  return [
    "Tujuan",
    "Materi Kuliah",
    ...(hasVideo ? ["Video"] : []),
    "Contoh Siap Ucap",
    "Praktik",
    "Kuis",
    "Umpan Balik & Evaluasi",
    "Selesai",
  ];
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
  const [quizPick, setQuizPick] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [showRead, setShowRead] = useState(false);
  const steps = levelSteps(day);
  const totalSteps = steps.length;
  const cur = Math.min(Math.max(step, 1), totalSteps);
  const stepName = steps[cur - 1]!;
  const goStep = (name: string) => setStep(steps.indexOf(name) + 1);
  const video = VIDEOS.find((v) => v.level === day);
  const levelSession = state.sessions.find((x) => (x.topic === `Pertemuan ${day}: ${def.title}` || x.topic === `Level ${day}: ${def.title}`));
  const boss = BOSSES[chapter.id - 1]!;
  const isChapterEnd = day === chapter.to;
  const bossDone = computeGame(state).bossDone[chapter.id - 1] ?? false;
  const effectiveBefore = rec && rec.anxietyBefore >= 0 ? rec.anxietyBefore : (state.profile?.baselineAnxiety ?? 5);
  const quiz = quizFor(day);
  // Pengulangan terjadwal: level selesai paling lama yang sudah lewat
  // 3 hari — diulang 1 menit supaya tekniknya tidak hilang. Opsional,
  // ditawarkan sesudah level selesai, tidak pernah menghalangi.
  // Selesai level TIDAK membuang pengguna ke Beranda/peta: tombol utama
  // melanjutkan alur ke level berikutnya yang belum selesai. Keluar
  // hanya bila pengguna sendiri memilihnya.
  const doneDays = new Set(state.days.filter((d) => d.done).map((d) => d.day));
  doneDays.add(day);
  const nextLevel =
    Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1).find((d) => d > day && !doneDays.has(d)) ??
    Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1).find((d) => !doneDays.has(d)) ??
    null;
  const reviewDay = state.days
    .filter((d) => d.done && d.day !== day && d.done_at && Date.now() - new Date(d.done_at).getTime() >= 3 * 86400000)
    .sort((a, b) => (a.done_at ?? "").localeCompare(b.done_at ?? ""))[0];

  const save = useMutation({
    mutationFn: (after: number) =>
      api.setDayProgress({ day, done: true, anxietyBefore: effectiveBefore, anxietyAfter: after }),
    onSuccess: () => {
      setError("");
      setRepeatMessage(wasDone || completedThisVisit);
      setCompletedThisVisit(true);
      goStep("Selesai");
    },
    onError: () => {
      playSound("retry");
      setError("Gagal menyimpan. Periksa koneksi, lalu coba lagi.");
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  useEffect(() => {
    document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [cur]);

  // Aturan pengguna: soal pilihan jawaban TANPA suara. Narasi materi /
  // Video Bibo berhenti begitu masuk soal, dan di soal tidak ada tombol
  // suara maupun bunyi pilihan.
  useEffect(() => {
    if (stepName === "Kuis") stopAllNarration();
  }, [stepName]);

  const prevStep = useRef(stepName);
  useEffect(() => {
    if (stepName === "Selesai" && prevStep.current !== "Selesai") playSound("complete");
    prevStep.current = stepName;
  }, [stepName]);

  const practiceTopic = `Pertemuan ${day}: ${def.title}`;
  // Umpan balik guru: SATU yang sudah bagus dan SATU fokus, dipilih
  // dari rekaman sungguhan level ini (durasi, tempo, kata pengisi) —
  // bukan pujian umum yang sama untuk semua orang.
  const wpm = levelSession && levelSession.seconds > 0 && levelSession.words > 0
    ? Math.round((levelSession.words / levelSession.seconds) * 60)
    : 0;
  const feedbackGood = !levelSession
    ? "Kamu benar-benar melakukan latihannya, bukan cuma membacanya. Di public speaking, itu bedanya tahu dan bisa."
    : levelSession.seconds >= def.targetSeconds * 0.9
      ? `Rekamanmu ${formatDurasi(levelSession.seconds)} — target ${formatDurasi(def.targetSeconds)} tercapai. Kamu mulai, dan kamu menyelesaikannya.${wpm && wpm <= 165 ? ` Tempomu sekitar ${wpm} kata per menit, enak diikuti.` : ""}`
      : `Suaramu terekam ${formatDurasi(levelSession.seconds)}. Belum penuh dari target ${formatDurasi(def.targetSeconds)}, dan itu tidak apa-apa — yang sudah bagus: kamu berani mulai.`;
  const feedbackFocus =
    levelSession && levelSession.fillers >= 6
      ? `Kata pengisi (“eee/anu”) keluar ${levelSession.fillers} kali. Ulangan 1 menitmu: ganti setiap “eee” dengan diam 2 detik. Jangan targetkan nol, cukup berkurang.`
      : wpm > 165
        ? `Tempomu sekitar ${wpm} kata per menit — itu ngebut, tanda grogi. Ulangan 1 menitmu: bicara lebih pelan dan beri jeda di setiap titik.`
        : levelSession && levelSession.seconds < def.targetSeconds * 0.6
          ? `Tambah durasinya sedikit saja menuju ${formatDurasi(def.targetSeconds)}: tambah satu contoh atau cerita pendek, jangan mempercepat tempo.`
          : (CHAPTER_FOCUS[chapter.id] ?? CHAPTER_FOCUS[1]!);

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 pt-1">
        <button type="button" onClick={onBack} aria-label="Kembali ke Beranda" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] font-bold text-[var(--dim)]">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)]" role="progressbar" aria-valuenow={cur} aria-valuemax={totalSteps} aria-label={`Langkah ${cur} dari ${totalSteps}: ${stepName}`}>
          <div className="progress-fill h-full rounded-full bg-[var(--accent)]" style={{ width: `${(cur / totalSteps) * 100}%` }} />
        </div>
        <span className="shrink-0 text-sm font-black text-[var(--dim)]">{cur}/{totalSteps}</span>
      </div>
      <p className="mt-2 text-[13px] font-extrabold text-[var(--accent-text)]">
        Pertemuan {day} · {chapter.title} · Langkah {cur} dari {totalSteps} · {stepName}
      </p>
      <h1 className="font-display text-[24px] leading-tight font-black text-[var(--text)]">{def.title}</h1>

      <div className="pop-in mt-3" key={stepName}>
        {stepName === "Tujuan" && (
          <div>
            <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={64} name="Bibo · Tujuan pertemuan ini" className="text-left">
              <span className="text-[17px] leading-relaxed">{def.goal}</span>
            </SpeechBubble>
            <p className="mt-3 rounded-2xl bg-[var(--surface-2)] px-3.5 py-2.5 text-[13.5px] leading-snug font-bold text-[var(--text)]">
              Hari ini kamu bicara sekitar {formatDurasi(def.targetSeconds)}
              {def.kind === "Misi Nyata" ? " di dunia nyata, langkah kecil saja" : def.kind === "Ujian Bab" ? " memakai semua teknik mata kuliah ini" : chapter.id === 1 ? ", sendirian, tidak ada yang menilai" : ""}.
              Membacanya cuma sebentar — sebagian besar waktumu untuk bicara.
            </p>
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(cur + 1)}>Mulai</BigButton>
              <button type="button" onClick={() => goStep("Praktik")} className="flex w-full items-center justify-center gap-1.5 py-2 font-bold text-[var(--accent-text)] underline">
                <Mic className="h-4 w-4" aria-hidden="true" /> Sudah paham tekniknya — langsung bicara
              </button>
            </div>
          </div>
        )}

        {stepName === "Materi Kuliah" && (
          <div>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={56} name="Bu Laras · Tekniknya, singkat saja" className="mt-1">
              {def.lesson}
            </SpeechBubble>
            <button
              type="button"
              data-sound="none"
              aria-expanded={showRead}
              onClick={() => setShowRead((v) => !v)}
              className="btn-3d mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
            >
              <Volume2 className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />
              {showRead ? "Tutup Bacaan Suara" : "Dengarkan Materi Ini"}
            </button>
            {showRead && (
              <div className="mt-3">
                <ReadAloud
                  hasGeminiKey={state.ai.keys.some((k) => k.provider === "gemini")}
                  parts={[
                    { label: "Tujuan", text: def.goal },
                    { label: "Materi Kuliah", text: def.lesson },
                    { label: "Contoh Siap Ucap", text: def.example },
                  ]}
                />
              </div>
            )}
            {onAskTeacher && (
              <button
                type="button"
                onClick={() =>
                  onAskTeacher(
                    `[Mode: Belajar] Aku sedang di Pertemuan ${day}: ${def.title} (mata kuliah ${chapter.title}). Ajari aku teknik level ini langkah demi langkah dengan contoh kalimat, lalu beri aku satu latihan kecil.`,
                  )
                }
                className="mt-3 flex w-full items-center justify-center gap-1.5 py-2 font-bold text-[#0f7fb8] underline"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Belum paham? Minta Guru AI mengajari
              </button>
            )}
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(cur + 1)}>Lanjut</BigButton>
              <button type="button" onClick={() => setStep(cur - 1)} className="w-full py-2 font-bold text-[var(--dim)] underline">Kembali</button>
            </div>
          </div>
        )}

        {stepName === "Video" && video && (
          <div>
            <div className="mt-2">
              <p className="font-display text-[15px] leading-tight font-extrabold text-[var(--text)]">{video.title}</p>
              <p className="mb-2.5 text-[13px] font-semibold text-[var(--dim)]">Kanal {video.creator} · diputar di sini</p>
              <VideoChoice video={video} defaultTab="bibo" />
            </div>
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(cur + 1)}>Lanjut ke Contoh</BigButton>
              <button type="button" onClick={() => goStep("Praktik")} className="w-full py-2 font-bold text-[var(--dim)] underline">Lewati video, langsung bicara</button>
            </div>
          </div>
        )}

        {stepName === "Contoh Siap Ucap" && (
          <div>
            <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={56} name="Sinta · Contohnya begini" className="mt-1">
              {def.example}
            </SpeechBubble>
            <p className="mt-3 text-[13.5px] font-bold text-[var(--dim)]">
              Ucapkan contoh itu keras-keras sekali, dengan suaramu sendiri. Sekarang giliranmu.
            </p>
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(cur + 1)}>
                <Mic className="h-5 w-5" aria-hidden="true" /> Sekarang Aku Bicara
              </BigButton>
              <button type="button" onClick={() => setStep(cur - 1)} className="w-full py-2 font-bold text-[var(--dim)] underline">Kembali</button>
            </div>
          </div>
        )}

        {stepName === "Praktik" && (
          <div>
            {chapter.id === 1 && <NapasSingkat />}
            {chapter.id >= 6 && def.kind !== "Misi Nyata" && (
              <AudienceRow size={46} caption="Bayangkan Tini, Nadia, Pak Dedi & Raka mendengarkanmu." className="mt-1" />
            )}
            <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={52} name={`Bibo · Tugasmu · sekitar ${formatDurasi(def.targetSeconds)}`} className="mt-3">
              <span className="text-[17px] leading-relaxed font-bold">{def.task}</span>
              {video && biboSummary(video.id) && (
                <span className="mt-1.5 block text-[13.5px] leading-snug font-semibold text-[var(--dim)]">
                  Pakai teknik Video Bibo tadi — {biboSummary(video.id)!.teknik}. Mulai dari kalimat contohnya: {biboSummary(video.id)!.contoh}
                </span>
              )}
            </SpeechBubble>
            <p className="mt-3 rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[14px] leading-relaxed font-bold text-[var(--text)]">
              <span className="block text-[11.5px] font-black tracking-wide text-[var(--dim)] uppercase">Kalimat siap ucap — boleh persis ini dulu</span>
              {def.example}
            </p>
            <div className="mt-4 space-y-2">
              <BigButton
                onClick={() => {
                  goStep("Kuis");
                  onPractice(practiceTopic, def.targetSeconds);
                }}
              >
                <Mic className="h-5 w-5" aria-hidden="true" /> Rekam &amp; Dengarkan Diriku
              </BigButton>
              <button type="button" onClick={() => goStep("Kuis")} className="btn-3d flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 font-black tracking-wide text-[var(--text)] uppercase">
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

        {stepName === "Kuis" && (
          <div>
            <SpeechBubble character="laras" mood="berpikir" pose="mendengar" avatarSize={52} name="Bu Laras · Satu soal, teknik yang barusan kamu pakai" className="mt-1">
              <span className="text-[16px] leading-relaxed font-bold">{quiz.q}</span>
            </SpeechBubble>
            <div className="mt-3 space-y-2">
              {quiz.options.map((o, i) => {
                const picked = quizPick === i;
                const showRight = quizPick !== null && i === quiz.correct;
                return (
                  <button
                    key={o}
                    type="button"
                    aria-pressed={picked}
                    data-sound="none"
                    onClick={() => setQuizPick(i)}
                    className={`btn-3d flex w-full items-center justify-between gap-2 rounded-2xl px-4 py-3 text-left font-bold ${
                      showRight
                        ? "border-[var(--accent-strong)] bg-[var(--accent-soft)] text-[var(--text)]"
                        : picked
                          ? "border-[#c77400] bg-[var(--amber-soft)] text-[var(--text)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
                    }`}
                  >
                    <span className="min-w-0 flex-1">{o}</span>
                    {showRight && <Check className="h-5 w-5 shrink-0 text-[var(--accent-text)]" strokeWidth={3} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            {quizPick !== null && (
              <SpeechBubble character="raka" mood={quizPick === quiz.correct ? "senang" : "netral"} pose="bicara" avatarSize={44} name={quizPick === quiz.correct ? "Raka · Betul!" : "Raka · Belum, dan itu wajar"} className="mt-3">
                {quiz.why}
              </SpeechBubble>
            )}
            <div className="mt-4">
              <BigButton sound="none" disabled={quizPick === null} onClick={() => setStep(cur + 1)}>
                {quizPick === null ? "Pilih Jawaban Dulu" : "Lanjut"}
              </BigButton>
            </div>
          </div>
        )}

        {stepName === "Umpan Balik & Evaluasi" && (
          <div>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={52} name="Bu Laras · Umpan balik untukmu" className="mt-1">
              <span className="block"><strong>Yang sudah bagus:</strong> {feedbackGood}</span>
              <span className="mt-1.5 block"><strong>Satu fokus berikutnya:</strong> {feedbackFocus}</span>
            </SpeechBubble>
            <button
              type="button"
              onClick={() => onPractice(`Ulangan Level ${day}: ${def.title}`, 60)}
              className="btn-3d mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" /> Ulangi 1 Menit dengan Fokus Itu
            </button>
            <p className="mt-1.5 text-center text-[12.5px] font-bold text-[var(--dim)]">
              Ulangan singkat sesudah umpan balik adalah cara tercepat naik kelas. Boleh dilewati kalau sudah cukup.
            </p>
            <p className="mt-4 text-[15px] font-extrabold text-[var(--text)]">Gimana rasanya sekarang?</p>
            <div className="mt-2 grid grid-cols-4 gap-2">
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
                  <CharacterAvatar character="raka" mood={mood} size={52} decorative />
                  {label}
                </button>
              ))}
            </div>
            {error && (
              <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">{error}</p>
            )}
            <div className="mt-4">
              <BigButton sound="none" disabled={feeling === null || save.isPending} onClick={() => feeling !== null && save.mutate(feeling)}>
                {save.isPending ? "Menyimpan…" : feeling === null ? "Pilih Rasamu Dulu" : "Selesai"}
              </BigButton>
            </div>
          </div>
        )}

        {stepName === "Selesai" && (
          <div className="text-center">
            <div className="flex items-end justify-center gap-2">
              <CharacterAvatar character="tini" mood="semangat" pose="tepuk" size={52} decorative />
              <Mascot size={76} mood="bangga" pose="tepuk" />
              <CharacterAvatar character="raka" mood="bangga" pose="tepuk" size={52} decorative />
            </div>
            <div className="mt-1 flex justify-center">
              <Stars value={Math.max(1, dayStars({ done: true, anxietyBefore: effectiveBefore, anxietyAfter: feeling ?? rec?.anxietyAfter ?? -1 }))} size="h-9 w-9" />
            </div>
            <h2 className="font-display mt-2 text-3xl font-black text-[var(--text)]">Pertemuan {day} Selesai!</h2>
            <SpeechBubble character="laras" mood="bangga" pose="tepuk" avatarSize={48} name="Bu Laras · Gurumu" className="mx-auto mt-3 max-w-sm text-left">
              {repeatMessage
                ? "Kamu mengulang level ini. Pengulangan membuatmu makin berani."
                : `Kerja bagus! Kamu dapat +${XP.day} XP. Besok satu level lagi — kecil, tapi jalan terus.`}
            </SpeechBubble>
            {isChapterEnd && !bossDone && (
              <SpeechBubble character="tini" mood="semangat" pose="tepuk" avatarSize={44} name="Tini · Penontonmu" className="mx-auto mt-3 max-w-sm text-left">
                Mata kuliah {chapter.title} selesai! Berikutnya: <strong>{boss.title}</strong> — {boss.challenge}
              </SpeechBubble>
            )}
            {day === TOTAL_LEVELS && (
              <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={44} name="Sinta" className="mx-auto mt-3 max-w-sm text-left">
                Wisuda! 100 pertemuan selesai, dari warung sampai panggung. Kamu master komunikasi.
              </SpeechBubble>
            )}
            <div className="mt-5 space-y-2">
              {nextLevel !== null ? (
                <BigButton onClick={() => onNextDay(nextLevel)}>
                  Lanjut Pertemuan {nextLevel}
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </BigButton>
              ) : (
                <BigButton onClick={onBack}>
                  <Star className="h-5 w-5" aria-hidden="true" /> Semua Selesai — Wisuda
                </BigButton>
              )}
              {nextLevel !== null && (
                <p className="text-[13px] font-bold text-[var(--dim)]">
                  Berikutnya: {levelDef(nextLevel).title} · langsung lanjut, tanpa kembali ke peta
                </p>
              )}
              {isChapterEnd && !bossDone && (
                <button
                  type="button"
                  onClick={() => onPractice(boss.topic, boss.minSeconds)}
                  className="btn-3d flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
                >
                  <Star className="h-5 w-5 shrink-0" aria-hidden="true" /> Ujian Mata Kuliah Dulu
                </button>
              )}
              {reviewDay && (
                <button
                  type="button"
                  onClick={() => onPractice(`Pengulangan Level ${reviewDay.day}: ${levelDef(reviewDay.day).title}`, 60)}
                  className="btn-3d flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
                >
                  <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" /> Pengulangan 1 Menit: Level {reviewDay.day}
                </button>
              )}
              <button
                type="button"
                onClick={() => onPractice(`Dadakan: ${randomTopic()}`, 60)}
                className="btn-3d flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
              >
                <Zap className="h-5 w-5 shrink-0" aria-hidden="true" /> Masih Semangat? Dadakan 1 Menit
              </button>
              <button type="button" onClick={onBack} className="w-full py-2 font-bold text-[var(--dim)] underline">
                Keluar — cukup hari ini, kembali ke Beranda
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* Satu pintu: langkah yang belum selesai di tengah level disimpan di
   perangkat ini, supaya tombol utama Beranda meneruskan persis di
   langkah itu — bukan mengulang dari awal dan bukan menebak-nebak. */
export const RESUME_KEY = "bicara-resume-v2";
export function readResume(): { day: number; step: number } | null {
  try {
    const raw = window.localStorage.getItem(RESUME_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as { day?: number; step?: number };
    if (!v.day || !v.step || v.day < 1 || v.day > TOTAL_LEVELS) return null;
    const steps = levelSteps(v.day);
    if (v.step < 2 || v.step >= steps.length) return null;
    return { day: v.day, step: v.step };
  } catch {
    return null;
  }
}
