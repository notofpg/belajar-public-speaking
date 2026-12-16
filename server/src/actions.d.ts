// Tipe Actions untuk website: sama dengan action server Space, diimplementasikan
// lokal di client/src/api.ts. File UI mengimpor dari sini persis seperti di Muse.
import type { api } from "../../client/src/api";
export declare const Actions: typeof api;
export type Actions = typeof api;
