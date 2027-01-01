// Penyimpanan lokal kecil di perangkat pengguna: tulisan tugas
// akademik/portofolio, tanda latihan mendengar selesai, dan tunda
// antrean pengulangan. Jujur: data ini hidup di browser perangkat
// ini dan bisa hilang bila data browser dihapus — unduh cadangan
// JSON di Pengaturan untuk menyimpannya.

const TUGAS_KEY = "bicara-tugas-akademik-v1";
const MENDENGAR_KEY = "bicara-mendengar-v1";
const TUNDA_KEY = "bicara-pengulangan-tunda-v1";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* penyimpanan penuh/ditolak: tulisan tetap di layar pengguna */
  }
}

export interface TugasTersimpan {
  teks: string;
  updatedAt: string;
}

export function bacaTugasAkademik(): Record<string, TugasTersimpan> {
  return readJson<Record<string, TugasTersimpan>>(TUGAS_KEY, {});
}

export function simpanTugasAkademik(id: string, teks: string): Record<string, TugasTersimpan> {
  const all = bacaTugasAkademik();
  if (teks.trim()) all[id] = { teks, updatedAt: new Date().toISOString() };
  else delete all[id];
  writeJson(TUGAS_KEY, all);
  return all;
}

/** Status portofolio untuk klaim Wisuda: dari tulisan yang benar-benar ada. */
export function statusPortofolio(): { artefak: number; proyekAkhir: boolean } {
  const all = bacaTugasAkademik();
  const cukup = (id: string, min: number) => (all[id]?.teks ?? "").trim().length >= min;
  const artefak = ["menulis", "analisis-kasus", "riset-dasar", "portofolio"].filter((id) => cukup(id, 200)).length;
  return { artefak, proyekAkhir: cukup("proyek-akhir", 250) };
}

export function tandaiMendengar(day: number, benar: boolean) {
  const all = readJson<Record<string, { benar: boolean; at: string }>>(MENDENGAR_KEY, {});
  const prev = all[String(day)];
  all[String(day)] = { benar: benar || (prev?.benar ?? false), at: new Date().toISOString() };
  writeJson(MENDENGAR_KEY, all);
}

export function bacaMendengar(): Record<string, { benar: boolean; at: string }> {
  return readJson(MENDENGAR_KEY, {});
}

/** Tunda satu item pengulangan sampai tanggal tertentu (tidak menekan). */
export function tundaPengulangan(id: string, hari: number) {
  const all = readJson<Record<string, string>>(TUNDA_KEY, {});
  const d = new Date();
  d.setDate(d.getDate() + hari);
  all[id] = d.toISOString();
  writeJson(TUNDA_KEY, all);
}

export function pengulanganDitunda(id: string): boolean {
  const all = readJson<Record<string, string>>(TUNDA_KEY, {});
  const until = all[id];
  return !!until && new Date(until).getTime() > Date.now();
}
