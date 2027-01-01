import { useMemo, useState, type ReactNode } from "react";
import { JALUR_AKADEMIK, STANDAR_KOMPETENSI, TUGAS_AKADEMIK } from "./kurikulum-akademik";
import { bacaTugasAkademik, simpanTugasAkademik, type TugasTersimpan } from "./akademik-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BookOpen, Check, ChevronDown, ChevronRight, Clapperboard, Lock, Mic, Play, Search, Sparkles, Volume2 } from "lucide-react";
import { api } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { STAGES, TOTAL_LESSONS, CHECKLIST, type Lesson } from "./content";
import { CHAPTERS, EMERGENCY_PLANS, LADDER, LEVELS, PREP_EXAMPLE, TOTAL_LEVELS, VIDEOS, WATCH_TIPS } from "./curriculum";
import { AnxietySlider, Card, PageHeader, ProgressBar } from "./components";
import { BreathingTool } from "./Breathing";
import { BOSSES, UNIT_COLORS, XP, computeGame, dayStars } from "./game";
import { CharacterAvatar, SpeechBubble, Stars, type AvatarMood, type CharacterId } from "./game-ui";
import { levelTitle } from "./curriculum";
import { youtubeId } from "./VideoPlayer";
import { VideoChoice } from "./VideoBibo";
import type { AppState } from "./types";
import { ReadAloud } from "./ReadAloud";

const FIELDS = actionFields<typeof Actions>();

type LearnSection = "penilaian" | "pelajaran" | "rencana" | "tangga" | "toolkit" | "video" | "teori";

const SECTION_TITLES: Record<LearnSection, { title: string; sub: string; character: CharacterId; mood: AvatarMood; guideName: string }> = {
  penilaian: { title: "Penilaian Awal Saya", sub: "Jawabanmu di awal. Boleh diubah kapan saja.", character: "laras", mood: "senang", guideName: "Bu Laras · Gurumu" },
  pelajaran: { title: "Perpustakaan", sub: `${TOTAL_LESSONS} bacaan lama untuk pendalaman bebas. Tandai Selesai hanya catatan bacaan — tanpa XP, tanpa bintang.`, character: "laras", mood: "semangat", guideName: "Bu Laras · Gurumu" },
  rencana: { title: "Daftar 100 Pertemuan", sub: "8 semester, 13 mata kuliah, 100 pertemuan dalam bentuk daftar. Peta kuliahnya ada di menu Belajar.", character: "bibo", mood: "semangat", guideName: "Bibo" },
  tangga: { title: "Berani Bertahap", sub: "10 langkah kecil: mulai bicara sendiri, pelan-pelan sampai di depan banyak orang.", character: "raka", mood: "senang", guideName: "Raka · Teman latihanmu" },
  toolkit: { title: "Bantuan Saat Grogi", sub: "Buka halaman ini saat grogi datang. Napas pelan dulu, baru bicara.", character: "laras", mood: "senang", guideName: "Bu Laras · Gurumu" },
  video: { title: "Video", sub: "Video teknik yang benar untuk mata kuliahnya, dengan rangkuman Bibo Bahasa Indonesia. Ketuk gambarnya, langsung main di sini.", character: "sinta", mood: "bangga", guideName: "Sinta · Contoh presenter" },
  teori: { title: "Bacaan", sub: "Kenapa grogi itu normal, dan cara mengatasinya.", character: "laras", mood: "berpikir", guideName: "Bu Laras · Gurumu" },
};

// Judul kartu dengan avatar karakter relevan di sampingnya.
function CardHead({ character, mood = "senang", children }: { character: CharacterId; mood?: AvatarMood; children: ReactNode }) {
  return (
    <h3 className="font-display flex items-center gap-2.5 text-lg font-semibold text-[var(--text)]">
      <CharacterAvatar character={character} mood={mood} pose="bicara" size={42} decorative />
      <span className="min-w-0">{children}</span>
    </h3>
  );
}

export function Learn({
  state,
  onPractice,
  onStartLevel,
  initialSection,
  initialDay,
  initialLessonId,
  onAskTeacher,
}: {
  state: AppState;
  onPractice: (topic?: string, targetSeconds?: number) => void;
  onStartLevel?: (day: number) => void;
  initialSection?: LearnSection;
  initialDay?: number;
  initialLessonId?: string;
  onAskTeacher?: (prompt: string) => void;
}) {
  const assessed = state.profile?.assessed ?? false;
  const [section] = useState<LearnSection>(initialSection ?? (assessed ? "pelajaran" : "penilaian"));
  const head = SECTION_TITLES[section];

  return (
    <div>
      <PageHeader title={head.title} sub={head.sub} character={head.character} mood={head.mood} guideName={head.guideName} />
      {section === "penilaian" && <Assessment state={state} />}
      {section === "pelajaran" && <Lessons state={state} onPractice={onPractice} initialLessonId={initialLessonId} onAskTeacher={onAskTeacher} />}
      {section === "rencana" && <Plan state={state} onPractice={onPractice} onStartLevel={onStartLevel} initialDay={initialDay} />}
      {section === "tangga" && <Ladder state={state} />}
      {section === "toolkit" && <Toolkit state={state} />}
      {section === "video" && <Videos onPractice={onPractice} />}
      {section === "teori" && <Theory onPractice={onPractice} />}
    </div>
  );
}


/* ---------------- Menu MATERI: Pelajaran | Video | Bacaan ----------------
   Satu tempat untuk semua bahan belajar, dipilih dengan tombol besar
   di atas — tidak ada lagi menu Video terpisah yang membingungkan. */
