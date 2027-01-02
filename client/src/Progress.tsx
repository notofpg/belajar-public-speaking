import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Flame, Gem, Mic, NotebookPen, Play, Star, Video } from "lucide-react";
import { api } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { TOTAL_LESSONS } from "./content";
import { MISSIONS } from "./curriculum";
import { MATA_KULIAH } from "./kuliah";
import { Card, EvaluationCard, PageHeader, ProgressBar, SectionTitle, fmtDate, fmtDuration, teacherFeedback } from "./components";
import { XP, computeGame } from "./game";
import { langkahBerikutnya } from "./ujian";
import { DailyTargetBar } from "./DailyTarget";
import { useLiveDaily } from "./daily";
import { BadgeGrid, CharacterAvatar, Mascot, SpeechBubble } from "./game-ui";
import type { AppState, SessionItem } from "./types";

const FIELDS = actionFields<typeof Actions>();

/* Grafik garis SVG ringan (pengganti Recharts supaya bundle awal
   kecil di HP lemah). Maks 2 deret, titik + garis + label sumbu. */
function GrafikGaris({
  data, deret, maxY, label,
}: {
  data: Record<string, string | number | null>[];
  deret: { key: string; nama: string; warna: string }[];
  maxY?: number;
  label: string;
}) {
  const W = 320, H = 150, PAD = 26;
  const values = data.flatMap((d) => deret.map((x) => d[x.key]).filter((v): v is number => typeof v === "number"));
  const top = maxY ?? Math.max(1, ...values);
  const x = (i: number) => PAD + (data.length <= 1 ? 0 : (i * (W - PAD - 8)) / (data.length - 1));
  const y = (v: number) => H - 22 - (Math.min(v, top) / top) * (H - 40);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1={PAD} x2={W - 8} y1={y(top * f)} y2={y(top * f)} stroke="var(--border)" strokeDasharray="3 3" />
            <text x={PAD - 4} y={y(top * f) + 4} textAnchor="end" fontSize="10" fill="var(--dim)">
              {Math.round(top * f * 10) / 10}
            </text>
          </g>
        ))}
        {deret.map((d) => {
          const pts = data
            .map((row, i) => (typeof row[d.key] === "number" ? `${x(i)},${y(row[d.key] as number)}` : null))
            .filter(Boolean)
            .join(" ");
          return (
            <g key={d.key}>
              <polyline points={pts} fill="none" stroke={d.warna} strokeWidth="2.5" strokeLinejoin="round" />
              {data.map((row, i) =>
                typeof row[d.key] === "number" ? (
                  <circle key={i} cx={x(i)} cy={y(row[d.key] as number)} r="3" fill={d.warna} />
                ) : null,
              )}
            </g>
          );
        })}
        <text x={PAD} y={H - 6} fontSize="10" fill="var(--dim)">{String(data[0]?.label ?? "")}</text>
        <text x={W - 8} y={H - 6} textAnchor="end" fontSize="10" fill="var(--dim)">{String(data[data.length - 1]?.label ?? "")}</text>
      </svg>
      <p className="flex flex-wrap gap-x-4 text-xs font-bold text-[var(--dim)]">
        {deret.map((d) => (
          <span key={d.key} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: d.warna }} />
            {d.nama}
          </span>
        ))}
      </p>
    </div>
  );
}

