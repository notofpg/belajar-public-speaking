// Detail pendalaman satu mata kuliah — dimuat malas dari Beranda
// supaya teks pendalaman tidak masuk chunk awal HP lemah.
import { pendalamanOf } from "./pendalaman";

export function PendalamanDetail({ chapterId }: { chapterId: number }) {
  const p = pendalamanOf(chapterId);
  return (
    <div className="space-y-2.5 pb-2">
      {p.konsep.map((k) => (
        <p key={k.nama} className="text-[13.5px] leading-relaxed font-semibold text-[var(--text)]">
          <span className="font-black">{k.nama}.</span> {k.isi}
        </p>
      ))}
      <div>
        <p className="text-[12px] font-black tracking-wide text-[var(--dim)] uppercase">Kesalahan umum</p>
        <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-[13.5px] leading-snug font-semibold text-[var(--text)]">
          {p.kesalahan.map((k) => <li key={k}>{k}</li>)}
        </ul>
      </div>
      <p className="rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-[13.5px] leading-relaxed font-bold text-[var(--text)]">
        <span className="font-black">Target latihan mingguan:</span> {p.latihanMingguan}
      </p>
    </div>
  );
}
