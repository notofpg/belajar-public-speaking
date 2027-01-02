// Sound design Belajar Public Speaking — suara ketuk tombol yang lembut & profesional.
//
// Prinsipnya:
// - Bunyi pendek (55–450 ms), nada rendah-menengah, gelombang sinus
//   (bukan gelombang kotak/gigi gergaji yang kasar & berdengung),
//   dilewatkan lowpass filter supaya tidak nyaring menusuk telinga.
// - Volume kecil (puncak gain 0,026–0,06) + kompresor: terasa sebagai
//   "pop" halus, tidak mengagetkan, tidak pernah clipping.
// - Dibedakan seperlunya saja:
//     tap      ketuk biasa (tombol sekunder, tautan, ikon)
//     primary  tombol utama hijau/kuning (pop lebih hangat & penuh)
//     select   memilih pilihan / pindah menu (tick sangat kecil)
//     correct  benar / berhasil ditandai selesai (dua nada naik lembut)
//     retry    perlu perbaikan / gagal, coba lagi (dua nada turun
//              lembut — bukan buzzer hukuman)
//     complete selesai level (tiga nada naik pelan, sekali saja)
// - Anti dobel: ketuk sangat cepat digabung (jeda minimum antar bunyi),
//   bunyi prioritas tinggi (selesai level) mengunci bunyi lain sesaat,
//   dan satu ketukan hanya menghasilkan satu bunyi (pointerdown yang
//   dibatalkan bila jari bergerak untuk scroll).
// - Bawaan MATI: suara hanya menyala bila pengguna sendiri pernah
//   menyalakannya (pilihan lama "1" dihormati, "0" tetap mati, belum
//   pernah memilih = mati). Saklarnya jelas di Pengaturan → Suara
//   dan ikon speaker di atas layar.
// - Hormati mode senyap sebisa mungkin: memakai Web Audio (bukan elemen
//   <audio> yang bisa menembus mode senyap di sebagian HP), tidak pernah
//   bunyi sendiri tanpa ketukan pengguna, konteks audio ditidurkan saat
//   aplikasi tidak terlihat, dan bunyi yang terlambat bangun dibuang
//   (tidak muncul tiba-tiba). Pengguna juga bisa mematikan total lewat
//   tombol speaker di atas / Pengaturan → Suara.
// - Tombol rekam diberi data-sound="none" supaya bunyi tidak masuk
//   ke rekaman latihan.

export type SoundKind = "tap" | "primary" | "select" | "correct" | "retry" | "complete";

const STORAGE_KEY = "bicara-sound-enabled";

/* ---------- Pengaturan on/off (tersimpan di perangkat ini) ---------- */

let enabledCache: boolean | null = null;
const listeners = new Set<() => void>();

export function isSoundEnabled(): boolean {
  if (enabledCache !== null) return enabledCache;
  try {
    // Bawaan mati; hanya pilihan eksplisit pengguna ("1") yang menyalakan.
    enabledCache = window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    enabledCache = false;
  }
  return enabledCache;
}

export function setSoundEnabled(enabled: boolean): void {
  enabledCache = enabled;
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
  } catch {
    /* abaikan — pilihan tetap berlaku selama sesi ini */
  }
  if (!enabled) stopActiveSounds();
  listeners.forEach((cb) => cb());
}

