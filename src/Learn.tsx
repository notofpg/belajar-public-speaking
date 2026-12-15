import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, ChevronDown, Clapperboard, Lock, Mic, Play } from "lucide-react";
import { api, FIELDS } from "./api";
import { STAGES, TOTAL_LESSONS, CHECKLIST, type Lesson } from "./content";
import { EMERGENCY_PLANS, LADDER, PREP_EXAMPLE, VIDEOS, WATCH_TIPS, WEEKS } from "./curriculum";
import { AnxietySlider, Card, PageHeader, ProgressBar } from "./components";
import { BreathingTool } from "./Breathing";
import { BOSSES, UNIT_COLORS, XP, computeGame, dayStars } from "./game";
import { Stars } from "./game-ui";
import { levelTitle } from "./Level";
import type { AppState } from "./types";


type LearnSection = "penilaian" | "pelajaran" | "rencana" | "tangga" | "toolkit" | "video" | "teori";

const SECTION_TITLES: Record<LearnSection, { title: string; sub: string }> = {
  penilaian: { title: "Penilaian Awal Saya", sub: "Jawabanmu di awal. Boleh diubah kapan saja." },
  pelajaran: { title: "Materi", sub: "Baca sebentar sebelum latihan. Satu materi sekitar 5 menit, selesai dapat 15 XP." },
  rencana: { title: "Rencana 28 Hari", sub: "Jadwal belajarmu. Satu hari = satu level di menu Belajar. Tidak perlu dihafal." },
  tangga: { title: "Berani Bertahap", sub: "10 langkah kecil: mulai bicara sendiri, pelan-pelan sampai di depan banyak orang." },
  toolkit: { title: "Bantuan Saat Grogi", sub: "Buka halaman ini saat grogi datang. Napas pelan dulu, baru bicara." },
  video: { title: "Video", sub: "Tonton contohnya, lalu langsung latihan. Satu video per hari sudah cukup." },
  teori: { title: "Bacaan Tambahan", sub: "Penjelasan singkat kenapa grogi itu normal dan cara mengatasinya." },
};

