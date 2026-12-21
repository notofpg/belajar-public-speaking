// Komponen visual game Belajar Public Speaking: jajaran karakter/avatar orisinalnya,
// bintang, dan grid lencana pencapaian.

import type { ComponentType, ReactNode } from "react";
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
// Website: gambar karakter sebagai data URI (characters-data.ts) supaya
// snapshot GitHub tetap teks; di Space file .webp yang sama diimpor langsung.
import { biboImg, dediImg, kamuImg, larasImg, nadiaImg, qoriImg, rakaGrogiBangetImg, rakaGrogiImg, rakaImg, rakaTenangImg, sakaImg, sintaImg, tiniImg } from "./characters-data";

/* ============================================================
   JAJARAN KARAKTER BELAJAR PUBLIC SPEAKING — orisinal, tetap, dan konsisten.
   Karakter yang sama selalu terlihat sama di semua layar:
   wajah, rambut, pakaian, dan warna khasnya tidak berubah,
   hanya ekspresi (mood) dan pose yang berganti sesuai konteks.

   - Bibo      : maskot utama, burung indigo berjambul koral & bersyal kuning, ceria.
   - Bu Laras  : guru public speaking yang hangat (toska, kacamata, sanggul).
   - Raka      : teman latihan pemalu tapi berani (hoodie mustard).
   - Tini      : penonton ramah yang suka tepuk tangan (koral, rambut keriting).
   - Sinta     : presenter percaya diri, contoh bicara yang baik (ungu).
   Penonton pendukung: Nadia (hijab lavender), Pak Dedi (topi & kacamata biru).
   Ilustrasi flat-cartoon satu keluarga dengan Qori & Saka (lihat di bawah).
   ============================================================ */

export type AvatarMood = "senang" | "semangat" | "berpikir" | "grogi" | "grogi-banget" | "bangga" | "netral";
export type AvatarPose = "bicara" | "mendengar" | "tepuk" | "diam";
export type CharacterId = "bibo" | "kamu" | "laras" | "raka" | "tini" | "sinta" | "nadia" | "dedi";

export interface CharacterDef {
  id: CharacterId;
  name: string;
  role: string;
  personality: string;
  color: string; // warna khas pakaian
  soft: string; // latar lingkaran avatar
  skin: string;
  hair: string;
  hairStyle: "sanggul" | "pendek" | "keriting" | "panjang" | "hijab" | "topi" | "burung";
}

export const CHARACTERS: Record<CharacterId, CharacterDef> = {
  bibo: { id: "bibo", name: "Bibo", role: "Maskot & penyemangatmu", personality: "Ceria, selalu percaya kamu bisa.", color: "#3b5bdb", soft: "#e3ebff", skin: "#3b5bdb", hair: "#ff6b6b", hairStyle: "burung" },
  kamu: { id: "kamu", name: "Kamu", role: "Pembicara yang sedang berlatih", personality: "Berani mencoba satu langkah kecil tiap hari.", color: "#46a302", soft: "#e5f6d8", skin: "#e8b48c", hair: "#26221f", hairStyle: "pendek" },
  laras: { id: "laras", name: "Bu Laras", role: "Guru public speaking", personality: "Hangat, sabar, mengajar langkah demi langkah.", color: "#0e9594", soft: "#d9f4f3", skin: "#d99a63", hair: "#3b2a20", hairStyle: "sanggul" },
  raka: { id: "raka", name: "Raka", role: "Teman latihanmu", personality: "Pemalu dan sering grogi, tapi berani mencoba.", color: "#e8a13a", soft: "#fff3d6", skin: "#f2c79b", hair: "#26221f", hairStyle: "pendek" },
  tini: { id: "tini", name: "Tini", role: "Penonton ramah", personality: "Pendengar yang baik, rajin tepuk tangan.", color: "#e85d75", soft: "#ffe3ec", skin: "#a96b3f", hair: "#1f1a17", hairStyle: "keriting" },
  sinta: { id: "sinta", name: "Sinta", role: "Contoh presenter percaya diri", personality: "Tenang, jelas, dan berani tampil.", color: "#7c4dff", soft: "#ede7ff", skin: "#f7d7b5", hair: "#33241c", hairStyle: "panjang" },
  nadia: { id: "nadia", name: "Nadia", role: "Penonton", personality: "Penasaran dan suka bertanya baik-baik.", color: "#9b7ed9", soft: "#f0eaff", skin: "#e8b48c", hair: "#b9a7e6", hairStyle: "hijab" },
  dedi: { id: "dedi", name: "Pak Dedi", role: "Penonton", personality: "Kritis tapi adil, bertanya untuk memahami.", color: "#2f7fc4", soft: "#ddf4ff", skin: "#c98a5a", hair: "#4a4a4a", hairStyle: "topi" },
};

