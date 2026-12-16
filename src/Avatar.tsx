import type { ReactNode } from "react";

// ── Avatar cast Belajar Public Speaking: SALINAN PERSIS dari Space Muse ──
// Sumber: ~/workspace/ts-spaces/bicara/client/src/game-ui.tsx
// (CHARACTERS, HumanFace, HumanHair, HumanAvatar, BiboFigure, CharacterAvatar).
// Bentuk, warna, aksesori, ekspresi mood (senang/semangat/berpikir/grogi/
// bangga/netral) dan pose (bicara/mendengar/tepuk/diam) sama persis dengan
// Space — jangan menggambar ulang versi ringkas di sini. Kalau cast Space
// berubah, salin ulang dari sana. Kanvas SVG 120×120, lingkaran latar lembut
// r=58 termasuk di dalam SVG (tanpa clip, tidak terpotong).
//
// Di bawah salinan Space ada pembungkus API yang dipakai src/App.tsx:
// AUDIENCE_NAMES, BiboAvatar, CAST, GuruAvatar, PersonAvatar, RakaAvatar,
// SintaAvatar, SpeechRow, type Mood/Pose.

export type AvatarMood = "senang" | "semangat" | "berpikir" | "grogi" | "bangga" | "netral";
export type AvatarPose = "bicara" | "mendengar" | "tepuk" | "diam";
export type CharacterId = "bibo" | "laras" | "raka" | "tini" | "sinta" | "nadia" | "dedi";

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
  laras: { id: "laras", name: "Bu Laras", role: "Guru public speaking", personality: "Hangat, sabar, mengajar langkah demi langkah.", color: "#0e9594", soft: "#d9f4f3", skin: "#d99a63", hair: "#3b2a20", hairStyle: "sanggul" },
  raka: { id: "raka", name: "Raka", role: "Teman latihanmu", personality: "Pemalu dan sering grogi, tapi berani mencoba.", color: "#e8a13a", soft: "#fff3d6", skin: "#f2c79b", hair: "#26221f", hairStyle: "pendek" },
  tini: { id: "tini", name: "Tini", role: "Penonton ramah", personality: "Pendengar yang baik, rajin tepuk tangan.", color: "#e85d75", soft: "#ffe3ec", skin: "#a96b3f", hair: "#1f1a17", hairStyle: "keriting" },
  sinta: { id: "sinta", name: "Sinta", role: "Contoh presenter percaya diri", personality: "Tenang, jelas, dan berani tampil.", color: "#7c4dff", soft: "#ede7ff", skin: "#f7d7b5", hair: "#33241c", hairStyle: "panjang" },
  nadia: { id: "nadia", name: "Nadia", role: "Penonton", personality: "Penasaran dan suka bertanya baik-baik.", color: "#9b7ed9", soft: "#f0eaff", skin: "#e8b48c", hair: "#b9a7e6", hairStyle: "hijab" },
  dedi: { id: "dedi", name: "Pak Dedi", role: "Penonton", personality: "Kritis tapi adil, bertanya untuk memahami.", color: "#2f7fc4", soft: "#ddf4ff", skin: "#c98a5a", hair: "#4a4a4a", hairStyle: "topi" },
};

export const MAIN_CAST: CharacterId[] = ["bibo", "laras", "raka", "tini", "sinta"];

const MOOD_LABEL: Record<AvatarMood, string> = {
  senang: "senang",
  semangat: "menyemangati",
  berpikir: "berpikir",
  grogi: "grogi",
  bangga: "bangga",
  netral: "mendengarkan",
};

