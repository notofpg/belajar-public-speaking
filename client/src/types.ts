import type { ApiResponse } from "./api";
import { api } from "./api";

export type AppState = ApiResponse<typeof api, "getState">;
export type SessionItem = AppState["sessions"][number];
export type EvaluationItem = AppState["evaluations"][number];
export type DraftItem = AppState["drafts"][number];
export type Profile = NonNullable<AppState["profile"]>;

export type ChatItem = AppState["chat"][number];

// Lima menu utama di bawah, masing-masing satu tugas jelas:
// Belajar (peta kuliah 8 semester/13 mata kuliah/100 pertemuan),
// Materi (Perpustakaan 88 bacaan lama + video),
// Latihan (sesi rekam), Guru AI (guru pribadi), Profil (progres+pengaturan).
// video/rencana/pengaturan adalah layar pendukung di dalam menu itu.
export type TabId =
  | "main"
  | "materi"
  | "video"
  | "latihan"
  | "rencana"
  | "ngobrol"
  | "saya"
  | "pengaturan";
