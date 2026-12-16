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
  { name: "Bibo", role: "Burung indigo · penyemangatmu", color: "#4f46e5" },
  { name: "Bu Laras", role: "Guru berkacamata · sabar membimbing", color: "#0e7490" },
  { name: "Raka", role: "Teman pemalu tapi berani", color: "#0f766e" },
  { name: "Sinta", role: "Presenter percaya diri", color: "#e11d63" },
] as const;

export const AUDIENCE_NAMES = ["Tini", "Sinta", "Nadia", "Pak Dedi", "Raka"] as const;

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

/** Bibo — burung indigo berjambul koral, bersyal kuning (sama seperti versi Space). */
export function BiboAvatar({ mood = "senang", pose = "diam", size = 72 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  const armsUp = pose === "tepuk" || mood === "semangat" || mood === "bangga";
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 100 100"
      role="img" aria-label={`Bibo ${mood}`}>
      {/* jambul koral */}
      <path d="M40 26 q-10 -12 -20 -13 q6 13 16 18z" fill="#ff6b57" />
      <path d="M48 22 q-4 -16 -14 -21 q12 2 17 15z" fill="#ff8570" />
      <path d="M57 23 q2 -15 12 -20 q1 13 -7 21z" fill="#ff6b57" />
      {/* sayap */}
      {pose === "tepuk" ? null : armsUp ? (
        <>
          <ellipse cx="14" cy="40" rx="7" ry="13" fill="#3730a3" transform="rotate(38 14 40)" />
          <ellipse cx="86" cy="40" rx="7" ry="13" fill="#3730a3" transform="rotate(-38 86 40)" />
        </>
      ) : (
        <>
          <ellipse cx="15" cy="63" rx="7" ry="12" fill="#3730a3" transform="rotate(-18 15 63)" />
          <ellipse cx="85" cy="63" rx="7" ry="12" fill="#3730a3" transform="rotate(18 85 63)" />
        </>
      )}
      {/* badan indigo + perut muda */}
      <ellipse cx="50" cy="57" rx="35" ry="34" fill="#4f46e5" />
      <ellipse cx="50" cy="71" rx="19" ry="15" fill="#e0e7ff" />
      {/* mata */}
      {mood === "semangat" || mood === "bangga" ? (
        <>
          <path d="M31 47 q5 -7 10 0" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M59 47 q5 -7 10 0" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
        </>
      ) : mood === "grogi" ? (
        <>
          <circle cx="38" cy="46" r="3.4" fill="#fff" /><circle cx="62" cy="46" r="3.4" fill="#fff" />
          <path d="M30 38 l10 -4M70 38 l-10 -4" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="38" cy="46" r="6" fill="#fff" /><circle cx="62" cy="46" r="6" fill="#fff" />
          <circle cx="38" cy="46" r="3" fill="#1e1b4b" /><circle cx="62" cy="46" r="3" fill="#1e1b4b" />
        </>
      )}
      <ellipse cx="29" cy="56" rx="5.5" ry="3.6" fill="#fda4af" opacity="0.9" />
      <ellipse cx="71" cy="56" rx="5.5" ry="3.6" fill="#fda4af" opacity="0.9" />
      {/* paruh */}
      {pose === "bicara" || mood === "semangat" ? (
        <path d="M42 54 q8 -4 16 0 q-3 8 -8 9 q-5 -1 -8 -9z" fill="#ff9600" />
      ) : (
        <path d="M43 54 q7 -3 14 0 q-3 6 -7 7 q-4 -1 -7 -7z" fill="#ff9600" />
      )}
      {/* syal kuning */}
      <path d="M27 76 q23 12 46 0 l-3 9 q-20 9 -40 0z" fill="#ffd23f" />
      <path d="M64 82 l10 4 -4 10 -9 -5z" fill="#f5b301" />
      {mood === "grogi" && <path d="M85 28 q6 9 0 13 q-6 -4 0 -13" fill="#7fd4f7" />}
      {(mood === "semangat" || mood === "bangga") && pose !== "bicara" && (
        <>
          <path d="M10 16 l2.2 5 5 2.2 -5 2.2 -2.2 5 -2.2 -5 -5 -2.2 5 -2.2z" fill="#ffd23f" />
          <path d="M88 8 l1.8 4 4 1.8 -4 1.8 -1.8 4 -1.8 -4 -4 -1.8 4 -1.8z" fill="#ffd23f" />
        </>
      )}
      <PoseMarks pose={pose} skin="#3730a3" />
    </svg>
  );
}

/** Bu Laras — guru berkacamata: sanggul rapi, blus teal, bros koral. */
export function GuruAvatar({ mood = "senang", pose = "diam", size = 48 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 100 100"
      role="img" aria-label={`Bu Laras ${mood}`}>
      <circle cx="50" cy="13" r="10" fill="#3b2a20" />
      <path d="M16 94 q5 -24 34 -24 q29 0 34 24z" fill="#0e7490" />
      <path d="M42 72 l8 10 8 -10 -8 -3z" fill="#e0f2fe" />
      <circle cx="66" cy="82" r="4" fill="#ff6b57" />
      <circle cx="50" cy="47" r="29" fill="#f2c79b" />
      <path d="M21 45 q-1 -29 29 -29 q30 0 29 29 q-5 -17 -15 -21 q-14 7 -28 1 q-11 4 -15 20" fill="#3b2a20" />
      <Face mood={mood} pose={pose} cy={49} />
      <circle cx="38" cy="45" r="11" fill="none" stroke={INK} strokeWidth="3" />
      <circle cx="62" cy="45" r="11" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M49 45 h2" stroke={INK} strokeWidth="3" />
      <PoseMarks pose={pose} />
    </svg>
  );
}

