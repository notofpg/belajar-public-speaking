// Suara ketuk Bicara: lembut, pendek, menyenangkan — bukan bunyi kasar,
// nyaring, atau berdengung. Semua disintesis WebAudio (tanpa file suara),
// nada hangat di rentang tengah, serangan halus, volume rendah, dan
// melewati filter lowpass supaya tidak ada dengung tajam.
//
// Aturan main:
// - Hanya berbunyi karena ketukan pengguna (tidak pernah autoplay).
// - Pengaturan nyala/mati tersimpan di perangkat (localStorage).
// - Anti bunyi dobel: ketuk cepat berulang di-throttle.
// - Diam saat merekam, supaya suara tombol tidak masuk rekaman.
// - Diam saat tab/aplikasi tidak terlihat.
// - Mode senyap HP: web tidak punya cara resmi membaca saklar senyap.
//   Sebisa mungkin kami hormati dengan tidak memakai getaran, tidak
//   memaksa volume, dan hanya berbunyi dari ketukan pengguna; di iPhone
//   saklar senyap umumnya ikut membisukan suara web seperti ini.

export type SoundKind = "tap" | "choice" | "back" | "correct" | "retry" | "complete";

const SOUND_KEY = "bicara-sound-v1";

let enabled = loadSoundEnabled();
let recording = false;
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let lastPlayedAt = 0;
const lastByKind = new Map<SoundKind, number>();

export function loadSoundEnabled(): boolean {
  try {
    return window.localStorage.getItem(SOUND_KEY) !== "off";
  } catch {
    return true;
  }
}

export function isSoundEnabled(): boolean {
  return enabled;
}

export function setSoundEnabled(on: boolean): void {
  enabled = on;
  try {
    window.localStorage.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {
    // Penyimpanan penuh/diblokir: pilihan tetap berlaku selama sesi ini.
  }
  if (!on && ctx && ctx.state === "running") {
    // Putus suara yang sedang berbunyi begitu dimatikan.
    void ctx.suspend();
  }
}

/** Saat merekam suara/video, semua suara tombol dibisukan. */
export function setRecordingActive(active: boolean): void {
  recording = active;
}

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext
    ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) {
    ctx = new AC();
    // Volume induk rendah: cukup terdengar sebagai "pop" halus,
    // tidak mengagetkan walau volume HP sedang besar.
    master = ctx.createGain();
    master.gain.value = 0.5;
    const softener = ctx.createBiquadFilter();
    softener.type = "lowpass";
    softener.frequency.value = 1600;
    softener.Q.value = 0.4;
    master.connect(softener);
    softener.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

interface Note {
  /** Frekuensi awal (Hz), nada hangat rentang tengah. */
  from: number;
  /** Frekuensi akhir untuk kesan "pop" yang turun lembut. */
  to: number;
  /** Mulai pada detik ke-berapa dari awal bunyi. */
  at: number;
  /** Panjang bunyi (detik), selalu pendek. */
  dur: number;
  /** Puncak volume nada ini (0..1 sebelum volume induk). */
  peak: number;
  type?: OscillatorType;
}

// Setiap jenis bunyi dibedakan secukupnya, tanpa berlebihan:
// - tap: tombol utama, pop hangat satu nada.
// - choice: memilih menu/daftar/opsi, lebih kecil dan ringan.
// - back: kembali/tutup, sedikit lebih rendah dan pelan.
// - correct: jawaban/langkah benar, dua nada naik yang ramah.
// - retry: perlu perbaikan/terkunci, dua nada turun lembut —
//   mengingatkan tanpa menghukum, bukan bunyi "salah" yang kasar.
// - complete: selesai level, tiga nada naik pendek yang merayakan.
const SOUNDS: Record<SoundKind, Note[]> = {
  tap: [{ from: 540, to: 390, at: 0, dur: 0.09, peak: 0.16 }],
  choice: [{ from: 470, to: 410, at: 0, dur: 0.07, peak: 0.1 }],
  back: [{ from: 400, to: 330, at: 0, dur: 0.08, peak: 0.09 }],
  correct: [
    { from: 523, to: 523, at: 0, dur: 0.11, peak: 0.13 },
    { from: 659, to: 659, at: 0.09, dur: 0.16, peak: 0.13 },
  ],
  retry: [
    { from: 349, to: 349, at: 0, dur: 0.12, peak: 0.1, type: "triangle" },
    { from: 294, to: 294, at: 0.11, dur: 0.17, peak: 0.1, type: "triangle" },
  ],
  complete: [
    { from: 523, to: 523, at: 0, dur: 0.13, peak: 0.13 },
    { from: 659, to: 659, at: 0.11, dur: 0.13, peak: 0.13 },
    { from: 784, to: 784, at: 0.22, dur: 0.24, peak: 0.14 },
  ],
};

export function playSound(kind: SoundKind): void {
  if (!enabled || recording) return;
  if (typeof document !== "undefined" && document.hidden) return;

  // Anti bunyi dobel saat ketuk cepat: bunyi yang sama minimal
  // berjarak 120ms, bunyi apa pun minimal berjarak 50ms.
  const now = performance.now();
  if (now - lastPlayedAt < 50) return;
  if (now - (lastByKind.get(kind) ?? 0) < 120) return;
  lastPlayedAt = now;
  lastByKind.set(kind, now);

  const audio = ensureContext();
  if (!audio || !master) return;
  const start = audio.currentTime + 0.001;

  for (const note of SOUNDS[kind]) {
    const osc = audio.createOscillator();
    osc.type = note.type ?? "sine";
    const t0 = start + note.at;
    osc.frequency.setValueAtTime(note.from, t0);
    if (note.to !== note.from) {
      osc.frequency.exponentialRampToValueAtTime(note.to, t0 + note.dur);
    }
    const gain = audio.createGain();
    // Serangan halus (8ms) lalu meluruh lembut: tidak ada "klik" kasar
    // di awal dan tidak ada dengung menggantung di akhir.
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(note.peak, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + note.dur);
    osc.connect(gain);
    gain.connect(master);
    osc.start(t0);
    osc.stop(t0 + note.dur + 0.02);
  }
}

/**
 * Klasifikasi tombol untuk suara ketuk otomatis. Tombol bisa menentukan
 * sendiri lewat atribut data-sound="tap|choice|back|correct|retry|
 * complete|none"; tanpa itu, kelas tombol yang menentukan.
 */
export function soundKindForElement(el: HTMLElement): SoundKind | null {
  const explicit = el.dataset.sound;
  if (explicit === "none") return null;
  if (explicit && explicit in SOUNDS) return explicit as SoundKind;
  if (el.classList.contains("node") && el.classList.contains("locked")) return "retry";
  if (el.classList.contains("big-btn")) return "tap";
  if (el.classList.contains("lesson-x")) return "back";
  if (
    el.classList.contains("ghost-btn") ||
    el.classList.contains("list-item") ||
    el.classList.contains("node") ||
    el.classList.contains("chip") ||
    el.classList.contains("icon-btn") ||
    el.closest(".bottom-nav")
  ) {
    return "choice";
  }
  return null;
}
