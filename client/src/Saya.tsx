// Menu PROFIL — tab sendiri di menu bawah, seperti Duolingo.
// Isinya jelas dan berlabel: nama + level pemain, angka poin (XP, api,
// bintang, level selesai), lalu tombol besar: Piala & Progres,
// Penilaian Awal, Pengaturan, dan Reset Progres.
import { Suspense, lazy, useEffect, useState, type ComponentType } from "react";
import {
ArrowLeft,
ChevronRight,
ClipboardCheck,
Flame,
Gem,
ListOrdered,
Settings,
Star,
Wind,
Trophy,
} from "lucide-react";
import { computeGame } from "./game";
import { CHARACTERS, CharacterAvatar, MAIN_CAST, Mascot, QoriAvatar, SakaAvatar, type AvatarMood, type AvatarPose, type CharacterId } from "./game-ui";
const Learn = lazy(() => import("./Learn").then((m) => ({ default: m.Learn })));
const ResetProgressCard = lazy(() => import("./More").then((m) => ({ default: m.ResetProgressCard })));
const Progress = lazy(() => import("./Progress").then((m) => ({ default: m.Progress })));
import { APP_VERSION_LABEL } from "./version";
import type { AppState } from "./types";

export type SayaView = "menu" | "progres" | "penilaian" | "pengaturan";