/* Wajah manusia: mata, alis, mulut berubah per ekspresi — bentuk wajah tetap. */
function HumanFace({ mood, pose }: { mood: AvatarMood; pose: AvatarPose }) {
  const openMouth = pose === "bicara" || pose === "tepuk" || mood === "semangat";
  const eyeY = 54;
  return (
    <g>
      {/* pipi */}
      <circle cx="42" cy="66" r="5" fill="#ffb3a0" opacity={mood === "grogi" ? 0.35 : 0.7} />
      <circle cx="78" cy="66" r="5" fill="#ffb3a0" opacity={mood === "grogi" ? 0.35 : 0.7} />
      {/* alis */}
      {mood === "grogi" ? (
        <g stroke="#3b2a20" strokeWidth="3" strokeLinecap="round">
          <path d="M40 46 L52 42" />
          <path d="M80 46 L68 42" />
        </g>
      ) : mood === "berpikir" ? (
        <g stroke="#3b2a20" strokeWidth="3" strokeLinecap="round">
          <path d="M40 43 Q46 40 52 43" fill="none" />
          <path d="M68 46 Q74 44 80 46" fill="none" />
        </g>
      ) : mood === "semangat" || mood === "bangga" ? (
        <g stroke="#3b2a20" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M40 44 Q46 41 52 44" />
          <path d="M68 44 Q74 41 80 44" />
        </g>
      ) : null}
      {/* mata */}
      {mood === "semangat" || mood === "bangga" ? (
        <g stroke="#2b2b2b" strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M40 56 Q46 50 52 56" />
          <path d="M68 56 Q74 50 80 56" />
        </g>
      ) : mood === "grogi" ? (
        <g>
          <circle cx="46" cy={eyeY} r="6" fill="#fff" />
          <circle cx="74" cy={eyeY} r="6" fill="#fff" />
          <circle cx="46" cy={eyeY + 1} r="2.6" fill="#2b2b2b" />
          <circle cx="74" cy={eyeY + 1} r="2.6" fill="#2b2b2b" />
        </g>
      ) : mood === "berpikir" ? (
        <g>
          <circle cx="48" cy={eyeY - 1} r="3.4" fill="#2b2b2b" />
          <circle cx="76" cy={eyeY - 1} r="3.4" fill="#2b2b2b" />
          <circle cx="49.2" cy={eyeY - 2.2} r="1.1" fill="#fff" />
          <circle cx="77.2" cy={eyeY - 2.2} r="1.1" fill="#fff" />
        </g>
      ) : (
        <g>
          <circle cx="46" cy={eyeY} r="3.6" fill="#2b2b2b" />
          <circle cx="74" cy={eyeY} r="3.6" fill="#2b2b2b" />
          <circle cx="47.3" cy={eyeY - 1.3} r="1.2" fill="#fff" />
          <circle cx="75.3" cy={eyeY - 1.3} r="1.2" fill="#fff" />
        </g>
      )}
      {/* hidung */}
      <path d="M60 58 Q62 63 59 65" stroke="rgba(0,0,0,0.25)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* mulut */}
      {mood === "grogi" && pose !== "tepuk" ? (
        <path d="M50 76 Q55 72 60 76 Q65 80 70 76" stroke="#7a3b2e" strokeWidth="3" strokeLinecap="round" fill="none" />
      ) : mood === "berpikir" && pose !== "bicara" ? (
        <path d="M54 76 Q60 74 66 76" stroke="#7a3b2e" strokeWidth="3" strokeLinecap="round" fill="none" />
      ) : openMouth ? (
        <g>
          <path d="M48 71 Q60 86 72 71 Q60 77 48 71 Z" fill="#7a3b2e" />
          <path d="M54 78 Q60 82 66 78 Q60 80 54 78 Z" fill="#ff8fa3" />
        </g>
      ) : (
        <path d="M50 72 Q60 80 70 72" stroke="#7a3b2e" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      )}
      {/* keringat grogi / kilau bangga / gelembung pikir */}
      {mood === "grogi" && <path d="M92 38 Q97 47 92 51 Q87 47 92 38 Z" fill="#7fd4f7" />}
      {mood === "bangga" && (
        <path d="M94 30 l2.2 5.4 5.4 2.2 -5.4 2.2 -2.2 5.4 -2.2 -5.4 -5.4 -2.2 5.4 -2.2 Z" fill="#ffc800" />
      )}
      {mood === "berpikir" && (
        <g fill="#b9c6c0">
          <circle cx="90" cy="42" r="2.6" />
          <circle cx="97" cy="34" r="3.6" />
          <circle cx="105" cy="24" r="5" />
        </g>
      )}
    </g>
  );
}

