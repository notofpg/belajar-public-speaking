// Komponen visual game Bicara: maskot Bibo (karakter asli Bicara),
// bintang, dan grid lencana pencapaian.

import type { ComponentType } from "react";
import {
BookOpen,
Crown,
Egg,
Flag,
Flame,
Footprints,
Lock,
Medal,
MessagesSquare,
Mic,
PenLine,
Star,
Swords,
Trophy,
Video,
Volume2,
Wind,
} from "lucide-react";
import type { Badge } from "./game";

export function Mascot({ size = 96, className = "" }: { size?: number; className?: string }) {
  // Bibo: burung kecil hijau memegang mikrofon — pemandu Bicara.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Bibo, maskot pemandu Bicara"
      className={`mascot-bob shrink-0 ${className}`}
    >
      <ellipse cx="60" cy="108" rx="26" ry="5" fill="rgba(0,0,0,0.12)" />
      {/* ekor */}
      <path d="M28 78 Q10 84 12 96 Q24 94 34 88 Z" fill="#46a302" />
      {/* badan */}
      <ellipse cx="58" cy="66" rx="34" ry="38" fill="#58cc02" />
      <ellipse cx="58" cy="80" rx="21" ry="24" fill="#e5f6d8" />
      {/* jambul */}
      <path d="M52 30 Q48 14 38 12 Q48 24 46 32 Z" fill="#46a302" />
      <path d="M62 28 Q64 12 76 10 Q68 22 70 30 Z" fill="#46a302" />
      {/* mata */}
      <circle cx="46" cy="52" r="6.5" fill="#2b3a2b" />
      <circle cx="72" cy="52" r="6.5" fill="#2b3a2b" />
      <circle cx="48.5" cy="49.5" r="2.2" fill="#fff" />
      <circle cx="74.5" cy="49.5" r="2.2" fill="#fff" />
      {/* pipi */}
      <circle cx="36" cy="63" r="5" fill="#ffb3a0" opacity="0.85" />
      <circle cx="82" cy="63" r="5" fill="#ffb3a0" opacity="0.85" />
      {/* paruh */}
      <path d="M52 60 Q59 55 66 60 Q63 69 59 70 Q55 69 52 60 Z" fill="#ff9600" />
      {/* sayap kiri melambai */}
      <path d="M28 62 Q10 52 12 36 Q26 42 32 56 Z" fill="#46a302" />
      {/* sayap kanan + mikrofon */}
      <path d="M88 66 Q102 72 100 86 Q90 84 84 76 Z" fill="#46a302" />
      <rect x="95" y="72" width="7" height="24" rx="3.5" transform="rotate(-18 98 84)" fill="#374151" />
      <circle cx="103" cy="66" r="10" fill="#4b5563" />
      <circle cx="103" cy="66" r="10" fill="none" stroke="#9ca3af" strokeWidth="2" strokeDasharray="3 4" />
      {/* kaki */}
      <path d="M48 103 l0 6 M42 109 h12" stroke="#ff9600" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M70 103 l0 6 M64 109 h12" stroke="#ff9600" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function Stars({ value, max = 3, size = "h-4 w-4" }: { value: number; max?: number; size?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${value} dari ${max} bintang`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`${size} ${i < value ? "fill-[#ffc800] text-[#e6a800]" : "fill-[var(--surface-2)] text-[var(--border)]"}`}
        />
      ))}
    </span>
  );
}

const BADGE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  egg: Egg,
  mic: Mic,
  wind: Wind,
  volume: Volume2,
  footprints: Footprints,
  flag: Flag,
  swords: Swords,
  flame: Flame,
  video: Video,
  pen: PenLine,
  messages: MessagesSquare,
  trophy: Trophy,
  crown: Crown,
  book: BookOpen,
  medal: Medal,
};

export function BadgeGrid({ badges }: { badges: Badge[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {badges.map((b) => {
        const Icon = BADGE_ICONS[b.icon] ?? Trophy;
        return (
          <div
            key={b.id}
            className={`rounded-2xl border-2 p-3 text-center ${
              b.unlocked
                ? "border-[#ffc800] bg-[var(--amber-soft)]"
                : "border-[var(--border)] bg-[var(--surface)] opacity-75"
            }`}
          >
            <span
              className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full border-b-4 ${
                b.unlocked
                  ? "border-[#e6a800] bg-[#ffc800] text-white"
                  : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--dim)]"
              }`}
            >
              {b.unlocked ? <Icon className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
            </span>
            <p className="mt-2 text-sm leading-tight font-extrabold text-[var(--text)]">{b.title}</p>
            <p className="mt-0.5 text-xs leading-snug text-[var(--dim)]">{b.desc}</p>
            <p className={`mt-1.5 text-xs font-bold ${b.unlocked ? "text-[var(--amber)]" : "text-[var(--dim)]"}`}>
              {b.unlocked ? "Terbuka ✓" : b.progress}
            </p>
          </div>
        );
      })}
    </div>
  );
}
