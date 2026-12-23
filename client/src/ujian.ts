// Ujian tiap ganti semester — pola yang sama dengan Ujian Tahap di
// Belajar Bahasa Inggris (r51) yang dinilai bagus pengguna:
// node ujian di peta sesudah pertemuan terakhir semester itu,
// lulus (skor 70+) membuka semester berikutnya, belum lulus dapat
// ulasan terarah dan boleh coba lagi tanpa hukuman apa pun.
//
// Progres lama aman: siapa yang sudah terlanjur belajar di semester
// berikutnya sebelum ujian ini ada TIDAK ditagih mundur — ujian
// semester sebelumnya dianggap lulus. Yang selesai tetap terbuka
// untuk pengulangan; yang belum gilirannya terkunci di atas peta.
//
// Soal ujian = soal skenario mata kuliah semester itu (pendalaman.ts),
// situasi nyata yang tekniknya sudah diajarkan di pertemuan — bukan
// materi baru yang belum diajarkan. Tanpa suara, seperti kuis biasa.
import { MATA_KULIAH, SEMESTER_JUDUL, type MataKuliah } from "./kuliah";
import { kuisSkenario } from "./pendalaman";
import type { AppState } from "./types";

export const SKOR_LULUS = 70;

export interface SemesterInfo {
  semester: number;
  judul: string;
  from: number;
  to: number;
  mataKuliah: MataKuliah[];
}

export const SEMESTERS: SemesterInfo[] = [1, 2, 3, 4, 5, 6, 7, 8].map((semester) => {
  const mataKuliah = MATA_KULIAH.filter((c) => c.semester === semester);
  return {
    semester,
    judul: SEMESTER_JUDUL[semester] ?? "",
    from: mataKuliah[0]!.from,
    to: mataKuliah[mataKuliah.length - 1]!.to,
    mataKuliah,
  };
});

export function semesterInfo(semester: number): SemesterInfo {
  return SEMESTERS.find((s) => s.semester === semester) ?? SEMESTERS[0]!;
}

export function semesterOfDay(day: number): number {
  return SEMESTERS.find((s) => day >= s.from && day <= s.to)?.semester ?? 8;
}

export interface SoalUjian {
  q: string;
  options: string[];
  correct: number;
  why: string;
  mkKode: string;
  mkTitle: string;
}

/** Soal ujian satu semester: 4 skenario tiap mata kuliahnya. */
export function soalUjian(semester: number): SoalUjian[] {
  const info = semesterInfo(semester);
  const soal: SoalUjian[] = [];
  for (const mk of info.mataKuliah) {
    for (let i = 0; i < 4; i++) {
      const s = kuisSkenario(mk.id, mk.from + i, mk.from);
      soal.push({ ...s, mkKode: mk.kode, mkTitle: mk.title });
    }
  }
  return soal;
}

type Progres = Pick<AppState, "days" | "exams">;

function doneSet(state: Progres): Set<number> {
  return new Set(state.days.filter((d) => d.done).map((d) => d.day));
}

/** Skor terbaik ujian semester ini (0 bila belum pernah). */
export function skorUjian(state: Progres, semester: number): number {
  return state.exams[String(semester)] ?? 0;
}

export function semesterSelesai(state: Progres, semester: number): boolean {
  const info = semesterInfo(semester);
  const done = doneSet(state);
  for (let d = info.from; d <= info.to; d++) if (!done.has(d)) return false;
  return true;
}

/**
 * Lulus ujian semester ini — termasuk jalan aman progres lama:
 * sudah ada pertemuan selesai di semester sesudahnya (atau wisuda
 * 100/100 untuk semester 8) berarti tidak ditagih mundur.
 */
export function ujianLulus(state: Progres, semester: number): boolean {
  if (skorUjian(state, semester) >= SKOR_LULUS) return true;
  const info = semesterInfo(semester);
  const done = doneSet(state);
  if (semester === 8) return done.has(100);
  for (const d of done) if (d > info.to) return true;
  return false;
}

export type LangkahBerikutnya =
  | { kind: "pertemuan"; day: number }
  | { kind: "ujian"; semester: number }
  | { kind: "wisuda" };

/**
 * Satu pintu: langkah berikutnya yang sama untuk tombol utama,
 * node "Kamu di sini" di peta, dan tombol melayang. Urut persis
 * pendakian peta: pertemuan semester ini, lalu ujiannya, baru
 * semester berikutnya.
 */
export function langkahBerikutnya(state: Progres): LangkahBerikutnya {
  const done = doneSet(state);
  for (const info of SEMESTERS) {
    for (let d = info.from; d <= info.to; d++) {
      if (!done.has(d)) return { kind: "pertemuan", day: d };
    }
    if (!ujianLulus(state, info.semester)) return { kind: "ujian", semester: info.semester };
  }
  return { kind: "wisuda" };
}

/** Pertemuan terbuka bila sudah selesai (pengulangan), gilirannya,
 *  atau semua sebelumnya selesai dan gerbang ujiannya lulus. */
export function pertemuanTerbuka(state: Progres, day: number): boolean {
  const done = doneSet(state);
  if (done.has(day)) return true;
  for (let d = 1; d < day; d++) if (!done.has(d)) return false;
  const sem = semesterOfDay(day);
  if (sem > 1 && day === semesterInfo(sem).from && !ujianLulus(state, sem - 1)) return false;
  return true;
}

/** Node ujian terbuka bila semesternya selesai, atau sudah lulus
 *  (boleh diulang untuk menaikkan skor, tanpa hukuman). */
export function ujianTerbuka(state: Progres, semester: number): boolean {
  return semesterSelesai(state, semester) || ujianLulus(state, semester);
}