// Penonton + teman tetap (sama seperti versi Space):
// Tini penonton ramah, Sinta presenter percaya diri, Nadia penonton,
// Pak Dedi penonton berkacamata, Raka teman pemalu tapi berani.
const PEOPLE = [
  { name: "Tini", skin: "#e0ac82", hair: "#171310", shirt: "#ff6b9d", style: "bun" },
  { name: "Sinta", skin: "#f2c79b", hair: "#241612", shirt: "#e11d63", style: "presenter" },
  { name: "Nadia", skin: "#8d5a3b", hair: "#2b2118", shirt: "#7c3aed", style: "long" },
  { name: "Pak Dedi", skin: "#c68863", hair: "#9ca3af", shirt: "#92400e", style: "elder" },
  { name: "Raka", skin: "#ffdbb4", hair: "#1f2937", shirt: "#0f766e", style: "shy" },
] as const;

/** Karakter manusia tetap: Tini, Sinta, Nadia, Pak Dedi, Raka. */
export function PersonAvatar({ variant = 0, mood = "senang", pose = "diam", size = 48 }: {
  variant?: number; mood?: Mood; pose?: Pose; size?: number;
}) {
  const p = PEOPLE[variant % PEOPLE.length]!;
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 100 100"
      role="img" aria-label={`${p.name}`}>
      {(p.style === "long" || p.style === "presenter") && (
        <path d="M21 32 q-5 36 5 52 l9 -4 q-7 -24 -5 -44zM79 32 q5 36 -5 52 l-9 -4 q7 -24 5 -44z" fill={p.hair} />
      )}
      <path d="M16 94 q5 -24 34 -24 q29 0 34 24z" fill={p.shirt} />
      {p.style === "presenter" && <path d="M42 72 l8 11 8 -11 -8 -3z" fill="#fff" />}
      {p.style === "shy" && <path d="M38 72 q12 7 24 0 l-3 8 q-9 4 -18 0z" fill="#115e59" />}
      <circle cx="50" cy="47" r="29" fill={p.skin} />
      {p.style === "bun" && (
        <>
          <circle cx="50" cy="14" r="9" fill={p.hair} />
          <path d="M21 45 q0 -28 29 -28 q29 0 29 28 q-6 -16 -29 -16 q-23 0 -29 16" fill={p.hair} />
        </>
      )}
      {(p.style === "long" || p.style === "presenter") && (
        <path d="M21 47 q-2 -30 29 -30 q31 0 29 30 q-4 -20 -29 -20 q-25 0 -29 20" fill={p.hair} />
      )}
      {p.style === "elder" && (
        <>
          <path d="M22 42 q2 -22 28 -22 q26 0 28 22 q-8 -12 -28 -12 q-20 0 -28 12" fill={p.hair} />
          <path d="M40 63 q10 6 20 0 q-3 7 -10 7 q-7 0 -10 -7" fill={p.hair} />
        </>
      )}
      {p.style === "shy" && (
        <path d="M21 44 q1 -27 29 -27 q28 0 29 27 q-7 -15 -20 -16 q-18 5 -31 -1 q-5 5 -7 17" fill={p.hair} />
      )}
      <Face mood={mood} pose={pose} cy={49} />
      {p.style === "elder" && (
        <>
          <circle cx="38" cy="45" r="11" fill="none" stroke={INK} strokeWidth="3" />
          <circle cx="62" cy="45" r="11" fill="none" stroke={INK} strokeWidth="3" />
          <path d="M49 45 h2" stroke={INK} strokeWidth="3" />
        </>
      )}
      {p.style === "presenter" && pose !== "tepuk" && (
        <g>
          <rect x="76" y="62" width="6" height="20" rx="3" fill="#374151" transform="rotate(-18 79 72)" />
          <circle cx="84" cy="58" r="8" fill="#1f2937" />
          <circle cx="84" cy="58" r="8" fill="none" stroke="#9ca3af" strokeWidth="2" />
        </g>
      )}
      <PoseMarks pose={pose} skin={p.skin} />
    </svg>
  );
}

/** Raka — teman pemalu tapi berani (tanpa topi, bukan yang percaya diri). */
export function RakaAvatar({ mood = "grogi", pose = "diam", size = 48 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return <PersonAvatar variant={4} mood={mood} pose={pose} size={size} />;
}

/** Sinta — presenter percaya diri, contoh tampil berani. */
export function SintaAvatar({ mood = "bangga", pose = "bicara", size = 48 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return <PersonAvatar variant={1} mood={mood} pose={pose} size={size} />;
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