export const MAIN_CAST: CharacterId[] = ["bibo", "kamu", "laras", "raka", "tini", "sinta"];

const MOOD_LABEL: Record<AvatarMood, string> = {
  senang: "senang",
  semangat: "menyemangati",
  berpikir: "berpikir",
  grogi: "grogi",
  "grogi-banget": "grogi sekali",
  bangga: "bangga",
  netral: "mendengarkan",
};

/* ============================================================
   KARAKTER ILUSTRASI — satu gaya flat-cartoon yang sama dengan
   Qori (Belajar Bahasa Inggris) dan Saka (Belajar Psikologi).
   Bibo dan Kamu memakai berkas gambar yang PERSIS sama dengan
   aplikasi lain, jadi wajahnya tidak berubah antar aplikasi.
   Bu Laras, Raka, Sinta, Tini, Nadia, dan Pak Dedi digambar
   dalam gaya yang sama: garis bersih, warna flat cerah, mata
   bulat, senyum jelas, proporsi kepala-badan yang sama.
   Bukan lagi gambar kode SVG. Berkas kecil (384px WebP
   transparan, ±23 KB), dimuat malas, HP tetap ringan.
   Karakter diam saat tidak disentuh — tidak ada gerakan
   terus-menerus yang membuat layar terasa berantakan.
   ============================================================ */

const CHARACTER_IMG: Record<CharacterId, string> = {
  bibo: biboImg,
  kamu: kamuImg,
  laras: larasImg,
  raka: rakaImg,
  tini: tiniImg,
  sinta: sintaImg,
  nadia: nadiaImg,
  dedi: dediImg,
};

// Raka punya empat wajah sungguhan (tenang, lumayan, grogi, grogi
// banget) karena wajahnya yang dipilih pengguna saat menilai rasa.
const RAKA_IMG: Partial<Record<AvatarMood, string>> = {
  senang: rakaImg,
  semangat: rakaImg,
  bangga: rakaImg,
  netral: rakaTenangImg,
  berpikir: rakaTenangImg,
  grogi: rakaGrogiImg,
  "grogi-banget": rakaGrogiBangetImg,
};

/**
 * Avatar satu karakter tetap. Ukuran pas HP: 44–56 untuk gelembung
 * bicara, 72–80 untuk fokus. Lingkaran lembut di belakangnya sama
 * di semua layar, jadi baris karakter selalu terlihat rapi.
 */