export function Learn({
  state,
  onPractice,
  onStartLevel,
  initialSection,
  initialDay,
  initialLessonId,
}: {
  state: AppState;
  onPractice: (topic?: string) => void;
  onStartLevel?: (day: number) => void;
  initialSection?: LearnSection;
  initialDay?: number;
  initialLessonId?: string;
}) {
  const assessed = state.profile?.assessed ?? false;
  const [section, setSection] = useState<LearnSection>(initialSection ?? (assessed ? "pelajaran" : "penilaian"));
  const head = SECTION_TITLES[section];

  return (
    <div>
      <PageHeader title={head.title} sub={head.sub} />
      {section === "penilaian" && <Assessment state={state} />}
      {section === "pelajaran" && <Lessons state={state} onPractice={onPractice} initialLessonId={initialLessonId} />}
      {section === "rencana" && <Plan state={state} onPractice={onPractice} onStartLevel={onStartLevel} initialDay={initialDay} />}
      {section === "tangga" && <Ladder state={state} />}
      {section === "toolkit" && <Toolkit state={state} />}
      {section === "video" && <Videos onPractice={onPractice} />}
      {section === "teori" && <Theory onPractice={onPractice} />}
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
      {p?.assessed && (
        <p className="mb-3 rounded-xl bg-[var(--accent-soft)] p-3 text-sm text-[var(--text)]">
          Kamu sudah pernah mengisi penilaian ini. Mengisi ulang akan memperbarui titik startmu — itu wajar, rasa grogi berubah seiring latihan.
        </p>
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

        <div className="mt-5 rounded-xl bg-[var(--amber-soft)] p-3 text-sm text-[var(--text)]">
          <p className="font-semibold">Titik startmu: Tangga {startRung}</p>
          <p className="mt-0.5">
            Dengan rasa grogi {anxiety}/10, kita mulai dari anak tangga {startRung} — “{LADDER[startRung - 1]!.situation}”. Aturan aman dari
            laporanmu: mulai dari langkah yang terasa sedikit menegangkan tapi masih bisa (sekitar 2–5 dari 10), jangan dari dosis yang memicu panik.
          </p>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-[var(--record)]">
            {error}
          </p>
        )}
        {saved && !error && (
          <p role="status" className="mt-3 rounded-xl bg-[var(--accent-soft)] p-3 text-sm font-semibold text-[var(--text)]">
            Tersimpan ✓ Titik startmu sudah diperbarui. Untuk lanjut belajar, tekan menu <strong>Main</strong> di bawah.
          </p>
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

/* ---------------- Pelajaran (6 tahap / 19 pelajaran) ---------------- */

function Lessons({ state, onPractice, initialLessonId }: { state: AppState; onPractice: (topic?: string) => void; initialLessonId?: string }) {
  const queryClient = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(initialLessonId ?? null);
  const [err, setErr] = useState("");
  const done = new Set(state.doneLessons);
  const toggle = useMutation({
    mutationFn: (args: { lessonId: string; done: boolean }) => api.setLessonDone(args),
    onError: () => setErr("Status pelajaran gagal disimpan. Periksa koneksi lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const nextLesson = STAGES.flatMap((st) => st.lessons).find((l) => !done.has(l.id));
  return (
    <div>
      {nextLesson ? (
        <div className="game-card mb-4 flex items-center gap-3 p-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
            <Play className="h-6 w-6 fill-current" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-black tracking-widest text-[var(--dim)] uppercase">Materi berikutnya untukmu</span>
            <span className="block font-extrabold text-[var(--text)]">{nextLesson.title}</span>
          </span>
          <button
            type="button"
            onClick={() => setOpenId(nextLesson.id)}
            className="btn-3d shrink-0 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-4 py-2.5 font-black text-white uppercase"
          >
            Baca
          </button>
        </div>
      ) : (
        <p className="mb-4 rounded-2xl bg-[var(--accent-soft)] p-4 font-bold text-[var(--text)]">Semua materi selesai. Hebat! Ulangi yang paling kamu butuhkan kapan saja.</p>
      )}
      <div className="mb-4">
        <div className="flex justify-between text-sm font-semibold text-[var(--dim)]">
          <span>
            {done.size} dari {TOTAL_LESSONS} materi selesai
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

      {STAGES.map((stage, si) => (
        <div key={stage.id} className="mb-6">
          <div
            className="mb-3 rounded-2xl border-b-[6px] p-4 text-white"
            style={{ background: UNIT_COLORS[si % UNIT_COLORS.length]!.bg, borderColor: UNIT_COLORS[si % UNIT_COLORS.length]!.dark }}
          >
            <h3 className="font-display text-lg font-extrabold">
              Tahap {si + 1} · {stage.title}
            </h3>
            <p className="text-sm font-semibold text-white/90">
              {stage.subtitle} · {stage.lessons.filter((l) => done.has(l.id)).length}/{stage.lessons.length} selesai
            </p>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/30" role="progressbar" aria-valuenow={stage.lessons.filter((l) => done.has(l.id)).length} aria-valuemax={stage.lessons.length} aria-label={`Progres tahap ${si + 1}`}>
              <div className="progress-fill h-full rounded-full bg-white" style={{ width: `${(stage.lessons.filter((l) => done.has(l.id)).length / stage.lessons.length) * 100}%` }} />
            </div>
          </div>
          <div className="space-y-2.5">
            {stage.lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                done={done.has(lesson.id)}
                open={openId === lesson.id}
                onToggleOpen={() => setOpenId(openId === lesson.id ? null : lesson.id)}
                onToggleDone={(d) => toggle.mutate({ lessonId: lesson.id, done: d })}
                onPractice={onPractice}
              />
            ))}
          </div>
        </div>
      ))}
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
}: {
  lesson: Lesson;
  done: boolean;
  open: boolean;
  onToggleOpen: () => void;
  onToggleDone: (d: boolean) => void;
  onPractice: (topic?: string) => void;
}) {
  return (
    <Card className={done ? "border-[var(--accent)]" : ""}>
      <button type="button" onClick={onToggleOpen} aria-expanded={open} className="flex w-full items-start justify-between gap-3 text-left">
        <span>
          <span className="block font-semibold text-[var(--text)]">
            {done ? "✓ " : ""}
            {lesson.title}
          </span>
          <span className="flex flex-wrap items-center gap-2 text-xs text-[var(--dim)]">
            Sekitar {lesson.minutes} menit membaca
            <Stars value={done ? 3 : 0} size="h-3.5 w-3.5" />
            <span className="rounded-full bg-[#ddf4ff] px-2 py-0.5 font-extrabold text-[#0f7fb8]">+{XP.lesson} XP</span>
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`mt-0.5 h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text)]">
          <p><span className="font-extrabold text-[var(--accent-text)]">Penjelasan: </span>{lesson.intro}</p>
          <ul className="list-disc space-y-1.5 pl-5">
            {lesson.points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <div className="rounded-xl bg-[var(--surface-2)] p-3">
            <p className="text-xs font-semibold tracking-wide text-[var(--record)]">KURANG TEPAT</p>
            <p className="mt-0.5 italic">{lesson.wrong}</p>
            <p className="mt-2 text-xs font-semibold tracking-wide text-[var(--accent-text)]">LEBIH BAIK</p>
            <p className="mt-0.5 italic">{lesson.better}</p>
          </div>
          <div className="rounded-xl bg-[var(--amber-soft)] p-3">
            <p className="font-semibold">Latihan kecilmu</p>
            <p className="mt-0.5">{lesson.practice}</p>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => onToggleDone(!done)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${done ? "bg-[var(--surface-2)] text-[var(--text)]" : "bg-[var(--accent)] text-[var(--on-accent)]"}`}
            >
              {done ? "Batalkan selesai" : `Tandai Selesai · +${XP.lesson} XP`}
            </button>
            <button
              type="button"
              onClick={() => onPractice()}
              className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-4 py-2 text-sm font-extrabold text-[var(--text)]"
            >
              Latihan Sekarang
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}

/* ---------------- Rencana 28 Hari (= 28 level di Belajar) ---------------- */

function Plan({
  state,
  onPractice,
  onStartLevel,
}: {
  state: AppState;
  onPractice: (topic?: string) => void;
  onStartLevel?: (day: number) => void;
  initialDay?: number;
}) {
  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  const doneCount = state.days.filter((d) => d.done).length;
  const game = computeGame(state);
  let nextDay: number | null = null;
  let nextBossWeek: number | null = null;
  for (let wi = 0; wi < WEEKS.length; wi++) {
    const undone = WEEKS[wi]!.days.find((d) => !dayMap.get(d.day)?.done);
    if (undone) { nextDay = undone.day; break; }
    if (!game.bossDone[wi]) { nextBossWeek = wi; break; }
  }
  const currentWeek = nextDay ? Math.floor((nextDay - 1) / 7) : nextBossWeek ?? 3;

  return (
    <div>
      {/* Hari ini di mana */}
      <div className="game-card p-5 text-center">
        <p className="text-sm font-extrabold tracking-wide text-[var(--dim)] uppercase">Kamu sekarang di sini</p>
        {nextDay !== null ? (
          <>
            <h3 className="font-display mt-1 text-2xl font-black text-[var(--text)]">
              Hari {nextDay} · Level {nextDay}: {levelTitle(nextDay)}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
              Minggu {currentWeek + 1} dari 4 · {doneCount} dari 28 hari selesai · sekitar 10 menit hari ini
            </p>
            <button
              type="button"
              onClick={() => onStartLevel?.(nextDay)}
              className="btn-3d mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-4 text-lg font-black tracking-widest text-white uppercase"
            >
              <Play className="h-6 w-6 fill-white" aria-hidden="true" /> Kerjakan Hari Ini
            </button>
          </>
        ) : nextBossWeek !== null ? (
          <>
            <h3 className="font-display mt-1 text-2xl font-black text-[var(--text)]">{BOSSES[nextBossWeek]!.title}</h3>
            <p className="mt-1 text-sm font-semibold text-[var(--dim)]">{BOSSES[nextBossWeek]!.challenge}</p>
            <button
              type="button"
              onClick={() => onPractice(BOSSES[nextBossWeek]!.topic)}
              className="btn-3d mt-4 w-full rounded-2xl border-[#e6a800] bg-[#ffc800] px-6 py-4 text-lg font-black tracking-widest text-[#7a5200] uppercase"
            >
              Mulai Tantangan
            </button>
          </>
        ) : (
          <h3 className="font-display mt-1 text-2xl font-black text-[var(--text)]">28 hari selesai semua. Kamu hebat!</h3>
        )}
        <div className="mt-4">
          <ProgressBar value={doneCount} max={28} />
        </div>
      </div>

      {WEEKS.map((week, wi) => {
        const boss = BOSSES[wi]!;
        const bossDone = game.bossDone[wi] ?? false;
        const weekDone = week.days.filter((d) => dayMap.get(d.day)?.done).length;
        return (
          <section key={week.week} className="mt-6" aria-label={`Minggu ${week.week}: ${week.title}`}>
            <div
              className="rounded-3xl border-b-[6px] p-4 text-white"
              style={{ background: UNIT_COLORS[wi]!.bg, borderColor: UNIT_COLORS[wi]!.dark }}
            >
              <p className="text-xs font-black tracking-widest text-white/85 uppercase">
                Minggu {week.week} {wi === currentWeek ? "· minggu ini" : ""} · {weekDone}/7 hari
              </p>
              <h3 className="font-display text-xl font-black">{week.title}</h3>
              <p className="text-sm font-semibold text-white/90">Target minggu ini: {week.target}</p>
            </div>

            <ol className="game-card mt-3 divide-y-2 divide-[var(--border)] overflow-hidden">
              {week.days.map(({ day, task }) => {
                const rec = dayMap.get(day);
                const isDone = rec?.done ?? false;
                const isNext = day === nextDay;
                const locked = !isDone && !isNext && (nextDay === null || day > nextDay);
                return (
                  <li key={day}>
                    <button
                      type="button"
                      disabled={locked}
                      onClick={() => onStartLevel?.(day)}
                      aria-label={`Hari ${day}, Level ${day}: ${levelTitle(day)}${isDone ? ", selesai" : isNext ? ", hari ini" : locked ? ", terkunci" : ""}`}
                      className="flex w-full items-center gap-3 px-4 py-3.5 text-left disabled:cursor-not-allowed"
                    >
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-b-4 font-black text-white"
                        style={
                          locked
                            ? { background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--dim)" }
                            : isDone
                              ? { background: "#ffc800", borderColor: "#e6a800" }
                              : { background: UNIT_COLORS[wi]!.bg, borderColor: UNIT_COLORS[wi]!.dark }
                        }
                      >
                        {locked ? <Lock className="h-5 w-5" aria-hidden="true" /> : isDone ? <Check className="h-6 w-6" strokeWidth={3.5} aria-hidden="true" /> : day}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block font-extrabold ${locked ? "text-[var(--dim)]" : "text-[var(--text)]"}`}>
                          Hari {day}: {levelTitle(day)}
                          {isNext && <span className="ml-2 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-black text-[var(--accent-text)]">HARI INI</span>}
                        </span>
                        <span className="block text-sm font-medium text-[var(--dim)]">{task}</span>
                      </span>
                      {isDone && <Stars value={dayStars(rec)} size="h-3.5 w-3.5" />}
                    </button>
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  disabled={weekDone < 7 && !bossDone}
                  onClick={() => onPractice(boss.topic)}
                  aria-label={`${boss.title}${bossDone ? ", selesai" : weekDone < 7 ? ", terkunci" : ""}`}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left disabled:cursor-not-allowed"
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-b-4 text-white"
                    style={
                      bossDone
                        ? { background: "#ffc800", borderColor: "#e6a800" }
                        : weekDone < 7
                          ? { background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--dim)" }
                          : { background: "#c77400", borderColor: "#9a5a00" }
                    }
                  >
                    {bossDone ? <Check className="h-6 w-6" strokeWidth={3.5} aria-hidden="true" /> : <Lock className={weekDone < 7 ? "h-5 w-5" : "hidden"} aria-hidden="true" />}
                    {!bossDone && weekDone >= 7 && <span aria-hidden="true" className="text-lg">★</span>}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block font-extrabold ${weekDone < 7 && !bossDone ? "text-[var(--dim)]" : "text-[var(--text)]"}`}>
                      Tantangan Akhir Minggu {week.week}
                    </span>
                    <span className="block text-sm font-medium text-[var(--dim)]">{boss.challenge}</span>
                  </span>
                </button>
              </li>
            </ol>
          </section>
        );
      })}

      <Card className="mt-6">
        <p className="text-sm font-medium text-[var(--text)]">
          <span className="font-extrabold">Tips energi:</span> latihan di jam paling segar, bukan setelah seharian bersosialisasi.
          Setelah sesi yang menegangkan, beri jeda sendiri 15–30 menit tanpa layar.
        </p>
      </Card>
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
      <p className="mb-3 font-semibold text-[var(--dim)]">Ulangi satu langkah sampai terasa lebih tenang, baru naik ke langkah berikutnya. Tidak perlu buru-buru.</p>
      {state.profile?.assessed && (
        <p className="mb-3 rounded-xl bg-[var(--accent-soft)] p-3 text-sm text-[var(--text)]">
          Dari penilaian awalmu: rasa grogi awal {state.profile.baselineAnxiety}/10, titik start disarankan{" "}
          <strong>Tangga {state.profile.startRung}</strong>. {doneCount} dari 10 anak tangga sudah terasa aman.
        </p>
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
                <span
                  className={`font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-bold ${
                    isDone ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--text)]"
                  }`}
                >
                  {isDone ? "✓" : r.rung}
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
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Latihan napas terpandu</h3>
        <p className="mb-3 text-sm text-[var(--dim)]">Pilih satu pola dan jadikan ritual tetapmu sebelum tampil.</p>
        <BreathingTool />
      </Card>

      <Card className="mt-4">
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Ubah label rasa: “Saya bersemangat”</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
          Penelitian Alison Wood Brooks (Harvard) menunjukkan membingkai ulang rasa grogi sebagai semangat
          memperbaiki performa bicara — karena sensasi tubuhnya memang mirip: jantung berdebar, energi naik. Sebelum tampil, katakan
          dalam hati: <em>“Saya bersemangat. Tubuh saya sedang menyiapkan energi untuk tampil.”</em> Jangan melawan rasa itu;
          salurkan.
        </p>
      </Card>

      <Card className="mt-4">
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Tenangkan diri: sebut 5-4-3-2-1 (saat grogi memuncak)</h3>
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
          <h3 className="font-display text-lg font-semibold text-[var(--text)]">Postur berdaya (2 menit)</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
            Berdiri tegak, kaki selebar bahu, dada terbuka, bahu rileks ke bawah, dagu sejajar lantai, tangan lepas — bukan di saku,
            bukan dilipat. Tahan 2 menit sambil bernapas pelan sebelum tampil. Postur tegak bukan sekadar kesan untuk penonton:
            tubuh yang tegak membuatmu benar-benar merasa lebih berani.
          </p>
        </Card>
        <Card>
          <h3 className="font-display text-lg font-semibold text-[var(--text)]">Visualisasi tampil lancar</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
            Pejamkan mata 1–2 menit. Bayangkan kamu berjalan ke depan, tersenyum, mengucapkan kalimat pertama dengan lantang, penonton
            mengangguk, dan kamu menutup dengan tenang. Bayangkan sedetail mungkin — tempatnya, suaranya, rasanya. Otak memperlakukan
            bayangan yang jelas hampir seperti pengalaman nyata.
          </p>
        </Card>
      </div>

      <Card className="mt-4">
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Saat bicara</h3>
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
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Daftar cek sebelum tampil</h3>
        <p className="mb-2 text-sm text-[var(--dim)]">Centang satu per satu di hari tampil. Pembicara berpengalaman tidak mengandalkan ingatan.</p>
        <div className="space-y-2">
          {CHECKLIST.map((item) => {
            const isDone = checked.has(item.key);
            return (
              <label key={item.key} className="flex cursor-pointer items-start gap-3 rounded-xl bg-[var(--surface-2)] px-3 py-2.5">
                <input
                  type="checkbox"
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
        <p className="mt-3 text-sm text-[var(--text)]">
          <span className="font-semibold">Sesudah tampil (khusus introvert):</span> beri dirimu waktu sendiri untuk memulihkan energi —
          ini bagian dari rencana, bukan hadiah. Lalu tulis 3 hal: 1 yang berhasil, 1 yang dipelajari, rasa grogi akhir.
        </p>
      </Card>
    </div>
  );
}

/* ---------------- Video Tutorial per minggu ---------------- */

function Videos({ onPractice }: { onPractice: (topic?: string) => void }) {
  const groups: { label: string; sub: string; items: typeof VIDEOS }[] = [
    { label: "Minggu 1 · Mulai Berani", sub: "Tonton di minggu pertamamu.", items: VIDEOS.filter((v) => v.weekNums[0] === 1) },
    { label: "Minggu 2 · Suara Jelas", sub: "Tonton saat masuk minggu kedua.", items: VIDEOS.filter((v) => v.weekNums[0] === 2) },
    { label: "Minggu 3 · Susun Bicara", sub: "Tonton saat mulai bicara ke orang lain.", items: VIDEOS.filter((v) => v.weekNums[0] === 3) },
    { label: "Lanjutan · Setelah 4 Minggu", sub: "Simpan untuk setelah rencana selesai.", items: VIDEOS.filter((v) => v.weekNums.length === 0) },
  ];
  return (
    <div>
      <p className="mb-5 rounded-2xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed font-medium text-[var(--text)]">{WATCH_TIPS}</p>
      <p className="mb-5 rounded-2xl bg-[var(--surface-2)] p-4 text-sm font-semibold text-[var(--text)]">
        Minggu 4 tidak ada video baru — minggu itu fokus tampil. Tonton ulang video favoritmu, lalu rekam di menu Latihan.
      </p>
      {groups.map(
        (g) =>
          g.items.length > 0 && (
            <section key={g.label} className="mb-7" aria-label={g.label}>
              <h3 className="font-display text-xl font-black text-[var(--text)]">{g.label}</h3>
              <p className="mb-3 text-sm font-semibold text-[var(--dim)]">{g.sub}</p>
              <div className="space-y-3">
                {g.items.map((v) => (
                  <Card key={v.id}>
                    <div className="flex items-start gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ffe3e3] text-[#d92d20]">
                        <Clapperboard className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="font-display block text-lg leading-tight font-black text-[var(--text)]">{v.title}</span>
                        <span className="block text-sm font-semibold text-[var(--dim)]">{v.creator} · {v.weeks}</span>
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
                      <span className="font-extrabold text-[var(--accent-text)]">Yang kamu pelajari: </span>
                      {v.learned}
                    </p>
                    <p className="mt-2 rounded-2xl bg-[var(--amber-soft)] p-3 text-sm leading-relaxed text-[var(--text)]">
                      <span className="font-extrabold">Tugas setelah nonton: </span>
                      {v.task}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-3d inline-flex items-center gap-2 rounded-2xl border-[#b91c1c] bg-[#e02424] px-5 py-3 font-black tracking-wide text-white uppercase"
                      >
                        <Play className="h-5 w-5 fill-white" aria-hidden="true" /> Tonton
                      </a>
                      <button
                        type="button"
                        onClick={() => onPractice(`Tugas video: ${v.title}`)}
                        className="btn-3d inline-flex items-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black tracking-wide text-white uppercase"
                      >
                        <Mic className="h-5 w-5" aria-hidden="true" /> Kerjakan Tugasnya
                      </button>
                      {v.articleUrl && (
                        <a href={v.articleUrl} target="_blank" rel="noreferrer" className="inline-flex items-center px-2 py-3 font-bold text-[var(--accent-text)] underline">
                          Baca artikelnya
                        </a>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          ),
      )}
    </div>
  );
}

/* ---------------- Teori & Template ---------------- */

function Theory({ onPractice }: { onPractice: (topic?: string) => void }) {
  return (
    <div>

      <Card>
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Introvert dan grogi itu berbeda</h3>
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
            Catatan: Bicara adalah panduan latihan mandiri, bukan terapi. Jika kecemasan sangat berat sampai mengganggu pekerjaan atau
            kehidupan sehari-hari, pertimbangkan bantuan psikolog — terapi paparan dan CBT memiliki bukti penelitian terkuat untuk
            kecemasan bicara.
          </p>
        </div>
      </Card>

      <Card className="mt-4">
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">5 akselerator cara cepat</h3>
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
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Cara Pendapat–Alasan–Contoh + contoh naskah lengkap</h3>
        <p className="mt-1 text-sm text-[var(--text)]">
          Cara ini adalah kerangka bicara dadakan: <strong>Pendapat</strong> (pesan utama 1 kalimat) →{" "}
          <strong>Alasan</strong> (alasan terkuat) → <strong>Contoh</strong> (satu contoh/cerita nyata) → <strong>Penegasan</strong>{" "}
          (ulangi pesan utama). Pendengar tidak bisa mengulang bacaan, jadi pesan perlu datang dua kali: di awal dan di akhir.
        </p>
        <div className="mt-3 space-y-2 rounded-xl bg-[var(--surface-2)] p-3 text-sm text-[var(--text)]">
          <p className="font-semibold">{PREP_EXAMPLE.title}</p>
          <p>
            <strong>Pendapat —</strong> {PREP_EXAMPLE.point}
          </p>
          <p>
            <strong>Alasan —</strong> {PREP_EXAMPLE.reason}
          </p>
          <p>
            <strong>Contoh —</strong> {PREP_EXAMPLE.example}
          </p>
          <p>
            <strong>Penegasan —</strong> {PREP_EXAMPLE.closing}
          </p>
        </div>
        <p className="mt-2 text-sm text-[var(--dim)]">
          Untuk bicara 3–5 menit pakai struktur 3 bagian: Pembuka (kait perhatian + pratinjau pesan, 10–15%) — Isi (maksimal 3 poin,
          masing-masing + 1 contoh, 70–80%) — Penutup (ulangi pesan utama + ajakan tindakan, 10–15%). Susun naskahmu sendiri di menu Rencana → Naskah Saya.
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
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Mengukur kemajuan &amp; mengatasi hambatan</h3>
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
        <h3 className="font-display text-lg font-semibold text-[var(--text)]">Rencana darurat</h3>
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
