import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Flame, Gem, Mic, NotebookPen, Play, Star, Video } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { TOTAL_LESSONS } from "./content";
import { MISSIONS } from "./curriculum";
import { LATIHAN_REKAM, MATA_KULIAH } from "./kuliah";
import { Card, EvaluationCard, PageHeader, ProgressBar, SectionTitle, fmtDate, fmtDuration, teacherFeedback } from "./components";
import { XP, computeGame } from "./game";
import { DailyTargetBar } from "./DailyTarget";
import { useLiveDaily } from "./daily";
import { BadgeGrid, CharacterAvatar, Mascot, SpeechBubble } from "./game-ui";
import type { AppState, SessionItem } from "./types";

const FIELDS = actionFields<typeof Actions>();

export function Progress({ state }: { state: AppState }) {
  const daysDone = state.days.filter((d) => d.done).length;
  const rungsDone = state.ladder.filter((l) => l.done).length;
  const lastSession = state.sessions[0];
  const firstSession = state.sessions[state.sessions.length - 1];

  const anxietySeries = useMemo(() => {
    // Satu deret yang urut waktu: sesi latihan. Level harian hanya dipakai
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
        label: `Level ${d.day}`,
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
      <GamePanel state={state} />

      <Transkrip state={state} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard big={`${state.doneLessons.length}/${TOTAL_LESSONS}`} label="pelajaran selesai" />
        <StatCard big={`${daysDone}/100`} label="level selesai" />
        <StatCard big={`${rungsDone}/10`} label="langkah berani terasa aman" />
        <StatCard big={`${state.totals.sessions}`} label="sesi latihan" />
      </div>

      {firstSession && lastSession && state.sessions.length >= 2 && (
        <SpeechBubble character="laras" mood="bangga" pose="bicara" avatarSize={48} name="Bu Laras · Rekaman pembanding" className="mt-4">
          <span className="text-sm"> sesi pertamamu ({fmtDate(firstSession.created_at)},{" "}
            {fmtDuration(firstSession.seconds)}, {firstSession.fillers} kata pengisi) vs sesi terakhirmu ({fmtDate(lastSession.created_at)},{" "}
            {fmtDuration(lastSession.seconds)}, {lastSession.fillers} kata pengisi). Putar keduanya berurutan di jurnal bawah — perbedaanmu
            nyata.
          </span>
        </SpeechBubble>
      )}

      {anxietySeries.length >= 2 ? (
        <Card className="mt-4">
          <h3 className="font-display text-lg font-semibold text-[var(--text)]">Grafik rasa grogi (0–10)</h3>
          <p className="mb-2 text-sm text-[var(--dim)]">Tanda membaik: garis “sebelum” turun dari minggu ke minggu.</p>
          <div className="h-52 w-full" role="img" aria-label="Grafik garis rasa grogi sebelum dan sesudah latihan">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={anxietySeries} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--dim)" }} />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: "var(--dim)" }} />
                <Tooltip />
                <Line type="monotone" dataKey="sebelum" name="Sebelum" stroke="#ff4b4b" strokeWidth={2} connectNulls />
                <Line type="monotone" dataKey="sesudah" name="Sesudah" stroke="#46a302" strokeWidth={2} connectNulls />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      ) : (
        <SpeechBubble character="raka" mood="senang" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu" className="mt-4">
          Grafik rasa grogi akan muncul setelah kamu menyelesaikan minimal 2 level atau sesi latihan. Mulai dari tombol besar di menu Belajar, ya.
        </SpeechBubble>
      )}

      {fillerSeries.length >= 2 && (
        <Card className="mt-4">
          <h3 className="font-display text-lg font-semibold text-[var(--text)]">Kata pengisi per menit</h3>
          <p className="mb-2 text-sm text-[var(--dim)]">Targetnya bukan nol sekaligus — turun sepertiga setiap beberapa sesi.</p>
          <div className="h-44 w-full" role="img" aria-label="Grafik garis kata pengisi per menit di tiap sesi latihan">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={fillerSeries} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--dim)" }} />
                <YAxis tick={{ fontSize: 11, fill: "var(--dim)" }} />
                <Tooltip />
                <Line type="monotone" dataKey="pengisi" name="Kata pengisi/menit" stroke="#e8930c" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      <Missions state={state} />

      <SectionTitle>Jurnal sesi latihan</SectionTitle>
      {state.sessions.length === 0 && (
        <SpeechBubble character="raka" mood="grogi" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu">
          Belum ada latihan tersimpan. Latihan pertamaku dulu juga cuma rekam suara 1 menit saja.
        </SpeechBubble>
      )}
      <div className="space-y-3">
        {state.sessions.map((s) => (
          <SessionCard key={s.id} session={s} evaluations={state.evaluations.filter((e) => e.sessionId === s.id)} />
        ))}
      </div>

      {state.evaluations.filter((e) => e.sessionId == null).length > 0 && (
        <>
          <SectionTitle>Evaluasi AI tanpa sesi tersimpan</SectionTitle>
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
   Dari state yang ada, tanpa mengubah skema progres: pertemuan
   selesai dari days, jeda rekam dari sesi Ruang Latihan (topik
   persis LATIHAN_REKAM). Nilai huruf jujur: A = semua pertemuan
   + jeda rekam, B = semua pertemuan, C = lebih dari separuh,
   selain itu belum bernilai. IPK hanya dari MK yang sudah
   bernilai, ditimbang SKS. */
function Transkrip({ state }: { state: AppState }) {
  const doneDays = new Set(state.days.filter((d) => d.done).map((d) => d.day));
  const rows = MATA_KULIAH.map((mk) => {
    const total = mk.to - mk.from + 1;
    let done = 0;
    for (let d = mk.from; d <= mk.to; d++) if (doneDays.has(d)) done++;
    const rekam = LATIHAN_REKAM.find((l) => l.chapterId === mk.id);
    const jeda = rekam ? state.sessions.some((x) => x.topic === rekam.topic) : false;
    const sks = Math.max(2, Math.round(total / 3));
    const huruf = done === total && jeda ? "A" : done === total ? "B" : done > total / 2 ? "C" : "—";
    const poin = huruf === "A" ? 4 : huruf === "B" ? 3 : huruf === "C" ? 2 : null;
    return { mk, total, done, jeda, sks, huruf, poin };
  });
  const totalDone = rows.reduce((a, r) => a + r.done, 0);
  const totalSks = rows.reduce((a, r) => a + r.sks, 0);
  const sksLulus = rows.filter((r) => r.poin !== null).reduce((a, r) => a + r.sks, 0);
  const ipk = sksLulus > 0 ? rows.reduce((a, r) => a + (r.poin ?? 0) * r.sks, 0) / sksLulus : null;
  const wisuda = totalDone >= 100;
  return (
    <section aria-label="Transkrip Nilai Jurusan" className="mb-4">
      <SectionTitle sub="Nilai huruf jujur: A = semua pertemuan + jeda rekam Ruang Latihan, B = semua pertemuan, C = lebih dari separuh pertemuan. IPK dihitung dari mata kuliah yang sudah bernilai saja.">
        Transkrip Nilai Jurusan
      </SectionTitle>
      <div className="game-card p-3.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] font-extrabold text-[var(--text)]">
          <span>IPK sementara: {ipk !== null ? ipk.toFixed(2) : "belum ada nilai"}</span>
          <span>SKS lulus: {sksLulus}/{totalSks}</span>
          <span>Pertemuan: {totalDone}/100</span>
          <span className={wisuda ? "text-[var(--accent-text)]" : "text-[var(--dim)]"}>{wisuda ? "Status: Wisuda — Master Komunikasi" : "Status: Mahasiswa aktif"}</span>
        </div>
        <ul className="mt-3 divide-y divide-[var(--border)]">
          {rows.map(({ mk, total, done, jeda, sks, huruf }) => (
            <li key={mk.id} className="flex items-center gap-2.5 py-2">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[15px] font-black ${huruf === "A" ? "bg-[var(--accent)] text-white" : huruf === "B" ? "bg-[#ddf4ff] text-[#0b6fa3]" : huruf === "C" ? "bg-[var(--amber-soft)] text-[var(--text)]" : "bg-[var(--surface-2)] text-[var(--dim)]"}`} aria-label={`Nilai ${huruf === "—" ? "belum bernilai" : huruf}`}>{huruf}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] leading-tight font-extrabold text-[var(--text)]">{mk.kode} · {mk.title}</span>
                <span className="block text-[12px] leading-snug font-semibold text-[var(--dim)]">
                  Semester {mk.semester} · {sks} SKS · {done}/{total} pertemuan · jeda rekam {jeda ? "sudah" : "belum"}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[12px] leading-snug font-semibold text-[var(--dim)]">
          Transkrip ini cermin latihanmu di aplikasi, bukan ijazah resmi. Nilai naik karena pertemuan dan rekaman nyata, bukan karena membuka halaman ini.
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
                <Star className="h-3.5 w-3.5 fill-[#ffc800] text-[#ffc800]" aria-hidden="true" /> {game.totalStars}/{game.maxStars} bintang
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
  const doneCount = MISSIONS.filter((m) => doneMap.has(m.key)).length;

  return (
    <>
      <SectionTitle sub="Tujuan akhir semua latihan di aplikasi: tampil nyata di depan orang sungguhan. Selesaikan berurutan, sekecil apa pun langkahnya.">
        Misi Tampil Nyata ({doneCount}/{MISSIONS.length})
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
                  {isDone && rec?.note && <p className="mt-1.5 rounded-xl bg-[var(--amber-soft)] p-2.5 text-sm text-[var(--text)]">“{rec.note}”</p>}
                  {!isDone && (
                    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                      <input
                        {...FIELDS.setMissionDone.note}
                        value={notes[m.key] ?? ""}
                        onChange={(e) => setNotes((n) => ({ ...n, [m.key]: e.target.value }))}
                        placeholder="Catatan singkat setelah melakukannya (opsional)"
                        aria-label={`Catatan untuk misi: ${m.title}`}
                        className="min-w-0 flex-1 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
                      />
                      <button
                        type="button"
                        data-sound="correct"
                        onClick={() => toggle.mutate({ missionKey: m.key, done: true, note: (notes[m.key] ?? "").trim() })}
                        className="btn-3d border-[#e6a800] shrink-0 rounded-2xl bg-[#ffc800] px-4 py-2.5 text-sm font-extrabold text-[#7a5200]"
                      >
                        Sudah Kulakukan · +{XP.mission} XP ✓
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
          {evaluations.map((e) => (
            <EvaluationCard key={e.id} ev={e} topic="Evaluasi AI sesi ini" />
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