export function subscribeSoundEnabled(cb: () => void): () => void {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      enabledCache = e.newValue === "1";
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/* ---------- Resep bunyi ---------- */

interface Note {
  /** Jeda dari awal bunyi (detik). */
  delay: number;
  /** Nada awal → akhir (Hz); meluncur turun = kesan "pop". */
  from: number;
  to: number;
  /** Durasi nada (detik). */
  dur: number;
  /** Volume puncak nada ini (0–1, sengaja kecil). */
  gain: number;
  type?: OscillatorType;
}

const SOUNDS: Record<SoundKind, Note[]> = {
  // Pop kecil satu nada: 470→330 Hz, 75 ms.
  tap: [{ delay: 0, from: 470, to: 330, dur: 0.075, gain: 0.04 }],
  // Pop utama: sedikit lebih tinggi, lebih panjang, ditambah nada
  // bawah segitiga yang sangat pelan supaya terasa hangat & penuh.
  primary: [
    { delay: 0, from: 540, to: 380, dur: 0.1, gain: 0.055 },
    { delay: 0, from: 270, to: 235, dur: 0.09, gain: 0.016, type: "triangle" },
  ],
  // Tick pilihan: paling kecil & pendek, nyaris hanya terasa.
  select: [{ delay: 0, from: 680, to: 590, dur: 0.055, gain: 0.026 }],
  // Benar: C5 → E5 naik lembut.
  correct: [
    { delay: 0, from: 523, to: 523, dur: 0.12, gain: 0.042 },
    { delay: 0.085, from: 659, to: 659, dur: 0.18, gain: 0.048 },
  ],
  // Perlu perbaikan: G4 → E4 turun pelan, ramah, bukan hukuman.
  retry: [
    { delay: 0, from: 392, to: 370, dur: 0.12, gain: 0.038 },
    { delay: 0.11, from: 330, to: 311, dur: 0.18, gain: 0.04 },
  ],
  // Selesai level: C5 → E5 → G5, tiga nada pelan + fondasi bawah.
  complete: [
    { delay: 0, from: 262, to: 262, dur: 0.3, gain: 0.018, type: "triangle" },
    { delay: 0, from: 523, to: 523, dur: 0.16, gain: 0.046 },
    { delay: 0.09, from: 659, to: 659, dur: 0.16, gain: 0.048 },
    { delay: 0.18, from: 784, to: 784, dur: 0.3, gain: 0.052 },
  ],
};

const PRIORITY: Record<SoundKind, number> = {
  select: 1,
  tap: 1,
  primary: 2,
  retry: 3,
  correct: 3,
  complete: 4,
};

/* ---------- Mesin audio ---------- */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let lastPlayedAt = 0;
let lastKind: SoundKind | null = null;
const activeGains = new Set<GainNode>();

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -24;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.12;
    compressor.connect(ctx.destination);
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(compressor);
    // Aplikasi disembunyikan → tidurkan audio (hormati mode senyap/latar).
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) void ctx?.suspend().catch(() => undefined);
    });
  } catch {
    ctx = null;
    master = null;
  }
  return ctx;
}

function stopActiveSounds(): void {
  if (!ctx) return;
  const now = ctx.currentTime;
  activeGains.forEach((g) => {
    try {
      g.gain.cancelScheduledValues(now);
      g.gain.setTargetAtTime(0.0001, now, 0.012);
    } catch {
      /* abaikan */
    }
  });
  activeGains.clear();
}

