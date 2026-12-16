import type { ReactNode } from "react";

// ── Sistem desain avatar Bicara (orisinal, SVG ringan, tanpa aset luar) ──
// Proporsi sama di semua layar: kanvas 100×100, kepala besar ramah anak,
// wajah di tengah (mata y≈46, pipi y≈56, mulut y≈58), badan di bawah.
// Setiap karakter punya warna khas yang tidak berubah antarlayar.
// Ekspresi (mood): senang, semangat, berpikir, grogi, bangga.
// Pose: diam, bicara (mulut terbuka + gelombang suara),
//       mendengar (tangan di dekat telinga), tepuk (tangan bertepuk).

export type Mood = "senang" | "semangat" | "berpikir" | "grogi" | "bangga";
export type Pose = "diam" | "bicara" | "mendengar" | "tepuk";

/** Jajaran karakter tetap Bicara. */
export const CAST = [
  { name: "Bibo", role: "Maskot · penyemangatmu", color: "#58cc02" },
  { name: "Bu Laras", role: "Guru hangat · sabar membimbing", color: "#1cb0f6" },
  { name: "Nara", role: "Teman pemalu tapi berani", color: "#b388e6" },
  { name: "Raka", role: "Percaya diri · suka menyemangati", color: "#ff9600" },
] as const;

export const AUDIENCE_NAMES = ["Dimas", "Sinta", "Ayu", "Raka", "Putri"] as const;

const INK = "#243b1c";

