// Penghitung waktu belajar aktif untuk target harian.
//
// Jujur dan ringan: waktu hanya berjalan saat aplikasi benar-benar terbuka
// di layar DAN kamu aktif (menyentuh, menggulir, mengetik dalam 5 menit
// terakhir) — atau saat video diputar / rekaman berjalan, karena saat itu
// kamu belajar tanpa menyentuh layar. Aplikasi ditutup, pindah aplikasi,
// atau HP ditinggal diam: hitungan berhenti. Tidak ada waktu pura-pura.
//
// Detik yang terkumpul dikirim ke server paling sering semenit sekali
// (dan saat aplikasi disembunyikan), jadi tidak membebani HP atau kuota.
import { useEffect, useRef, useSyncExternalStore } from "react";
import { api } from "./api";
import { todayKey } from "./game";
import type { AppState } from "./types";

interface LiveStore {
  date: string;
  /** Detik terkumpul di client yang belum terkonfirmasi server. */
  pending: number;
  /** Total detik hari ini menurut server pada kiriman terakhir. */
  serverTotal: number | null;
}

let store: LiveStore = { date: todayKey(), pending: 0, serverTotal: null };
const listeners = new Set<() => void>();
let keepAliveUntil = 0;
let flushing = false;

function emit() {
  for (const l of listeners) l();
}
function setStore(next: LiveStore) {
  store = next;
  emit();
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
function snapshot() {
  return store;
}

/** Video diputar / rekaman berjalan: belajar tanpa menyentuh layar tetap dihitung. */
export function keepDailyAlive(ms = 75_000) {
  keepAliveUntil = Math.max(keepAliveUntil, Date.now() + ms);
}

async function flush() {
  if (flushing) return;
  const { date, pending } = store;
  const seconds = Math.floor(pending);
  if (seconds < 1) return;
  flushing = true;
  try {
    const res = await api.addActiveTime({ date, seconds: Math.min(900, seconds) });
    if (store.date === date) {
      setStore({
        date,
        pending: Math.max(0, store.pending - Math.min(900, seconds)),
        serverTotal: res.seconds,
      });
    }
  } catch {
    // Koneksi putus: detik tetap di client dan dicoba lagi pada kiriman berikutnya.
  } finally {
    flushing = false;
  }
}

/** Pasang sekali di App. `recording` menjaga hitungan saat merekam. */
export function useDailyTracker(enabled: boolean, recording: boolean) {
  const recordingRef = useRef(recording);
  recordingRef.current = recording;

  useEffect(() => {
    if (!enabled) return;
    let lastInteraction = Date.now();
    let lastTick = Date.now();
    const interact = () => {
      lastInteraction = Date.now();
    };
    const opts: AddEventListenerOptions = { passive: true, capture: true };
    window.addEventListener("pointerdown", interact, opts);
    window.addEventListener("keydown", interact, opts);
    window.addEventListener("scroll", interact, opts);
    window.addEventListener("wheel", interact, opts);

    const tick = window.setInterval(() => {
      const now = Date.now();
      const elapsed = Math.min(10, (now - lastTick) / 1000);
      lastTick = now;
      // Ganti hari saat aplikasi terbuka: kirim sisa hari lama, mulai hari baru.
      const today = todayKey();
      if (store.date !== today) {
        void flush().then(() => {
          if (store.date !== today) setStore({ date: today, pending: 0, serverTotal: null });
        });
        return;
      }
      const active =
        document.visibilityState === "visible" &&
        (now - lastInteraction < 5 * 60_000 || now < keepAliveUntil || recordingRef.current);
      if (!active || elapsed <= 0) return;
      // Layar hanya digambar ulang tiap kelipatan 15 detik, bukan tiap detik,
      // supaya peta 100 pertemuan tetap mulus di HP.
      const before = store.pending;
      store = { ...store, pending: before + elapsed };
      if (Math.floor(before / 15) !== Math.floor(store.pending / 15)) emit();
      if (store.pending >= 60) void flush();
    }, 5_000);

    const onHide = () => {
      if (document.visibilityState === "hidden") void flush();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onHide);
    return () => {
      window.clearInterval(tick);
      window.removeEventListener("pointerdown", interact, opts);
      window.removeEventListener("keydown", interact, opts);
      window.removeEventListener("scroll", interact, opts);
      window.removeEventListener("wheel", interact, opts);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onHide);
      void flush();
    };
  }, [enabled]);
}

/** Detik aktif hari ini, hidup: data server + yang baru terkumpul di client. */
export function useLiveDaily(state: AppState | undefined): { date: string; seconds: number } {
  const live = useSyncExternalStore(subscribe, snapshot, snapshot);
  const date = todayKey();
  const row = state?.daily.days.find((d) => d.date === date);
  const server =
    live.date === date ? Math.max(row?.seconds ?? 0, live.serverTotal ?? 0) : (row?.seconds ?? 0);
  return { date, seconds: Math.floor(server + (live.date === date ? live.pending : 0)) };
}