export function CharacterAvatar({
  character,
  mood = "senang",
  size = 52,
  className = "",
  decorative = false,
}: {
  character: CharacterId;
  mood?: AvatarMood;
  /** Pose lama (bicara/mendengar/tepuk) tidak lagi mengubah gambar. */
  pose?: AvatarPose;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const def = CHARACTERS[character];
  const src = character === "raka" ? (RAKA_IMG[mood] ?? rakaImg) : CHARACTER_IMG[character];
  return (
    <span
      data-avatar={character}
      className={`inline-flex shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={src}
        width={size}
        height={size}
        alt={decorative ? "" : `${def.name}, ${def.role}, sedang ${MOOD_LABEL[mood]}`}
        aria-hidden={decorative || undefined}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-contain select-none"
      />
    </span>
  );
}

/**
 * Qori — maskot Belajar Bahasa Inggris. Berkas gambar yang sama
 * persis dengan aplikasi itu, penanda tombol pindah aplikasi.
 */
export function QoriAvatar({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      data-avatar="qori"
      className={`inline-flex shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img src={qoriImg} width={size} height={size} alt="Qori, maskot Belajar Bahasa Inggris" loading="lazy" decoding="async" draggable={false} className="h-full w-full object-contain select-none" />
    </span>
  );
}

/** Saka — maskot Belajar Psikologi, berkas yang sama dengan aplikasinya. */
export function SakaAvatar({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      data-avatar="saka"
      className={`inline-flex shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img src={sakaImg} width={size} height={size} alt="Saka, maskot Belajar Psikologi" loading="lazy" decoding="async" draggable={false} className="h-full w-full object-contain select-none" />
    </span>
  );
}

/** Bibo maskot utama — pembungkus CharacterAvatar agar pemakaian lama tetap jalan. */
export function Mascot({
  size = 80,
  mood = "senang",
  pose = "diam",
  className = "",
}: {
  size?: number;
  mood?: AvatarMood;
  pose?: AvatarPose;
  className?: string;
}) {
  return <CharacterAvatar character="bibo" mood={mood} pose={pose} size={size} className={className} />;
}

/** Gelembung bicara: avatar tetap + nama + isi. Satu pola untuk semua percakapan. */
export function SpeechBubble({
  character,
  mood = "senang",
  pose = "bicara",
  name,
  children,
  avatarSize = 52,
  className = "",
}: {
  character: CharacterId;
  mood?: AvatarMood;
  pose?: AvatarPose;
  name?: string;
  children: ReactNode;
  avatarSize?: number;
  className?: string;
}) {
  const def = CHARACTERS[character];
  return (
    <div data-speech-bubble={character} className={`flex min-w-0 items-start gap-2.5 ${className}`}>
      <CharacterAvatar character={character} mood={mood} pose={pose} size={avatarSize} decorative />
      <div className="relative min-w-0 flex-1 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
        <span
          aria-hidden="true"
          className="absolute top-5 -left-[7px] h-3 w-3 rotate-45 border-b-2 border-l-2 border-[var(--border)] bg-[var(--surface)]"
        />
        <p className="text-[11px] font-black tracking-wide uppercase" style={{ color: def.color }}>
          {name ?? def.name}
        </p>
        <div className="mt-0.5 text-[14.5px] leading-relaxed font-semibold break-words text-[var(--text)]">{children}</div>
      </div>
    </div>
  );
}

/** Baris penonton simulasi: karakter tetap yang sama, ekspresi & pose beragam. */
export function AudienceRow({
  caption,
  size = 48,
  clapping = false,
  className = "",
}: {
  caption?: string;
  size?: number;
  clapping?: boolean;
  className?: string;
}) {
  const audience: { id: CharacterId; mood: AvatarMood; pose: AvatarPose }[] = clapping
    ? [
        { id: "tini", mood: "semangat", pose: "tepuk" },
        { id: "nadia", mood: "senang", pose: "tepuk" },
        { id: "dedi", mood: "bangga", pose: "tepuk" },
        { id: "raka", mood: "semangat", pose: "tepuk" },
      ]
    : [
        { id: "tini", mood: "senang", pose: "mendengar" },
        { id: "nadia", mood: "netral", pose: "mendengar" },
        { id: "dedi", mood: "berpikir", pose: "mendengar" },
        { id: "raka", mood: "senang", pose: "mendengar" },
      ];
  return (
    <figure className={`text-center ${className}`} aria-label="Penonton simulasi: Tini, Nadia, Pak Dedi, dan Raka mendengarkanmu">
      <div className="flex flex-wrap items-end justify-center gap-1.5" aria-hidden="true">
        {audience.map((a) => (
          <CharacterAvatar key={a.id} character={a.id} mood={a.mood} pose={a.pose} size={size} decorative />
        ))}
      </div>
      {caption && <figcaption className="mt-1 text-xs font-bold text-[var(--dim)]">{caption}</figcaption>}
    </figure>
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
