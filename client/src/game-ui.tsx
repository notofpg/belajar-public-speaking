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
   Semua SVG ringan — tanpa gambar unduhan, aman untuk HP kecil.
   ============================================================ */

export type AvatarMood = "senang" | "semangat" | "berpikir" | "grogi" | "bangga" | "netral";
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
          {/* lengan memegang mikrofon di depan dada, jauh dari wajah */}
          <path d="M88 112 Q100 104 98 92" stroke={def.color} strokeWidth="11" strokeLinecap="round" fill="none" />
          <rect x="93" y="76" width="8" height="20" rx="4" transform="rotate(-12 97 86)" fill="#374151" />
          <circle cx="99" cy="70" r="9" fill="#4b5563" />
          <path d="M92 66 Q99 62 106 66 M91 71 Q99 67 107 71" stroke="#9ca3af" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="97" cy="93" r="6.5" fill={def.skin} />
          <g stroke={def.color} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
            <path d="M108 54 Q113 63 108 72" />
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

function BiboAvatar({ mood, pose }: { mood: AvatarMood; pose: AvatarPose }) {
  // Bibo orisinal Belajar Public Speaking: burung indigo ramping berjambul koral, wajah krem,
  // syal kuning, dan ekor pita panjang — siluet & warna khasnya sendiri.
  const openBeak = pose === "bicara" || pose === "tepuk" || mood === "semangat";
  return (
    <g>
      <circle cx="60" cy="60" r="58" fill="#e3ebff" />
      <ellipse cx="60" cy="111" rx="22" ry="5" fill="rgba(0,0,0,0.12)" />
      {/* ekor pita membulat */}
      <path d="M34 84 Q14 88 10 104 Q24 104 36 94 Z" fill="#2f4bb3" />
      <path d="M36 92 Q20 100 20 112 Q30 106 39 98 Z" fill="#ff6b6b" />
      {/* sayap kiri membulat */}
      {pose === "mendengar" ? (
        <path d="M35 66 Q18 56 22 38 Q36 46 40 60 Z" fill="#2f4bb3" />
      ) : mood === "semangat" || pose === "tepuk" ? (
        <path d="M35 62 Q14 50 16 28 Q32 36 40 54 Z" fill="#2f4bb3" />
      ) : (
        <path d="M33 64 Q16 58 15 42 Q28 47 36 58 Z" fill="#2f4bb3" />
      )}
      {/* badan bulat indigo + perut krem */}
      <ellipse cx="59" cy="71" rx="31" ry="39" fill="#3b5bdb" />
      <ellipse cx="59" cy="87" rx="18" ry="22" fill="#fff4e0" />
      {/* jambul koral tiga helai membulat */}
      <ellipse cx="43" cy="24" rx="7" ry="13" transform="rotate(-24 43 24)" fill="#ff6b6b" />
      <ellipse cx="58" cy="19" rx="7.5" ry="14" transform="rotate(-4 58 19)" fill="#ff8787" />
      <ellipse cx="73" cy="24" rx="7" ry="13" transform="rotate(22 73 24)" fill="#ff6b6b" />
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
          <path d="M84 70 Q96 76 94 88 Q86 86 81 78 Z" fill="#2f4bb3" />
          <rect x="90" y="78" width="6.5" height="18" rx="3.25" transform="rotate(-14 93 87)" fill="#374151" />
          <circle cx="96" cy="72" r="8" fill="#4b5563" />
          <path d="M90 69 Q96 65.5 102 69 M89.5 74 Q96 70.5 102.5 74" stroke="#9ca3af" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {pose === "bicara" && (
            <path d="M104 56 Q109 64 104 72" stroke="#3b5bdb" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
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
      className={`shrink-0 ${className}`}
    >
      {character === "bibo" ? <BiboAvatar mood={mood} pose={pose} /> : <HumanAvatar def={def} mood={mood} pose={pose} />}
    </svg>
  );
}

/**
 * Qori — maskot aplikasi Belajar Bahasa Inggris (rubah oranye imut).
 * Muncul di sini hanya sebagai penanda tombol pindah aplikasi,
 * supaya pengguna mengenali pintu ke aplikasi satunya.
 */
export function QoriAvatar({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      data-avatar="qori"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Qori, maskot Belajar Bahasa Inggris"
      className={`shrink-0 ${className}`}
    >
      <circle cx="60" cy="60" r="58" fill="#ffe8d6" />
      {/* telinga runcing */}
      <path d="M28 44 L22 12 L52 30 Z" fill="#e8730c" />
      <path d="M92 44 L98 12 L68 30 Z" fill="#e8730c" />
      <path d="M31 38 L28 21 L45 31 Z" fill="#5b3a29" />
      <path d="M89 38 L92 21 L75 31 Z" fill="#5b3a29" />
      {/* kepala oranye */}
      <ellipse cx="60" cy="62" rx="36" ry="34" fill="#f58a1f" />
      {/* pipi & moncong krem */}
      <path d="M28 62 Q30 92 60 96 Q90 92 92 62 Q80 78 60 78 Q40 78 28 62 Z" fill="#fff4e0" />
      <circle cx="36" cy="70" r="5" fill="#ffb3a0" opacity="0.85" />
      <circle cx="84" cy="70" r="5" fill="#ffb3a0" opacity="0.85" />
      {/* mata ceria */}
      <path d="M38 56 Q44 50 50 56" stroke="#3a2415" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M70 56 Q76 50 82 56" stroke="#3a2415" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* hidung + mulut */}
      <ellipse cx="60" cy="80" rx="5.5" ry="4" fill="#3a2415" />
      <path d="M60 84 Q60 89 54 89 M60 84 Q60 89 66 89" stroke="#3a2415" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      {/* jambul kecil */}
      <path d="M52 32 Q58 20 66 26 Q60 28 60 34 Q56 28 52 32 Z" fill="#e8730c" />
      {/* syal toska khas Qori */}
      <path d="M34 96 Q60 108 86 96 L84 108 Q60 118 36 108 Z" fill="#0e9594" />
      <path d="M76 104 L84 116 L74 118 L70 108 Z" fill="#0b7a79" />
    </svg>
  );
}


/** Saka — serigala maskot Belajar Psikologi, penanda tombol pindah aplikasi. */
export function SakaAvatar({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <svg data-avatar="saka" width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Saka, maskot Belajar Psikologi" className={`shrink-0 ${className}`}>
      <circle cx="60" cy="60" r="58" fill="#ece6fa" />
      <path d="M28 46 L20 12 L54 28 Z" fill="#6d4bc4" />
      <path d="M92 46 L100 12 L66 28 Z" fill="#6d4bc4" />
      <path d="M31 40 L27 22 L46 31 Z" fill="#c9b8f2" />
      <path d="M89 40 L93 22 L74 31 Z" fill="#c9b8f2" />
      <ellipse cx="60" cy="62" rx="35" ry="34" fill="#9069e0" />
      <path d="M30 64 Q34 94 60 97 Q86 94 90 64 Q78 79 60 79 Q42 79 30 64 Z" fill="#f3f0fc" />
      <circle cx="37" cy="72" r="5" fill="#ffb3a0" opacity="0.85" />
      <circle cx="83" cy="72" r="5" fill="#ffb3a0" opacity="0.85" />
      <circle cx="46" cy="56" r="3.8" fill="#2b2145" />
      <circle cx="74" cy="56" r="3.8" fill="#2b2145" />
      <g stroke="#4a2f8f" strokeWidth="3" fill="none">
        <circle cx="46" cy="56" r="11" /><circle cx="74" cy="56" r="11" />
        <path d="M57 54 Q60 52 63 54" />
      </g>
      <ellipse cx="60" cy="82" rx="6" ry="4.5" fill="#2b2145" />
      <path d="M60 87 Q60 92 54 92 M60 87 Q60 92 66 92" stroke="#2b2145" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M34 100 Q60 112 86 100 L88 120 L32 120 Z" fill="#6d4bc4" />
    </svg>
  );
}

/** Bibo maskot utama — pembungkus CharacterAvatar agar pemakaian lama tetap jalan. */
export function Mascot({
  size = 96,
  mood = "senang",
  pose = "diam",
  className = "",
}: {
  size?: number;
  mood?: AvatarMood;
  pose?: AvatarPose;
  className?: string;
}) {
  return <CharacterAvatar character="bibo" mood={mood} pose={pose} size={size} className={`mascot-bob ${className}`} />;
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