export function Progress({ state }: { state: AppState }) {
  const daysDone = state.days.filter((d) => d.done).length;
  const rungsDone = state.ladder.filter((l) => l.done).length;
  const lastSession = state.sessions[0];
  const firstSession = state.sessions[state.sessions.length - 1];

  const anxietySeries = useMemo(() => {
    // Satu deret yang urut waktu: sesi latihan. Pertemuan hanya dipakai
    // bila sesi belum cukup, supaya grafik tidak mencampur dua urutan.
    const fromSessions = [...state.sessions]
      .reverse()
      .filter((s) => s.anxietyBefore >= 0 || s.anxietyAfter >= 0)
      .map((s, i) => ({
        label: `Sesi ${i + 1}`,
        sebelum: s.anxietyBefore >= 0 ? s.anxietyBefore : null,
        sesudah: s.anxietyAfter >= 0 ? s.anxietyAfter : null,
      }));
    if (fromSessions.length >= 2) return fromSessions;
    return state.days
      .filter((d) => d.anxietyBefore >= 0 || d.anxietyAfter >= 0)
      .sort((a, b) => a.day - b.day)
      .map((d) => ({
        label: `Pertemuan ${d.day}`,
        sebelum: d.anxietyBefore >= 0 ? d.anxietyBefore : null,
        sesudah: d.anxietyAfter >= 0 ? d.anxietyAfter : null,
      }));
  }, [state.days, state.sessions]);

  const fillerSeries = useMemo(
    () =>
      [...state.sessions]
        .reverse()
        .filter((s) => s.seconds >= 20)
        .map((s, i) => ({
          label: `Sesi ${i + 1}`,
          // Per menit, supaya sesi panjang dan pendek bisa dibandingkan adil.
          pengisi: Math.round((s.fillers / s.seconds) * 60 * 10) / 10,
        })),
    [state.sessions],
  );

  return (
    <div>
      <PageHeader
        title="Piala & Progres Saya"
        sub="Lihat seberapa jauh kamu sudah maju: bintang, lencana, dan catatan latihanmu."
        character="tini"
        mood="semangat"
        guideName="Tini · Penontonmu"
      />
      {(() => {
        const langkah = langkahBerikutnya(state);
        const bukti = computeGame(state).bukti;
        return (
          <>
            <section aria-label="Langkah berikutnya" className="game-card p-4">
              <p className="text-[11.5px] font-black tracking-wide text-[var(--accent-text)] uppercase">Langkah berikutnya</p>
              <p className="font-display mt-1 text-[19px] leading-tight font-black text-[var(--text)]">
                {langkah.kind === "pertemuan"
                  ? `Pertemuan ${langkah.day} di menu Belajar`
                  : langkah.kind === "ujian"
                    ? `Ujian Semester ${langkah.semester} di peta kuliah`
                    : bukti.wisuda
                      ? "Wisuda terbukti — jaga jam terbangmu"
                      : "Selesai kurikulum — lengkapi bukti Wisuda"}
              </p>
              <p className="mt-1 text-[13.5px] font-semibold text-[var(--dim)]">
                Satu pintu yang sama dengan tombol utama Beranda. Belajar tidak dikunci; yang dikunci hanya klaim buktinya.
              </p>
            </section>
            <section aria-label="Bintang bukti" className="game-card mt-3 p-4">
              <p className="text-[11.5px] font-black tracking-wide text-[var(--accent-text)] uppercase">Bintang bukti</p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-[var(--accent-soft)] px-2 py-2.5">
                  <p className="text-lg font-black text-[var(--accent-text)]">{bukti.bintangPaham}</p>
                  <p className="text-[11.5px] font-extrabold text-[var(--accent-text)]">Paham · kuis benar</p>
                </div>
                <div className="rounded-2xl bg-[#ddf4ff] px-2 py-2.5">
                  <p className="text-lg font-black text-[#0b6fa3]">{bukti.bintangBersuara}</p>
                  <p className="text-[11.5px] font-extrabold text-[#0b6fa3]">Bersuara · rekaman</p>
                </div>
                <div className="rounded-2xl bg-[#fff3d6] px-2 py-2.5">
                  <p className="text-lg font-black text-[#9a6500]">{bukti.bintangTransfer}</p>
                  <p className="text-[11.5px] font-extrabold text-[#9a6500]">Transfer · misi nyata</p>
                </div>
              </div>
              <p className="mt-2 text-[12.5px] font-semibold text-[var(--dim)]">
                Dipelajari {bukti.dipelajari}/100 pertemuan · sudah mencoba bicara {bukti.beraniBicara} pertemuan. Ketik bukan bukti bicara.
              </p>
            </section>
          </>
        );
      })()}

      <Missions state={state} />

      <details className="mt-5">
        <summary className="min-h-[44px] cursor-pointer py-2 text-[15px] font-black text-[var(--text)]" aria-label="Buka transkrip nilai rinci">
          Transkrip nilai rinci
        </summary>
        <Transkrip state={state} />
      </details>
      <details className="mt-2">
        <summary className="min-h-[44px] cursor-pointer py-2 text-[15px] font-black text-[var(--text)]" aria-label="Buka target, tugas, dan lencana">
          Target, tugas & lencana
        </summary>
        <GamePanel state={state} />
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard big={`${state.doneLessons.length}/${TOTAL_LESSONS}`} label="bacaan Perpustakaan (tanpa XP)" />
          <StatCard big={`${daysDone}/100`} label="pertemuan dipelajari" />
          <StatCard big={`${rungsDone}/10`} label="langkah berani terasa aman" />
          <StatCard big={`${state.totals.sessions}`} label="riwayat latihan (privat di perangkat)" />
        </div>
      </details>
      <details className="mt-2">
        <summary className="min-h-[44px] cursor-pointer py-2 text-[15px] font-black text-[var(--text)]" aria-label="Buka grafik grogi dan kata pengisi">
          Grafik grogi & kata pengisi
        </summary>
      {anxietySeries.length >= 2 ? (
        <Card className="mt-4">
          <h3 className="font-display text-lg font-semibold text-[var(--text)]">Grafik rasa grogi (0–10)</h3>
          <p className="mb-2 text-sm text-[var(--dim)]">Tanda membaik: garis “sebelum” turun dari minggu ke minggu.</p>
          <GrafikGaris
            data={anxietySeries}
            maxY={10}
            label="Grafik garis rasa grogi sebelum dan sesudah latihan"
            deret={[
              { key: "sebelum", nama: "Sebelum", warna: "#ff4b4b" },
              { key: "sesudah", nama: "Sesudah", warna: "#46a302" },
            ]}
          />
        </Card>
      ) : (
        <SpeechBubble character="raka" mood="senang" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu" className="mt-4">
          Grafik rasa grogi muncul setelah kamu mengisi grogi sebelum/sesudah pada minimal 2 latihan rekam di menu Latihan (satu ketuk, boleh dilewati).
        </SpeechBubble>
      )}

      {fillerSeries.length >= 2 && (
        <Card className="mt-4">
          <h3 className="font-display text-lg font-semibold text-[var(--text)]">Kata pengisi per menit</h3>
          <p className="mb-2 text-sm text-[var(--dim)]">Targetnya bukan nol sekaligus — turun sepertiga setiap beberapa sesi.</p>
          <GrafikGaris
            data={fillerSeries}
            label="Grafik garis kata pengisi per menit di tiap sesi latihan"
            deret={[{ key: "pengisi", nama: "Kata pengisi/menit", warna: "#e8930c" }]}
          />
        </Card>
      )}

      </details>

      <SectionTitle sub="Ditampilkan terbatas; riwayat lengkap ada di menu Latihan.">Jurnal sesi latihan</SectionTitle>
      {state.sessions.length === 0 && (
        <SpeechBubble character="raka" mood="grogi" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu">
          Belum ada latihan tersimpan. Latihan pertamaku dulu juga cuma rekam suara 1 menit saja.
        </SpeechBubble>
      )}
      <div className="space-y-3">
        {state.sessions.slice(0, 10).map((s) => (
          <SessionCard key={s.id} session={s} evaluations={state.evaluations.filter((e) => e.sessionId === s.id)} />
        ))}
      </div>

      {state.sessions.length > 10 && (
        <p className="mt-2 text-[13px] font-bold text-[var(--dim)]">Menampilkan 10 sesi terakhir dari {state.sessions.length}.</p>
      )}
      {state.evaluations.filter((e) => e.sessionId == null).length > 0 && (
        <>
          <SectionTitle sub="Penilaian tanpa AI dihitung dari angka latihanmu, bukan dinilai Guru AI.">Penilaian tanpa sesi tersimpan</SectionTitle>
          <div className="space-y-3">
            {state.evaluations
              .filter((e) => e.sessionId == null)
              .map((e) => (
                <EvaluationCard key={e.id} ev={e} />
              ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- Transkrip Nilai Jurusan ----------
   Dari model bukti (bukti.ts): mata kuliah hanya bernilai bila ada
   ujian semester lulus (skor nyata 70+) + bukti paham + rekaman
   jeda + transfer. Selain itu "belum bernilai", IPK belum ada.
   Wisuda hanya dari syarat bukti lengkap, bukan klik/100 selesai. */
function Transkrip({ state }: { state: AppState }) {
  const bukti = computeGame(state).bukti;
  const mkById = new Map(MATA_KULIAH.map((mk) => [mk.id, mk]));
  return (
    <section aria-label="Transkrip Nilai Jurusan" className="mb-4">
      <SectionTitle sub="Nilai hanya dari performa yang dinilai: ujian campuran lulus penuh (kuis 70+ + performa terekam + refleksi) + bukti paham + rekaman jeda + misi nyata ber-refleksi. Tanpa rekaman bicara tidak ada nilai dan tidak ada IPK.">
        Transkrip Nilai Jurusan
      </SectionTitle>
      <div className="game-card p-3.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] font-extrabold text-[var(--text)]">
          <span>IPK: {bukti.ipk !== null ? bukti.ipk.toFixed(2) : "belum ada (belum ada mata kuliah bernilai)"}</span>
          <span>SKS bernilai: {bukti.sksLulus}/{bukti.totalSks}</span>
          <span>Dipelajari: {bukti.dipelajari}/100 pertemuan</span>
          <span>Berani Bicara (mengaku mencoba): {bukti.beraniBicara}</span>
          <span className={bukti.wisuda ? "text-[var(--accent-text)]" : "text-[var(--dim)]"}>
            {bukti.wisuda ? "Status: Wisuda terbukti — Master Komunikasi" : bukti.selesaiKurikulum ? "Status: Selesai kurikulum — Wisuda menunggu bukti performa" : "Status: Mahasiswa aktif (belum Wisuda)"}
          </span>
        </div>
        <p className="mt-2 text-[12.5px] leading-snug font-semibold text-[var(--dim)]">
          Bintang bukti: Paham {bukti.bintangPaham}/100 · Bersuara {bukti.bintangBersuara}/13 (rekaman jeda per mata kuliah) ·
          Transfer {bukti.bintangTransfer}/12 (misi nyata + refleksi). Indikator: keberanian {bukti.keberanian}% ·
          keterampilan {bukti.keterampilan}% · transfer {bukti.transferPersen}%.
        </p>
        {!bukti.wisuda && (
          <div className="mt-2 rounded-xl bg-[var(--surface-2)] px-3 py-2">
            <p className="text-[12px] font-black tracking-wide text-[var(--dim)] uppercase">Syarat Wisuda</p>
            <ul className="mt-1 space-y-0.5 text-[13px] font-semibold text-[var(--text)]">
              {bukti.wisudaSyarat.map((x) => (
                <li key={x.id}>{x.done ? "✓" : "○"} {x.label}</li>
              ))}
            </ul>
          </div>
        )}
        <ul className="mt-3 divide-y divide-[var(--border)]">
          {bukti.transkrip.map((r) => {
            const mk = mkById.get(r.mkId)!;
            return (
              <li key={r.mkId} className="flex items-center gap-2.5 py-2">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[15px] font-black ${r.huruf === "A" ? "bg-[var(--accent)] text-white" : r.nilai !== null ? "bg-[#ddf4ff] text-[#0b6fa3]" : "bg-[var(--surface-2)] text-[var(--dim)]"}`} aria-label={`Nilai ${r.nilai === null ? "belum bernilai" : r.huruf}`}>{r.huruf}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] leading-tight font-extrabold text-[var(--text)]">{mk.kode} · {mk.title}</span>
                  <span className="block text-[12px] leading-snug font-semibold text-[var(--dim)]">
                    Semester {mk.semester} · {r.sks} SKS · dipelajari {r.dipelajari}/{r.pertemuan} · paham {r.paham} ·
                    jeda rekam {r.jedaRekam ? "terbukti" : "belum"} · ujian {r.ujianSkor > 0 ? r.ujianSkor : "belum"}
                    {r.nilai !== null ? ` · nilai ${r.nilai}` : ` · belum bernilai, kurang: ${r.kurang.join(", ")}`}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-[12px] leading-snug font-semibold text-[var(--dim)]">
          Transkrip ini cermin bukti latihanmu di aplikasi, bukan ijazah resmi. Membuka halaman ini tidak menaikkan nilai apa pun.
        </p>
      </div>
    </section>
  );
}

function GamePanel({ state }: { state: AppState }) {
  const game = computeGame(state, useLiveDaily(state));
  const unlocked = game.badges.filter((b) => b.unlocked).length;
  return (
    <div className="mb-4">
      <section className="overflow-hidden rounded-2xl border-b-4 border-[var(--accent-strong)] bg-[var(--accent)] p-5 text-white">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-white/85">Level Pemain</p>
            <h2 className="font-display mt-0.5 text-2xl font-extrabold">
              Level {game.level} · {game.levelTitle}
            </h2>
            <div
              className="mt-3 h-4 w-full overflow-hidden rounded-full bg-black/25"
              role="progressbar"
              aria-valuenow={game.levelPct}
              aria-valuemax={100}
              aria-label={`Progres ke level berikutnya ${game.levelPct} persen`}
            >
              <div className="h-full rounded-full bg-[#ffc800]" style={{ width: `${Math.max(4, game.levelPct)}%` }} />
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-white/90">
              <span className="inline-flex items-center gap-1">
                <Gem className="h-3.5 w-3.5" aria-hidden="true" /> {game.xp} XP total
                {game.xpForNextLevel > 0 ? ` · ${game.xpInLevel}/${game.xpForNextLevel} ke Level ${game.level + 1}` : ""}
              </span>
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" /> {game.streak} hari beruntun (terbaik {game.maxStreak})
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-[#ffc800] text-[#ffc800]" aria-hidden="true" /> {game.totalStars}/{game.maxStars} bintang bukti (paham {game.bukti.bintangPaham} · bersuara {game.bukti.bintangBersuara} · transfer {game.bukti.bintangTransfer})
              </span>
            </p>
          </div>
          <div className="shrink-0 text-center">
            <Mascot size={72} mood="semangat" pose="tepuk" />
            <p data-speech-bubble="bibo" className="mt-1 max-w-[110px] rounded-2xl bg-white px-2.5 py-1.5 text-xs leading-snug font-extrabold text-[#2f6d01]">Kamu sudah sejauh ini!</p>
          </div>
        </div>
      </section>

      <SectionTitle
        sub={`Api hari beruntun menyala bila kamu belajar aktif ${game.targetMinutes} menit hari ini. XP hari ini ${game.xpToday}. Tugas di bawah ini cuma panduan — tidak wajib semua selesai.`}
      >
        Target & Tugas Hari Ini
      </SectionTitle>
      <div className="mb-3">
        <DailyTargetBar game={game} />
      </div>
      <ul className="space-y-2">
        {game.quests.map((q) => {
          const done = q.current >= q.target;
          return (
            <li key={q.id} className="game-card flex items-center gap-3 p-3.5">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-black ${
                  done ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-2)] text-[var(--dim)]"
                }`}
                aria-hidden="true"
              >
                {done ? "✓" : "·"}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block font-extrabold ${done ? "text-[var(--dim)] line-through" : "text-[var(--text)]"}`}>{q.title}</span>
                <span className="block text-sm font-semibold text-[var(--dim)]">
                  {q.desc} · {q.current}/{q.target} {q.unit}
                </span>
              </span>
              {q.xp > 0 && (
                <span className="shrink-0 rounded-full bg-[#ddf4ff] px-2.5 py-1 text-xs font-extrabold text-[#0b6fa3]">+{q.xp} XP</span>
              )}
            </li>
          );
        })}
      </ul>

      <SectionTitle sub={`${unlocked} dari ${game.badges.length} lencana terbuka. Yang masih terkunci menunjukkan seberapa dekat kamu ke lencana itu.`}>
        Lencana Pencapaian
      </SectionTitle>
      <BadgeGrid badges={game.badges} />
    </div>
  );
}

function StatCard({ big, label }: { big: string; label: string }) {
  return (
    <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-3.5 text-center">
      <p className="font-display text-2xl font-bold text-[var(--text)]">{big}</p>
      <p className="mt-0.5 text-xs text-[var(--dim)]">{label}</p>
    </div>
  );
}

function Missions({ state }: { state: AppState }) {
  const queryClient = useQueryClient();
  const doneMap = new Map(state.missions.map((m) => [m.key, m]));
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [err, setErr] = useState("");
  const toggle = useMutation({
    mutationFn: (args: { missionKey: string; done: boolean; note: string }) => api.setMissionDone(args),
    onError: () => setErr("Status misi gagal disimpan. Periksa koneksi lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });
  const doneCount = MISSIONS.filter((m) => (doneMap.get(m.key)?.note ?? "").trim().length > 0).length;

  return (
    <>
      <SectionTitle sub="Tujuan akhir semua latihan: tampil nyata di depan orang sungguhan. Bintang transfer + XP hanya bila ada catatan refleksi sesudah melakukannya — tanpa refleksi, misi tercatat tapi belum jadi bukti transfer.">
        Misi Tampil Nyata + Refleksi ({doneCount}/{MISSIONS.length})
      </SectionTitle>
      <SpeechBubble character="tini" mood="semangat" pose="tepuk" avatarSize={48} name="Tini · Penonton nyatamu nanti" className="mb-3">
        Aku menunggu penampilan nyatamu. Mulai dari misi paling kecil dulu, ya.
      </SpeechBubble>
      <div className="mb-3">
        <ProgressBar value={doneCount} max={MISSIONS.length} color="var(--amber)" />
      </div>
      {err && (
        <p role="alert" className="mb-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-medium text-[var(--text)]">
          {err}
        </p>
      )}
      <div className="space-y-3">
        {MISSIONS.map((m, i) => {
          const rec = doneMap.get(m.key);
          const isDone = !!rec;
          return (
            <Card key={m.key} className={isDone ? "border-[var(--amber)]" : ""}>
              <div className="flex items-start gap-3">
                <span
                  className={`font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold ${
                    isDone ? "bg-[var(--amber)] text-white" : "bg-[var(--surface-2)] text-[var(--text)]"
                  }`}
                >
                  {isDone ? "✓" : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[var(--text)]">{m.title}</p>
                  <p className="mt-0.5 text-sm text-[var(--dim)]">
                    {m.detail} <span className="font-medium text-[var(--accent-text)]">(Berani Bertahap langkah {m.rung})</span>
                  </p>
                  {isDone && rec?.note && <p className="mt-1.5 rounded-xl bg-[var(--amber-soft)] p-2.5 text-sm text-[var(--text)]">Refleksi: “{rec.note}” · bintang transfer terbukti</p>}
                  {isDone && !rec?.note?.trim() && (
                    <p className="mt-1.5 rounded-xl bg-[var(--surface-2)] p-2.5 text-sm font-semibold text-[var(--dim)]">
                      Tercatat selesai, tapi belum bukti transfer karena belum ada refleksi. Batalkan tanda lalu simpan lagi dengan refleksi untuk mendapat bintang transfer + {XP.mission} XP.
                    </p>
                  )}
                  {!isDone && (
                    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                      <input
                        {...FIELDS.setMissionDone.note}
                        value={notes[m.key] ?? ""}
                        onChange={(e) => setNotes((n) => ({ ...n, [m.key]: e.target.value }))}
                        placeholder="Refleksi singkat setelah melakukannya (wajib untuk bintang transfer)"
                        aria-label={`Catatan untuk misi: ${m.title}`}
                        className="min-w-0 flex-1 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
                      />
                      <button
                        type="button"
                        data-sound="correct"
                        onClick={() => toggle.mutate({ missionKey: m.key, done: true, note: (notes[m.key] ?? "").trim() })}
                        className="btn-3d border-[#e6a800] shrink-0 rounded-2xl bg-[#ffc800] px-4 py-2.5 text-sm font-extrabold text-[#7a5200]"
                      >
                        {(notes[m.key] ?? "").trim() ? `Sudah Kulakukan + Refleksi · +${XP.mission} XP ✓` : "Sudah Kulakukan (tanpa refleksi, tanpa XP)"}
                      </button>
                    </div>
                  )}
                  {isDone && (
                    <button
                      type="button"
                      onClick={() => toggle.mutate({ missionKey: m.key, done: false, note: rec?.note ?? "" })}
                      className="mt-1.5 py-1 text-xs font-medium text-[var(--dim)] underline"
                    >
                      Batalkan tanda selesai
                    </button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}

function SessionCard({ session: s, evaluations }: { session: SessionItem; evaluations: AppState["evaluations"] }) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaError, setMediaError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const loadMedia = useMutation({
    mutationFn: () => api.getSessionMediaUrl({ sessionId: s.id }),
    onSuccess: (res) => {
      if (res.url) setMediaUrl(res.url);
      else setMediaError("Rekaman tidak ditemukan di penyimpanan.");
    },
    onError: () => setMediaError("Rekaman gagal dimuat. Coba lagi."),
  });

  const remove = useMutation({
    mutationFn: () => api.deleteSession({ id: s.id }),
    onError: () => setDeleteError("Sesi gagal dihapus. Periksa koneksi lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const wpm = s.seconds > 0 && s.words > 0 ? Math.round((s.words / s.seconds) * 60) : 0;

  return (
    <Card>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-start justify-between gap-3 text-left">
        <CharacterAvatar character="tini" mood="senang" pose="mendengar" size={44} decorative />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-[var(--text)]">{s.topic}</span>
          <span className="flex flex-wrap items-center gap-x-1.5 text-xs text-[var(--dim)]">
            <span>{fmtDate(s.created_at)}</span>·
            <span className="inline-flex items-center gap-1">
              {s.mode === "video" ? (
                <>
                  <Video className="h-3.5 w-3.5" aria-hidden="true" /> Video
                </>
              ) : s.mode === "audio" ? (
                <>
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" /> Audio
                </>
              ) : (
                <>
                  <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" /> Tanpa rekam
                </>
              )}
            </span>
            ·<span>{fmtDuration(s.seconds)}</span>·<span>{s.fillers} kata pengisi</span>
            {s.anxietyBefore >= 0 && s.anxietyAfter >= 0 && <span>· grogi {s.anxietyBefore}→{s.anxietyAfter}</span>}
            ·<span>{s.hasMedia ? (s.dinilaiAi ? "sudah dinilai AI" : "belum dinilai AI") : "catatan manual, bukan bukti bersuara"}</span>
          </span>
        </span>
        <ChevronDown aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="mt-3 space-y-3 border-t border-[var(--border)] pt-3">
          {s.hasMedia && !mediaUrl && (
            <button
              type="button"
              onClick={() => loadMedia.mutate()}
              disabled={loadMedia.isPending}
              className="btn-3d border-[var(--accent-strong)] flex items-center gap-1.5 rounded-2xl bg-[var(--accent)] px-4 py-2 text-sm font-extrabold text-[var(--on-accent)] disabled:opacity-60"
            >
              <Play className="h-4 w-4" aria-hidden="true" /> {loadMedia.isPending ? "Memuat rekaman…" : "Putar Rekaman"}
            </button>
          )}
          {mediaError && (
            <p role="alert" className="text-sm font-medium text-[var(--record)]">
              {mediaError}
            </p>
          )}
          {mediaUrl &&
            (s.mode === "video" ? (
              <video src={mediaUrl} controls playsInline className="w-full rounded-xl bg-black" aria-label={`Rekaman sesi ${s.topic}`} />
            ) : (
              <audio src={mediaUrl} controls className="w-full" aria-label={`Rekaman sesi ${s.topic}`} />
            ))}
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
              <p className="font-display font-semibold text-[var(--text)]">{s.words}</p>
              <p className="text-xs text-[var(--dim)]">kata</p>
            </div>
            <div className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
              <p className="font-display font-semibold text-[var(--text)]">{wpm || "—"}</p>
              <p className="text-xs text-[var(--dim)]">kata/menit</p>
            </div>
            <div className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
              <p className="font-display font-semibold text-[var(--text)]">
                {s.ratingVoice || "—"}★ {s.ratingTempo || "—"}★ {s.ratingConfidence || "—"}★
              </p>
              <p className="text-xs text-[var(--dim)]">suara · tempo · percaya diri</p>
            </div>
          </div>
          {(s.strength || s.improvement) && (
            <div className="text-sm text-[var(--text)]">
              {s.strength && (
                <p>
                  <span className="font-semibold text-[var(--accent-text)]">Kekuatan:</span> {s.strength}
                </p>
              )}
              {s.improvement && (
                <p className="mt-0.5">
                  <span className="font-semibold text-[var(--amber)]">Perbaikan:</span> {s.improvement}
                </p>
              )}
            </div>
          )}
          <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={48} name="Bu Laras · Kata gurumu">
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {teacherFeedback(s).map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </SpeechBubble>
          {s.transcript && (
            <details>
              <summary className="cursor-pointer py-1 text-sm font-semibold text-[var(--accent-text)]">Lihat transkrip</summary>
              <p className="mt-1 rounded-xl bg-[var(--surface-2)] p-3 text-sm whitespace-pre-wrap text-[var(--text)]">{s.transcript}</p>
            </details>
          )}
          {s.hasMedia && !s.dinilaiAi && (
            <p className="text-sm font-semibold text-[var(--dim)]">
              Rekaman ini privat di perangkatmu dan belum dinilai AI. Penilaian lokal di bawah (bila ada) bukan penilaian AI.
            </p>
          )}
          {evaluations.map((e) => (
            <EvaluationCard key={e.id} ev={e} topic={e.source === "tanpa-ai" ? "Penilaian lokal (bukan AI)" : "Penilaian AI sesi ini"} />
          ))}
          {deleteError && (
            <p role="alert" className="text-sm font-medium text-[var(--record)]">
              {deleteError}
            </p>
          )}
          {confirmDelete ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-[var(--text)]">Hapus sesi ini beserta rekamannya? Tidak bisa dikembalikan.</span>
              <button
                type="button"
                onClick={() => remove.mutate()}
                disabled={remove.isPending}
                className="btn-3d border-[#d92d20] rounded-2xl bg-[var(--record)] px-3.5 py-1.5 text-sm font-extrabold text-white disabled:opacity-60"
              >
                Ya, hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-3.5 py-1.5 text-sm font-extrabold text-[var(--text)]"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="py-1 text-sm font-semibold text-[var(--record)]"
              aria-label={`Hapus sesi ${s.topic}`}
            >
              Hapus sesi ini
            </button>
          )}
        </div>
      )}
    </Card>
  );
}