export function MateriHub({
  state,
  initialView = "pelajaran",
  onPractice,
  onAskTeacher,
}: {
  state: AppState;
  initialView?: "pelajaran" | "video" | "teori";
  onPractice: (topic?: string, targetSeconds?: number) => void;
  onAskTeacher?: (prompt: string) => void;
}) {
  const [view, setView] = useState<"pelajaran" | "video" | "teori">(initialView);
  const tabs = [
    { id: "pelajaran" as const, label: "Perpustakaan", Icon: BookOpen },
    { id: "video" as const, label: "Video", Icon: Clapperboard },
    { id: "teori" as const, label: "Bacaan", Icon: Sparkles },
  ];
  return (
    <div className="w-full">
      <div className="grid grid-cols-3 gap-2 pt-1" role="tablist" aria-label="Jenis materi">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            onClick={() => setView(id)}
            className={`btn-3d flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border-2 px-2 py-2.5 text-[15px] font-black ${
              view === id
                ? "border-[var(--accent-strong)] bg-[var(--accent)] text-white"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      <div key={view} className="page-enter">
        <Learn state={state} onPractice={onPractice} initialSection={view} onAskTeacher={onAskTeacher} />
      </div>
    </div>
  );
}

/* ---------------- Penilaian Awal ---------------- */

const FEARED = [
  "Presentasi di kelas / kantor",
  "Bicara di acara keluarga / komunitas",
  "Diminta bicara dadakan",
  "Tanya-jawab setelah presentasi",
  "Bicara dengan orang baru / atasan",
];
const EXPERIENCE = [
  "Belum pernah bicara di depan orang",
  "Pernah, tapi selalu sangat grogi",
  "Pernah, kadang lancar kadang tidak",
  "Sering, tapi ingin jauh lebih baik",
];

function Assessment({ state }: { state: AppState }) {
  const queryClient = useQueryClient();
  const p = state.profile;
  const [name, setName] = useState(p?.name ?? "");
  const [anxiety, setAnxiety] = useState(p?.baselineAnxiety ?? 5);
  const [feared, setFeared] = useState(p?.fearedSituation ?? FEARED[0]!);
  const [experience, setExperience] = useState(p?.experience ?? EXPERIENCE[0]!);
  const [goal, setGoal] = useState(p?.goal ?? "");
  const [minutes, setMinutes] = useState(p?.dailyMinutes ?? 10);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const startRung = useMemo(() => {
    if (anxiety >= 8) return 1;
    if (anxiety >= 6) return 2;
    if (anxiety >= 4) return 3;
    return 4;
  }, [anxiety]);

  const save = useMutation({
    mutationFn: () =>
      api.saveAssessment({
        name: name.trim(),
        baselineAnxiety: anxiety,
        fearedSituation: feared,
        experience,
        goal: goal.trim(),
        dailyMinutes: minutes,
        startRung,
      }),
    onSuccess: () => {
      setError("");
      setSaved(true);
    },
    onError: () => setError("Penilaian gagal disimpan. Coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  return (
    <div>
      {p?.assessed ? (
        <SpeechBubble character="bibo" mood="senang" pose="bicara" avatarSize={48} name="Bibo" className="mb-3">
          Kamu sudah pernah mengisi penilaian ini. Mengisi ulang akan memperbarui titik startmu — itu wajar, rasa grogi berubah seiring latihan.
        </SpeechBubble>
      ) : (
        <SpeechBubble character="raka" mood="grogi" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu" className="mb-3">
          Aku juga mulai dari grogi. Jawab jujur saja, nanti titik startmu disesuaikan.
        </SpeechBubble>
      )}
      <Card>
        <div onChange={() => saved && setSaved(false)}>
        <label htmlFor="nama" className="text-sm font-semibold text-[var(--text)]">
          Nama panggilanmu (boleh dikosongkan)
        </label>
        <input
          {...FIELDS.saveAssessment.name}
          id="nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
          placeholder="Mis. Andi"
        />
        <div className="mt-5">
          <AnxietySlider id="cemas-dasar" label="Seberapa grogi kamu membayangkan bicara di depan orang?" value={anxiety} onChange={setAnxiety} />
        </div>

        <p className="mt-5 text-sm font-semibold text-[var(--text)]">Situasi yang paling kamu takuti</p>
        <div className="mt-2 space-y-2">
          {FEARED.map((f) => (
            <label key={f} className="flex cursor-pointer items-center gap-3 rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm text-[var(--text)]">
              <input type="radio" name="feared" aria-label={f} checked={feared === f} onChange={() => setFeared(f)} className="h-5 w-5 accent-[var(--accent)]" />
              {f}
            </label>
          ))}
        </div>

        <p className="mt-5 text-sm font-semibold text-[var(--text)]">Pengalaman bicaramu sejauh ini</p>
        <div className="mt-2 space-y-2">
          {EXPERIENCE.map((f) => (
            <label key={f} className="flex cursor-pointer items-center gap-3 rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm text-[var(--text)]">
              <input type="radio" name="experience" aria-label={f} checked={experience === f} onChange={() => setExperience(f)} className="h-5 w-5 accent-[var(--accent)]" />
              {f}
            </label>
          ))}
        </div>

        <label htmlFor="tujuan" className="mt-5 block text-sm font-semibold text-[var(--text)]">
          Tujuanmu belajar bicara di depan umum
        </label>
        <input
          {...FIELDS.saveAssessment.goal}
          id="tujuan"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Mis. Berani presentasi laporan di kantor tanpa gemetar"
          className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
        />

        <p className="mt-5 text-sm font-semibold text-[var(--text)]">Waktu latihan per hari</p>
        <div className="mt-2 flex gap-2">
          {[10, 15, 20].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={minutes === m}
              onClick={() => setMinutes(m)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${minutes === m ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--text)]"}`}
            >
              {m} menit
            </button>
          ))}
        </div>

        <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={48} name="Bibo · Titik startmu" className="mt-5">
          <span className="block font-black">Tangga {startRung}</span>
          <span className="mt-0.5 block text-sm">
            Dengan rasa grogi {anxiety}/10, kita mulai dari anak tangga {startRung} — “{LADDER[startRung - 1]!.situation}”. Mulai dari langkah yang terasa sedikit menegangkan tapi masih bisa (sekitar 2–5 dari 10), jangan dari dosis yang memicu panik.
          </span>
        </SpeechBubble>

        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-[var(--record)]">
            {error}
          </p>
        )}
        {saved && !error && (
          <div role="status">
            <SpeechBubble character="bibo" mood="bangga" pose="tepuk" avatarSize={44} name="Bibo" className="mt-3">
              Tersimpan ✓ Titik startmu sudah diperbarui. Untuk lanjut belajar, tekan menu <strong>Belajar</strong> di bawah.
            </SpeechBubble>
          </div>
        )}
        <button
          type="button"
          onClick={() => save.mutate()}
          disabled={save.isPending}
          className="btn-3d border-[var(--accent-strong)] mt-4 w-full rounded-2xl bg-[var(--accent)] px-6 py-3.5 text-base font-extrabold text-[var(--on-accent)] disabled:opacity-60 uppercase tracking-wide"
        >
          {save.isPending ? "Menyimpan…" : p?.assessed ? "Simpan Perubahan" : `Simpan & Mulai Belajar · +${XP.assessment} XP`}
        </button>
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Perpustakaan (88 bacaan lama, tanpa XP) ---------------- */

