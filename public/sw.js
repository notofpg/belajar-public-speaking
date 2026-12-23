/* Service worker Belajar Public Speaking (PWA).
 *
 * Tugasnya hanya membuat aplikasi bisa dibuka offline setelah kunjungan
 * pertama: menyimpan app shell (index.html) dan aset statis milik situs
 * ini sendiri (JS/CSS/ikon/manifest).
 *
 * Yang TIDAK pernah disimpan di cache:
 * - panggilan ke API AI (Gemini/OpenAI) dan situs lain (cross-origin),
 * - permintaan POST,
 * - API key, respons AI, dan data pribadi pengguna.
 * Data pengguna sendiri tersimpan di localStorage/IndexedDB browser,
 * bukan di cache service worker ini.
 */

const CACHE_NAME = "bicara-shell-v19";
const SCOPE = self.registration.scope;

function scopeUrl(path) {
  return new URL(path, SCOPE).toString();
}

async function precacheAppShell() {
  const cache = await caches.open(CACHE_NAME);
  const shellUrls = [
    scopeUrl("./"),
    scopeUrl("index.html"),
    scopeUrl("manifest.webmanifest"),
    scopeUrl("icons/icon-192.png"),
    scopeUrl("icons/icon-512.png"),
    scopeUrl("icons/icon-maskable-512.png"),
    scopeUrl("icons/apple-touch-icon.png"),
    scopeUrl("icons/favicon.png"),
  ];
  // Aset JS/CSS hasil build namanya ber-hash dan hanya diketahui dari
  // index.html, jadi baca index.html lalu simpan aset yang dirujuknya.
  try {
    const res = await fetch(scopeUrl("index.html"), { cache: "no-cache" });
    if (res.ok) {
      const html = await res.text();
      const matches = html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g);
      for (const match of matches) {
        shellUrls.push(new URL(match[1], SCOPE).toString());
      }
    }
  } catch {
    // Offline saat install: shell dasar tetap dicoba di bawah.
  }
  // Shell inti wajib berhasil; aset tambahan boleh gagal satu-satu.
  const core = shellUrls.filter((u) => u.endsWith("index.html") || u.endsWith("./"));
  await Promise.all(core.map((url) => cache.add(url)));
  await Promise.allSettled(shellUrls.filter((u) => !core.includes(u)).map((url) => cache.add(url)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(precacheAppShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Hanya GET dari situs ini sendiri yang boleh disentuh cache.
  // Panggilan AI dan situs lain selalu langsung ke jaringan.
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigasi halaman: jaringan dulu (supaya versi baru cepat sampai),
  // bila offline pakai app shell dari cache.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          // Hanya simpan halaman yang benar-benar berhasil, agar halaman
          // error sesaat tidak menimpa app shell yang bagus.
          if (res.ok && (res.headers.get("content-type") || "").includes("text/html")) {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(scopeUrl("index.html"), copy)));
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match(scopeUrl("index.html"))) ||
            (await cache.match(scopeUrl("./"))) ||
            Response.error()
          );
        }),
    );
    return;
  }

  // Aset statis situs ini: cache dulu, lalu perbarui di latar belakang.
  const isStaticAsset =
    ["script", "style", "image", "font", "manifest"].includes(request.destination) ||
    /\.(?:js|css|png|jpg|jpeg|webp|svg|ico|woff2?|webmanifest)$/.test(url.pathname);
  if (!isStaticAsset) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);
      const network = fetch(request)
        .then((res) => {
          const type = res.headers.get("content-type") || "";
          // Tolak HTML hasil SPA rewrite yang menyamar jadi aset .js/.css.
          if (res.ok && !type.includes("text/html")) cache.put(request, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