function HumanHair({ def }: { def: CharacterDef }) {
  const h = def.hair;
  switch (def.hairStyle) {
    case "sanggul":
      return (
        <g fill={h}>
          <circle cx="60" cy="16" r="10" />
          <path d="M29 52 Q26 18 60 17 Q94 18 91 52 Q90 34 74 27 Q56 20 42 29 Q31 36 29 52 Z" />
        </g>
      );
    case "pendek":
      return <path d="M30 50 Q28 19 60 18 Q92 19 90 50 Q88 33 72 29 Q50 24 38 33 Q31 39 30 50 Z" fill={h} />;
    case "keriting":
      return (
        <g fill={h}>
          <circle cx="34" cy="38" r="11" />
          <circle cx="46" cy="26" r="12" />
          <circle cx="62" cy="22" r="12" />
          <circle cx="78" cy="27" r="11" />
          <circle cx="87" cy="40" r="10" />
          <circle cx="29" cy="52" r="8" />
          <circle cx="91" cy="53" r="8" />
        </g>
      );
    case "panjang":
      return (
        <g fill={h}>
          <path d="M27 96 Q22 30 60 17 Q98 30 93 96 L80 96 Q86 48 74 32 Q60 22 46 32 Q34 48 40 96 Z" />
        </g>
      );
    case "hijab":
      return (
        <g>
          <path d="M60 12 Q94 14 94 58 Q94 96 78 106 L42 106 Q26 96 26 58 Q26 14 60 12 Z" fill={h} />
          <ellipse cx="60" cy="55" rx="27" ry="31" fill={def.skin} />
          <path d="M33 44 Q40 22 60 21 Q80 22 87 44 Q78 28 60 28 Q42 28 33 44 Z" fill="#a58fd8" />
        </g>
      );
    case "topi":
      return (
        <g>
          <path d="M31 40 Q33 17 60 16 Q87 17 89 40 Z" fill="#2f7fc4" />
          <path d="M24 42 Q60 32 96 42 Q96 48 88 47 Q60 40 32 47 Q24 48 24 42 Z" fill="#256aa8" />
          <circle cx="60" cy="17" r="4" fill="#256aa8" />
        </g>
      );
    default:
      return null;
  }
}

