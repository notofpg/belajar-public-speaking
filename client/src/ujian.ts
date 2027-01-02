// Ujian tiap ganti semester — ujian CAMPURAN, bukan kuis saja:
// kuis transfer situasi baru + performa bicara terbukti (rekaman di
// menu Latihan) + refleksi tertulis. Klaim "lulus" hanya bila
// ketiganya ada; tanpa bukti bicara statusnya "belum dinilai",
// bukan lulus. Belajar tidak dikunci: kuis 70+ saja sudah membuka
// semester berikutnya, performa/refleksi boleh menyusul kapan siap
// dan boleh diulang tanpa batas (percobaan terbaik yang dibaca).
// Ketik bukan bukti bicara; rekaman privat di perangkat; AI bukan
// hakim tunggal — rubrik + bukti + ketidakpastian ditampilkan.
//
// Progres lama aman: siapa yang sudah terlanjur belajar di semester
// berikutnya sebelum ujian ini ada TIDAK ditagih mundur — ujian
// semester sebelumnya dianggap lulus. Yang selesai tetap terbuka
// untuk pengulangan; yang belum gilirannya terkunci di atas peta.
//
// Soal ujian = bank transfer situasi BARU (soal-transfer.ts, dimuat
// malas bersama layar ujian), bukan soal kuis pelajaran yang sama.
// Tekniknya sudah diajarkan di pertemuan; situasinya baru.
import { MATA_KULIAH, SEMESTER_JUDUL, type MataKuliah } from "./kuliah.ts";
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

type Progres = Pick<AppState, "days" | "exams">;

function doneSet(state: Progres): Set<number> {
  return new Set(state.days.filter((d) => d.done).map((d) => d.day));
}


/* ---------- Ujian campuran: kuis + performa + refleksi ---------- */

/** Prompt performa per semester, situasi BARU, pendengar sesuai tangga. */
export const PERFORMA_UJIAN: Record<number, { prompt: string; detik: number }> = {
  1: { prompt: "Ceritakan satu kejadian kecil hari ini seolah ke orang amanmu, lalu tanya satu pertanyaan terbuka untuknya. Situasinya baru, bukan harimu yang biasa.", detik: 60 },
  2: { prompt: "Simulasi dua situasi: beli barang lain di penjual dikenal (harga berubah di tengah), lalu tanya arah ke orang asing dan ulangi intinya.", detik: 90 },
  3: { prompt: "Telepon resmi simulasi: buat janji temu dengan dua pilihan waktu, lalu konfirmasi ulang hasilnya.", detik: 90 },
  4: { prompt: "Presentasi singkat kesimpulan dulu: satu usul, tiga alasan, satu ajakan. Tepat waktu.", detik: 180 },
  5: { prompt: "Simulasi wawancara + negosiasi kecil: perkenalan 1 menit, satu cerita STAR, lalu jawab keberatan harga dengan tenang.", detik: 180 },
  6: { prompt: "Jualan utuh simulasi: gali kebutuhan, fitur jadi manfaat, jawab “mahal”, closing dua pilihan lalu diam.", detik: 240 },
  7: { prompt: "Walkaround + kualifikasi simulasi: temukan motif beli dominan, ajak test drive, jelaskan dua pilihan kredit dengan transparan.", detik: 240 },
  8: { prompt: "Keynote singkat satu gagasan besar + jawab satu pertanyaan sulit dengan dengar–ulangi–jawab singkat.", detik: 300 },
};

export function topikPerformaUjian(semester: number): string {
  return `Ujian Semester ${semester} performa: situasi baru`;
}

export const REFLEKSI_UJIAN_MIN = 40;

export function kunciRefleksiUjian(semester: number): string {
  return `bicara-ujian-refleksi-${semester}`;
}

export function bacaRefleksiUjian(semester: number): string {
  try {
    return window.localStorage.getItem(kunciRefleksiUjian(semester)) ?? "";
  } catch {
    return "";
  }
}

export interface SesiPerforma {
  topic: string;
  seconds: number;
  mode?: string;
  recorded?: boolean;
  /** Website: rekaman terbukti tersimpan. */
  hasMedia?: boolean;
}

export interface StatusUjian {
  skor: number;
  /** Kuis transfer >= 70. Ini saja membuka belajar berikutnya. */
  kuisLulus: boolean;
  /** Ada rekaman performa terbukti (>=30 detik, bukan ketikan). */
  performa: boolean;
  performaJumlah: number;
  /** Durasi percobaan performa terbaik (terpanjang). */
  performaDetikTerbaik: number;
  /** Refleksi tertulis cukup (>= 40 huruf). */
  refleksi: boolean;
  /** Klaim lulus penuh: kuis + performa + refleksi. */
  lulus: boolean;
  label: string;
  kurang: string[];
}

export function statusUjian(
  state: { exams: Record<string, number>; activity: { sessions: SesiPerforma[] } },
  semester: number,
  refleksiOverride?: string,
): StatusUjian {
  const skor = state.exams[String(semester)] ?? 0;
  const kuisLulus = skor >= SKOR_LULUS;
  const prefix = `Ujian Semester ${semester} performa`;
  const performaSesi = state.activity.sessions.filter(
    (x) =>
      (x.recorded ?? x.hasMedia ?? false) &&
      x.mode !== "tanpa-rekam" &&
      x.seconds >= 30 &&
      x.topic.startsWith(prefix),
  );
  const performa = performaSesi.length > 0;
  const refleksiTeks = refleksiOverride ?? bacaRefleksiUjian(semester);
  const refleksi = refleksiTeks.trim().length >= REFLEKSI_UJIAN_MIN;
  const lulus = kuisLulus && performa && refleksi;
  const kurang: string[] = [];
  if (!kuisLulus) kurang.push(`kuis transfer skor ${SKOR_LULUS}+ (sekarang ${skor})`);
  if (!performa) kurang.push("performa bicara terekam di menu Latihan");
  if (!refleksi) kurang.push("refleksi tertulis singkat");
  return {
    skor,
    kuisLulus,
    performa,
    performaJumlah: performaSesi.length,
    performaDetikTerbaik: performaSesi.reduce((a, x) => Math.max(a, x.seconds), 0),
    refleksi,
    lulus,
    label: lulus
      ? `Lulus · skor ${skor}`
      : kuisLulus
        ? "Kuis lulus · belum dinilai penuh"
        : skor > 0
          ? `Skor kuis ${skor} · belum lulus`
          : "Belum diuji",
    kurang,
  };
}

/** Klaim lulus ujian semester ini (kuis + performa + refleksi). */
export function ujianLulusPenuh(
  state: { exams: Record<string, number>; activity: { sessions: SesiPerforma[] } },
  semester: number,
): boolean {
  return statusUjian(state, semester).lulus;
}

/** Skor terbaik kuis ujian semester ini (0 bila belum pernah). */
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
 * Belajar berikutnya terbuka — kuis 70+ saja cukup, performa dan
 * refleksi boleh menyusul (klaim lulusnya yang menunggu, lihat
 * statusUjian). Termasuk jalan aman progres lama: sudah ada
 * pertemuan selesai di semester sesudahnya berarti tidak ditagih
 * mundur untuk akses belajar.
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
