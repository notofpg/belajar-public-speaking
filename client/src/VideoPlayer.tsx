// Pemutar video YouTube tertanam, diputar langsung di dalam halaman
// (pola yang sama seperti Belajar Psikologi). Ringan di HP: awalnya hanya
// thumbnail + tombol putar; iframe youtube.com baru dimuat (pola Belajar Psikologi yang terbukti jalan; youtube-nocookie lama ditolak pemutar) saat
// diketuk, lalu langsung autoplay dan tetap di dalam halaman
// (playsinline). Video berbahasa Inggris: subtitle dinyalakan sendiri.
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import type { VideoSource } from "./curriculum";
import { keepDailyAlive } from "./daily";
// Website: thumbnail sebagai data URI (video-thumbs.ts), snapshot tetap teks.
import { thumbChris, thumbClassy, thumbCuddy, thumbHeadlee, thumbPhillips, thumbRobinson, thumbSelfForge, thumbSinek, thumbStanton, thumbTed } from "./video-thumbs";

// Thumbnail asli kesepuluh video bab, disimpan di aplikasi sendiri
// supaya selalu tampil, tidak bergantung unduhan i.ytimg.com yang
// bisa gagal di HP.
const THUMBS: Record<string, string> = {
  H_tFfgjDDZ4: thumbSelfForge,
  eIho2S0ZahI: thumbTed,
  GksWnOZ0rEc: thumbClassy,
  "-FOCpMAww28": thumbChris,
  KxDwieKpawg: thumbStanton,
  qp0HIF3SfI4: thumbSinek,
  Iwpi1Lm6dFo: thumbPhillips,
  "Ks-_Mh1QhMc": thumbCuddy,
  R1vskiVDwl4: thumbHeadlee,
  iG9CE55wbtY: thumbRobinson,
};

/** ID video bila URL-nya YouTube, null bila bukan (artikel, Instagram, dll). */
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return m?.[1] ?? null;
}

export function VideoPlayer({
  video,
  active,
  onPlay,
  onClose,
}: {
  video: VideoSource;
  /** Bila diisi dari daftar, hanya satu pemutar yang jalan pada satu waktu. */
  active?: boolean;
  onPlay?: () => void;
  onClose?: () => void;
}) {
  const [selfActive, setSelfActive] = useState(false);
  const [thumbOk, setThumbOk] = useState(true);
  const id = youtubeId(video.url);
  if (!id) return null;
  const playing = active ?? selfActive;
  const play = onPlay ?? (() => setSelfActive(true));
  const close = onClose ?? (() => setSelfActive(false));
  const src = `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0&hl=id&cc_load_policy=1`;
  // Menonton video adalah belajar, walau layar tidak disentuh: jaga
  // penghitung target harian tetap berjalan selama pemutar terbuka.
  useEffect(() => {
    if (!playing) return;
    keepDailyAlive();
    const t = window.setInterval(() => keepDailyAlive(), 60_000);
    return () => window.clearInterval(t);
  }, [playing]);

  return (
    <div className="w-full min-w-0">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-[#141a17]">
        {playing ? (
          <>
            <p className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-white/80" role="status">
              Memuat pemutar…
            </p>
            <iframe
              className="absolute inset-0 h-full w-full"
              title={`Video: ${video.title}`}
              loading="lazy"
              src={src}
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </>
        ) : (
          <button
            type="button"
            onClick={play}
            aria-label={`Putar di sini: ${video.title} dari ${video.creator}`}
            className="absolute inset-0 block h-full w-full"
          >
            {thumbOk && (
              <img
                src={THUMBS[id] ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt={`Thumbnail video ${video.title}`}
                loading="lazy"
                onError={() => setThumbOk(false)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <span aria-hidden="true" className="absolute inset-0 bg-black/25" />
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e02424] pl-1 text-white shadow-lg"
            >
              <Play className="h-8 w-8 fill-white" />
            </span>
            <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-black/75 px-2.5 py-1 text-xs font-black text-white">
              ▶ Putar di sini
            </span>
            <span className="absolute right-2.5 bottom-2.5 rounded-lg bg-black/75 px-2.5 py-1 text-xs font-black text-white">
              Subtitle menyala
            </span>
          </button>
        )}
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
        {playing && (
          <button
            type="button"
            onClick={close}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-2)] px-3 py-1.5 text-sm font-extrabold text-[var(--text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" /> Tutup pemutar
          </button>
        )}
        <p className="text-xs font-semibold text-[var(--dim)]">
          Pemutar resmi YouTube, tetap di sini.{" "}
          <a href={video.url} target="_blank" rel="noopener noreferrer" className="underline">
            Sumbernya
          </a>{" "}
          hanya cadangan.
        </p>
      </div>
    </div>
  );
}