function HumanAvatar({ def, mood, pose }: { def: CharacterDef; mood: AvatarMood; pose: AvatarPose }) {
  const tilt = pose === "mendengar" ? "rotate(-3 60 60)" : undefined;
  return (
    <g>
      <circle cx="60" cy="60" r="58" fill={def.soft} />
      {/* badan / pakaian warna khas */}
      <path d="M22 120 Q26 92 60 90 Q94 92 98 120 Z" fill={def.color} />
      {def.id === "laras" && <path d="M48 91 L60 106 L72 91 L66 90 L60 98 L54 90 Z" fill="#ffffff" opacity="0.9" />}
      {def.id === "sinta" && (
        <g>
          <path d="M47 91 L60 110 L73 91 L65 90 L60 100 L55 90 Z" fill="#ffffff" />
          <circle cx="60" cy="112" r="2.4" fill="#ffd166" />
        </g>
      )}
      {def.id === "raka" && (
        <g stroke="#c77f1f" strokeWidth="3" strokeLinecap="round">
          <path d="M53 93 L51 104" />
          <path d="M67 93 L69 104" />
        </g>
      )}
      {def.id === "tini" && <circle cx="60" cy="100" r="5" fill="#ffd166" />}
      <g transform={tilt}>
        {/* leher + telinga + kepala */}
        <rect x="52" y="76" width="16" height="16" rx="6" fill={def.skin} />
        {def.hairStyle !== "hijab" && (
          <g fill={def.skin}>
            <circle cx="29" cy="56" r="6" />
            <circle cx="91" cy="56" r="6" />
          </g>
        )}
        <ellipse cx="60" cy="54" rx="31" ry="34" fill={def.skin} />
        <HumanHair def={def} />
        <HumanFace mood={mood} pose={pose} />
        {/* aksesori tetap per karakter */}
        {(def.id === "laras" || def.id === "dedi") && (
          <g stroke={def.id === "laras" ? "#0b6e6d" : "#374151"} strokeWidth="3" fill="none">
            <circle cx="46" cy="54" r="11" />
            <circle cx="74" cy="54" r="11" />
            <path d="M57 52 Q60 50 63 52" />
          </g>
        )}
        {def.id === "tini" && (
          <g>
            <circle cx="86" cy="30" r="5" fill="#ffd166" />
            <circle cx="86" cy="30" r="2" fill="#e85d75" />
          </g>
        )}
        {def.id === "laras" && (
          <g fill="#ffd166">
            <circle cx="29" cy="64" r="2.6" />
            <circle cx="91" cy="64" r="2.6" />
          </g>
        )}
      </g>
      {/* pose: bicara (mikrofon), mendengar (tangan di telinga), tepuk tangan */}
      {pose === "bicara" && (
        <g>
          <path d="M86 104 Q94 88 88 76" stroke={def.color} strokeWidth="10" strokeLinecap="round" fill="none" />
          <circle cx="87" cy="74" r="6" fill={def.skin} />
          <rect x="82" y="52" width="7" height="20" rx="3.5" transform="rotate(14 85 62)" fill="#374151" />
          <circle cx="81" cy="50" r="8" fill="#4b5563" />
          <circle cx="81" cy="50" r="8" fill="none" stroke="#9ca3af" strokeWidth="2" strokeDasharray="3 4" />
          <g stroke={def.color} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.75">
            <path d="M98 40 Q104 50 98 60" />
            <path d="M105 34 Q114 50 105 66" />
          </g>
        </g>
      )}
      {pose === "mendengar" && (
        <g>
          <path d="M24 106 Q16 84 26 66" stroke={def.color} strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="27" cy="60" rx="7" ry="10" fill={def.skin} transform="rotate(-14 27 60)" />
        </g>
      )}
      {pose === "tepuk" && (
        <g>
          <path d="M30 112 Q38 100 50 96" stroke={def.color} strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M90 112 Q82 100 70 96" stroke={def.color} strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="54" cy="94" rx="6" ry="10" fill={def.skin} transform="rotate(-18 54 94)" />
          <ellipse cx="66" cy="94" rx="6" ry="10" fill={def.skin} transform="rotate(18 66 94)" />
          <g stroke="#e6a800" strokeWidth="3" strokeLinecap="round">
            <path d="M44 78 L40 70" />
            <path d="M60 74 L60 65" />
            <path d="M76 78 L80 70" />
          </g>
        </g>
      )}
    </g>
  );
}

