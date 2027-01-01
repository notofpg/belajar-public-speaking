// Riwayat menu Latihan: metadata sesi + rekaman di IndexedDB sendiri
// (db "belajar-public-speaking-latihan"), terpisah dari localStorage
// progres dan db media lama. Rekaman privat: hanya di perangkat ini,
// tidak dikirim ke mana pun kecuali pengguna sendiri meminta
// penilaian AI dari transkripnya.
//
// Sesi lama (di localStorage store + db media lama) dimigrasikan
// sebagai SALINAN ke sini oleh api.ts; aslinya tidak dihapus, jadi
// migrasi yang gagal di tengah tidak menghilangkan apa pun.

export interface LatihanRow {
  id: number;
  topic: string;
  mode: string;
  seconds: number;
  targetSeconds: number;
  words: number;
  fillers: number;
  anxietyBefore: number;
  anxietyAfter: number;
  ratingVoice: number;
  ratingTempo: number;
  ratingConfidence: number;
  strength: string;
  improvement: string;
  transcript: string;
  hasMedia: boolean;
  mediaMime: string | null;
  created_at: string;
  /** Anak tangga pendengar saat latihan ini. */
  listenerRung?: string;
  /** Mode bantuan bicara: naskah penuh, kata kunci, atau bebas. */
  scriptMode?: "naskah" | "kata-kunci" | "bebas";
  /** Rubrik sederhana 0-2 per kriteria (penilaian diri/manusia). */
  rubric?: Record<string, number> | null;
  /** Satu hal fokus perbaikan dari percobaan ini. */
  oneFocus?: string;
  /** Ditandai pengguna sebagai percobaan terbaiknya untuk topik ini. */
  best?: boolean;
}

const DB_NAME = "belajar-public-speaking-latihan";

function idb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("sessions")) db.createObjectStore("sessions", { keyPath: "id" });
      if (!db.objectStoreNames.contains("media")) db.createObjectStore("media");
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("IndexedDB Latihan terblokir tab lain."));
  });
}

function txDone(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export async function latihanAllSessions(): Promise<LatihanRow[]> {
  const db = await idb();
  return new Promise((resolve) => {
    const req = db.transaction("sessions").objectStore("sessions").getAll();
    req.onsuccess = () => resolve((req.result as LatihanRow[]) ?? []);
    req.onerror = () => resolve([]);
  });
}

/** Tulis/timpa satu sesi (+ rekamannya bila ada) dalam satu transaksi. */
export async function latihanPutSession(row: LatihanRow, blob?: Blob | null): Promise<void> {
  const db = await idb();
  const tx = db.transaction(["sessions", "media"], "readwrite");
  tx.objectStore("sessions").put(row);
  if (blob) tx.objectStore("media").put(blob, row.id);
  await txDone(tx);
}

/** Salin sesi lama yang belum ada di sini; yang sudah ada tidak disentuh. */
export async function latihanMigrateMissing(
  rows: LatihanRow[],
  mediaOf: (id: number) => Promise<Blob | null>,
): Promise<void> {
  if (rows.length === 0) return;
  const existing = new Set((await latihanAllSessions()).map((r) => r.id));
  for (const row of rows) {
    if (existing.has(row.id)) continue;
    const blob = row.hasMedia ? await mediaOf(row.id).catch(() => null) : null;
    // Rekaman lama tidak ketemu: salinan tetap disimpan, tapi
    // hasMedia diluruskan supaya tidak mengklaim bukti bersuara.
    await latihanPutSession(blob ? row : { ...row, hasMedia: false, mediaMime: null }, blob);
  }
}

export async function latihanGetMedia(id: number): Promise<Blob | null> {
  try {
    const db = await idb();
    return await new Promise((resolve) => {
      const req = db.transaction("media").objectStore("media").get(id);
      req.onsuccess = () => resolve((req.result as Blob) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

/** Hapus riwayat + rekamannya. */
export async function latihanDeleteSession(id: number): Promise<void> {
  const db = await idb();
  const tx = db.transaction(["sessions", "media"], "readwrite");
  tx.objectStore("sessions").delete(id);
  tx.objectStore("media").delete(id);
  await txDone(tx);
}

export async function latihanClearAll(): Promise<void> {
  const db = await idb();
  const tx = db.transaction(["sessions", "media"], "readwrite");
  tx.objectStore("sessions").clear();
  tx.objectStore("media").clear();
  await txDone(tx);
}
