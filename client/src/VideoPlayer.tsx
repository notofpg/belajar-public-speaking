// Pemutar video YouTube tertanam di dalam aplikasi (seperti Belajar Psikologi).
// Ringan untuk HP: awalnya hanya thumbnail + judul; iframe youtube-nocookie
// baru dimuat saat thumbnail diketuk, jadi halaman tidak berat dan kuota hemat.
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import { keepDailyAlive } from "./daily";

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  return m?.[1] ?? null;
}

export function VideoPlayer({
  url,
  title,
  open,
  onOpenChange,
}: {
  url: string;
  title: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const id = youtubeId(url);
  const [innerOpen, setInnerOpen] = useState(false);
  const isOpen = open ?? innerOpen;
  const setOpen = (v: boolean) => {
    setInnerOpen(v);
    onOpenChange?.(v);
  };
  // Menonton video adalah belajar, walau layar tidak disentuh: jaga
  // penghitung target harian tetap berjalan selama pemutar terbuka.
  useEffect(() => {
    if (!isOpen) return;
    keepDailyAlive();
    const t = window.setInterval(() => keepDailyAlive(), 60_000);
    return () => window.clearInterval(t);
  }, [isOpen]);
  if (!id) return null;

  if (isOpen) {
    return (
      <div className="w-full">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&cc_load_policy=1&rel=0`}
            title={title}
            className="absolute inset-0 h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <a href={url} target="_blank" rel="noreferrer" className="text-sm font-bold text-[var(--accent-text)] underline">
            Buka di YouTube
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-1 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-black text-[var(--text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" /> Tutup pemutar
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Putar video di sini: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-black text-left"
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-black/25" aria-hidden="true" />
      <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e02424] text-white shadow-lg">
          <Play className="h-7 w-7 fill-white" />
        </span>
      </span>
      <span className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent px-3 pt-8 pb-2.5 text-sm leading-snug font-extrabold text-white">
        {title}
        <span className="block text-xs font-bold text-white/85">Ketuk untuk putar di sini</span>
      </span>
    </button>
  );
}