function BiboFigure({ mood, pose }: { mood: AvatarMood; pose: AvatarPose }) {
  // Bibo orisinal Belajar Public Speaking: burung indigo ramping berjambul koral, wajah krem,
  // syal kuning, dan ekor pita panjang — siluet & warna khasnya sendiri.
  const openBeak = pose === "bicara" || pose === "tepuk" || mood === "semangat";
  return (
    <g>
      <circle cx="60" cy="60" r="58" fill="#e3ebff" />
      <ellipse cx="60" cy="111" rx="22" ry="5" fill="rgba(0,0,0,0.12)" />
      {/* ekor pita panjang */}
      <path d="M32 84 Q8 92 6 108 Q20 104 34 94 Z" fill="#2f4bb3" />
      <path d="M34 90 Q16 102 18 114 Q28 106 38 98 Z" fill="#ff6b6b" />
      {/* sayap kiri */}
      {pose === "mendengar" ? (
        <path d="M34 66 Q18 52 26 36 Q38 46 40 60 Z" fill="#2f4bb3" />
      ) : mood === "semangat" || pose === "tepuk" ? (
        <path d="M34 62 Q10 46 14 24 Q32 34 40 54 Z" fill="#2f4bb3" />
      ) : (
        <path d="M32 64 Q14 56 14 40 Q28 46 36 58 Z" fill="#2f4bb3" />
      )}
      {/* badan ramping indigo + perut krem */}
      <ellipse cx="59" cy="70" rx="29" ry="40" fill="#3b5bdb" />
      <ellipse cx="59" cy="86" rx="17" ry="23" fill="#fff4e0" />
      {/* jambul koral tiga helai */}
      <path d="M46 34 Q38 16 26 12 Q40 26 42 38 Z" fill="#ff6b6b" />
      <path d="M57 30 Q56 10 46 4 Q60 14 62 30 Z" fill="#ff8787" />
      <path d="M68 32 Q74 14 86 10 Q76 24 74 36 Z" fill="#ff6b6b" />
      {/* wajah krem */}
      <ellipse cx="58" cy="53" rx="23" ry="21" fill="#fff4e0" />
      <circle cx="40" cy="62" r="4.6" fill="#ffb3a0" opacity={mood === "grogi" ? 0.35 : 0.9} />
      <circle cx="76" cy="62" r="4.6" fill="#ffb3a0" opacity={mood === "grogi" ? 0.35 : 0.9} />
      {mood === "grogi" ? (
        <g stroke="#2f4bb3" strokeWidth="3" strokeLinecap="round">
          <path d="M40 43 L51 39" />
          <path d="M76 43 L65 39" />
        </g>
      ) : mood === "berpikir" ? (
        <path d="M40 40 Q46 37 52 40" stroke="#2f4bb3" strokeWidth="3" strokeLinecap="round" fill="none" />
      ) : null}
      {mood === "semangat" || mood === "bangga" ? (
        <g stroke="#26324d" strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M41 53 Q47 47 53 53" />
          <path d="M63 53 Q69 47 75 53" />
        </g>
      ) : mood === "grogi" ? (
        <g>
          <circle cx="47" cy="51" r="6" fill="#fff" />
          <circle cx="69" cy="51" r="6" fill="#fff" />
          <circle cx="47" cy="52" r="2.5" fill="#26324d" />
          <circle cx="69" cy="52" r="2.5" fill="#26324d" />
        </g>
      ) : mood === "berpikir" ? (
        <g>
          <circle cx="49" cy="49" r="3.3" fill="#26324d" />
          <circle cx="71" cy="49" r="3.3" fill="#26324d" />
          <circle cx="50.2" cy="47.8" r="1.1" fill="#fff" />
          <circle cx="72.2" cy="47.8" r="1.1" fill="#fff" />
        </g>
      ) : (
        <g>
          <circle cx="47" cy="51" r="3.8" fill="#26324d" />
          <circle cx="69" cy="51" r="3.8" fill="#26324d" />
          <circle cx="48.3" cy="49.7" r="1.2" fill="#fff" />
          <circle cx="70.3" cy="49.7" r="1.2" fill="#fff" />
        </g>
      )}
      {/* paruh koral kecil berbentuk belah ketupat */}
      {mood === "grogi" && pose !== "tepuk" ? (
        <path d="M49 64 Q54 60 58 64 Q62 68 67 64" stroke="#e05252" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      ) : openBeak ? (
        <g>
          <path d="M49 60 L58 56 L67 60 L58 71 Z" fill="#ff6b6b" />
          <path d="M53 66 L58 69 L63 66 L58 64 Z" fill="#e05252" />
        </g>
      ) : (
        <path d="M50 60 L58 56.5 L66 60 L58 67 Z" fill="#ff6b6b" />
      )}
      {/* syal kuning khas Bibo */}
      <path d="M38 74 Q58 84 78 74 L76 84 Q58 92 40 84 Z" fill="#ffc800" />
      <path d="M70 82 L78 96 L68 98 L64 86 Z" fill="#f5b800" />
      {mood === "grogi" && <path d="M92 36 Q97 45 92 49 Q87 45 92 36 Z" fill="#7fd4f7" />}
      {mood === "bangga" && (
        <g>
          <path d="M94 26 l2.2 5.4 5.4 2.2 -5.4 2.2 -2.2 5.4 -2.2 -5.4 -5.4 -2.2 5.4 -2.2 Z" fill="#ffc800" />
          <circle cx="59" cy="96" r="7.5" fill="#ffc800" stroke="#e6a800" strokeWidth="2.5" />
          <path d="M55.5 96 l2.6 2.6 4.4 -5.2" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )}
      {mood === "berpikir" && (
        <g fill="#93a8d8">
          <circle cx="90" cy="40" r="2.6" />
          <circle cx="97" cy="32" r="3.6" />
          <circle cx="105" cy="22" r="5" />
        </g>
      )}
      {pose === "tepuk" ? (
        <g>
          <path d="M84 66 Q96 78 82 92 Q75 77 79 64 Z" fill="#2f4bb3" />
          <g stroke="#e6a800" strokeWidth="3" strokeLinecap="round">
            <path d="M92 58 L98 50" />
            <path d="M100 70 L108 66" />
          </g>
        </g>
      ) : (
        <g>
          <path d="M84 68 Q98 74 96 88 Q87 86 81 78 Z" fill="#2f4bb3" />
          <rect x="91" y="74" width="7" height="24" rx="3.5" transform="rotate(-18 94 86)" fill="#374151" />
          <circle cx="99" cy="68" r="10" fill="#4b5563" />
          <circle cx="99" cy="68" r="10" fill="none" stroke="#9ca3af" strokeWidth="2" strokeDasharray="3 4" />
          {pose === "bicara" && (
            <path d="M102 46 Q108 56 102 66" stroke="#3b5bdb" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
          )}
        </g>
      )}
      {/* sepatu koral */}
      <path d="M46 106 Q40 112 50 112 L54 106 Z" fill="#ff6b6b" />
      <path d="M64 106 Q60 112 70 112 L74 106 Z" fill="#ff6b6b" />
    </g>
  );
}