function schedule(kind: SoundKind): void {
  const audio = ctx;
  if (!audio || !master || audio.state !== "running") return;
  const start = audio.currentTime + 0.005;

  // Lowpass bersama: memotong desis/nyaring di atas ±1,9 kHz.
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1900;
  filter.Q.value = 0.4;
  filter.connect(master);

  for (const note of SOUNDS[kind]) {
    const t0 = start + note.delay;
    const osc = audio.createOscillator();
    osc.type = note.type ?? "sine";
    osc.frequency.setValueAtTime(note.from, t0);
    if (note.to !== note.from) {
      osc.frequency.exponentialRampToValueAtTime(note.to, t0 + note.dur);
    }
    const gain = audio.createGain();
    // Serangan 6 ms (tidak "klik" kasar), lalu meluruh eksponensial.
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(note.gain, t0 + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + note.dur);
    osc.connect(gain);
    gain.connect(filter);
    activeGains.add(gain);
    osc.onended = () => {
      activeGains.delete(gain);
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(t0);
    osc.stop(t0 + note.dur + 0.02);
  }
}

/**
 * Mainkan satu bunyi umpan balik. Aman dipanggil kapan saja:
 * diam bila suara dimatikan, perangkat tidak mendukung, atau
 * bunyi sebelumnya baru saja berbunyi (anti dobel saat ketuk cepat).
 */
export function playSound(kind: SoundKind): void {
  if (!isSoundEnabled()) return;
  const now = performance.now();
  const gap = now - lastPlayedAt;
  // Selesai level mengunci bunyi lain sesaat supaya tidak bertumpuk.
  if (lastKind === "complete" && gap < 650) return;
  // Bunyi yang sama tidak diulang dalam 350 ms (mis. dua perayaan).
  if ((kind === "correct" || kind === "retry" || kind === "complete") && lastKind === kind && gap < 350) return;
  // Ketuk sangat cepat digabung: jeda minimum 120 ms antar bunyi
  // biasa, kecuali bunyi yang lebih penting boleh menyela.
  if (gap < 120 && lastKind !== null && PRIORITY[kind] <= PRIORITY[lastKind]) return;

  lastPlayedAt = now;
  lastKind = kind;

  const audio = ensureContext();
  if (!audio) return;
  if (audio.state === "running") {
    schedule(kind);
    return;
  }
  // Konteks tidur (kebijakan autoplay / mode senyap / habis dari latar):
  // bangunkan karena ini hasil ketukan pengguna. Bila bangunnya terlambat,
  // bunyi dibuang — tidak boleh muncul tiba-tiba belakangan.
  const requestedAt = now;
  void audio
    .resume()
    .then(() => {
      if (performance.now() - requestedAt <= 180 && isSoundEnabled()) schedule(kind);
    })
    .catch(() => undefined);
}

/* ---------- Bunyi otomatis untuk semua tombol ---------- */

function classify(el: Element): SoundKind | null {
  if ((el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true") return null;
  const explicit = el.getAttribute("data-sound");
  if (explicit === "none") return null;
  if (
    explicit === "tap" ||
    explicit === "primary" ||
    explicit === "select" ||
    explicit === "correct" ||
    explicit === "retry" ||
    explicit === "complete"
  ) {
    return explicit;
  }
  // Label daftar cek: bunyi mengikuti kotak centangnya.
  if (el.tagName === "LABEL") {
    const input = el.querySelector<HTMLInputElement>('input[type="checkbox"], input[type="radio"]');
    if (!input) return null;
    const inputSound = input.getAttribute("data-sound");
    if (inputSound === "correct" || inputSound === "select" || inputSound === "none") {
      return inputSound === "none" ? null : inputSound;
    }
    return "select";
  }
  const role = el.getAttribute("role");
  if (el.hasAttribute("aria-pressed") || role === "radio" || role === "switch" || role === "tab" || role === "option") {
    return "select";
  }
  if (el.closest("nav")) return "select";
  const cls = typeof el.className === "string" ? el.className : "";
  if (
    cls.includes("btn-3d") &&
    (cls.includes("bg-[var(--accent)]") ||
      cls.includes("bg-[#ffc800]") ||
      cls.includes("bg-[var(--record)]") ||
      cls.includes("bg-[#1cb0f6]"))
  ) {
    return "primary";
  }
  return "tap";
}

const TAP_SELECTOR =
  'button, a[href], [role="button"], [role="radio"], [role="switch"], summary, label, input[type="checkbox"], input[type="radio"]';

/**
 * Pasang bunyi ketuk untuk seluruh aplikasi (sekali di App).
 * Bunyi dimainkan saat jari menekan (terasa responsif), tetapi
 * dibatalkan bila jari bergerak jauh / layar digeser — jadi
 * menggeser peta gunung tidak ikut berbunyi. Ketukan yang sangat
 * singkat tetap berbunyi tepat saat jari diangkat, satu kali saja.
 */
export function installButtonSounds(): () => void {
  let pending: {
    pointerId: number;
    kind: SoundKind;
    x: number;
    y: number;
    timer: number;
  } | null = null;

  const cancelPending = () => {
    if (pending) window.clearTimeout(pending.timer);
    pending = null;
  };

  const onPointerDown = (e: PointerEvent) => {
    if (!e.isPrimary || e.button !== 0 || pending) return;
    const target = e.target instanceof Element ? e.target.closest(TAP_SELECTOR) : null;
    if (!target) return;
    const kind = classify(target);
    if (!kind) return;
    const timer = window.setTimeout(() => {
      pending = null;
      playSound(kind);
    }, 50);
    pending = { pointerId: e.pointerId, kind, x: e.clientX, y: e.clientY, timer };
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!pending || e.pointerId !== pending.pointerId) return;
    if (Math.hypot(e.clientX - pending.x, e.clientY - pending.y) > 12) cancelPending();
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!pending || e.pointerId !== pending.pointerId) return;
    const { kind } = pending;
    cancelPending();
    playSound(kind);
  };

  const onPointerCancel = (e: PointerEvent) => {
    if (pending && e.pointerId === pending.pointerId) cancelPending();
  };

  const onScroll = () => cancelPending();

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
    const target = e.target instanceof Element ? e.target.closest(TAP_SELECTOR) : null;
    if (!target || target.tagName === "LABEL" || target.tagName === "INPUT") return;
    const kind = classify(target);
    if (kind) playSound(kind);
  };

  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("pointermove", onPointerMove, true);
  document.addEventListener("pointerup", onPointerUp, true);
  document.addEventListener("pointercancel", onPointerCancel, true);
  document.addEventListener("scroll", onScroll, true);
  document.addEventListener("keydown", onKeyDown, true);

  return () => {
    cancelPending();
    document.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("pointermove", onPointerMove, true);
    document.removeEventListener("pointerup", onPointerUp, true);
    document.removeEventListener("pointercancel", onPointerCancel, true);
    document.removeEventListener("scroll", onScroll, true);
    document.removeEventListener("keydown", onKeyDown, true);
  };
}
