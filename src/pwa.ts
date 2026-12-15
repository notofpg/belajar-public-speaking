// PWA Bicara: pendaftaran service worker + tawaran install dari Chrome.
//
// Service worker hanya didaftarkan pada build produksi (hasil
// `npm run build` yang di-hosting, mis. di Vercel). Saat `npm run dev`
// tidak didaftarkan supaya perubahan kode langsung terlihat.

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

export function subscribeInstallPrompt(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function canInstall(): boolean {
  return deferredPrompt !== null;
}

export function isInstalled(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as { standalone?: boolean }).standalone === true
  );
}

/** Menampilkan prompt install asli dari Chrome. Mengembalikan hasil pilihan pengguna. */
export async function promptInstall(): Promise<"accepted" | "dismissed" | "unavailable"> {
  if (!deferredPrompt) return "unavailable";
  const promptEvent = deferredPrompt;
  deferredPrompt = null;
  notify();
  await promptEvent.prompt();
  const choice = await promptEvent.userChoice;
  return choice.outcome;
}

export function initPwa(): void {
  window.addEventListener("beforeinstallprompt", (event) => {
    // Tahan prompt bawaan Chrome supaya bisa ditampilkan dari tombol
    // "Install Bicara" di menu Pengaturan, saat pengguna siap.
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    notify();
  });

  if (import.meta.env.PROD && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL })
        .catch(() => {
          // Gagal mendaftar service worker tidak boleh membuat aplikasi
          // error; Bicara tetap jalan sebagai website biasa.
        });
    });
  }
}