function Face({ mood, pose = "diam", cx = 50, cy = 52 }: {
  mood: Mood; pose?: Pose; cx?: number; cy?: number;
}) {
  const eyes = (() => {
    switch (mood) {
      case "semangat":
      case "bangga":
        return (
          <>
            <path d={`M ${cx - 17} ${cy - 2} q 5 -7 10 0`} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
            <path d={`M ${cx + 7} ${cy - 2} q 5 -7 10 0`} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
          </>
        );
      case "berpikir":
        return (
          <>
            <circle cx={cx - 9} cy={cy - 4} r="3.4" fill={INK} />
            <circle cx={cx + 15} cy={cy - 4} r="3.4" fill={INK} />
            <path d={`M ${cx - 17} ${cy - 13} q 6 -3 11 -1`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case "grogi":
        return (
          <>
            <circle cx={cx - 12} cy={cy - 3} r="3" fill={INK} />
            <circle cx={cx + 12} cy={cy - 3} r="3" fill={INK} />
            <path d={`M ${cx - 18} ${cy - 10} l 10 -5`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d={`M ${cx + 18} ${cy - 10} l -10 -5`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <circle cx={cx - 12} cy={cy - 4} r="3.6" fill={INK} />
            <circle cx={cx + 12} cy={cy - 4} r="3.6" fill={INK} />
            <circle cx={cx - 10.8} cy={cy - 5.4} r="1.2" fill="#fff" />
            <circle cx={cx + 13.2} cy={cy - 5.4} r="1.2" fill="#fff" />
          </>
        );
    }
  })();
  const mouth = pose === "bicara" && mood !== "grogi" && mood !== "berpikir"
    ? <ellipse cx={cx} cy={cy + 10} rx="5" ry="6.5" fill="#7a3b12" />
    : (() => {
        switch (mood) {
          case "semangat":
            return <path d={`M ${cx - 8} ${cy + 7} q 8 10 16 0 q -2 9 -8 9 q -6 0 -8 -9`} fill="#7a3b12" />;
          case "bangga":
            return <path d={`M ${cx - 9} ${cy + 6} q 9 9 18 0`} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />;
          case "berpikir":
            return <circle cx={cx + 3} cy={cy + 10} r="3.2" fill="none" stroke={INK} strokeWidth="3" />;
          case "grogi":
            return <path d={`M ${cx - 8} ${cy + 11} q 4 -4 8 0 q 4 4 8 0`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />;
          default:
            return <path d={`M ${cx - 8} ${cy + 6} q 8 8 16 0`} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />;
        }
      })();
  return (
    <>
      {eyes}
      <ellipse cx={cx - 21} cy={cy + 6} rx="5.5" ry="3.6" fill="#ffb3a0" opacity="0.85" />
      <ellipse cx={cx + 21} cy={cy + 6} rx="5.5" ry="3.6" fill="#ffb3a0" opacity="0.85" />
      {mouth}
    </>
  );
}

function PoseMarks({ pose, skin = "#f2c79b" }: { pose: Pose; skin?: string }) {
  if (pose === "bicara") {
    return (
      <g fill="none" stroke="#46a302" strokeWidth="3" strokeLinecap="round">
        <path d="M84 44 q6 8 0 16" />
        <path d="M90 38 q9 14 0 28" opacity="0.55" />
      </g>
    );
  }
  if (pose === "mendengar") {
    return (
      <>
        <ellipse cx="84" cy="52" rx="6" ry="9" fill={skin} transform="rotate(-24 84 52)" />
        <g fill="none" stroke="#1cb0f6" strokeWidth="3" strokeLinecap="round">
          <path d="M92 42 q5 10 0 20" />
        </g>
      </>
    );
  }
  if (pose === "tepuk") {
    return (
      <>
        <ellipse cx="42" cy="80" rx="7" ry="10" fill={skin} transform="rotate(-28 42 80)" />
        <ellipse cx="58" cy="80" rx="7" ry="10" fill={skin} transform="rotate(28 58 80)" />
        <g stroke="#ffb020" strokeWidth="3" strokeLinecap="round">
          <path d="M28 68 l-6 -6" /><path d="M72 68 l6 -6" /><path d="M50 62 v-8" />
        </g>
      </>
    );
  }
  return null;
}

/** Bibo — maskot utama: tunas gunung hijau, ceria, selalu menyemangati. */
export function BiboAvatar({ mood = "senang", pose = "diam", size = 72 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  const armsUp = pose === "tepuk" || mood === "semangat" || mood === "bangga";
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 100 100"
      role="img" aria-label={`Bibo ${mood}`}>
      <path d="M50 22 q-2 -12 -14 -15 q1 13 12 16" fill="#3d8b00" />
      <path d="M52 22 q3 -13 15 -15 q0 13 -13 17" fill="#58cc02" />
      {pose === "tepuk" ? null : armsUp ? (
        <>
          <ellipse cx="13" cy="38" rx="7" ry="12" fill="#46a302" transform="rotate(35 13 38)" />
          <ellipse cx="87" cy="38" rx="7" ry="12" fill="#46a302" transform="rotate(-35 87 38)" />
        </>
      ) : mood === "berpikir" || pose === "mendengar" ? (
        <>
          <ellipse cx="15" cy="66" rx="7" ry="11" fill="#46a302" transform="rotate(-18 15 66)" />
          <ellipse cx="76" cy="62" rx="6.5" ry="10" fill="#46a302" transform="rotate(-55 76 62)" />
        </>
      ) : (
        <>
          <ellipse cx="14" cy="64" rx="7" ry="11" fill="#46a302" transform="rotate(-20 14 64)" />
          <ellipse cx="86" cy="64" rx="7" ry="11" fill="#46a302" transform="rotate(20 86 64)" />
        </>
      )}
      <ellipse cx="50" cy="58" rx="36" ry="34" fill="#58cc02" />
      <ellipse cx="50" cy="72" rx="20" ry="15" fill="#eafbd9" />
      <Face mood={mood} pose={pose} cy={52} />
      {mood === "grogi" && <path d="M84 26 q6 9 0 13 q-6 -4 0 -13" fill="#7fd4f7" />}
      {mood === "berpikir" && (
        <>
          <circle cx="82" cy="24" r="3" fill="#cdeeb4" />
          <circle cx="89" cy="16" r="4.4" fill="#cdeeb4" />
        </>
      )}
      {(mood === "semangat" || mood === "bangga") && pose !== "bicara" && (
        <>
          <path d="M10 16 l2.2 5 5 2.2 -5 2.2 -2.2 5 -2.2 -5 -5 -2.2 5 -2.2z" fill="#ffd900" />
          <path d="M88 8 l1.8 4 4 1.8 -4 1.8 -1.8 4 -1.8 -4 -4 -1.8 4 -1.8z" fill="#ffd900" />
        </>
      )}
      {mood === "bangga" && pose !== "tepuk" && (
        <path d="M50 68 l2.6 5.4 5.9.8 -4.3 4.1 1.1 5.8 -5.3 -2.8 -5.3 2.8 1.1 -5.8 -4.3 -4.1 5.9 -.8z" fill="#ffb020" />
      )}
      <PoseMarks pose={pose} skin="#46a302" />
    </svg>
  );
}

/** Bu Laras — guru hangat: sanggul, kacamata, baju biru, syal oranye. */
export function GuruAvatar({ mood = "senang", pose = "diam", size = 44 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 100 100"
      role="img" aria-label={`Bu Laras ${mood}`}>
      <circle cx="50" cy="14" r="10" fill="#4a3226" />
      <path d="M18 92 q4 -22 32 -22 q28 0 32 22z" fill="#1cb0f6" />
      <path d="M34 74 q16 10 32 0 l-4 10 q-12 6 -24 0z" fill="#ff9600" />
      <circle cx="50" cy="48" r="30" fill="#f2c79b" />
      <path d="M20 46 q-2 -30 30 -30 q32 0 30 30 q-4 -18 -14 -22 q-16 8 -32 2 q-10 4 -14 20" fill="#4a3226" />
      <Face mood={mood} pose={pose} cy={50} />
      <circle cx="38" cy="46" r="11" fill="none" stroke={INK} strokeWidth="3" />
      <circle cx="62" cy="46" r="11" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M49 46 h2" stroke={INK} strokeWidth="3" />
      <PoseMarks pose={pose} />
    </svg>
  );
}

/** Nara — teman pemalu tapi berani: hijab ungu muda, baju biru. */
export function NaraAvatar({ mood = "grogi", pose = "diam", size = 44 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 100 100"
      role="img" aria-label={`Nara ${mood}`}>
      <path d="M16 94 q5 -24 34 -24 q29 0 34 24z" fill="#1cb0f6" />
      <circle cx="50" cy="48" r="29" fill="#c68863" />
      <path
        d="M50 12 q30 0 30 34 q0 24 -12 34 q-18 8 -36 0 q-12 -10 -12 -34 q0 -34 30 -34zM50 24 q20 0 20 24 q0 20 -20 20 q-20 0 -20 -20 q0 -24 20 -24z"
        fill="#b388e6" fillRule="evenodd"
      />
      <Face mood={mood} pose={pose} cy={50} />
      <PoseMarks pose={pose} skin="#c68863" />
    </svg>
  );
}

const PEOPLE = [
  { name: "Dimas", skin: "#f2c79b", hair: "#2b2118", shirt: "#58cc02", style: "short" },
  { name: "Sinta", skin: "#e0ac82", hair: "#0f7fb8", shirt: "#ff6b9d", style: "hijab" },
  { name: "Ayu", skin: "#8d5a3b", hair: "#171310", shirt: "#ff6b9d", style: "bun" },
  { name: "Raka", skin: "#ffdbb4", hair: "#b5651d", shirt: "#ff9600", style: "cap" },
  { name: "Putri", skin: "#e0ac82", hair: "#3a3a3a", shirt: "#7a4a9e", style: "long" },
  { name: "Bima", skin: "#a06a42", hair: "#101010", shirt: "#ffb020", style: "glasses" },
] as const;

/** Penonton ramah (Dimas, Sinta, Ayu, Raka, Putri, Bima). */
export function PersonAvatar({ variant = 0, mood = "senang", pose = "diam", size = 44 }: {
  variant?: number; mood?: Mood; pose?: Pose; size?: number;
}) {
  const p = PEOPLE[variant % PEOPLE.length]!;
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 100 100"
      role="img" aria-label={`${p.name}, penonton`}>
      <path d="M16 94 q5 -24 34 -24 q29 0 34 24z" fill={p.shirt} />
      {p.style === "long" && <path d="M22 34 q-4 34 6 46 l8 -4 q-6 -22 -4 -40zM78 34 q4 34 -6 46 l-8 -4 q6 -22 4 -40z" fill={p.hair} />}
      <circle cx="50" cy="48" r="29" fill={p.skin} />
      {p.style === "short" && <path d="M21 46 q0 -28 29 -28 q29 0 29 28 q-6 -16 -29 -16 q-23 0 -29 16" fill={p.hair} />}
      {p.style === "bun" && (
        <>
          <circle cx="50" cy="14" r="9" fill={p.hair} />
          <path d="M21 46 q0 -28 29 -28 q29 0 29 28 q-6 -16 -29 -16 q-23 0 -29 16" fill={p.hair} />
        </>
      )}
      {p.style === "hijab" && (
        <path
          d="M50 12 q30 0 30 34 q0 24 -12 34 q-18 8 -36 0 q-12 -10 -12 -34 q0 -34 30 -34zM50 24 q20 0 20 24 q0 20 -20 20 q-20 0 -20 -20 q0 -24 20 -24z"
          fill={p.hair} fillRule="evenodd"
        />
      )}
      {p.style === "cap" && (
        <>
          <path d="M22 40 q2 -24 28 -24 q26 0 28 24z" fill="#243b1c" />
          <ellipse cx="50" cy="41" rx="34" ry="6" fill="#243b1c" />
        </>
      )}
      {p.style === "long" && <path d="M21 48 q-2 -30 29 -30 q31 0 29 30 q-4 -20 -29 -20 q-25 0 -29 20" fill={p.hair} />}
      <Face mood={mood} pose={pose} cy={50} />
      {p.style === "glasses" && (
        <>
          <circle cx="38" cy="46" r="11" fill="none" stroke={INK} strokeWidth="3" />
          <circle cx="62" cy="46" r="11" fill="none" stroke={INK} strokeWidth="3" />
        </>
      )}
      <PoseMarks pose={pose} skin={p.skin} />
    </svg>
  );
}

/** Raka — karakter percaya diri: topi gelap, baju oranye, suka bertepuk. */
export function RakaAvatar({ mood = "bangga", pose = "tepuk", size = 48 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return <PersonAvatar variant={3} mood={mood} pose={pose} size={size} />;
}

/** Baris percakapan: avatar + gelembung bicara. */
export function SpeechRow({ avatar, name, children, me = false }: {
  avatar: ReactNode; name: string; children: ReactNode; me?: boolean;
}) {
  return (
    <div className={me ? "speech-row me" : "speech-row"}>
      {avatar}
      <div className="speech-bubble">
        <span className="speech-name">{name}</span>
        {children}
      </div>
    </div>
  );
}