export function Saya({
  state,
  initialView,
  onPractice,
  onOpenSupport,
  onOpenSettings,
  onResetDone,
}: {
  state: AppState;
  initialView: SayaView;
  onPractice: (topic?: string) => void;
  onOpenSupport?: (view: "rencana" | "toolkit") => void;
  onOpenSettings: () => void;
  onResetDone?: () => void;
}) {
  const [view, setView] = useState<SayaView>(initialView === "pengaturan" ? "menu" : initialView);
  const game = computeGame(state);
  const doneDays = state.days.filter((d) => d.done).length;
  const unlockedBadges = game.badges.filter((b) => b.unlocked).length;

  useEffect(() => {
    requestAnimationFrame(() =>
      document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }),
    );
  }, [view]);

  if (view !== "menu") {
    return (
      <Suspense fallback={<p className="py-10 text-center font-bold text-[var(--dim)]" role="status">Sebentar ya…</p>}>
      <div className="w-full">
        <button type="button" onClick={() => setView("menu")} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali ke Profil
        </button>
        {view === "progres" && <Progress state={state} />}
        {view === "penilaian" && <Learn state={state} onPractice={onPractice} initialSection="penilaian" />}
      </div>
      </Suspense>
    );
  }

  const items: {
    title: string;
    desc: string;
    Icon: ComponentType<{ className?: string }>;
    chip: string;
    onClick: () => void;
  }[] = [
    {
      title: "Piala & Progres Saya",
      desc: `Target hari ini, ${unlockedBadges} lencana terbuka, jurnal latihan, dan misi tampil nyata.`,
      Icon: Trophy,
      chip: "bg-[#fff3d6] text-[#b97a00]",
      onClick: () => setView("progres"),
    },
    {
      title: "Penilaian Awal Saya",
      desc: state.profile?.assessed
        ? "Lihat atau ubah jawaban 3 pertanyaan di awal tadi."
        : "Belum diisi. Jawab 3 pertanyaan mudah supaya pertemuan pertamamu pas.",
      Icon: ClipboardCheck,
      chip: "bg-[#f3e8ff] text-[#8b46c7]",
      onClick: () => setView("penilaian"),
    },
    ...(onOpenSupport
      ? [
          {
            title: "Bantuan Saat Grogi",
            desc: "Napas tenang dan daftar cek. Buka saat grogi datang.",
            Icon: Wind,
            chip: "bg-[var(--accent-soft)] text-[var(--accent-text)]",
            onClick: () => onOpenSupport("toolkit"),
          },
          {
            title: "Daftar 100 Pertemuan",
            desc: "8 semester, 13 mata kuliah, 100 pertemuan dalam bentuk daftar.",
            Icon: ListOrdered,
            chip: "bg-[#f3e8ff] text-[#8b46c7]",
            onClick: () => onOpenSupport("rencana"),
          },
        ]
      : []),
    {
      title: "Pengaturan",
      desc: "Suara tombol, nama, target harian, cadangan progres, dan reset progres.",
      Icon: Settings,
      chip: "bg-[var(--surface-2)] text-[var(--dim)]",
      onClick: onOpenSettings,
    },
  ];

  return (
    <div className="w-full">
      <h1 className="font-display page-title pt-1 text-[var(--text)]">Profil Saya</h1>

      <div className="game-card mt-3 p-4">
        <div className="flex items-center gap-3">
          <Mascot size={56} mood="senang" pose="bicara" />
          <div className="min-w-0">
            <p className="font-display text-xl break-words leading-tight font-black text-[var(--text)]">
              {state.profile?.name ? state.profile.name : "Pemain Pemula"}
            </p>
            <p className="text-sm font-bold text-[var(--dim)]">
              Level pemain {game.level} · {game.levelTitle}
            </p>
            {state.profile?.goal && (
              <p className="text-sm font-semibold text-[var(--dim)]">Tujuan: {state.profile.goal}</p>
            )}
          </div>
        </div>
        <div
          className="mt-3 h-4 overflow-hidden rounded-full bg-[var(--surface-2)]"
          role="progressbar"
          aria-valuenow={game.levelPct}
          aria-valuemax={100}
          aria-label="Kemajuan ke level pemain berikutnya"
        >
          <div className="progress-fill h-full rounded-full bg-[var(--accent)]" style={{ width: `${game.levelPct}%` }} />
        </div>
        <p className="mt-1.5 text-sm font-semibold text-[var(--dim)]">
          {game.xp === 0 && doneDays === 0
            ? "Selesaikan Pertemuan 1 untuk dapat XP bukti pertamamu."
            : game.xpForNextLevel > 0
              ? `${game.xpInLevel} dari ${game.xpForNextLevel} XP menuju level pemain berikutnya.`
              : "Level pemain tertinggi. Luar biasa!"}
        </p>

        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          <div className="rounded-2xl bg-[#fff3d6] px-1 py-2.5">
            <p className="flex items-center justify-center gap-0.5 text-lg font-black text-[#9a5a00]">
              <Flame className="h-5 w-5 fill-[#ff9600] text-[#ff9600]" aria-hidden="true" /> {game.streak}
            </p>
            <p className="text-[11px] font-extrabold text-[#9a5a00]">hari beruntun</p>
          </div>
          <div className="rounded-2xl bg-[#ddf4ff] px-1 py-2.5">
            <p className="flex items-center justify-center gap-0.5 text-lg font-black text-[#0b6fa3]">
              <Gem className="h-5 w-5" aria-hidden="true" /> {game.xp}
            </p>
            <p className="text-[11px] font-extrabold text-[#0b6fa3]">XP (poin)</p>
          </div>
          <div className="rounded-2xl bg-[#fff3d6] px-1 py-2.5">
            <p className="flex items-center justify-center gap-0.5 text-lg font-black text-[#9a6500]">
              <Star className="h-5 w-5 fill-[#ffc800] text-[#e6a800]" aria-hidden="true" /> {game.totalStars}
            </p>
            <p className="text-[11px] font-extrabold text-[#9a6500]">bintang bukti</p>
          </div>
          <div className="rounded-2xl bg-[var(--accent-soft)] px-1 py-2.5">
            <p className="text-lg font-black text-[var(--accent-text)]">{doneDays}/100</p>
            <p className="text-[11px] font-extrabold text-[var(--accent-text)]">pertemuan dipelajari</p>
          </div>
        </div>
      </div>

      <ul className="mt-3 space-y-2.5 lg:grid lg:grid-cols-2 lg:gap-2.5 lg:space-y-0">
        {items.map(({ title, desc, Icon, chip, onClick }) => (
          <li key={title}>
            <button type="button" onClick={onClick} className="btn-3d game-card flex w-full items-center gap-3 p-3.5 text-left">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${chip}`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-extrabold text-[var(--text)]">{title}</span>
                <span className="block text-sm leading-snug font-medium text-[var(--dim)]">{desc}</span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-[var(--dim)]" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      <details className="game-card group mt-3 p-4" aria-label="Kenalan dengan teman belajarmu">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
          <span>
            <span className="font-display section-title block text-[var(--text)]">Kenalan dengan teman belajarmu</span>
            <span className="body-dim mt-0.5 block">Mereka menemanimu di semua menu.</span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-[var(--dim)] transition-transform group-open:rotate-90" aria-hidden="true" />
        </summary>
        <ul className="mt-3 space-y-3">
          {MAIN_CAST.map((id) => {
            const c = CHARACTERS[id];
            const look: Record<CharacterId, { mood: AvatarMood; pose: AvatarPose }> = {
              bibo: { mood: "semangat", pose: "tepuk" },
              kamu: { mood: "semangat", pose: "bicara" },
              laras: { mood: "senang", pose: "bicara" },
              raka: { mood: "senang", pose: "mendengar" },
              tini: { mood: "semangat", pose: "tepuk" },
              sinta: { mood: "bangga", pose: "bicara" },
              nadia: { mood: "netral", pose: "mendengar" },
              dedi: { mood: "berpikir", pose: "mendengar" },
            };
            return (
              <li key={id} className="flex items-center gap-3">
                <CharacterAvatar character={id} mood={look[id].mood} pose={look[id].pose} size={52} decorative />
                <span className="min-w-0">
                  <span className="block font-extrabold text-[var(--text)]">
                    {c.name} <span className="font-bold" style={{ color: c.color }}>· {c.role}</span>
                  </span>
                  <span className="block text-sm leading-snug font-medium text-[var(--dim)]">{c.personality}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </details>

      <h2 className="font-display mt-6 text-[16px] font-extrabold text-[var(--text)]">Jurusan lain</h2>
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

      <Suspense fallback={null}><ResetProgressCard onResetDone={onResetDone} /></Suspense>

      <p className="mt-5 text-center text-sm font-semibold text-[var(--dim)]">
        Belajar hariannya di menu <strong className="text-[var(--text)]">Belajar</strong> di bawah ya.
      </p>
      <p className="mt-2 text-center text-[12.5px] font-bold text-[var(--dim)]">
        Belajar Public Speaking · {APP_VERSION_LABEL}
      </p>
    </div>
  );
}
