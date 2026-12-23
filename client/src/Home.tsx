// Beranda Jurusan Public Speaking & Ilmu Komunikasi — Peta Kuliah.
// Pola yang sama dengan Peta Kursus Belajar Bahasa Inggris r50-r51
// yang dinilai bagus pengguna, versi orisinal Bibo: node bulat kecil
// berkelok kiri-kanan DARI BAWAH KE ATAS naik tingkatan (Semester 1
// dan Titik mulai di bawah, Wisuda di paling atas), banner semester
// ringkas di kaki tiap semester, Bibo + Kamu berdiri di samping node
// "Kamu di sini", dan node ujian ungu tiap ganti semester (lulus
// membuka berikutnya, belum lulus ulasan + coba lagi tanpa hukuman,
// progres lama tidak ditagih mundur — lihat ujian.ts).
// Satu pintu: hero, node saat ini, dan tombol melayang semuanya
// langkah yang sama persis (langkahBerikutnya).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Crown, Flag, GraduationCap, Lock, MapPin, Play, Star } from "lucide-react";
import { LEVELS, TOTAL_LEVELS, levelDef } from "./curriculum";
import { mataKuliahOf } from "./kuliah";
import { pendalamanOf } from "./pendalaman";
import { BOSSES, UNIT_COLORS, computeGame } from "./game";
import { StartFlow, levelSteps, readResume } from "./Level";
import { DailyTargetBar } from "./DailyTarget";
import { useLiveDaily } from "./daily";
import { CharacterAvatar, QoriAvatar, SakaAvatar } from "./game-ui";
import {
  SEMESTERS,
  SKOR_LULUS,
  langkahBerikutnya,
  pertemuanTerbuka,
  semesterInfo,
  semesterOfDay,
  skorUjian,
  ujianLulus,
  ujianTerbuka,
} from "./ujian";
import { UjianSemester } from "./UjianSemester";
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

// Geseran berkelok node, pola 8 langkah seperti peta level game.
const GESER = [0, 26, 42, 26, 0, -26, -42, -26];