/** Avatar satu karakter tetap. Ukuran pas HP: 36–64 untuk baris, 88–108 untuk fokus. */
export function CharacterAvatar({
  character,
  mood = "senang",
  pose = "diam",
  size = 56,
  className = "",
  decorative = false,
}: {
  character: CharacterId;
  mood?: AvatarMood;
  pose?: AvatarPose;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const def = CHARACTERS[character];
  return (
    <svg
      data-avatar={character}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `${def.name}, ${def.role}, sedang ${MOOD_LABEL[mood]}`}
      className={`avatar ${className}`}
    >
      {character === "bibo" ? <BiboFigure mood={mood} pose={pose} /> : <HumanAvatar def={def} mood={mood} pose={pose} />}
    </svg>
  );
}

// ── Pembungkus API website (dipakai src/App.tsx) ──────────────────────────

export type Mood = AvatarMood;
export type Pose = AvatarPose;

/** Cast utama Space (nama/peran/warna dari CHARACTERS Space). Urutan empat
 *  pertama mengikuti pasangan avatar di layar Profil App.tsx
 *  (Bibo, Bu Laras, Raka, Sinta), lalu Tini. */
export const CAST = [
  { name: CHARACTERS.bibo.name, role: CHARACTERS.bibo.role, color: CHARACTERS.bibo.color },
  { name: CHARACTERS.laras.name, role: CHARACTERS.laras.role, color: CHARACTERS.laras.color },
  { name: CHARACTERS.raka.name, role: CHARACTERS.raka.role, color: CHARACTERS.raka.color },
  { name: CHARACTERS.sinta.name, role: CHARACTERS.sinta.role, color: CHARACTERS.sinta.color },
  { name: CHARACTERS.tini.name, role: CHARACTERS.tini.role, color: CHARACTERS.tini.color },
] as const;