function Lessons({ state, onPractice, initialLessonId, onAskTeacher }: { state: AppState; onPractice: (topic?: string, targetSeconds?: number) => void; initialLessonId?: string; onAskTeacher?: (prompt: string) => void }) {
  const queryClient = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(initialLessonId ?? null);
  const [err, setErr] = useState("");
  const [query, setQuery] = useState("");
  const done = new Set(state.doneLessons);
  const toggle = useMutation({
    mutationFn: (args: { lessonId: string; done: boolean }) => api.setLessonDone(args),
    onError: () => setErr("Status bacaan gagal disimpan. Periksa koneksi lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const ordered = STAGES.flatMap((st) => st.lessons);
  const nextLesson = ordered.find((l) => !done.has(l.id));
  // Selesai satu materi langsung beralur ke materi berikutnya yang belum
  // selesai — pengguna tidak dibuang kembali mengubek daftar.
  const openLesson = (id: string) => {
    setQuery("");
    setOpenId(id);
    window.setTimeout(() => document.getElementById(`materi-${id}`)?.scrollIntoView({ block: "start", behavior: "smooth" }), 80);
  };
  const nextAfter = (id: string) => {
    const i = ordered.findIndex((l) => l.id === id);
    return ordered.slice(i + 1).find((l) => !done.has(l.id)) ?? ordered.find((l) => l.id !== id && !done.has(l.id)) ?? null;
  };
  return (
    <div>
      {nextLesson ? (
        <div className="game-card mb-3 flex items-center gap-3 p-3.5">
          <CharacterAvatar character="bibo" mood="semangat" pose="bicara" size={44} decorative />
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-black tracking-wide text-[#3b5bdb] uppercase">Bibo · Berikutnya</span>
            <span className="block text-[15px] leading-snug font-extrabold text-[var(--text)]">{nextLesson.title}</span>
          </span>
          <button
            type="button"
            onClick={() => setOpenId(nextLesson.id)}
            className="btn-3d min-h-[48px] shrink-0 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-4 py-2.5 font-black text-white uppercase"
          >
            Baca
          </button>
        </div>
      ) : (
        <SpeechBubble character="bibo" mood="bangga" pose="tepuk" avatarSize={52} name="Bibo" className="mb-4">
          Semua bacaan Perpustakaan selesai ditandai. Hebat! Ulangi yang paling kamu butuhkan kapan saja — tetap tanpa XP, ini pendalaman bebas.
        </SpeechBubble>
      )}
      <div className="mb-3">
        <div className="flex justify-between text-[13px] font-semibold text-[var(--dim)]">
          <span>
            {done.size} dari {TOTAL_LESSONS} bacaan ditandai selesai (tanpa XP)
          </span>
          <span>{Math.round((done.size / TOTAL_LESSONS) * 100)}%</span>
        </div>
        <div className="mt-1.5">
          <ProgressBar value={done.size} max={TOTAL_LESSONS} />
        </div>
      </div>
      {err && (
        <p role="alert" className="mb-4 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-medium text-[var(--text)]">
          {err}
        </p>
      )}

      <label htmlFor="cari-materi" className="sr-only">Cari materi</label>
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-[var(--dim)]" aria-hidden="true" />
        <input
          id="cari-materi"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari bacaan, mis. grogi, cerita…"
          className="w-full rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] py-3 pr-4 pl-11 font-semibold text-[var(--text)]"
        />
      </div>

      {STAGES.map((stage, si) => {
        const q = query.trim().toLowerCase();
        const visible = q
          ? stage.lessons.filter((l) => `${l.title} ${stage.title} ${l.intro}`.toLowerCase().includes(q))
          : stage.lessons;
        if (visible.length === 0) return null;
        return (
        <div key={stage.id} className="mb-5">
          <div
            className="mb-2.5 rounded-[18px] border-b-[6px] p-3.5 text-white"
            style={{ background: UNIT_COLORS[si % UNIT_COLORS.length]!.bg, borderColor: UNIT_COLORS[si % UNIT_COLORS.length]!.dark }}
          >
            <div className="flex items-center gap-3">
              <CharacterAvatar character={(["bibo", "laras", "raka", "tini", "sinta"] as CharacterId[])[si % 5]!} mood="semangat" pose="bicara" size={44} decorative />
              <div className="min-w-0">
                <h3 className="font-display text-[17px] leading-tight font-extrabold">
                  Rak {si + 1} · {stage.title}
                </h3>
                <p className="text-[13px] leading-snug font-semibold text-white/90">
                  {stage.subtitle} · {stage.lessons.filter((l) => done.has(l.id)).length}/{stage.lessons.length} selesai
                </p>
              </div>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/30" role="progressbar" aria-valuenow={stage.lessons.filter((l) => done.has(l.id)).length} aria-valuemax={stage.lessons.length} aria-label={`Progres rak Perpustakaan ${si + 1}`}>
              <div className="progress-fill h-full rounded-full bg-white" style={{ width: `${(stage.lessons.filter((l) => done.has(l.id)).length / stage.lessons.length) * 100}%` }} />
            </div>
          </div>
          <div className="space-y-2.5">
            {visible.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                done={done.has(lesson.id)}
                open={openId === lesson.id}
                onToggleOpen={() => setOpenId(openId === lesson.id ? null : lesson.id)}
                onToggleDone={(d) => toggle.mutate({ lessonId: lesson.id, done: d })}
                onPractice={onPractice}
                onAskTeacher={onAskTeacher}
                hasGeminiKey={state.ai.keys.some((k) => k.provider === "gemini")}
                next={nextAfter(lesson.id)}
                onOpenLesson={openLesson}
              />
            ))}
          </div>
        </div>
        );
      })}
      {query.trim() && !STAGES.some((st) => st.lessons.some((l) => `${l.title} ${st.title} ${l.intro}`.toLowerCase().includes(query.trim().toLowerCase()))) && (
        <SpeechBubble character="raka" mood="berpikir" pose="mendengar" avatarSize={48} name="Raka">
          Bacaan “{query}” tidak ditemukan. Coba kata lain, atau tanya Guru AI.
        </SpeechBubble>
      )}
    </div>
  );
}

function LessonCard({
  lesson,
  done,
  open,
  onToggleOpen,
  onToggleDone,
  onPractice,
  onAskTeacher,
  hasGeminiKey,
  next,
  onOpenLesson,
}: {
  lesson: Lesson;
  done: boolean;
  open: boolean;
  onToggleOpen: () => void;
  onToggleDone: (d: boolean) => void;
  onPractice: (topic?: string, targetSeconds?: number) => void;
  onAskTeacher?: (prompt: string) => void;
  hasGeminiKey: boolean;
  next: Lesson | null;
  onOpenLesson: (id: string) => void;
}) {
  const [showRead, setShowRead] = useState(false);
  return (
    <div id={`materi-${lesson.id}`} className="scroll-mt-3">
    <Card className={done ? "border-[var(--accent)]" : ""}>
      <button type="button" onClick={onToggleOpen} aria-expanded={open} className="flex w-full items-start justify-between gap-3 text-left">
        <CharacterAvatar character={done ? "bibo" : "laras"} mood={done ? "bangga" : "senang"} pose={done ? "tepuk" : "bicara"} size={44} decorative />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-[var(--text)]">
            {done ? "✓ " : ""}
            {lesson.title}
          </span>
          <span className="flex flex-wrap items-center gap-2 text-xs text-[var(--dim)]">
            Sekitar {lesson.minutes} menit membaca
            <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 font-extrabold text-[var(--dim)]">Perpustakaan · tanpa XP</span>
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`mt-0.5 h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text)]">
          <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={48} name="Bu Laras · Penjelasan">
            {lesson.intro}
          </SpeechBubble>
          <ul className="list-disc space-y-1.5 pl-5">
            {lesson.points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <div className="space-y-2.5">
            <SpeechBubble character="raka" mood="grogi" pose="bicara" avatarSize={44} name="Raka · Kurang tepat">
              <span className="italic">{lesson.wrong}</span>
            </SpeechBubble>
            <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={44} name="Sinta · Lebih baik">
              <span className="italic">{lesson.better}</span>
            </SpeechBubble>
          </div>
          <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={44} name="Bibo · Latihan kecilmu">
            {lesson.practice}
          </SpeechBubble>
          <button
            type="button"
            data-sound="none"
            aria-expanded={showRead}
            onClick={() => setShowRead((v) => !v)}
            className="btn-3d flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
          >
            <Volume2 className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />
            {showRead ? "Tutup Bacaan Suara" : "Dengarkan Bacaan Ini"}
          </button>
          {showRead && (
            <ReadAloud
              hasGeminiKey={hasGeminiKey}
              parts={[
                { label: lesson.title, text: lesson.intro },
                { label: "Poin penting", text: lesson.points.join(" ") },
                { label: "Kurang tepat", text: lesson.wrong },
                { label: "Lebih baik", text: lesson.better },
                { label: "Latihan kecilmu", text: lesson.practice },
              ]}
            />
          )}
          {done && next && (
            <button
              type="button"
              onClick={() => onOpenLesson(next.id)}
              className="btn-3d flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 text-base font-black tracking-wide text-white uppercase"
            >
              Lanjut Bacaan Berikutnya
              <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </button>
          )}
          {done && next && <p className="text-center text-[13px] font-bold text-[var(--dim)]">Berikutnya: {next.title}</p>}
          {done && !next && <p className="text-center text-[13px] font-bold text-[var(--dim)]">Semua bacaan sudah ditandai selesai.</p>}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              data-sound={done ? "select" : "correct"}
              onClick={() => onToggleDone(!done)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${done ? "bg-[var(--surface-2)] text-[var(--text)]" : "bg-[var(--accent)] text-[var(--on-accent)]"}`}
            >
              {done ? "Batalkan tanda" : "Tandai Selesai (tanpa XP)"}
            </button>
            <button
              type="button"
              onClick={() => onPractice(`Latihan bacaan Perpustakaan: ${lesson.title}`, 120)}
              className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-4 py-2 text-sm font-extrabold text-[var(--text)]"
            >
              Ruang Latihan (Opsional)
            </button>
            {onAskTeacher && (
              <button
                type="button"
                onClick={() =>
                  onAskTeacher(
                    `[Mode: Belajar] Ajari aku bacaan Perpustakaan "${lesson.title}" langkah demi langkah dengan contoh kalimat, lalu beri aku satu latihan kecil dan tanya apakah aku siap mencobanya.`,
                  )
                }
                className="btn-3d inline-flex items-center gap-1.5 rounded-2xl border-[#1899d6] bg-[#1cb0f6] px-4 py-2 text-sm font-extrabold text-white"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Belajar Bareng Guru AI
              </button>
            )}
          </div>
        </div>
      )}
    </Card>
    </div>
  );
}

