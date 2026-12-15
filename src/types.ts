import type {
  AppState,
  ChatItem,
  DraftItem,
  EvaluationItem,
  ProfileState,
  SessionItem,
} from "./api";

export type { AppState, ChatItem, DraftItem, EvaluationItem, SessionItem };
export type Profile = ProfileState;

// Lima menu utama di bawah, semuanya berlabel jelas seperti Duolingo:
// Belajar (peta level), Video, Latihan, Profil, Pengaturan.
// Materi/Rencana/Ngobrol adalah layar pendukung yang dibuka dari tombol
// berlabel di dalam menu Belajar/Latihan, bukan menu tersembunyi.
export type TabId =
  | "main"
  | "materi"
  | "video"
  | "latihan"
  | "rencana"
  | "ngobrol"
  | "saya"
  | "pengaturan";