export const AUDIENCE_NAMES = ["Tini", "Sinta", "Nadia", "Pak Dedi", "Raka"] as const;

const AUDIENCE_IDS: CharacterId[] = ["tini", "sinta", "nadia", "dedi", "raka"];

/** Bibo — burung indigo utuh Space: wajah krem, jambul koral, sayap, ekor
 *  pita, syal kuning, pegang mikrofon. */
export function BiboAvatar({ mood = "senang", pose = "diam", size = 72 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return <CharacterAvatar character="bibo" mood={mood} pose={pose} size={size} />;
}

/** Bu Laras — guru toska berkacamata bersanggul (Space). */
export function GuruAvatar({ mood = "senang", pose = "diam", size = 48 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return <CharacterAvatar character="laras" mood={mood} pose={pose} size={size} />;
}

/** Penonton tetap sesuai AUDIENCE_NAMES: 0 Tini (koral, keriting),
 *  1 Sinta (ungu), 2 Nadia (hijab lavender), 3 Pak Dedi (topi & kacamata
 *  biru), 4 Raka (hoodie mustard). */
export function PersonAvatar({ variant = 0, mood = "senang", pose = "diam", size = 48 }: {
  variant?: number; mood?: Mood; pose?: Pose; size?: number;
}) {
  const id = AUDIENCE_IDS[((variant % AUDIENCE_IDS.length) + AUDIENCE_IDS.length) % AUDIENCE_IDS.length]!;
  return <CharacterAvatar character={id} mood={mood} pose={pose} size={size} />;
}

/** Raka — teman pemalu tapi berani, hoodie mustard (Space). */
export function RakaAvatar({ mood = "grogi", pose = "diam", size = 48 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return <CharacterAvatar character="raka" mood={mood} pose={pose} size={size} />;
}

/** Sinta — presenter percaya diri ungu (Space). */
export function SintaAvatar({ mood = "bangga", pose = "bicara", size = 48 }: {
  mood?: Mood; pose?: Pose; size?: number;
}) {
  return <CharacterAvatar character="sinta" mood={mood} pose={pose} size={size} />;
}

/** Baris percakapan seperti SpeechBubble Space: avatar di kiri sejajar
 *  gelembung, nama berwarna khas karakter (huruf kapital kecil), gelembung
 *  putih berborder dengan ekor kecil menunjuk avatar. `me` membalik sisi. */
export function SpeechRow({ avatar, name, children, me = false }: {
  avatar: ReactNode; name: string; children: ReactNode; me?: boolean;
}) {
  const baseName = name.split("·")[0]!.trim();
  const def = Object.values(CHARACTERS).find((c) => c.name === baseName);
  const border = "#e5e7eb";
  return (
    <div
      className={me ? "speech-row me" : "speech-row"}
      style={{ display: "flex", gap: 10, alignItems: "flex-start", minWidth: 0, textAlign: "left" }}
    >
      {avatar}
      <div
        className="speech-bubble"
        style={{
          position: "relative",
          flex: 1,
          minWidth: 0,
          background: "#ffffff",
          border: `2px solid ${border}`,
          borderRadius: 16,
          padding: "12px 14px",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 20,
            ...(me
              ? { right: -7, borderTop: `2px solid ${border}`, borderRight: `2px solid ${border}` }
              : { left: -7, borderBottom: `2px solid ${border}`, borderLeft: `2px solid ${border}` }),
            width: 12,
            height: 12,
            transform: "rotate(45deg)",
            background: "#ffffff",
          }}
        />
        <span
          className="speech-name"
          style={{
            display: "block",
            fontSize: 12,
            fontWeight: 900,
            letterSpacing: ".04em",
            textTransform: "uppercase",
            color: def?.color ?? "#46a302",
            marginBottom: 2,
          }}
        >
          {name}
        </span>
        <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.55, overflowWrap: "break-word" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