/* ---------------- Daftar 100 Pertemuan (8 semester, 13 mata kuliah) ---------------- */

function Plan({
  state,
  onPractice,
  onStartLevel,
}: {
  state: AppState;
  onPractice: (topic?: string, targetSeconds?: number) => void;
  onStartLevel?: (day: number) => void;
  initialDay?: number;
}) {
  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  const doneCount = state.days.filter((d) => d.done).length;
  const game = computeGame(state);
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
  const currentChapter = nextDay !== null ? CHAPTERS.find((c) => nextDay >= c.from && nextDay <= c.to) : undefined;
  const [openChapter, setOpenChapter] = useState<number | null>(currentChapter?.id ?? (nextBossChapter !== null ? nextBossChapter + 1 : 10));

  return (
    <div>
      <div className="game-card p-5 text-center">
        <SpeechBubble character="raka" mood="semangat" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu" className="mb-3 text-left">
          Kamu sekarang di sini. Satu pertemuan sehari sudah sangat bagus.
        </SpeechBubble>
        {nextDay !== null ? (
          <>
            <h3 className="font-display mt-1 text-2xl font-black text-[var(--text)]">
              Pertemuan {nextDay}: {levelTitle(nextDay)}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
              Mata kuliah {currentChapter?.id} dari 13 · {doneCount} dari {TOTAL_LEVELS} pertemuan dipelajari
            </p>
            <button
              type="button"
              onClick={() => onStartLevel?.(nextDay)}
              className="btn-3d mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-4 text-lg font-black tracking-widest text-white uppercase"
            >
              <Play className="h-6 w-6 fill-white" aria-hidden="true" /> Kerjakan Pertemuan Ini
            </button>
          </>
        ) : nextBossChapter !== null ? (
          <>
            <h3 className="font-display mt-1 text-2xl font-black text-[var(--text)]">{BOSSES[nextBossChapter]!.title}</h3>
            <p className="mt-1 text-sm font-semibold text-[var(--dim)]">{BOSSES[nextBossChapter]!.challenge}</p>
            <button
              type="button"
              onClick={() => onPractice(BOSSES[nextBossChapter]!.topic, BOSSES[nextBossChapter]!.minSeconds)}
              className="btn-3d mt-4 w-full rounded-2xl border-[#e6a800] bg-[#ffc800] px-6 py-4 text-lg font-black tracking-widest text-[#7a5200] uppercase"
            >
              Mulai Tantangan
            </button>
          </>
        ) : (
          <h3 className="font-display mt-1 text-2xl font-black text-[var(--text)]">{game.bukti.wisuda ? "Wisuda terbukti — Master Komunikasi!" : "100 pertemuan dipelajari. Wisuda menunggu bukti lengkap di Profil."}</h3>
        )}
        <div className="mt-4">
          <ProgressBar value={doneCount} max={TOTAL_LEVELS} />
        </div>
      </div>

      {CHAPTERS.map((chapter, ci) => {
        const boss = BOSSES[ci]!;
        const bossDone = game.bossDone[ci] ?? false;
        const levels = LEVELS.slice(chapter.from - 1, chapter.to);
        const chapterDone = levels.filter((l) => dayMap.get(l.level)?.done).length;
        const open = openChapter === chapter.id;
        const color = UNIT_COLORS[ci]!;
        return (
          <section key={chapter.id} className="mt-5" aria-label={`Mata kuliah ${chapter.id}: ${chapter.title}`}>
            <button
              type="button"
              onClick={() => setOpenChapter(open ? null : chapter.id)}
              aria-expanded={open}
              aria-label={`Mata kuliah ${chapter.id}: ${chapter.title}, pertemuan ${chapter.from} sampai ${chapter.to}, ${chapterDone} dari ${levels.length} dipelajari. ${open ? "Tutup" : "Buka"} daftar mata kuliah ini`}
              className="btn-3d flex w-full items-center gap-3 rounded-3xl p-4 text-left text-white"
              style={{ background: color.bg, borderColor: color.dark }}
            >
              <CharacterAvatar character={(["bibo", "laras", "raka", "tini", "sinta"] as CharacterId[])[ci % 5]!} mood="semangat" pose="bicara" size={48} decorative />
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-black tracking-widest text-white/85 uppercase">
                  Mata kuliah {chapter.id}/13 · Pertemuan {chapter.from}–{chapter.to} · {chapterDone}/{levels.length} dipelajari
                  {currentChapter?.id === chapter.id ? " · kamu di sini" : ""}
                </span>
                <span className="font-display block text-xl leading-tight font-black">{chapter.title}</span>
                <span className="block text-sm font-semibold text-white/90">Target: {chapter.target}</span>
              </span>
              <ChevronDown className={`h-7 w-7 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>

            {open && (
              <ol className="game-card mt-3 divide-y-2 divide-[var(--border)] overflow-hidden">
                {levels.map((def) => {
                  const rec = dayMap.get(def.level);
                  const isDone = rec?.done ?? false;
                  const isNext = def.level === nextDay;
                  const locked = !isDone && !isNext && (nextDay === null || def.level > nextDay);
                  return (
                    <li key={def.level}>
                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => onStartLevel?.(def.level)}
                        aria-label={`Pertemuan ${def.level}: ${def.title}${isDone ? ", dipelajari" : isNext ? ", pertemuan berikutnya" : locked ? ", terkunci" : ""}`}
                        className="flex w-full items-center gap-3 px-4 py-3.5 text-left disabled:cursor-not-allowed"
                      >
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-b-4 font-black text-white"
                          style={
                            locked
                              ? { background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--dim)" }
                              : isDone
                                ? { background: "#ffc800", borderColor: "#e6a800" }
                                : { background: color.bg, borderColor: color.dark }
                          }
                        >
                          {locked ? <Lock className="h-5 w-5" aria-hidden="true" /> : isDone ? <Check className="h-6 w-6" strokeWidth={3.5} aria-hidden="true" /> : def.level}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block font-extrabold ${locked ? "text-[var(--dim)]" : "text-[var(--text)]"}`}>
                            Pertemuan {def.level}: {def.title}
                            {isNext && <span className="ml-2 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-black text-[var(--accent-text)]">BERIKUTNYA</span>}
                          </span>
                          <span className="block text-sm font-medium text-[var(--dim)]">
                            {def.kind} · ±{def.minutes} menit · {def.task}
                          </span>
                        </span>
                        {isDone && (<span className="flex shrink-0 flex-col items-center"><Stars value={dayStars(rec)} max={1} size="h-4 w-4" /><span className="text-[10px] font-black text-[var(--dim)]">paham</span></span>)}
                      </button>
                    </li>
                  );
                })}
                <li>
                  <button
                    type="button"
                    disabled={chapterDone < levels.length && !bossDone}
                    onClick={() => onPractice(boss.topic, boss.minSeconds)}
                    aria-label={`${boss.title}${bossDone ? ", selesai" : chapterDone < levels.length ? ", terkunci" : ""}`}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left disabled:cursor-not-allowed"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-b-4 text-white"
                      style={
                        bossDone
                          ? { background: "#ffc800", borderColor: "#e6a800" }
                          : chapterDone < levels.length
                            ? { background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--dim)" }
                            : { background: "#c77400", borderColor: "#9a5a00" }
                      }
                    >
                      {bossDone ? <Check className="h-6 w-6" strokeWidth={3.5} aria-hidden="true" /> : chapterDone < levels.length ? <Lock className="h-5 w-5" aria-hidden="true" /> : <span aria-hidden="true" className="text-lg">★</span>}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-extrabold ${chapterDone < levels.length && !bossDone ? "text-[var(--dim)]" : "text-[var(--text)]"}`}>
                        Ujian {chapter.title}
                      </span>
                      <span className="block text-sm font-medium text-[var(--dim)]">{boss.challenge}</span>
                    </span>
                  </button>
                </li>
              </ol>
            )}
          </section>
        );
      })}

      <SpeechBubble character="raka" mood="senang" pose="bicara" avatarSize={48} name="Raka · Cara naiknya" className="mt-6">
        Satu pertemuan sehari sudah sangat bagus. Pertemuan terkunci terbuka berurutan supaya fondasimu kuat — persis kuliah sungguhan, tidak bisa teleport ke Wisuda.
      </SpeechBubble>
    </div>
  );
}

/* ---------------- Berani Bertahap ---------------- */

function Ladder({ state }: { state: AppState }) {
  const queryClient = useQueryClient();
  const ladderMap = new Map(state.ladder.map((l) => [l.rung, l]));
  const [openRung, setOpenRung] = useState<number | null>(null);
  const [anxiety, setAnxiety] = useState(-1);
  const [err, setErr] = useState("");
  const save = useMutation({
    mutationFn: (args: { rung: number; done: boolean; anxiety: number }) => api.setLadderRung(args),
    onError: () => setErr("Rasa grogi gagal disimpan. Periksa koneksi lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });
  const doneCount = state.ladder.filter((l) => l.done).length;

  return (
    <div>
      <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={52} name="Bibo" className="mb-3">
        Ulangi satu langkah sampai terasa lebih tenang, baru naik ke langkah berikutnya. Tidak perlu buru-buru — aku juga begitu.
      </SpeechBubble>
      {state.profile?.assessed && (
        <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={48} name="Bu Laras · Gurumu" className="mb-3">
          Dari penilaian awalmu: rasa grogi awal {state.profile.baselineAnxiety}/10, titik start disarankan{" "}
          <strong>Tangga {state.profile.startRung}</strong>. {doneCount} dari 10 anak tangga sudah terasa aman.
        </SpeechBubble>
      )}
      {err && (
        <p role="alert" className="mb-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-medium text-[var(--text)]">
          {err}
        </p>
      )}
      <div className="space-y-2.5">
        {LADDER.map((r) => {
          const rec = ladderMap.get(r.rung);
          const isDone = rec?.done ?? false;
          const myAnxiety = rec?.anxiety ?? -1;
          const isOpen = openRung === r.rung;
          return (
            <Card key={r.rung} className={isDone ? "border-[var(--accent)]" : ""}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  setOpenRung(isOpen ? null : r.rung);
                  setAnxiety(myAnxiety);
                }}
                className="flex w-full items-center gap-3 text-left"
              >
                <span className="relative shrink-0">
                  <CharacterAvatar character="raka" mood={isDone ? "bangga" : myAnxiety >= 7 ? "grogi" : "senang"} pose={isDone ? "tepuk" : "mendengar"} size={46} decorative />
                  <span
                    className={`font-display absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-black ${
                      isDone ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-2)] text-[var(--text)]"
                    }`}
                    aria-hidden="true"
                  >
                    {isDone ? "✓" : r.rung}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-[var(--text)]">{r.situation}</span>
                  <span className="text-xs text-[var(--dim)]">
                    Umumnya terasa {r.typical}/10
                    {myAnxiety >= 0 ? ` · kamu sekarang ${myAnxiety}/10` : ""}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && (
                <div className="mt-3 space-y-4 border-t border-[var(--border)] pt-3">
                  <AnxietySlider id={`tangga-${r.rung}`} label="Seberapa grogi kamu pada situasi ini sekarang?" value={anxiety} onChange={setAnxiety} />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => save.mutate({ rung: r.rung, done: anxiety >= 0 && anxiety <= 3 ? true : isDone, anxiety })}
                      disabled={save.isPending}
                      className="btn-3d border-[var(--accent-strong)] rounded-2xl bg-[var(--accent)] px-4 py-2 text-sm font-extrabold text-[var(--on-accent)] disabled:opacity-60"
                    >
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={() => save.mutate({ rung: r.rung, done: !isDone, anxiety })}
                      disabled={save.isPending}
                      className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-4 py-2 text-sm font-extrabold text-[var(--text)] disabled:opacity-60"
                    >
                      {isDone ? "Batalkan tanda aman" : `Tandai sudah terasa aman · +${XP.rung} XP ✓`}
                    </button>
                  </div>
                  <p className="text-xs text-[var(--dim)]">
                    Rasa grogi 0–3 saat disimpan otomatis menandai langkah ini terasa aman — itu tanda kamu boleh naik ke langkah berikutnya.
                  </p>
                  <p className="text-xs text-[var(--dim)]">
                    Lepaskan perilaku pengaman satu per satu di setiap anak tangga (membaca teks kata per kata, memegang HP terus,
                    menghindari kontak mata). Mulai tangga 5, catatan cukup berisi poin-poin, bukan naskah penuh.
                  </p>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Saat grogi datang, mulai dari sini ---------------- */

function Toolkit({ state }: { state: AppState }) {
  const queryClient = useQueryClient();
  const checked = new Set(state.checkedItems);
  const [err, setErr] = useState("");
  const toggleCheck = useMutation({
    mutationFn: (args: { itemKey: string; done: boolean }) => api.setChecklistItem(args),
    onError: () => setErr("Centang daftar cek gagal disimpan. Periksa koneksi lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  return (
    <div>
      {err && (
        <p role="alert" className="mb-4 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-medium text-[var(--text)]">
          {err}
        </p>
      )}

      <Card>
        <CardHead character="raka" mood="grogi">Latihan napas terpandu</CardHead>
        <p className="mb-3 text-sm text-[var(--dim)]">Pilih satu pola dan jadikan ritual tetapmu sebelum tampil.</p>
        <BreathingTool />
      </Card>

      <Card className="mt-4">
        <CardHead character="bibo" mood="semangat">Ubah label rasa: “Saya bersemangat”</CardHead>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
          Penelitian Alison Wood Brooks (Harvard) menunjukkan membingkai ulang rasa grogi sebagai semangat
          memperbaiki performa bicara — karena sensasi tubuhnya memang mirip: jantung berdebar, energi naik. Sebelum tampil, katakan
          dalam hati: <em>“Saya bersemangat. Tubuh saya sedang menyiapkan energi untuk tampil.”</em> Jangan melawan rasa itu;
          salurkan.
        </p>
      </Card>

      <Card className="mt-4">
        <CardHead character="raka" mood="grogi">Tenangkan diri: sebut 5-4-3-2-1 (saat grogi memuncak)</CardHead>
        <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li>Sebutkan <strong>5</strong> benda yang bisa kamu lihat.</li>
          <li>Sentuh <strong>4</strong> benda dan rasakan teksturnya.</li>
          <li>Dengarkan <strong>3</strong> suara di sekitarmu.</li>
          <li>Cium <strong>2</strong> aroma.</li>
          <li>Rasakan <strong>1</strong> rasa di mulut / satu tarikan napas penuh.</li>
        </ol>
        <p className="mt-2 text-sm text-[var(--dim)]">Teknik ini menarik pikiran kembali ke saat ini, keluar dari skenario terburuk.</p>
      </Card>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHead character="sinta" mood="bangga">Postur berdaya (2 menit)</CardHead>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
            Berdiri tegak, kaki selebar bahu, dada terbuka, bahu rileks ke bawah, dagu sejajar lantai, tangan lepas — bukan di saku,
            bukan dilipat. Tahan 2 menit sambil bernapas pelan sebelum tampil. Postur tegak bukan sekadar kesan untuk penonton:
            tubuh yang tegak membuatmu benar-benar merasa lebih berani.
          </p>
        </Card>
        <Card>
          <CardHead character="sinta" mood="senang">Visualisasi tampil lancar</CardHead>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
            Pejamkan mata 1–2 menit. Bayangkan kamu berjalan ke depan, tersenyum, mengucapkan kalimat pertama dengan lantang, penonton
            mengangguk, dan kamu menutup dengan tenang. Bayangkan sedetail mungkin — tempatnya, suaranya, rasanya. Otak memperlakukan
            bayangan yang jelas hampir seperti pengalaman nyata.
          </p>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHead character="laras" mood="semangat">Saat bicara</CardHead>
        <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li>
            <strong>Pelankan tempo.</strong> Pembicara grogi cenderung berlari. Kecepatan nyaman sekitar 120–150 kata per menit.
          </li>
          <li>
            <strong>Jeda menggantikan kata pengisi.</strong> Diam 2 detik terasa lama bagimu, tapi terdengar percaya diri bagi
            pendengar.
          </li>
          <li>
            <strong>Kontak mata per bagian:</strong> tatap satu orang sampai satu pikiran selesai, lalu pindah. Mulai dari wajah yang
            paling ramah.
          </li>
          <li>
            <strong>Jika pikiran kosong:</strong> jeda, lihat kartu poin, ulangi kalimat terakhir dengan kata lain, lanjut. Pendengar
            tidak tahu naskahmu — yang terlihat hanya jeda singkat.
          </li>
        </ul>
      </Card>

      <Card className="mt-4">
        <CardHead character="tini" mood="senang">Daftar cek sebelum tampil</CardHead>
        <p className="mb-2 text-sm text-[var(--dim)]">Centang satu per satu di hari tampil. Pembicara berpengalaman tidak mengandalkan ingatan.</p>
        <div className="space-y-2">
          {CHECKLIST.map((item) => {
            const isDone = checked.has(item.key);
            return (
              <label key={item.key} className="flex cursor-pointer items-start gap-3 rounded-xl bg-[var(--surface-2)] px-3 py-2.5">
                <input
                  type="checkbox"
                  data-sound={isDone ? "select" : "correct"}
                  checked={isDone}
                  onChange={(e) => toggleCheck.mutate({ itemKey: item.key, done: e.target.checked })}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
                />
                <span className="text-sm text-[var(--text)]">
                  {item.label}
                  <span className="block text-xs text-[var(--dim)]">{item.when}</span>
                </span>
              </label>
            );
          })}
        </div>
        <SpeechBubble character="raka" mood="senang" pose="mendengar" avatarSize={44} name="Raka · Sesudah tampil" className="mt-3">
          Beri dirimu waktu sendiri untuk memulihkan energi — ini bagian dari rencana, bukan hadiah. Lalu tulis 3 hal: 1 yang berhasil, 1 yang dipelajari, rasa grogi akhir.
        </SpeechBubble>
      </Card>
    </div>
  );
}

/* ---------------- Video: satu video teknik per mata kuliah ---------------- */

function Videos({ onPractice }: { onPractice: (topic?: string, targetSeconds?: number) => void }) {
  // Satu pemutar YouTube saja yang jalan pada satu waktu, HP tetap ringan.
  // Video yang bisa diputar di sini SELALU paling atas dengan thumbnail
  // besar; artikel/reels di bawah sebagai bacaan. (Dulu video terkubur
  // di bawah teks panjang dan tautan, terasa "tidak bisa dibuka".)
  const [diputar, setDiputar] = useState<string | null>(null);
  const yt = VIDEOS.filter((v) => youtubeId(v.url)).sort((a, b) => (a.chapter ?? 99) - (b.chapter ?? 99));
  const bacaan = VIDEOS.filter((v) => !youtubeId(v.url));
  return (
    <div>
      <section aria-label="Video yang diputar di sini" className="space-y-3">
        {yt.map((v) => (
          <Card key={v.id}>
            <p className="mb-2 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[12px] font-black text-[var(--accent-text)]">{v.weeks}</p>
            <VideoChoice video={v} defaultTab="asli" active={diputar === v.id} onPlay={() => setDiputar(v.id)} onClose={() => setDiputar(null)} />
            <h3 className="font-display mt-2.5 text-[17px] leading-tight font-extrabold text-[var(--text)]">{v.title}</h3>
            <p className="text-[13px] font-bold text-[var(--dim)]">Kanal {v.creator} · video asli Bahasa Inggris, rangkuman Bibo Bahasa Indonesia</p>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={44} name="Bu Laras · Yang kamu pelajari" className="mt-2.5">
              {v.learned}
            </SpeechBubble>
            <button type="button" onClick={() => onPractice(`Tugas video: ${v.title}`)} className="btn-3d mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface-2)] px-5 py-2.5 font-extrabold text-[var(--text)]">
              <Mic className="h-5 w-5" aria-hidden="true" /> Coba di Ruang Latihan (Opsional)
            </button>
            <p className="mt-1.5 text-[13px] leading-snug font-semibold text-[var(--dim)]">Kalau mau mencoba: {v.task}</p>
            {v.articleUrl && <a href={v.articleUrl} target="_blank" rel="noreferrer" className="mt-1 inline-flex py-2 font-bold text-[var(--accent-text)] underline">Baca artikelnya</a>}
          </Card>
        ))}
      </section>

      <h3 className="font-display mt-7 text-[19px] font-extrabold text-[var(--text)]">Bacaan/Reels (buka di luar aplikasi)</h3>
      <p className="mb-3 text-[13px] font-bold text-[var(--dim)]">Artikel dan reels ini dibuka di situs asalnya, bukan video di dalam aplikasi.</p>
      <div className="space-y-3">
        {bacaan.map((v) => (
          <Card key={v.id}>
            <h4 className="font-display text-[17px] leading-tight font-extrabold text-[var(--text)]">{v.title}</h4>
            <p className="text-[13px] font-bold text-[var(--dim)]">{v.creator} · {v.weeks}</p>
            <p className="mt-1.5 text-[14px] leading-relaxed font-semibold text-[var(--text)]">{v.learned}</p>
            <p className="mt-1 text-[13px] leading-snug font-semibold text-[var(--dim)]">Tugas setelah membaca: {v.task}</p>
            {v.articleUrl && <a href={v.articleUrl} target="_blank" rel="noreferrer" className="mt-1 inline-flex py-2 font-bold text-[var(--accent-text)] underline">Baca artikelnya</a>}
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={v.url} target="_blank" rel="noreferrer" className="btn-3d inline-flex min-h-[46px] items-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 font-extrabold text-[var(--text)]">
                <BookOpen className="h-5 w-5" aria-hidden="true" /> Buka Bacaannya
              </a>
              <button type="button" onClick={() => onPractice(`Tugas bacaan: ${v.title}`)} className="btn-3d inline-flex min-h-[46px] items-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-extrabold text-[var(--text)]">
                <Mic className="h-5 w-5" aria-hidden="true" /> Latihan
              </button>
            </div>
          </Card>
        ))}
      </div>
      <details className="mt-5 rounded-[20px] border-2 border-[var(--border)] bg-[var(--surface)] p-4">
        <summary className="font-display cursor-pointer text-[16px] font-extrabold text-[var(--text)]">Cara menonton yang benar (Bu Laras)</summary>
        <p className="mt-2 text-[14px] leading-relaxed font-semibold text-[var(--text)]">{WATCH_TIPS}</p>
      </details>
    </div>
  );
}

/* Jalur akademik Ilmu Komunikasi: dilipat, bukan gerbang pelajaran.
   Bacaan disebut penulis/lembaga + judul supaya bisa dicek.
   Tugas tersimpan lokal di perangkat dengan status jujur. */
function JalurAkademik({ onPractice }: { onPractice: (topic?: string, targetSeconds?: number) => void }) {
  const [tugas, setTugas] = useState<Record<string, TugasTersimpan>>(() => bacaTugasAkademik());
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  return (
    <div className="mt-4">
      <Card>
        <CardHead character="laras" mood="berpikir">Jalur Akademik Ilmu Komunikasi</CardHead>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
          Tujuh bidang yang membuat kuliah ini pantas disebut kuliah komunikasi, bukan hanya kursus bicara.
          Ini <strong>setara mutu belajar yang dituju, bukan ijazah dan bukan akreditasi</strong>. Buka yang kamu butuhkan;
          laboratorium pendeknya bukan gerbang pelajaran.
        </p>
        <p className="mt-2 text-[13px] font-bold text-[var(--dim)]">
          Standar kompetensi: {STANDAR_KOMPETENSI.map((x) => x.tingkat).join(" → ")}.
        </p>
        <div className="mt-3 space-y-2">
          {JALUR_AKADEMIK.map((b) => (
            <details key={b.id} className="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
              <summary className="min-h-[44px] cursor-pointer py-2 text-[14.5px] font-black text-[var(--text)]" aria-label={`Bidang ${b.nama}`}>
                {b.nama}
              </summary>
              <div className="space-y-2 pb-2 text-sm leading-relaxed text-[var(--text)]">
                <p>{b.ringkas}</p>
                <p><strong>Konsep kunci:</strong> {b.konsep.join(" · ")}.</p>
                <p>
                  <strong>Bacaan terperiksa:</strong>{" "}
                  {b.bacaan.map((r) => `${r.penulis}, ${r.judul}${r.tahun ? ` (${r.tahun})` : ""}`).join("; ")}.
                </p>
                <p className="rounded-xl bg-[var(--accent-soft)] px-3 py-2 font-semibold">{b.lab}</p>
              </div>
            </details>
          ))}
        </div>
      </Card>

      <Card className="mt-4">
        <CardHead character="sinta" mood="bangga">Tugas akademik & portofolio</CardHead>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
          Tulisanmu tersimpan lokal di perangkat ini dan bisa hilang bila data browser dihapus — unduh cadangan JSON di Pengaturan.
          Status selesai hanya dari tulisan yang benar-benar cukup panjang, bukan dari ketukan.
        </p>
        {notice && <p role="status" className="mt-2 rounded-xl bg-[var(--accent-soft)] p-3 text-sm font-bold text-[var(--text)]">{notice}</p>}
        <div className="mt-3 space-y-2">
          {TUGAS_AKADEMIK.map((t) => {
            const tersimpan = tugas[t.id]?.teks ?? "";
            const nilai = draft[t.id] ?? tersimpan;
            const selesai = tersimpan.trim().length >= t.minHuruf;
            return (
              <details key={t.id} className="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
                <summary className="min-h-[44px] cursor-pointer py-2 text-[14.5px] font-black text-[var(--text)]" aria-label={t.judul}>
                  {t.judul} <span className={`text-[12.5px] ${selesai ? "text-[var(--accent-text)]" : "text-[var(--dim)]"}`}>· {selesai ? "selesai tersimpan" : "belum selesai"}</span>
                </summary>
                <div className="pb-2">
                  <p className="text-sm leading-relaxed font-semibold text-[var(--dim)]">{t.petunjuk}</p>
                  <label htmlFor={`tugas-${t.id}`} className="sr-only">{t.judul}</label>
                  <textarea
                    id={`tugas-${t.id}`}
                    value={nilai}
                    maxLength={4000}
                    rows={6}
                    onChange={(e) => setDraft((d) => ({ ...d, [t.id]: e.target.value }))}
                    placeholder={`Tulis di sini, minimal ${t.minHuruf} huruf…`}
                    className="mt-2 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--text)]"
                  />
                  <p className="mt-1 text-[12.5px] font-bold text-[var(--dim)]">{nilai.trim().length}/{t.minHuruf} huruf</p>
                  <button
                    type="button"
                    onClick={() => {
                      setTugas(simpanTugasAkademik(t.id, nilai));
                      setNotice(nilai.trim().length >= t.minHuruf ? `${t.judul} tersimpan dan tercatat selesai.` : `${t.judul} tersimpan sebagai draf, belum tercatat selesai.`);
                    }}
                    className="btn-3d mt-2 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white"
                  >
                    Simpan {t.judul.split(":")[0]}
                  </button>
                  {t.id === "proyek-akhir" && (
                    <button
                      type="button"
                      onClick={() => onPractice("Proyek akhir: keynote dan pertahanan", 600)}
                      className="mt-1 w-full py-2 font-bold text-[var(--accent-text)] underline"
                    >
                      Presentasikan proyek akhir di menu Latihan
                    </button>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

/* ---------------- Teori & Template ---------------- */

function Theory({ onPractice }: { onPractice: (topic?: string, targetSeconds?: number) => void }) {
  return (
    <div>
      <JalurAkademik onPractice={onPractice} />

      <Card>
        <CardHead character="raka" mood="senang">Introvert dan grogi itu berbeda</CardHead>
        <div className="mt-1.5 space-y-2 text-sm leading-relaxed text-[var(--text)]">
          <p>
            <strong>Introvert</strong> adalah sifat: energi pulih saat sendiri dan terkuras setelah interaksi sosial yang lama.{" "}
            <strong>Kecemasan bicara di depan umum</strong> adalah respons takut: sistem saraf menyalakan mode lawan-atau-lari seolah bicara di
            depan orang adalah ancaman fisik. Introvert tidak perlu “disembuhkan”; rasa cemasnyalah yang dilatih turun.
          </p>
          <p>
            Kelebihan introvert sebagai pembicara: <strong>mendengarkan dengan dalam</strong> (peka pada kebutuhan audiens),{" "}
            <strong>persiapan yang matang</strong> (penurun cemas nomor satu), <strong>empati dan ketulusan</strong> (pembawaan tenang
            terasa dapat dipercaya), dan <strong>konten yang dipikirkan</strong> (runtut dan berbobot).
          </p>
          <p>
            <strong>Contoh nyata — Susan Cain</strong>, penulis buku <em>Quiet</em>, dulu sangat takut bicara di depan umum. Ia mengikuti
            kelas khusus kecemasan bicara di mana latihan pertamanya hanya: berdiri, menyebutkan nama, lalu duduk lagi. Minggu berikutnya
            sedikit lebih banyak. Prinsipnya disebut desensitisasi: paparan kecil, berulang, dalam suasana aman, sampai otak berhenti
            menganggap panggung sebagai ancaman. Warren Buffett yang pemalu menempuh jalan serupa lewat kursus Dale Carnegie di usia
            sekitar 21 tahun.
          </p>
          <p className="text-[var(--dim)]">
            Catatan: Belajar Public Speaking adalah panduan latihan mandiri, bukan terapi. Jika kecemasan sangat berat sampai mengganggu pekerjaan atau
            kehidupan sehari-hari, pertimbangkan bantuan psikolog — terapi paparan dan CBT memiliki bukti penelitian terkuat untuk
            kecemasan bicara.
          </p>
        </div>
      </Card>

      <Card className="mt-4">
        <CardHead character="bibo" mood="semangat">5 akselerator cara cepat</CardHead>
        <ol className="mt-1.5 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li>
            <strong>Satu pesan saja per bicara.</strong> Pilih satu pesan utama + maksimal tiga poin pendukung. Topik pertama yang sudah
            dikuasai; durasi pertama cukup 1–2 menit.
          </li>
          <li>
            <strong>Cara Pendapat–Alasan–Contoh–Penegasan</strong> supaya tidak bingung mau bicara apa (lihat contoh di bawah).
          </li>
          <li>
            <strong>Latihan dengan suara keras, berdiri.</strong> Ucapkan 3–5 kali sampai lancar tanpa terus melihat catatan. Latih
            pembuka (60 detik pertama) sampai 10 kali.
          </li>
          <li>
            <strong>Rekam, lalu perbaiki satu hal saja.</strong> Tulis 1 kekuatan + 1 perbaikan per sesi. Simpan rekaman pertama untuk
            dibandingkan sebulan kemudian.
          </li>
          <li>
            <strong>Berani bertahap + masukan orang lain.</strong> Naikkan jumlah pendengar perlahan: 0 → 1 → 2–3 → 5–10 orang.
          </li>
        </ol>
      </Card>

      <Card className="mt-4">
        <CardHead character="sinta" mood="bangga">Cara Pendapat–Alasan–Contoh + contoh naskah lengkap</CardHead>
        <p className="mt-1 text-sm text-[var(--text)]">
          Cara ini adalah kerangka bicara dadakan: <strong>Pendapat</strong> (pesan utama 1 kalimat) →{" "}
          <strong>Alasan</strong> (alasan terkuat) → <strong>Contoh</strong> (satu contoh/cerita nyata) → <strong>Penegasan</strong>{" "}
          (ulangi pesan utama). Pendengar tidak bisa mengulang bacaan, jadi pesan perlu datang dua kali: di awal dan di akhir.
        </p>
        <p className="mt-3 text-sm font-semibold text-[var(--text)]">{PREP_EXAMPLE.title}</p>
        <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={52} name="Sinta · Contoh presentasi" className="mt-2">
          <span className="block"><strong>Pendapat —</strong> {PREP_EXAMPLE.point}</span>
          <span className="mt-1.5 block"><strong>Alasan —</strong> {PREP_EXAMPLE.reason}</span>
          <span className="mt-1.5 block"><strong>Contoh —</strong> {PREP_EXAMPLE.example}</span>
          <span className="mt-1.5 block"><strong>Penegasan —</strong> {PREP_EXAMPLE.closing}</span>
        </SpeechBubble>
        <p className="mt-2 text-sm text-[var(--dim)]">
          Untuk bicara 3–5 menit pakai struktur 3 bagian: Pembuka (kait perhatian + pratinjau pesan, 10–15%) — Isi (maksimal 3 poin,
          masing-masing + 1 contoh, 70–80%) — Penutup (ulangi pesan utama + ajakan tindakan, 10–15%). Susun naskahmu sendiri di menu Latihan → Naskah Saya.
        </p>
        <button
          type="button"
          onClick={() => onPractice("Latihan Pendapat–Alasan–Contoh: pendapatku tentang topik hari ini")}
          className="btn-3d border-[var(--accent-strong)] mt-3 rounded-2xl bg-[var(--accent)] px-4 py-2 text-sm font-extrabold text-[var(--on-accent)]"
        >
          Latih Cara Ini di Latihan →
        </button>
      </Card>

      <Card className="mt-4">
        <CardHead character="laras" mood="berpikir">Mengukur kemajuan &amp; mengatasi hambatan</CardHead>
        <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li>
            <strong>Seberapa grogi</strong> 0–10 sebelum &amp; sesudah tiap sesi — tanda membaik: skor awal sesi turun dari minggu ke minggu.
          </li>
          <li>
            <strong>Kata pengisi</strong> per rekaman 3 menit — tanda membaik: jumlah menurun, jeda menggantikan.
          </li>
          <li>
            <strong>Tempo</strong> — tanda membaik: stabil, tidak makin cepat saat grogi.
          </li>
          <li>
            <strong>Rekaman pembanding</strong> Hari 1, 14, 28 diputar berurutan — perbedaan terlihat nyata.
          </li>
        </ul>
        <p className="mt-3 text-sm font-semibold text-[var(--text)]">Hambatan umum → perbaikan satu langkah</p>
        <ul className="mt-1 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li>Menghafal kata per kata lalu panik saat lupa → ganti kartu poin; hafalkan hanya pembuka dan penutup.</li>
          <li>Bicara terlalu cepat → tandai titik jeda di kartu poin; tarik napas di setiap tanda.</li>
          <li>Menghindari kontak mata → mulai dari 1 wajah ramah, satu pikiran penuh, baru pindah.</li>
          <li>Menilai diri terlalu keras → format tetap: 1 berhasil, 1 dipelajari. Dilarang daftar kesalahan panjang.</li>
          <li>Bolong latihan berhari-hari → turunkan dosis jadi 5 menit rekam audio saja. Konsistensi kecil mengalahkan sesi besar yang jarang.</li>
        </ul>
      </Card>

      <Card className="mt-4">
        <CardHead character="bibo" mood="semangat">Rencana darurat</CardHead>
        <p className="mt-1.5 text-sm font-semibold text-[var(--text)]">Versi 3 hari</p>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[var(--text)]">
          {EMERGENCY_PLANS.threeDays.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm font-semibold text-[var(--text)]">Versi 1 hari</p>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[var(--text)]">
          {EMERGENCY_PLANS.oneDay.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
