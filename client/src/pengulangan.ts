// Pengulangan terjadwal yang tidak menekan: hanya yang sudah jatuh
// tempo yang muncul, dibatasi kecil, tidak muncul sebelum waktunya,
// dan hilang sendiri setelah buktinya membaik (kuis jadi benar,
// tes tunda sudah direkam). Lewati/tunda selalu boleh.

export interface HariPengulangan {
  day: number;
  done: boolean;
  /** Bentuk Space: "benar" | "salah" | "dilewati" | "belum". */
  quizStatus?: string;
  /** Bentuk website: bukti.quiz "correct" | "wrong" | "skipped". */
  bukti?: { quiz?: string | null } | null;
  done_at: string | null;
}

function statusKuis(d: HariPengulangan): string {
  if (d.quizStatus) return d.quizStatus;
  const q = d.bukti?.quiz;
  return q === "correct" ? "benar" : q === "wrong" ? "salah" : q === "skipped" ? "dilewati" : "belum";
}

export interface ItemPengulangan {
  id: string;
  judul: string;
  desc: string;
  /** Pertemuan yang diulang, bila ada. */
  day?: number;
  /** Topik rekaman Latihan, bila item tes tunda. */
  topic?: string;
  targetSeconds?: number;
}

const HARI_MS = 24 * 60 * 60 * 1000;

/**
 * Antrean jatuh tempo:
 * - Kuis salah/dilewati pada pertemuan selesai >= 3 hari lalu
 *   (tes tunda 3–7 hari: ingatan diuji sesudah jeda, bukan hafalan
 *   sesaat). Hilang begitu kuisnya benar pada pengulangan.
 * - Tes tunda irisan: pertemuan 9 selesai >= 3 hari lalu dan belum
 *   ada rekaman tes tunda. Hilang sesudah direkam.
 * Maksimal 3 item, yang paling lama menunggu duluan.
 */
export function antreanPengulangan(
  days: HariPengulangan[],
  sessionTopics: string[],
  now: Date = new Date(),
): ItemPengulangan[] {
  const items: (ItemPengulangan & { sejak: number })[] = [];
  for (const d of days) {
    if (!d.done || !d.done_at) continue;
    const status = statusKuis(d);
    if (status !== "salah" && status !== "dilewati") continue;
    const sejak = new Date(d.done_at).getTime();
    if (Number.isNaN(sejak) || now.getTime() - sejak < 3 * HARI_MS) continue;
    items.push({
      id: `kuis-${d.day}`,
      judul: `Ulangi Pertemuan ${d.day} sebentar`,
      desc:
        status === "salah"
          ? "Kuisnya kemarin belum tepat. Ulangi tanpa melihat contoh dulu — ini tes ingatan yang baik, bukan hukuman."
          : "Kuisnya kemarin kamu lewati. Sekarang coba jawab dari ingatan, pelan-pelan saja.",
      day: d.day,
      sejak,
    });
  }
  const p9 = days.find((d) => d.day === 9);
  const tesTundaSudah = sessionTopics.some((t) => t.toLowerCase().startsWith("tes tunda"));
  if (p9?.done && p9.done_at && !tesTundaSudah) {
    const sejak = new Date(p9.done_at).getTime();
    if (!Number.isNaN(sejak) && now.getTime() - sejak >= 3 * HARI_MS) {
      items.push({
        id: "tes-tunda-irisan",
        judul: "Tes tunda irisan (skenario baru)",
        desc: "Transaksi skenario berbeda tanpa melihat contoh, rekam suara 45–60 detik di menu Latihan. Boleh ditunda, tidak ada hukuman.",
        topic: "Tes tunda irisan: transaksi skenario baru",
        targetSeconds: 60,
        sejak,
      });
    }
  }
  return items
    .sort((a, b) => a.sejak - b.sejak)
    .slice(0, 3)
    .map(({ sejak: _sejak, ...item }) => item);
}

/** Cek cepat untuk Beranda: ada yang jatuh tempo? (tanpa memuat kartu) */
export function adaPengulanganJatuhTempo(days: HariPengulangan[], now: Date = new Date()): boolean {
  return days.some((d) => {
    if (!d.done || !d.done_at) return false;
    const sejak = new Date(d.done_at).getTime();
    if (Number.isNaN(sejak) || now.getTime() - sejak < 3 * HARI_MS) return false;
    return status === "salah" || d.quizStatus === "dilewati" || d.day === 9;
  });
}
