// Alur pemula Belajar Public Speaking: perkenalan singkat -> 3 pertanyaan mudah -> level
// terpandu satu langkah per layar (Tujuan, Teknik, Video bila ada, Contoh,
// Selesai). Satu layar, satu tugas, satu tombol utama.
import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, ChevronRight, GraduationCap, Mic, Sparkles, Star, Volume2, Wind } from "lucide-react";
import { api } from "./api";
import { TOTAL_LEVELS, VIDEOS, chapterOfLevel, levelDef, levelSteps } from "./curriculum";

export { RESUME_KEY, levelSteps, readResume } from "./curriculum";
import { XP, computeGame } from "./game";
import { bintangPertemuan, type BuktiPertemuan } from "./bukti";
import { latihanRekamOf } from "./kuliah";
import { RUBRIK_UJIAN, kuisSkenario } from "./pendalaman";
import { capaianOf, checkpointSesudah, mendengarOf, teoriMikroOf } from "./kurikulum-akademik";
import { tandaiMendengar } from "./akademik-store";
import { semesterInfo, semesterOfDay, ujianLulus } from "./ujian";
import { AudienceRow, CharacterAvatar, Mascot, SpeechBubble, type AvatarMood, type CharacterId } from "./game-ui";
import type { AppState } from "./types";
import { playSound, type SoundKind } from "./sound";
import { VideoChoice, biboSummary } from "./VideoBibo";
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
      className={`btn-3d sticky-action-safe flex min-h-[54px] w-full shadow-[0_6px_16px_rgba(43,51,80,0.18)] items-center justify-center gap-2 rounded-2xl px-5 py-3 text-base font-black tracking-wide uppercase disabled:opacity-60 ${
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
              <span className="mt-0.5 block text-sm font-semibold text-[var(--dim)]">Supaya pertemuan pertamamu pas untukmu. Tidak ada jawaban salah.</span>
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
              Satu lagi, lalu kita mulai Pertemuan 1 bareng.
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
                  ? "Pertemuan 1 hanya bicara sendiri di kamar, tanpa penonton. Tidak ada yang menilai. Dari sana kita naik satu langkah kecil setiap pertemuan, sampai kamu berani di depan orang."
                  : (anxiety ?? 5) >= 4
                    ? "Pertemuan 1 bicara sendiri dulu, lalu perlahan ke satu orang terpercaya, baru ke penonton. Setiap pertemuan beda isi dan tantangannya, jadi tidak membosankan."
                    : "Kamu tetap mulai dari Pertemuan 1 supaya fondasinya kuat, tapi kamu akan cepat naik ke cerita, persuasi, dan panggung. 8 semester, 13 mata kuliah, 100 pertemuan menunggumu; 88 bacaan lama ada di Perpustakaan."}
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
  2: "Fokus berikutnya: satu pesan suara terkirim ke orang aman, lalu satu pertanyaan terbuka ke teman/keluarga. Ini jembatan sebelum warung.",
  3: "Fokus berikutnya: hafalkan kalimat lengkapmu (sapa, kebutuhan, harga, terima kasih) di penjual langganan.",
  4: "Fokus berikutnya: satu pertanyaan jelas ke orang asing, dengarkan, ulangi intinya; lalu pertanyaan terbuka.",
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

/* Kuis skenario per mata kuliah (pendalaman.ts): situasi nyata,
   jawaban benar = tindakan tekniknya, bukan kalimat materi.
   Bergilir antarpertemuan, pembahasan inti teknik, TANPA suara. */
function quizFor(day: number): { q: string; options: string[]; correct: number; why: string } {
  const chapter = chapterOfLevel(day);
  return kuisSkenario(chapter.id, day, chapter.from);
}

function LangkahMendengar({ day, chapterId, chapterFrom, onDone }: {
  day: number; chapterId: number; chapterFrom: number; onDone: () => void;
}) {
  const latihan = mendengarOf(day, chapterId, chapterFrom);
  const [pick, setPick] = useState<number | null>(null);
  const [showText, setShowText] = useState(false);
  const [voiceNote, setVoiceNote] = useState("");
  if (!latihan) {
    return (
      <div className="space-y-2">
        <p className="font-bold text-[var(--dim)]">Latihan mendengar pertemuan ini belum ada. Lanjut saja.</p>
        <BigButton onClick={onDone}>Lanjut</BigButton>
      </div>
    );
  }
  const dengarkan = () => {
    try {
      const synth = window.speechSynthesis;
      if (!synth) throw new Error("no-tts");
      synth.cancel();
      const u = new SpeechSynthesisUtterance(latihan.dengar);
      u.lang = "id-ID";
      u.rate = 0.92;
      const idVoice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith("id"));
      if (idVoice) u.voice = idVoice;
      else setVoiceNote("Suara Bahasa Indonesia tidak ditemukan di perangkat ini; suara bawaan yang membacakan, atau baca teksnya di bawah.");
      synth.speak(u);
    } catch {
      setVoiceNote("Suara perangkat tidak tersedia di sini. Baca teks contohnya di bawah, lalu tutup dan jawab dari ingatan — itu tetap latihan menangkap inti.");
      setShowText(true);
    }
  };
  return (
    <div>
      <SpeechBubble character="nadia" mood="netral" pose="mendengar" avatarSize={52} name="Nadia · Latihan mendengar" className="mt-1">
        Dengarkan dulu, tangkap intinya, baru jawab. Mendengar adalah fondasi bicara — termasuk fondasi jualan nanti.
      </SpeechBubble>
      <button type="button" data-sound="none" onClick={dengarkan} className="btn-3d mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white">
        <Volume2 className="h-5 w-5" aria-hidden="true" /> Dengarkan Contohnya
      </button>
      {voiceNote && <p role="status" className="mt-2 text-[13px] font-bold text-[var(--dim)]">{voiceNote}</p>}
      <button type="button" aria-expanded={showText} onClick={() => setShowText((v) => !v)} className="mt-1 w-full py-2 font-bold text-[var(--dim)] underline">
        {showText ? "Tutup teks contoh" : "Suara tidak ada? Baca teks contohnya"}
      </button>
      {showText && (
        <p className="rounded-2xl bg-[var(--surface-2)] px-3.5 py-2.5 text-[14.5px] leading-relaxed font-bold text-[var(--text)]">“{latihan.dengar}”</p>
      )}
      <h2 className="font-display mt-3 text-[17px] leading-snug font-black text-[var(--text)]">{latihan.pertanyaan}</h2>
      <div className="mt-2.5 space-y-2">
        {latihan.options.map((o, i) => {
          const picked = pick === i;
          const showRight = pick !== null && i === latihan.correct;
          return (
            <button key={o} type="button" aria-pressed={picked} data-sound="none" disabled={pick !== null}
              onClick={() => { setPick(i); tandaiMendengar(day, i === latihan.correct); }}
              className={`btn-3d flex min-h-[48px] w-full items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left text-[14.5px] leading-snug font-bold ${showRight ? "border-[var(--accent-strong)] bg-[var(--accent-soft)] text-[var(--text)]" : picked ? "border-[#c77400] bg-[var(--amber-soft)] text-[var(--text)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}>
              <span className="min-w-0 flex-1">{o}</span>
              {showRight && <Check className="h-5 w-5 shrink-0 text-[var(--accent-text)]" strokeWidth={3} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      {pick !== null && (
        <p role="status" className={`mt-2.5 rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug font-bold text-[var(--text)] ${pick === latihan.correct ? "bg-[var(--accent-soft)]" : "bg-[var(--amber-soft)]"}`}>
          <span className="font-black">{pick === latihan.correct ? "Tepat. " : "Belum tepat, dan itu wajar. "}</span>{latihan.why}
        </p>
      )}
      <div className="mt-3 space-y-1">
        <BigButton sound="none" disabled={pick === null} onClick={onDone}>{pick === null ? "Jawab Dulu" : "Lanjut"}</BigButton>
        {pick === null && (
          <button type="button" data-sound="none" onClick={onDone} className="w-full py-2 font-bold text-[var(--dim)] underline">
            Lewati latihan mendengar — tanpa hukuman
          </button>
        )}
      </div>
    </div>
  );
}

/* Satu ketuk rasa grogi, boleh dilewati. Datanya disimpan sungguhan
   dan mengisi grafik grogi di Profil. */
export function PilihanGrogi({ label, value, onPick }: {
  label: string; value: number; onPick: (v: number) => void;
}) {
  const opsi: [string, number][] = [["Tenang", 2], ["Agak grogi", 5], ["Grogi", 8], ["Grogi banget", 10]];
  return (
    <div className="mt-3">
      <p className="text-[13px] font-black text-[var(--text)]">{label} <span className="font-bold text-[var(--dim)]">(satu ketuk, boleh dilewati)</span></p>
      <div className="mt-1.5 grid grid-cols-4 gap-1.5" role="group" aria-label={label}>
        {opsi.map(([nama, v]) => (
          <button key={nama} type="button" aria-pressed={value === v} onClick={() => onPick(value === v ? -1 : v)}
            className={`min-h-[44px] rounded-2xl border-2 px-1 py-2 text-[12.5px] leading-tight font-black ${value === v ? "border-[var(--accent-strong)] bg-[var(--accent-soft)] text-[var(--accent-text)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]"}`}>
            {nama}
          </button>
        ))}
      </div>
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
  onAskTeacher,
  onExam,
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
  /** Selesai pertemuan terakhir semester: langsung ke ujiannya. */
  onExam?: (semester: number) => void;
}) {
  const queryClient = useQueryClient();
  const def = levelDef(day);
  const chapter = chapterOfLevel(day);
  const rec = state.days.find((d) => d.day === day);
  const [wasDone] = useState(() => rec?.done ?? false);
  const [completedThisVisit, setCompletedThisVisit] = useState(false);
  const [repeatMessage, setRepeatMessage] = useState(wasDone);
  const [quizPick, setQuizPick] = useState<number | null>(null);
  const [quizSkipped, setQuizSkipped] = useState(false);
  const [spoke, setSpoke] = useState<"tried" | "skipped" | null>(null);
  const [videoStatus, setVideoStatus] = useState<"done" | "skipped" | null>(null);
  const [error, setError] = useState("");
  const [showRead, setShowRead] = useState(false);
  const [anxietyBefore, setAnxietyBefore] = useState(rec?.anxietyBefore ?? -1);
  const [anxietyAfter, setAnxietyAfter] = useState(rec?.anxietyAfter ?? -1);
  const [showTransferForm, setShowTransferForm] = useState(false);
  const [transferDone, setTransferDone] = useState(false);
  const [refleksi, setRefleksi] = useState({ situasi: "", kalimat: "", respons: "", hasil: "", diubah: "" });
  const steps = levelSteps(day);
  const totalSteps = steps.length;
  const cur = Math.min(Math.max(step, 1), totalSteps);
  const stepName = steps[cur - 1]!;
  const goStep = (name: string) => setStep(steps.indexOf(name) + 1);
  const video = VIDEOS.find((v) => v.level === day);
  const isChapterEnd = day === chapter.to;
  // Jeda rekam: satu latihan rekam per mata kuliah, di Ruang Latihan.
  const jedaRekam = latihanRekamOf(chapter.id);
  const jedaSudah = state.sessions.some((x) => x.topic === jedaRekam.topic && x.hasMedia);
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
  // Ganti semester ada ujiannya dulu: pertemuan terakhir semester
  // selesai dan ujiannya belum lulus -> tombol utama ke ujian,
  // bukan langsung pertemuan semester berikutnya. Progres lama yang
  // sudah lewat tidak ditagih (ujianLulus jalan aman di ujian.ts).
  const semester = semesterOfDay(day);
  const semInfo = semesterInfo(semester);
  const examPending =
    day === semInfo.to &&
    Array.from({ length: semInfo.to - semInfo.from + 1 }, (_, i) => semInfo.from + i).every((d) => doneDays.has(d)) &&
    !ujianLulus(state, semester);
  // Bukti kunjungan ini, dicatat apa adanya: mencoba ≠ terbukti
  // bersuara, kuis salah/dilewati ≠ paham, lewati tanpa hukuman.
  const refleksiGabungan = `Situasi: ${refleksi.situasi.trim()} | Kalimat: ${refleksi.kalimat.trim()} | Respons: ${refleksi.respons.trim()} | Hasil: ${refleksi.hasil.trim()} | Diubah: ${refleksi.diubah.trim()}`.slice(0, 500);
  const buktiVisit: BuktiPertemuan = {
    studied: true,
    quiz: quizPick !== null ? (quizPick === quiz.correct ? "correct" : "wrong") : quizSkipped ? "skipped" : null,
    spoke,
    video: videoStatus,
    transfer: transferDone ? "done" : def.kind === "Misi Nyata" && spoke === "skipped" ? "skipped" : null,
    transferNote: transferDone ? refleksiGabungan : "",
  };
  const buktiGabung: BuktiPertemuan = {
    studied: true,
    quiz: rec?.bukti?.quiz === "correct" || buktiVisit.quiz === "correct" ? "correct" : buktiVisit.quiz ?? rec?.bukti?.quiz ?? null,
    spoke: rec?.bukti?.spoke === "tried" || buktiVisit.spoke === "tried" ? "tried" : buktiVisit.spoke ?? rec?.bukti?.spoke ?? null,
    video: rec?.bukti?.video === "done" || buktiVisit.video === "done" ? "done" : buktiVisit.video ?? rec?.bukti?.video ?? null,
    transfer: rec?.bukti?.transfer === "done" || buktiVisit.transfer === "done" ? "done" : buktiVisit.transfer ?? rec?.bukti?.transfer ?? null,
    transferNote: buktiVisit.transfer === "done" ? buktiVisit.transferNote : rec?.bukti?.transferNote ?? "",
  };
  // XP yang benar-benar didapat kunjungan ini (pengulangan = 0).
  const xpVisit =
    (wasDone ? 0 : XP.studied) +
    (buktiVisit.quiz === "correct" && rec?.bukti?.quiz !== "correct" ? XP.quizCorrect : 0) +
    (buktiVisit.spoke === "tried" && rec?.bukti?.spoke !== "tried" ? XP.spokeTried : 0);
  const gameVisit = computeGame({
    ...state,
    days: [
      ...state.days.filter((d) => d.day !== day),
      {
        day, done: true, bukti: buktiGabung,
        anxietyBefore, anxietyAfter,
        done_at: rec?.done_at ?? null,
      },
    ],
  });
  const bintang = bintangPertemuan(buktiGabung, jedaSudah, gameVisit.bukti.transfer >= 1);
  const hanyaDipelajari = !bintang.paham && !bintang.bersuara && !bintang.transfer;

  const save = useMutation({
    mutationFn: () =>
      api.setDayProgress({
        day, done: true,
        anxietyBefore, anxietyAfter,
        bukti: buktiVisit,
      }),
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

  // Umpan balik RINGAN: satu hal yang sudah bagus dari pelajaran ini
  // sendiri, satu fokus mata kuliah. Penilaian rekaman yang sungguhan
  // tempatnya di Ruang Latihan, bukan di tiap pelajaran.
  const feedbackGood =
    quizPick === quiz.correct && spoke === "tried"
      ? "Kuisnya betul, dan kamu menandai Sudah mencoba mengucapkan latihannya. Itu pengakuan mencoba, bukan bukti bersuara — bukti bersuara datang dari rekaman di menu Latihan."
      : quizPick === quiz.correct && spoke === "skipped"
        ? "Kuisnya betul. Bagian bicara tadi kamu lewati — boleh, tanpa hukuman, dan kami tidak mengklaim kamu sudah mengucapkannya. Kapan siap, coba di menu Latihan."
        : quizPick !== null && quizPick !== quiz.correct && spoke === "tried"
          ? "Jawaban kuisnya belum tepat, jadi bintang paham belum dapat — itu wajar dan bisa diulang kapan saja. Kamu menandai Sudah mencoba bicara; itu belum bukti bersuara."
          : quizPick !== null && quizPick !== quiz.correct
            ? "Jawaban kuisnya belum tepat, jadi bintang paham belum dapat. Bagian bicara juga dilewati — tanpa hukuman. Pertemuan ini tercatat Dipelajari saja, dan boleh diulang kapan saja."
            : spoke === "skipped"
              ? "Kuisnya dilewati dan bagian bicara dilewati — tanpa hukuman. Pertemuan ini tercatat Dipelajari saja; tidak ada klaim kamu sudah mengucapkan apa pun."
              : "Pertemuan ini tercatat Dipelajari. Bintang paham datang dari kuis benar, bintang bersuara dari rekaman terbukti di menu Latihan.";
  const feedbackFocus = CHAPTER_FOCUS[chapter.id] ?? CHAPTER_FOCUS[1]!;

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
      <p className="mt-2.5 text-[12px] font-black tracking-wide text-[var(--accent-text)] uppercase">
        Pertemuan {day} · {stepName}
      </p>
      <h1 className="font-display text-[22px] leading-tight font-black text-[var(--text)]">{def.title}</h1>

      <div className="pop-in mt-3" key={stepName}>
        {stepName === "Tujuan" && (
          <div>
            <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={64} name="Bibo · Tujuan pertemuan ini" className="text-left">
              <span className="text-[17px] leading-relaxed">{def.goal}</span>
            </SpeechBubble>
            <p className="mt-3 rounded-2xl bg-[var(--surface-2)] px-3.5 py-2.5 text-[13.5px] leading-snug font-bold text-[var(--text)]">
              Materi singkat{video ? ", video" : ""}, contoh, coba ucapkan, satu soal. ±{def.minutes} menit. Tanpa rekam wajib, tanpa kirim apa pun.
            </p>
            {day === chapter.from && capaianOf(chapter.id) && (
              <details className="mt-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
                <summary className="min-h-[44px] cursor-pointer py-2 text-[14px] font-black text-[var(--text)]" aria-label={`Capaian mata kuliah ${chapter.title}`}>
                  Capaian mata kuliah ini · standar {capaianOf(chapter.id)!.standar}
                </summary>
                <div className="space-y-1.5 pb-2 text-[13.5px] leading-snug font-semibold text-[var(--text)]">
                  <ul className="list-disc space-y-0.5 pl-5">
                    {capaianOf(chapter.id)!.capaian.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                  <p><span className="font-black">Teori:</span> {capaianOf(chapter.id)!.spiral.teori}</p>
                  <p><span className="font-black">Mendengar:</span> {capaianOf(chapter.id)!.spiral.mendengar}</p>
                  <p><span className="font-black">Etika/literasi:</span> {capaianOf(chapter.id)!.spiral.etika}</p>
                  <p><span className="font-black">Riset/portofolio:</span> {capaianOf(chapter.id)!.spiral.riset}</p>
                </div>
              </details>
            )}
            {checkpointSesudah(day) && (
              <p className="mt-3 rounded-2xl bg-[var(--amber-soft)] px-3.5 py-2.5 text-[13.5px] leading-snug font-bold text-[var(--text)]">
                Sesudah pertemuan ini ada {checkpointSesudah(day)!.title}: {checkpointSesudah(day)!.desc} Audio cukup, video tidak wajib, boleh dilewati.
              </p>
            )}
            {isChapterEnd && RUBRIK_UJIAN[chapter.id] && (
              <div className="mt-3 rounded-2xl border-2 border-[var(--amber)] bg-[var(--amber-soft)] px-3.5 py-3" aria-label={`Rubrik ujian ${chapter.title}`}>
                <p className="font-display text-[15px] font-black text-[var(--text)]">Rubrik Ujian {chapter.title} — baca sebelum praktik</p>
                <p className="mt-1 text-[12px] font-black tracking-wide text-[var(--dim)] uppercase">Yang dinilai</p>
                <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-[13.5px] leading-snug font-semibold text-[var(--text)]">
                  {RUBRIK_UJIAN[chapter.id]!.kriteria.map((k) => <li key={k}>{k}</li>)}
                </ul>
                <p className="mt-2 text-[13.5px] leading-snug font-bold text-[var(--text)]"><span className="font-black">Standar lulus:</span> {RUBRIK_UJIAN[chapter.id]!.standar}</p>
                <p className="mt-1 text-[12.5px] leading-snug font-semibold text-[var(--dim)]">{RUBRIK_UJIAN[chapter.id]!.catatan}</p>
              </div>
            )}
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(cur + 1)}>Mulai</BigButton>
            </div>
          </div>
        )}

        {stepName === "Materi Kuliah" && (
          <div>
            <SpeechBubble
              character="laras"
              mood="senang"
              pose="bicara"
              avatarSize={56}
              name={wasDone ? "Bu Laras · Pengulangan materi" : "Bu Laras · Materi baru, diajarkan dulu"}
              className="mt-1"
            >
              {def.lesson}
            </SpeechBubble>
            {teoriMikroOf(day) ? (
              <div className="mt-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-3">
                <p className="text-[12px] font-black tracking-wide text-[var(--accent-text)] uppercase">Teori mikro · {teoriMikroOf(day)!.konsep}</p>
                <p className="mt-1 text-[14px] leading-relaxed font-semibold text-[var(--text)]">{teoriMikroOf(day)!.penjelasan}</p>
                <p className="mt-1.5 text-[13.5px] leading-snug font-semibold text-[var(--text)]"><span className="font-black">Kenapa bekerja:</span> {teoriMikroOf(day)!.kenapa}</p>
                <p className="mt-1 text-[13.5px] leading-snug font-semibold text-[var(--dim)]"><span className="font-black">Kesalahan umum:</span> {teoriMikroOf(day)!.kesalahan}</p>
              </div>
            ) : day === chapter.from && capaianOf(chapter.id) ? (
              <div className="mt-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-3">
                <p className="text-[12px] font-black tracking-wide text-[var(--accent-text)] uppercase">Teori mata kuliah ini</p>
                <p className="mt-1 text-[14px] leading-relaxed font-semibold text-[var(--text)]">{capaianOf(chapter.id)!.spiral.teori}</p>
              </div>
            ) : null}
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
                    `[Mode: Belajar] Aku sedang di Pertemuan ${day}: ${def.title} (mata kuliah ${chapter.title}). Ajari aku teknik pertemuan ini langkah demi langkah dengan contoh kalimat, lalu beri aku satu latihan kecil.`,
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
              <BigButton onClick={() => { setVideoStatus("done"); setStep(cur + 1); }}>Lanjut ke Contoh</BigButton>
              <button type="button" onClick={() => { setVideoStatus("skipped"); setStep(cur + 1); }} className="w-full py-2 font-bold text-[var(--dim)] underline">Lewati video</button>
            </div>
          </div>
        )}

        {stepName === "Mendengar" && (
          <LangkahMendengar day={day} chapterId={chapter.id} chapterFrom={chapter.from} onDone={() => setStep(cur + 1)} />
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

        {stepName === "Coba Ucapkan" && (
          <div>
            {(day === 1 || day === 3) && <NapasSingkat />}
            {chapter.id >= 6 && def.kind !== "Misi Nyata" && (
              <AudienceRow size={46} caption="Bayangkan Tini, Nadia, Pak Dedi & Raka mendengarkanmu." className="mt-1" />
            )}
            <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={52} name={`Bibo · Tugasmu · sekitar ${formatDurasi(def.targetSeconds)}`} className="mt-3">
              <span className="text-[17px] leading-relaxed font-bold">{def.task}</span>
              {video && biboSummary(video.id) && (
                <span className="mt-1.5 block text-[13.5px] leading-snug font-semibold text-[var(--dim)]">
                  Pakai teknik Video Bibo tadi — {biboSummary(video.id)!.teknik}.
                </span>
              )}
            </SpeechBubble>
            <p className="mt-3 rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[14px] leading-relaxed font-bold text-[var(--text)]">
              <span className="block text-[11.5px] font-black tracking-wide text-[var(--dim)] uppercase">Kalimat siap ucap — boleh persis ini dulu</span>
              {def.example}
            </p>
            <p className="mt-2.5 text-center text-[12.5px] font-bold text-[var(--dim)]">
              {def.kind === "Misi Nyata"
                ? "Misi nyata ini boleh kamu lakukan hari ini atau nanti — pelajaran tetap bisa selesai sekarang."
                : "Ucapkan keras-keras saja. Tidak direkam, tidak dikirim, tidak dinilai."}
            </p>
            <PilihanGrogi label="Rasa grogimu sebelum mencoba?" value={anxietyBefore} onPick={setAnxietyBefore} />
            {showTransferForm ? (
              <div className="mt-3 space-y-2">
                <p className="text-[13.5px] font-bold text-[var(--dim)]">Refleksi misi nyata, singkat saja. Kelimanya terisi = bukti transfer.</p>
                {(
                  [
                    ["situasi", "Situasinya apa?"],
                    ["kalimat", "Kalimat yang kamu pakai?"],
                    ["respons", "Respons orangnya?"],
                    ["hasil", "Hasilnya?"],
                    ["diubah", "Yang akan kamu ubah?"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key}>
                    <label htmlFor={`refleksi-${key}`} className="text-sm font-black text-[var(--text)]">{label}</label>
                    <input
                      id={`refleksi-${key}`}
                      value={refleksi[key]}
                      maxLength={120}
                      onChange={(e) => setRefleksi((r) => ({ ...r, [key]: e.target.value }))}
                      className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--text)]"
                    />
                  </div>
                ))}
                {(() => {
                  const cukup = Object.values(refleksi).every((v) => v.trim().length >= 3);
                  return (
                    <>
                      {!cukup && <p className="text-[12.5px] font-bold text-[var(--dim)]">Isi kelimanya singkat saja supaya misi tercatat sebagai bukti transfer.</p>}
                      <BigButton disabled={!cukup} onClick={() => { setTransferDone(true); setSpoke("tried"); goStep("Kuis"); }}>
                        <Check className="h-5 w-5" aria-hidden="true" /> Sudah Kulakukan — Lanjut
                      </BigButton>
                      <button type="button" onClick={() => setShowTransferForm(false)} className="w-full py-2 font-bold text-[var(--dim)] underline">
                        Belum kulakukan, kembali
                      </button>
                    </>
                  );
                })()}
              </div>
            ) : (
            <div className="mt-3 space-y-2">
              <BigButton onClick={() => { if (def.kind === "Misi Nyata") setShowTransferForm(true); else { setSpoke("tried"); goStep("Kuis"); } }}>
                <Check className="h-5 w-5" aria-hidden="true" /> {def.kind === "Misi Nyata" ? "Sudah Kulakukan di Dunia Nyata" : "Sudah Kucoba — Lanjut"}
              </BigButton>
              <p className="text-center text-[12px] font-semibold text-[var(--dim)]">
                "Sudah Kucoba" hanya catatan mencoba, bukan bukti bersuara. Bukti bersuara = rekaman di menu Latihan.
              </p>
              <button type="button" onClick={() => onPractice(`Pertemuan ${day}: ${def.title}`, def.targetSeconds)} className="w-full py-2 font-bold text-[var(--accent-text)] underline">
                Rekam di menu Latihan (opsional, untuk bintang bersuara)
              </button>
              <button type="button" onClick={() => { setSpoke("skipped"); goStep("Kuis"); }} className="w-full py-2 font-bold text-[var(--dim)] underline">
                Lewati bicara, lanjut ke kuis (tanpa hukuman)
              </button>
            </div>
            )}
          </div>
        )}

        {stepName === "Kuis" && (
          // Layar soal pendek: pas satu layar HP tanpa scroll, judul
          // soal utuh tidak kepotong. Label ingatan hanya untuk
          // pengulangan; materi baru labelnya teknik yang barusan
          // diajarkan dan dipakai.
          <div>
            <p className="text-[12px] font-black tracking-wide text-[var(--accent-text)] uppercase">
              {wasDone ? "Pengulangan · dari ingatanmu" : "Satu soal · teknik yang barusan diajarkan"}
            </p>
            <h2 className="font-display mt-1 text-[17px] leading-snug font-black text-[var(--text)]">{quiz.q}</h2>
            <div className="mt-2.5 space-y-2">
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
                    className={`btn-3d flex w-full items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left text-[14.5px] leading-snug font-bold ${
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
              <p
                role="status"
                className={`mt-2.5 rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug font-bold text-[var(--text)] ${
                  quizPick === quiz.correct ? "bg-[var(--accent-soft)]" : "bg-[var(--amber-soft)]"
                }`}
              >
                <span className="font-black">{quizPick === quiz.correct ? "Betul! " : "Belum tepat, dan itu wajar. "}</span>
                {quiz.why.replace(/^Pembahasan:\s*/, "")}
              </p>
            )}
            <div className="mt-3 space-y-2">
              <BigButton sound="none" disabled={quizPick === null} onClick={() => setStep(cur + 1)}>
                {quizPick === null ? "Pilih Jawaban Dulu" : "Lanjut"}
              </BigButton>
              {quizPick === null && (
                <button
                  type="button"
                  data-sound="none"
                  onClick={() => { setQuizSkipped(true); setStep(cur + 1); }}
                  className="w-full py-2 font-bold text-[var(--dim)] underline"
                >
                  Lewati kuis (tanpa hukuman, tanpa bintang paham)
                </button>
              )}
            </div>
          </div>
        )}

        {stepName === "Umpan Balik" && (
          <div>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={52} name="Bu Laras · Umpan balik untukmu" className="mt-1">
              <span className="block"><strong>Yang sudah bagus:</strong> {feedbackGood}</span>
              <span className="mt-1.5 block"><strong>Satu fokus berikutnya:</strong> {feedbackFocus}</span>
            </SpeechBubble>
            <PilihanGrogi label="Rasa grogimu sekarang, sesudah mencoba?" value={anxietyAfter} onPick={setAnxietyAfter} />
            {anxietyBefore >= 0 && anxietyAfter > anxietyBefore && (
              <p className="mt-2 rounded-xl bg-[var(--amber-soft)] px-3 py-2 text-[13px] font-bold text-[var(--text)]">
                Grogi naik itu sinyal, bukan kegagalan. Lain kali turun satu anak tangga pendengar: rekam sendiri dulu, atau satu orang paling aman.
              </p>
            )}
            {error && (
              <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">{error}</p>
            )}
            <div className="mt-4">
              <BigButton sound="none" disabled={save.isPending} onClick={() => save.mutate()}>
                {save.isPending ? "Menyimpan…" : "Selesai"}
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
            <div className="mx-auto mt-2 grid max-w-sm grid-cols-3 gap-2" role="img" aria-label={`Bintang bukti: paham ${bintang.paham ? "dapat" : "belum"}, bersuara ${bintang.bersuara ? "dapat" : "belum"}, transfer ${bintang.transfer ? "dapat" : "belum"}`}>
              {(
                [
                  ["Paham", bintang.paham, "kuis benar"],
                  ["Bersuara", bintang.bersuara, "rekaman jeda mata kuliah"],
                  ["Transfer", bintang.transfer, "misi nyata + refleksi"],
                ] as [string, boolean, string][]
              ).map(([label, dapat, caption]) => (
                <span key={label} className="rounded-2xl bg-[var(--surface-2)] px-2 py-2">
                  <Star aria-hidden="true" className={`mx-auto h-8 w-8 ${dapat ? "fill-[#ffc800] text-[#e6a800]" : "fill-[var(--surface)] text-[var(--border)]"}`} />
                  <span className="mt-0.5 block text-[13px] font-black text-[var(--text)]">{label}</span>
                  <span className="block text-[11px] leading-tight font-semibold text-[var(--dim)]">{dapat ? "terbukti" : caption}</span>
                </span>
              ))}
            </div>
            <h2 className="font-display mt-2 text-3xl font-black text-[var(--text)]">
              {hanyaDipelajari ? `Pertemuan ${day} Dipelajari` : `Pertemuan ${day} Selesai!`}
            </h2>
            <SpeechBubble character="laras" mood="bangga" pose="tepuk" avatarSize={48} name="Bu Laras · Gurumu" className="mx-auto mt-3 max-w-sm text-left">
              {xpVisit > 0
                ? `Kamu dapat +${xpVisit} XP dari bukti kunjungan ini. ${hanyaDipelajari ? "Bintang masih kosong — itu jujur, bukan hukuman. Bintang datang dari kuis benar, rekaman, dan misi nyata." : "Bintang di atas hanya yang benar-benar terbukti."}`
                : repeatMessage
                  ? "Kamu mengulang pertemuan ini. Pengulangan tidak menambah XP lagi — XP hanya dari bukti baru."
                  : "Tidak ada XP baru kunjungan ini, dan tidak ada hukuman. Belajar tetap jalan."}
            </SpeechBubble>
            {isChapterEnd && (
              <SpeechBubble character="tini" mood="semangat" pose="tepuk" avatarSize={44} name="Tini · Mata kuliah selesai" className="mx-auto mt-3 max-w-sm text-left">
                Mata kuliah {chapter.title} selesai! {jedaSudah
                  ? "Rekaman mata kuliah ini juga sudah ada di Ruang Latihan."
                  : `Kalau mau, ini jeda rekamnya: ${jedaRekam.title} di Ruang Latihan, sekali saja. Boleh juga dilewati dan langsung lanjut kuliah.`}
              </SpeechBubble>
            )}
            {day === TOTAL_LEVELS && (
              <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={44} name="Sinta" className="mx-auto mt-3 max-w-sm text-left">
                {gameVisit.bukti.wisuda
                  ? "Wisuda terbukti! Ujian, bintang paham, rekaman, misi nyata, dan penilaian AI semuanya ada buktinya. Kamu master komunikasi."
                  : `Selesai kurikulum: 100 pertemuan dipelajari, tapi ini belum Wisuda dan belum Master Komunikasi. Syarat yang belum terbukti: ${gameVisit.bukti.wisudaSyarat.filter((x) => !x.done).map((x) => x.label).join("; ")}. Selesaikan buktinya di menu Latihan dan Profil, tanpa hukuman.`}
              </SpeechBubble>
            )}
            <div className="mt-5 space-y-2">
              {examPending && onExam ? (
                <button
                  type="button"
                  onClick={() => onExam(semester)}
                  className="btn-3d sticky-action-safe flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-[#5b21b6] bg-[#7c3aed] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)]"
                >
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  Ujian Semester {semester}
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              ) : nextLevel !== null ? (
                <BigButton onClick={() => onNextDay(nextLevel)}>
                  Lanjut Pertemuan {nextLevel}
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </BigButton>
              ) : (
                <BigButton onClick={onBack}>
                  <Star className="h-5 w-5" aria-hidden="true" />
                  {gameVisit.bukti.wisuda ? "Wisuda Terbukti — Kembali" : "100 Pertemuan Dipelajari — Lihat Syarat Wisuda"}
                </BigButton>
              )}
              {examPending ? (
                <p className="text-[13px] font-bold text-[var(--dim)]">
                  Semester {semester} selesai. Lulus ujiannya untuk membuka{" "}
                  {semester < 8 ? `Semester ${semester + 1}` : "Wisuda"} — belum lulus boleh coba lagi, tanpa hukuman.
                </p>
              ) : nextLevel !== null ? (
                <p className="text-[13px] font-bold text-[var(--dim)]">
                  Berikutnya: {levelDef(nextLevel).title} · langsung lanjut, tanpa kembali ke peta
                </p>
              ) : null}
              {checkpointSesudah(day) && (
                <button
                  type="button"
                  onClick={() => onPractice(checkpointSesudah(day)!.topic, checkpointSesudah(day)!.seconds)}
                  className="btn-3d flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
                >
                  <Mic className="h-5 w-5 shrink-0" aria-hidden="true" /> {checkpointSesudah(day)!.title} di Menu Latihan (Boleh Dilewati)
                </button>
              )}
              {isChapterEnd && !jedaSudah && (
                <button
                  type="button"
                  onClick={() => onPractice(jedaRekam.topic, jedaRekam.seconds)}
                  className="btn-3d flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
                >
                  <Mic className="h-5 w-5 shrink-0" aria-hidden="true" /> Jeda Rekam di Ruang Latihan (Boleh Dilewati)
                </button>
              )}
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