export function Home({
  state,
  go,
  onStartLevel,
  examSem,
  onExamConsumed,
}: {
  state: AppState;
  go: (tab: TabId, opts?: GoOpts) => void;
  onStartLevel: (day: number, step?: number) => void;
  /** Minta membuka layar ujian semester ini (dari akhir pertemuan). */
  examSem?: number | null;
  onExamConsumed?: () => void;
}) {
  const live = useLiveDaily(state);
  const game = useMemo(() => computeGame(state, live), [state, live]);
  const assessed = state.profile?.assessed ?? false;
  const welcomeSeen = (() => {
    try {
      return window.sessionStorage.getItem("bicara-welcome-seen") === "1";
    } catch {
      return false;
    }
  })();
  const isBrandNew =
    !welcomeSeen && !assessed && state.days.every((d) => !d.done) &&
    state.doneLessons.length === 0 && state.totals.sessions === 0;
  const [showQuestions, setShowQuestions] = useState(isBrandNew);
  const [openSem, setOpenSem] = useState<number | null>(null);
  const [exam, setExam] = useState<number | null>(null);
  const [lockedMsg, setLockedMsg] = useState("");
  const currentRef = useRef<HTMLDivElement>(null);
  const landedRef = useRef(false);

  const closeWelcome = () => {
    try {
      window.sessionStorage.setItem("bicara-welcome-seen", "1");
    } catch { /* abaikan */ }
    setShowQuestions(false);
  };

  const dayMap = new Map(state.days.map((d) => [d.day, d]));
  const doneCount = state.days.filter((d) => d.done).length;
  const langkah = langkahBerikutnya(state);
  const resume = readResume();
  const resumeStep =
    langkah.kind === "pertemuan" && resume?.day === langkah.day ? resume.step : 1;
  const currentSem =
    langkah.kind === "pertemuan"
      ? semesterOfDay(langkah.day)
      : langkah.kind === "ujian"
        ? langkah.semester
        : 8;

  // Dari akhir pertemuan terakhir semester: langsung ke ujiannya.
  useEffect(() => {
    if (examSem != null) {
      setExam(examSem);
      onExamConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examSem]);

  const scrollToCurrent = (smooth: boolean) => {
    currentRef.current?.scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "auto" });
  };
  useLayoutEffect(() => {
    // Mendarat langsung di posisi pengguna (yang selesai di bawah,
    // berikutnya di atas) — kecuali pengguna baru, yang mulai dari
    // hero + Titik mulai di bawah.
    if (!landedRef.current && !showQuestions && exam === null && doneCount > 0) {
      landedRef.current = true;
      scrollToCurrent(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showQuestions, exam]);

  useEffect(() => {
    if (!lockedMsg) return;
    const t = window.setTimeout(() => setLockedMsg(""), 4500);
    return () => window.clearTimeout(t);
  }, [lockedMsg]);

  if (showQuestions) {
    return (
      <StartFlow
        state={state}
        skipQuestions={assessed}
        onStartLevel1={() => {
          closeWelcome();
          if (langkah.kind === "pertemuan") onStartLevel(langkah.day);
          else if (langkah.kind === "ujian") setExam(langkah.semester);
        }}
        onSkipAll={closeWelcome}
      />
    );
  }

  if (exam !== null) {
    return (
      <UjianSemester
        state={state}
        semester={exam}
        onBack={() => setExam(null)}
        onLanjut={() => {
          const sem = exam;
          setExam(null);
          if (sem < 8) onStartLevel(semesterInfo(sem + 1).from);
        }}
      />
    );
  }

  const mulaiLangkah = () => {
    if (langkah.kind === "pertemuan") onStartLevel(langkah.day, resumeStep);
    else if (langkah.kind === "ujian") setExam(langkah.semester);
    else go("latihan");
  };
  const labelLangkah =
    langkah.kind === "pertemuan"
      ? doneCount === 0 && resumeStep === 1
        ? "Mulai Kuliah"
        : `Lanjut Pertemuan ${langkah.day}`
      : langkah.kind === "ujian"
        ? `Ujian Semester ${langkah.semester}`
        : "Latihan Bebas";

  const nodePertemuan = (day: number) => {
    const def = levelDef(day);
    const mk = mataKuliahOf(day);
    const color = UNIT_COLORS[mk.id - 1]!;
    const isDone = dayMap.get(day)?.done ?? false;
    const isCurrent = langkah.kind === "pertemuan" && langkah.day === day;
    const terbuka = pertemuanTerbuka(state, day);
    const geser = GESER[(day - 1) % 8] ?? 0;
    const Icon = isDone ? Check : !terbuka ? Lock : Star;
    return (
      <div
        key={`p-${day}`}
        ref={isCurrent ? currentRef : undefined}
        className={`cv-auto relative flex items-start justify-center ${isCurrent ? "h-[112px]" : "h-[88px]"}`}
      >
        {isCurrent && (
          <span
            aria-hidden="true"
            className="absolute top-7 z-10 flex items-end gap-0.5"
            style={{ [geser >= 0 ? "left" : "right"]: "4%" } as React.CSSProperties}
          >
            <CharacterAvatar character="bibo" mood="semangat" size={52} decorative />
            <CharacterAvatar character="kamu" mood="senang" size={38} decorative />
          </span>
        )}
        <button
          type="button"
          aria-label={
            isCurrent
              ? `Kamu di sini: Pertemuan ${day}, ${def.title}. Ketuk untuk mulai.`
              : isDone
                ? `Pertemuan ${day}: ${def.title}, sudah selesai. Ketuk untuk pengulangan.`
                : terbuka
                  ? `Pertemuan ${day}: ${def.title}. Ketuk untuk membuka.`
                  : `Pertemuan ${day}: ${def.title}, masih terkunci di atas. Selesaikan langkah di bawahnya dulu.`
          }
          onClick={() => {
            if (!terbuka) {
              setLockedMsg(
                langkah.kind === "ujian"
                  ? `"${def.title}" masih terkunci: lulus Ujian Semester ${langkah.semester} dulu (skor ${SKOR_LULUS}+) untuk membuka semester berikutnya. Belum lulus boleh coba lagi, tanpa hukuman.`
                  : `"${def.title}" terbuka sesudah langkah di bawahnya selesai. Posisi kamu sekarang di Pertemuan ${langkah.kind === "pertemuan" ? langkah.day : ""}.`,
              );
              return;
            }
            onStartLevel(day, isCurrent ? resumeStep : 1);
          }}
          className={`relative flex w-[124px] flex-col items-center gap-1 ${isCurrent ? "pt-7" : "pt-1"}`}
          style={{ transform: `translateX(${geser}px)` }}
        >
          {isCurrent && (
            <span className="absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-full border-2 border-[var(--accent)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-black tracking-wide whitespace-nowrap text-[var(--accent-text)] uppercase shadow">
              Kamu di sini
            </span>
          )}
          <span
            className={`relative z-[5] flex shrink-0 items-center justify-center rounded-full border-b-[5px] text-white ${
              isCurrent ? "node-pulse h-[62px] w-[62px]" : "h-[54px] w-[54px]"
            }`}
            style={{
              background: !terbuka ? "var(--surface-2)" : isDone ? "#e6a800" : color.bg,
              borderColor: !terbuka ? "var(--border)" : isDone ? "#b97f00" : color.dark,
              color: !terbuka ? "var(--dim)" : "#fff",
            }}
          >
            <Icon className={isCurrent ? "h-7 w-7" : "h-6 w-6"} strokeWidth={2.8} fill={Icon === Star ? "currentColor" : "none"} aria-hidden="true" />
          </span>
          <span
            className={`line-clamp-2 w-full text-center text-[11px] leading-tight font-bold ${
              isCurrent ? "text-[var(--accent-text)]" : "text-[var(--dim)]"
            }`}
          >
            {day}. {def.title}
          </span>
        </button>
      </div>
    );
  };

  const nodeUjian = (semester: number) => {
    const lulus = ujianLulus(state, semester);
    const terbuka = ujianTerbuka(state, semester);
    const isCurrent = langkah.kind === "ujian" && langkah.semester === semester;
    const skor = skorUjian(state, semester);
    const geser = GESER[(semesterInfo(semester).to + semester) % 8] ?? 0;
    return (
      <div
        key={`u-${semester}`}
        ref={isCurrent ? currentRef : undefined}
        className={`cv-auto relative mt-2 flex items-start justify-center ${isCurrent ? "h-[118px]" : "h-[96px]"}`}
      >
        {isCurrent && (
          <span
            aria-hidden="true"
            className="absolute top-8 z-10 flex items-end gap-0.5"
            style={{ [geser >= 0 ? "left" : "right"]: "4%" } as React.CSSProperties}
          >
            <CharacterAvatar character="bibo" mood="semangat" size={52} decorative />
            <CharacterAvatar character="kamu" mood="senang" size={38} decorative />
          </span>
        )}
        <button
          type="button"
          aria-label={
            isCurrent
              ? `Kamu di sini: Ujian Semester ${semester}. Ketuk untuk mulai ujian.`
              : lulus
                ? `Ujian Semester ${semester} sudah lulus${skor > 0 ? `, skor terbaik ${skor}` : ""}. Ketuk untuk mengulang.`
                : terbuka
                  ? `Ujian Semester ${semester}. Ketuk untuk mulai ujian.`
                  : `Ujian Semester ${semester}, masih terkunci. Selesaikan pertemuan semester ini dulu.`
          }
          onClick={() => {
            if (!terbuka) {
              setLockedMsg(
                `Ujian Semester ${semester} terbuka sesudah pertemuan ${semesterInfo(semester).from}–${semesterInfo(semester).to} selesai. Materinya diajarkan dulu di pertemuan, baru diuji.`,
              );
              return;
            }
            setExam(semester);
          }}
          className="relative flex w-[132px] flex-col items-center gap-1 pt-7"
          style={{ transform: `translateX(${geser}px)` }}
        >
          <span
            className="absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-full px-2.5 py-0.5 text-[10.5px] font-black tracking-wide whitespace-nowrap text-white uppercase shadow"
            style={{ background: !terbuka ? "var(--dim)" : "#7c3aed" }}
          >
            {isCurrent ? "Kamu di sini · Ujian" : `Ujian Semester ${semester}`}
          </span>
          <span
            className={`relative z-[5] flex shrink-0 items-center justify-center rounded-full border-b-[5px] text-white ${
              isCurrent ? "node-pulse h-[62px] w-[62px]" : "h-[58px] w-[58px]"
            }`}
            style={{
              background: !terbuka ? "var(--surface-2)" : lulus ? "#e6a800" : "#7c3aed",
              borderColor: !terbuka ? "var(--border)" : lulus ? "#b97f00" : "#5b21b6",
              color: !terbuka ? "var(--dim)" : "#fff",
            }}
          >
            {lulus ? (
              <Check className="h-7 w-7" strokeWidth={3} aria-hidden="true" />
            ) : !terbuka ? (
              <Lock className="h-6 w-6" aria-hidden="true" />
            ) : (
              <GraduationCap className="h-7 w-7" aria-hidden="true" />
            )}
          </span>
          <span className={`line-clamp-2 w-full text-center text-[11px] leading-tight font-bold ${terbuka ? "text-[#7c3aed]" : "text-[var(--dim)]"}`}>
            {lulus
              ? skor > 0
                ? `Lulus · skor ${skor}`
                : "Lulus"
              : semester === 8
                ? "Ujian akhir sebelum Wisuda"
                : `Lulus membuka Semester ${semester + 1}`}
          </span>
        </button>
      </div>
    );
  };

  return (
    <div className="w-full overflow-x-clip pb-24">
      <div className="flex items-center gap-3">
        <CharacterAvatar character="bibo" mood="semangat" size={48} decorative />
        <div className="min-w-0">
          <p className="font-display text-[19px] leading-tight font-black text-[var(--text)]">Halo! Satu pertemuan hari ini.</p>
          <p className="text-[13px] font-semibold text-[var(--dim)]">Bibo menemanimu dari warung sampai panggung.</p>
        </div>
      </div>

      <section aria-label="Langkah berikutnya" className="mt-3">
        {langkah.kind === "pertemuan" ? (() => {
          const mk = mataKuliahOf(langkah.day);
          const color = UNIT_COLORS[mk.id - 1]!;
          const def = levelDef(langkah.day);
          return (
            <div className="relative overflow-hidden rounded-[24px] border-b-[6px] p-4 text-white" style={{ background: color.bg, borderColor: color.dark }}>
              <span aria-hidden="true" className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/15" />
              <span className="relative inline-block rounded-full bg-white/25 px-3 py-1 text-[11.5px] font-black tracking-wide uppercase">
                Semester {mk.semester} · {mk.kode}
              </span>
              <h1 className="font-display relative mt-2 text-[22px] leading-[1.12] font-extrabold">
                Pertemuan {langkah.day}: {def.title}
              </h1>
              <p className="relative mt-1 text-[13.5px] leading-snug font-bold text-white/90">
                {resumeStep > 1
                  ? `Teruskan persis dari terakhir: ${levelSteps(langkah.day)[resumeStep - 1]} (langkah ${resumeStep}/${levelSteps(langkah.day).length})`
                  : `${mk.title} · ±${def.minutes} menit · bisa ${mk.kemampuan.toLowerCase()}`}
              </p>
              <div className="relative mt-3 flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-black/20" role="progressbar" aria-valuenow={doneCount} aria-valuemax={TOTAL_LEVELS} aria-label={`${doneCount} dari ${TOTAL_LEVELS} pertemuan selesai`}>
                  <div className="progress-fill h-full rounded-full bg-[#ffc800]" style={{ width: `${Math.max(doneCount, 2)}%` }} />
                </div>
                <span className="text-[13px] font-black whitespace-nowrap">{doneCount}/100</span>
              </div>
              <button
                type="button"
                onClick={mulaiLangkah}
                className="btn-3d relative mt-3.5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-black/20 bg-white px-5 py-3 text-[16px] font-extrabold tracking-wide uppercase"
                style={{ color: color.dark }}
              >
                <Play className="h-5 w-5 shrink-0" style={{ fill: color.dark }} aria-hidden="true" />
                {labelLangkah}
              </button>
            </div>
          );
        })() : langkah.kind === "ujian" ? (
          <div className="relative overflow-hidden rounded-[24px] border-b-[6px] border-[#5b21b6] bg-[#7c3aed] p-4 text-white">
            <span aria-hidden="true" className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/15" />
            <span className="relative inline-block rounded-full bg-white/25 px-3 py-1 text-[11.5px] font-black tracking-wide uppercase">
              Semester {langkah.semester} selesai
            </span>
            <h1 className="font-display relative mt-2 text-[22px] leading-[1.12] font-extrabold">
              Ujian Semester {langkah.semester}
            </h1>
            <p className="relative mt-1 text-[13.5px] leading-snug font-bold text-white/90">
              {semesterInfo(langkah.semester).judul} · lulus skor {SKOR_LULUS}+
              {langkah.semester < 8 ? ` membuka Semester ${langkah.semester + 1}` : " lalu Wisuda"}.
              Belum lulus boleh coba lagi, tanpa hukuman.
            </p>
            <button
              type="button"
              onClick={mulaiLangkah}
              className="btn-3d relative mt-3.5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-black/20 bg-white px-5 py-3 text-[16px] font-extrabold tracking-wide text-[#5b21b6] uppercase"
            >
              <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
              {labelLangkah}
            </button>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-[24px] border-b-[6px] border-[#2b45b0] bg-[#3b5bdb] p-4 text-white">
            <h1 className="font-display text-[24px] leading-tight font-extrabold">Wisuda! 100 pertemuan selesai.</h1>
            <p className="mt-1 text-[14px] font-bold text-white/90">Dari gemetar di warung sampai master komunikasi. Jaga jam terbangmu hari ini.</p>
            <button type="button" onClick={mulaiLangkah} className="btn-3d mt-3.5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-black/20 bg-white px-5 py-3 text-[16px] font-extrabold tracking-wide text-[#2b45b0] uppercase">
              <Play className="h-5 w-5 shrink-0 fill-[#2b45b0]" aria-hidden="true" /> {labelLangkah}
            </button>
          </div>
        )}
        <DailyTargetBar game={game} />
      </section>

      <div className="mt-6 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-[19px] leading-tight font-extrabold text-[var(--text)]">Peta Kuliah</h2>
          <p className="text-[13px] font-semibold text-[var(--dim)]">
            Naik dari bawah ke atas · 8 semester · {doneCount}/100 pertemuan
          </p>
        </div>
        <button
          type="button"
          onClick={() => scrollToCurrent(true)}
          aria-label="Ke posisi saya di Peta Kuliah"
          className="flex h-10 shrink-0 items-center gap-1 rounded-full border-2 border-b-[3px] border-[var(--accent)] bg-[var(--accent-soft)] px-2.5 text-[13px] font-black text-[var(--accent-text)]"
        >
          <MapPin className="h-4 w-4" aria-hidden="true" /> Posisi saya
        </button>
      </div>

      {/* Puncak di paling atas: tujuan pendakian */}
      <section aria-label="Puncak: Wisuda Master Komunikasi" className="mt-3 rounded-[20px] border-b-[5px] border-[#2b45b0] bg-[#3b5bdb] p-3 text-white">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-b-4 border-[#b97f00] bg-[#ffc800] text-[#5c4300]">
            <Crown className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11.5px] font-black tracking-wide uppercase opacity-90">Puncak · di atas Semester 8</p>
            <h3 className="font-display text-[16px] leading-tight font-extrabold">Wisuda · Master Komunikasi</h3>
            <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug font-semibold opacity-95">
              Pidato panggung, tanya-jawab sulit, dan mengajar orang lain berani.
            </p>
          </div>
          <span className="flex shrink-0 items-end gap-0.5" aria-hidden="true">
            <CharacterAvatar character="bibo" mood="bangga" size={38} decorative />
            <CharacterAvatar character="kamu" mood="bangga" size={30} decorative />
          </span>
        </div>
      </section>

      {[...SEMESTERS].reverse().map((info) => {
        const firstMk = info.mataKuliah[0]!;
        const color = UNIT_COLORS[firstMk.id - 1]!;
        const levels = LEVELS.slice(info.from - 1, info.to);
        const done = levels.filter((l) => dayMap.get(l.level)?.done).length;
        const lulus = ujianLulus(state, info.semester);
        const isCurrentSem = currentSem === info.semester;
        const open = openSem === info.semester;
        const status = lulus
          ? "Semester ini tuntas — lanjut naik ke atas"
          : isCurrentSem
            ? langkah.kind === "ujian"
              ? "Pertemuan selesai — ujiannya menunggu di atas"
              : "Kamu sedang mendaki semester ini"
            : done > 0
              ? "Masih ada yang terbuka di semester ini"
              : "Di atas sana — terbuka sesudah semester di bawahnya";
        return (
          <section key={info.semester} aria-label={`Semester ${info.semester}: ${info.judul}`} className="mt-2">
            {/* Node ujian di puncak semesternya, pertemuan menurun
                ke banner di kaki semester: mendaki ke atas kamu
                melewati banner, pertemuan, lalu ujian. */}
            {nodeUjian(info.semester)}
            {[...levels].reverse().map((l) => nodePertemuan(l.level))}
            <div className="mt-1.5 overflow-hidden rounded-[20px] border-b-[5px] text-white" style={{ background: color.dark, borderColor: color.bg }}>
              <button
                type="button"
                aria-expanded={open}
                aria-label={`Semester ${info.semester}: ${info.judul}, ${done} dari ${levels.length} pertemuan selesai. Ketuk untuk rincian mata kuliah dan pendalaman.`}
                onClick={() => setOpenSem(open ? null : info.semester)}
                className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left"
              >
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/25 text-[16px] font-black">
                  {lulus ? <Check className="h-5 w-5" strokeWidth={3.5} /> : info.semester}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-display block text-[15px] leading-tight font-extrabold">
                    Semester {info.semester} · {info.judul}
                  </span>
                  <span className="block text-[12px] leading-snug font-bold opacity-90">
                    {info.mataKuliah.map((m) => `${m.kode} ${m.title}`).join(" · ")}
                  </span>
                </span>
                <span className="shrink-0 rounded-full bg-white/25 px-2 py-0.5 text-[12px] font-black">
                  {done}/{levels.length}
                </span>
                <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              <div className="px-3 pb-2.5">
                <div
                  className="h-1.5 overflow-hidden rounded-full bg-white/30"
                  role="progressbar"
                  aria-valuenow={Math.round((done / levels.length) * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Semester ${info.semester}: ${done} dari ${levels.length} pertemuan selesai`}
                >
                  <div className="h-full rounded-full bg-white" style={{ width: `${done > 0 ? Math.max(3, (done / levels.length) * 100) : 0}%` }} />
                </div>
                <p className="mt-1 text-[12px] font-bold">
                  ↑ {status}
                  {info.semester > 1 && !ujianLulus(state, info.semester - 1)
                    ? ` · Masuk lewat Ujian Semester ${info.semester - 1} dulu`
                    : ""}
                </p>
              </div>
            </div>
            {open && (
              <div className="game-card mt-2 space-y-3 p-3">
                {info.mataKuliah.map((mk) => {
                  const mkLevels = LEVELS.slice(mk.from - 1, mk.to);
                  const mkDone = mkLevels.filter((l) => dayMap.get(l.level)?.done).length;
                  const boss = BOSSES[mk.id - 1]!;
                  const bossDone = game.bossDone[mk.id - 1] ?? false;
                  return (
                    <div key={mk.id}>
                      <p className="font-display text-[15px] leading-tight font-extrabold text-[var(--text)]">
                        {mk.kode} · {mk.title}
                        <span className="ml-2 text-[12px] font-black text-[var(--dim)]">{mkDone}/{mkLevels.length} pertemuan</span>
                      </p>
                      <p className="mt-0.5 text-[13px] leading-snug font-semibold text-[var(--dim)]">
                        {mk.focus} Tujuan: {mk.target} Bisa: {mk.kemampuan}.
                      </p>
                      <details className="mt-2 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                        <summary className="min-h-[44px] cursor-pointer py-2 text-[14px] font-black text-[var(--text)]" aria-label={`Pendalaman ${mk.kode} ${mk.title}`}>
                          Pendalaman {mk.kode} — konsep, kesalahan umum, latihan mingguan
                        </summary>
                        <div className="space-y-2.5 pb-2">
                          {pendalamanOf(mk.id).konsep.map((k) => (
                            <p key={k.nama} className="text-[13.5px] leading-relaxed font-semibold text-[var(--text)]">
                              <span className="font-black">{k.nama}.</span> {k.isi}
                            </p>
                          ))}
                          <div>
                            <p className="text-[12px] font-black tracking-wide text-[var(--dim)] uppercase">Kesalahan umum</p>
                            <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-[13.5px] leading-snug font-semibold text-[var(--text)]">
                              {pendalamanOf(mk.id).kesalahan.map((k) => <li key={k}>{k}</li>)}
                            </ul>
                          </div>
                          <p className="rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-[13.5px] leading-relaxed font-bold text-[var(--text)]">
                            <span className="font-black">Target latihan mingguan:</span> {pendalamanOf(mk.id).latihanMingguan}
                          </p>
                        </div>
                      </details>
                      <button
                        type="button"
                        disabled={mkDone < mkLevels.length && !bossDone}
                        onClick={() => go("latihan", { studioTopic: boss.topic, studioTarget: boss.minSeconds })}
                        className="btn-3d mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-[13.5px] font-extrabold text-[var(--text)] disabled:opacity-50"
                      >
                        <Crown className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {bossDone ? `${boss.title} ✓` : mkDone < mkLevels.length ? `${boss.title} — sesudah ${mkLevels.length} pertemuan` : boss.title}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}

      {/* Titik mulai di paling bawah: awal pendakian */}
      <div className="game-card mt-3 flex items-center gap-2.5 p-3">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-b-4 border-[var(--accent-strong)] bg-[var(--accent)] text-white">
          <Flag className="h-5 w-5" fill="currentColor" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[15px] leading-tight font-extrabold text-[var(--text)]">Titik mulai</p>
          <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug font-semibold text-[var(--dim)]">
            Bicara sendiri dulu, naik semester demi semester sampai panggung.
          </p>
        </div>
        <span className="flex shrink-0 items-end gap-0.5" aria-hidden="true">
          <CharacterAvatar character="bibo" mood="semangat" size={40} decorative />
          <CharacterAvatar character="kamu" mood="senang" size={32} decorative />
        </span>
      </div>

      <h3 className="font-display mt-6 text-[16px] font-extrabold text-[var(--text)]">Jurusan lain</h3>
      <div className="mt-2 grid grid-cols-2 gap-2 pb-4">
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

      {/* Satu pintu melayang: Posisi saya + Lanjut, selalu di atas
          menu bawah dan di dalam margin layar. */}
      <div
        className="pointer-events-none fixed inset-x-0 z-30"
        style={{ bottom: "calc(74px + var(--host-bottom) + var(--bottom-safe))" }}
      >
        <div className="mx-auto flex w-full max-w-xl items-stretch gap-2 px-4">
          <button
            type="button"
            onClick={() => scrollToCurrent(true)}
            aria-label="Ke posisi saya di Peta Kuliah"
            className="pointer-events-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-b-4 border-[var(--accent)] bg-[var(--surface)] text-[var(--accent-text)] shadow-lg"
          >
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={mulaiLangkah}
            aria-label={`Lanjut belajar: ${labelLangkah}`}
            className={`btn-3d pointer-events-auto flex h-12 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-2xl px-3 text-[15.5px] font-black tracking-wide text-white uppercase shadow-lg ${
              langkah.kind === "ujian" ? "border-[#5b21b6] bg-[#7c3aed]" : "border-[var(--accent-strong)] bg-[var(--accent)]"
            }`}
          >
            {langkah.kind === "ujian" ? (
              <GraduationCap className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <Play className="h-5 w-5 shrink-0 fill-white" aria-hidden="true" />
            )}
            <span className="truncate">{labelLangkah}</span>
          </button>
        </div>
      </div>

      {lockedMsg && (
        <div
          role="status"
          className="fixed inset-x-0 z-30 px-4"
          style={{ bottom: "calc(136px + var(--host-bottom) + var(--bottom-safe))" }}
        >
          <div className="pop-in mx-auto flex w-full max-w-xl items-start gap-2.5 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-3 shadow-lg">
            <CharacterAvatar character="bibo" mood="berpikir" size={40} decorative />
            <p className="min-w-0 flex-1 text-[13.5px] leading-snug font-bold text-[var(--text)]">{lockedMsg}</p>
            <button
              type="button"
              onClick={() => setLockedMsg("")}
              aria-label="Tutup pesan terkunci"
              className="shrink-0 rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-[12px] font-black text-[var(--dim)]"
            >
              Oke
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
