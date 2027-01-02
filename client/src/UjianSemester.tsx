// Layar Ujian Semester CAMPURAN: intro -> soal transfer satu per
// layar (tanpa suara) -> performa bicara terekam di menu Latihan ->
// refleksi -> hasil. Klaim "lulus" hanya bila kuis 70+ DAN performa
// terbukti DAN refleksi ada; tanpa bukti bicara statusnya belum
// dinilai, bukan lulus. Belajar tidak dikunci: kuis 70+ saja membuka
// semester berikutnya, performa/refleksi boleh menyusul dan diulang
// tanpa batas. Ketik bukan bukti bicara, rekaman privat, AI bukan
// hakim tunggal.
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, ChevronRight, GraduationCap, RotateCcw } from "lucide-react";
import { api } from "./api";
import { PERFORMA_UJIAN, REFLEKSI_UJIAN_MIN, SKOR_LULUS, kunciRefleksiUjian, semesterInfo, skorUjian, statusUjian, topikPerformaUjian } from "./ujian";
import { RUBRIK_LATIHAN } from "./kurikulum-akademik";
import { soalTransferUjian } from "./soal-transfer";
import { CharacterAvatar, Mascot, SpeechBubble } from "./game-ui";
import { playSound } from "./sound";
import type { AppState } from "./types";

export function UjianSemester({
  state,
  semester,
  onBack,
  onLanjut,
  onPractice,
}: {
  state: AppState;
  semester: number;
  onBack: () => void;
  /** Sesudah lulus: ke pertemuan pertama semester berikutnya / wisuda. */
  onLanjut: () => void;
  /** Performa ujian campuran direkam di menu Latihan. */
  onPractice?: (topic: string, targetSeconds?: number) => void;
}) {
  const queryClient = useQueryClient();
  const info = semesterInfo(semester);
  const soal = soalTransferUjian(info.mataKuliah);
  const best = skorUjian(state, semester);
  const [phase, setPhase] = useState<"intro" | "soal" | "performa" | "hasil">("intro");
  const [refleksiUjian, setRefleksiUjian] = useState(() => {
    try { return window.localStorage.getItem(kunciRefleksiUjian(semester)) ?? ""; } catch { return ""; }
  });
  const [idx, setIdx] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [error, setError] = useState("");

  const benar = answers.filter((a, i) => a === soal[i]?.correct).length;
  const skor = soal.length > 0 ? Math.round((benar / soal.length) * 100) : 0;
  const kuisLulus = skor >= SKOR_LULUS;
  // Status penuh membaca skor terbaik tersimpan + performa + refleksi.
  const status = statusUjian(
    { exams: { ...state.exams, [String(semester)]: Math.max(best, skor) }, activity: state.activity },
    semester,
    refleksiUjian,
  );
  const lulus = status.lulus;

  const save = useMutation({
    mutationFn: (score: number) => api.saveSemesterExam({ semester, score }),
    onError: () => setError("Skor gagal disimpan. Periksa koneksi, lalu ketuk Simpan Skor lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  useEffect(() => {
    document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [phase, idx]);

  const mulai = () => {
    setAnswers([]);
    setIdx(0);
    setPick(null);
    setError("");
    setPhase("soal");
  };

  const jawabLanjut = () => {
    if (pick === null) return;
    const next = [...answers, pick];
    setAnswers(next);
    setPick(null);
    if (idx + 1 >= soal.length) {
      const b = next.filter((a, i) => a === soal[i]?.correct).length;
      const s = Math.round((b / soal.length) * 100);
      playSound(s >= SKOR_LULUS ? "complete" : "retry");
      save.mutate(s);
      setPhase("performa");
    } else {
      setIdx(idx + 1);
    }
  };

  const header = (
    <div className="flex items-center gap-3 pt-1">
      <button
        type="button"
        onClick={onBack}
        aria-label="Kembali ke peta kuliah"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] font-bold text-[var(--dim)]"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <div className="min-w-0">
        <p className="text-[12px] font-black tracking-wide text-[#7c3aed] uppercase">
          Ujian Semester {semester} · {info.judul}
        </p>
        <h1 className="font-display text-[20px] leading-tight font-black text-[var(--text)]">
          {semester === 8 ? "Ujian Akhir Semester 8" : `Naik ke Semester ${semester + 1}`}
        </h1>
      </div>
    </div>
  );

  if (phase === "intro") {
    return (
      <div className="w-full">
        {header}
        <div className="pop-in mt-3">
          <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={60} name="Bibo · Ujian semester" className="text-left">
            <span className="text-[15.5px] leading-relaxed">
              Ujian campuran tiga bagian: {soal.length} soal transfer situasi BARU dari {info.mataKuliah.map((m) => m.title).join(" dan ")},
              lalu performa bicara terekam dan refleksi. Tekniknya sudah diajarkan; situasinya baru,
              untuk membuktikan kamu bisa memakainya — bukan cuma memilih jawaban.
            </span>
          </SpeechBubble>
          <ul className="mt-3 space-y-1.5 rounded-2xl bg-[var(--surface-2)] px-3.5 py-3 text-[13.5px] leading-snug font-bold text-[var(--text)]">
            <li>{status.kuisLulus ? "✓" : "○"} Kuis transfer skor {SKOR_LULUS}+{best > 0 ? ` (terbaikmu ${best})` : ""}. Soal tanpa suara, pembahasan sesudah menjawab.</li>
            <li>{status.performa ? "✓" : "○"} Performa bicara terekam di menu Latihan{status.performa ? ` (${status.performaJumlah} percobaan, terbaik ${status.performaDetikTerbaik} detik)` : ""}. Ketik bukan bukti bicara; rekamanmu privat.</li>
            <li>{status.refleksi ? "✓" : "○"} Refleksi tertulis singkat sesudah performa.</li>
            <li><strong>Lulus</strong> hanya bila ketiganya ada. Tanpa bukti bicara statusnya <strong>belum dinilai</strong>, bukan lulus.</li>
            <li>Belajar tidak dikunci: kuis {SKOR_LULUS}+ saja{semester < 8 ? ` membuka Semester ${semester + 1}` : " membuka jalan Wisuda"}, performa/refleksi boleh menyusul dan diulang tanpa batas, tanpa hukuman.</li>
          </ul>
          <button
            type="button"
            onClick={mulai}
            className="btn-3d sticky-action-safe mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-[#5b21b6] bg-[#7c3aed] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)]"
          >
            <GraduationCap className="h-5 w-5" aria-hidden="true" /> Mulai Bagian Kuis
          </button>
          {onPractice && !status.performa && (
            <button
              type="button"
              onClick={() => onPractice(topikPerformaUjian(semester), PERFORMA_UJIAN[semester]?.detik ?? 120)}
              className="btn-3d mt-2 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white"
            >
              Rekam Performa Dulu di Menu Latihan
            </button>
          )}
          <button type="button" onClick={() => setPhase("performa")} className="mt-1 w-full py-2 font-bold text-[var(--dim)] underline">
            Lihat bagian performa &amp; refleksi
          </button>
          <button type="button" onClick={onBack} className="mt-1 w-full py-2 font-bold text-[var(--dim)] underline">
            Nanti saja, kembali ke peta
          </button>
        </div>
      </div>
    );
  }
  if (phase === "soal") {
    const s = soal[idx]!;
    const answered = pick !== null;
    return (
      <div className="w-full">
        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onBack}
            aria-label="Keluar ujian, kembali ke peta kuliah"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] font-bold text-[var(--dim)]"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div
            className="h-4 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)]"
            role="progressbar"
            aria-valuenow={idx + 1}
            aria-valuemax={soal.length}
            aria-label={`Soal ${idx + 1} dari ${soal.length}`}
          >
            <div className="progress-fill h-full rounded-full bg-[#7c3aed]" style={{ width: `${((idx + 1) / soal.length) * 100}%` }} />
          </div>
          <span className="shrink-0 text-sm font-black text-[var(--dim)]">{idx + 1}/{soal.length}</span>
        </div>
        <p className="mt-2 text-[12px] font-black tracking-wide text-[#7c3aed] uppercase">
          Ujian Semester {semester} · {s.mkKode} {s.mkTitle}
        </p>
        <h1 className="font-display text-[17px] leading-snug font-black text-[var(--text)]">{s.q}</h1>
        <div className="pop-in mt-2.5 space-y-2" key={idx}>
          {s.options.map((o, i) => {
            const picked = pick === i;
            const showRight = answered && i === s.correct;
            return (
              <button
                key={o}
                type="button"
                aria-pressed={picked}
                data-sound="none"
                disabled={answered}
                onClick={() => setPick(i)}
                className={`btn-3d flex w-full items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left text-[14.5px] leading-snug font-bold ${
                  showRight
                    ? "border-[var(--accent-strong)] bg-[var(--accent-soft)] text-[var(--text)]"
                    : picked
                      ? "border-[#c77400] bg-[var(--amber-soft)] text-[var(--text)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
                }`}
              >
                <span className="min-w-0 flex-1">{o}</span>
                {showRight && <Check className="h-5 w-5 shrink-0 text-[var(--accent-text)]" strokeWidth={3} aria-hidden="true" />}
              </button>
            );
          })}
          {answered && (
            <p
              role="status"
              className={`rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug font-bold text-[var(--text)] ${
                pick === s.correct ? "bg-[var(--accent-soft)]" : "bg-[var(--amber-soft)]"
              }`}
            >
              <span className="font-black">{pick === s.correct ? "Betul. " : "Belum tepat, dan itu wajar. "}</span>
              {s.why.replace(/^Pembahasan:\s*/, "")}
            </p>
          )}
          <button
            type="button"
            data-sound="none"
            disabled={!answered}
            onClick={jawabLanjut}
            className="btn-3d sticky-action-safe flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[#5b21b6] bg-[#7c3aed] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)] disabled:opacity-50"
          >
            {!answered ? "Pilih Jawaban Dulu" : idx + 1 >= soal.length ? "Lihat Hasil" : "Soal Berikutnya"}
            {answered && <ChevronRight className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    );
  }


  if (phase === "performa") {
    const performaInfo = PERFORMA_UJIAN[semester] ?? { prompt: "Bicara memakai teknik semester ini di situasi baru.", detik: 120 };
    return (
      <div className="w-full">
        {header}
        <div className="pop-in mt-3">
          <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={52} name="Bu Laras · Performa & refleksi ujian" className="text-left">
            Bagian performa: {performaInfo.prompt} Rekam suaramu di menu Latihan (sekitar {Math.round(performaInfo.detik / 60)} menit, minimal 30 detik terbukti).
            Boleh diulang tanpa batas, percobaan terbaik yang dibaca. Rekaman privat di perangkatmu dan tidak wajib dikirim ke AI.
          </SpeechBubble>
          <ul className="mt-3 space-y-1.5 rounded-2xl bg-[var(--surface-2)] px-3.5 py-3 text-[13.5px] leading-snug font-bold text-[var(--text)]" aria-label="Status tiga bagian ujian">
            <li>{status.kuisLulus ? "✓" : "○"} Kuis transfer {status.skor > 0 ? `skor terbaik ${status.skor}` : "belum dikerjakan"}</li>
            <li>{status.performa ? "✓" : "○"} Performa terekam{status.performa ? ` — ${status.performaJumlah} percobaan, terbaik ${status.performaDetikTerbaik} detik` : " — belum ada. Tanpa ini status ujian belum dinilai, bukan lulus"}</li>
            <li>{status.refleksi ? "✓" : "○"} Refleksi tertulis{status.refleksi ? "" : ` — minimal ${REFLEKSI_UJIAN_MIN} huruf`}</li>
          </ul>
          <details className="mt-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
            <summary className="min-h-[44px] cursor-pointer py-2 text-[14px] font-black text-[var(--text)]" aria-label="Rubrik performa ujian">
              Rubrik performa — yang dilihat, bukan vonis tunggal
            </summary>
            <ul className="list-disc space-y-0.5 pb-2 pl-5 text-[13.5px] leading-snug font-semibold text-[var(--text)]">
              {RUBRIK_LATIHAN.map((r) => (
                <li key={r.id}><strong>{r.label}:</strong> {r.petunjuk}</li>
              ))}
            </ul>
            <p className="pb-2 text-[12.5px] leading-snug font-semibold text-[var(--dim)]">
              Nilai dirimu dengan rubrik ini, minta satu pendengar manusia bila bisa, atau pakai penilaian AI di menu Latihan sebagai pendapat tambahan.
              AI bukan hakim tunggal dan bisa keliru; bukti rekaman + refleksimu yang utama. Ketik bukan bukti bicara.
            </p>
          </details>
          {onPractice && (
            <button
              type="button"
              onClick={() => onPractice(topikPerformaUjian(semester), performaInfo.detik)}
              className="btn-3d mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white"
            >
              {status.performa ? "Rekam Performa Lagi (Percobaan Terbaik)" : "Rekam Performa di Menu Latihan"}
            </button>
          )}
          <label htmlFor="refleksi-ujian" className="mt-4 block text-sm font-black text-[var(--text)]">
            Refleksi ujianmu (tersimpan di perangkat ini)
          </label>
          <textarea
            id="refleksi-ujian"
            value={refleksiUjian}
            maxLength={600}
            rows={4}
            onChange={(e) => {
              setRefleksiUjian(e.target.value);
              try { window.localStorage.setItem(kunciRefleksiUjian(semester), e.target.value); } catch { /* abaikan */ }
            }}
            placeholder="Situasi barunya apa? Kalimat/teknik apa yang kamu pakai? Hasilnya? Yang akan kamu ubah?"
            className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--text)]"
          />
          <p className="mt-1 text-[12.5px] font-bold text-[var(--dim)]" role="status">
            {refleksiUjian.trim().length >= REFLEKSI_UJIAN_MIN
              ? "Refleksi cukup. ✓"
              : `Tulis ${Math.max(0, REFLEKSI_UJIAN_MIN - refleksiUjian.trim().length)} huruf lagi supaya refleksi tercatat.`}
          </p>
          <button
            type="button"
            onClick={() => setPhase("hasil")}
            className="btn-3d sticky-action-safe mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-[#5b21b6] bg-[#7c3aed] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)]"
          >
            Lihat Hasil Ujian <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPhase("hasil")} className="mt-1 w-full py-2 font-bold text-[var(--dim)] underline">
            Lewati performa &amp; refleksi — belajar lanjut tetap terbuka, status belum dinilai
          </button>
        </div>
      </div>
    );
  }

  // Hasil
  const salah = soal
    .map((s, i) => ({ s, pick: answers[i] ?? null }))
    .filter(({ s, pick: p }) => p !== s.correct);
  const salahPerMk = info.mataKuliah
    .map((mk) => ({ mk, n: salah.filter(({ s }) => s.mkKode === mk.kode).length }))
    .filter((x) => x.n > 0);

  return (
    <div className="w-full">
      {header}
      <div className="pop-in mt-3 text-center">
        <div className="flex items-end justify-center gap-2">
          <CharacterAvatar character="tini" mood="semangat" pose="tepuk" size={48} decorative />
          <Mascot size={72} mood={lulus ? "bangga" : "semangat"} pose="tepuk" />
          <CharacterAvatar character="raka" mood={lulus ? "bangga" : "senang"} pose="tepuk" size={48} decorative />
        </div>
        <h2 className="font-display mt-2 text-[26px] leading-tight font-black text-[var(--text)]">
          {lulus
            ? `Lulus! Skor kuis ${status.skor}`
            : kuisLulus || status.kuisLulus
              ? "Kuis lulus — ujian belum dinilai penuh"
              : `Skor kuis ${skor} — sedikit lagi`}
        </h2>
        <p className="mt-1 text-[14px] font-bold text-[var(--dim)]">
          {answers.length > 0 ? `${benar} dari ${soal.length} soal betul · ` : ""}kuis lulus mulai {SKOR_LULUS}
          {best > skor && answers.length > 0 ? ` · skor terbaikmu tetap ${best}` : ""}
        </p>
        <ul className="mx-auto mt-3 max-w-sm space-y-1 rounded-2xl bg-[var(--surface-2)] px-3.5 py-3 text-left text-[13.5px] leading-snug font-bold text-[var(--text)]" aria-label="Status tiga bagian ujian">
          <li>{status.kuisLulus ? "✓" : "○"} Kuis transfer{status.skor > 0 ? ` — skor terbaik ${status.skor}` : ""}</li>
          <li>{status.performa ? "✓" : "○"} Performa bicara terekam{status.performa ? ` — terbaik ${status.performaDetikTerbaik} detik` : " — belum ada"}</li>
          <li>{status.refleksi ? "✓" : "○"} Refleksi tertulis{status.refleksi ? "" : " — belum cukup"}</li>
        </ul>
        <SpeechBubble
          character={lulus ? "laras" : "raka"}
          mood={lulus ? "bangga" : "senang"}
          pose="bicara"
          avatarSize={48}
          name={lulus ? "Bu Laras · Gurumu" : "Raka · Teman latihanmu"}
          className="mx-auto mt-3 max-w-sm text-left"
        >
          {lulus
            ? semester === 8
              ? "Ujian akhir lulus penuh: kuis, performa terekam, dan refleksi. Wisuda juga menunggu bukti lintas mata kuliah dan portofolio di Profil."
              : `Semester ${semester} lulus penuh: kuis, performa terekam, dan refleksi. Semester ${semester + 1} terbuka di atas peta — naik satu tingkat lagi.`
            : status.kuisLulus
              ? `Kuisnya lulus dan belajar berikutnya terbuka. Klaim lulus ujiannya menunggu: ${status.kurang.join(", ")}. Boleh menyusul kapan kamu siap, tanpa hukuman dan tanpa mengulang kuis.`
              : "Belum lulus bukan gagal. Baca ulasan di bawah, ulangi pertemuan yang ditunjuk, lalu coba lagi. Skor terbaikmu tidak akan turun."}
        </SpeechBubble>

        {!status.kuisLulus && salahPerMk.length > 0 && (
          <div className="mx-auto mt-3 max-w-sm rounded-2xl border-2 border-[var(--amber)] bg-[var(--amber-soft)] px-3.5 py-3 text-left">
            <p className="font-display text-[15px] font-black text-[var(--text)]">Ulasan terarah untukmu</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[13.5px] leading-snug font-semibold text-[var(--text)]">
              {salahPerMk.map(({ mk, n }) => (
                <li key={mk.kode}>
                  {mk.kode} {mk.title}: {n} soal terlewat — ulangi pertemuan {mk.from}–{mk.to} di peta, terutama pendalamannya.
                </li>
              ))}
            </ul>
          </div>
        )}
        {!status.kuisLulus && salah.length > 0 && (
          <div className="mx-auto mt-3 max-w-sm space-y-2 text-left">
            {salah.map(({ s }) => (
              <div key={s.q} className="rounded-2xl bg-[var(--surface-2)] px-3.5 py-2.5">
                <p className="text-[13.5px] leading-snug font-black text-[var(--text)]">{s.q}</p>
                <p className="mt-1 text-[13.5px] leading-snug font-semibold text-[var(--text)]">
                  <span className="font-black">Yang tepat:</span> {s.options[s.correct]}
                </p>
                <p className="mt-0.5 text-[13px] leading-snug font-semibold text-[var(--dim)]">{s.why}</p>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="mx-auto mt-3 max-w-sm">
            <p role="alert" className="rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">{error}</p>
            <button
              type="button"
              onClick={() => save.mutate(skor)}
              className="btn-3d mt-2 w-full rounded-2xl border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-black text-[var(--text)]"
            >
              Simpan Skor Lagi
            </button>
          </div>
        )}

        <div className="mx-auto mt-4 max-w-sm space-y-2">
          {status.kuisLulus ? (
            <button
              type="button"
              onClick={onLanjut}
              className="btn-3d sticky-action-safe flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)]"
            >
              {lulus
                ? semester === 8 ? "Lanjut ke Bukti Wisuda" : `Lanjut Semester ${semester + 1}`
                : semester === 8 ? "Lanjut Belajar — Performa Menyusul" : `Lanjut Semester ${semester + 1} — Performa Menyusul`}
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={mulai}
              className="btn-3d sticky-action-safe flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-[#5b21b6] bg-[#7c3aed] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)]"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" /> Coba Lagi
            </button>
          )}
          {!lulus && (
            <button
              type="button"
              onClick={() => setPhase("performa")}
              className="btn-3d flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white"
            >
              Lengkapi Performa &amp; Refleksi
            </button>
          )}
          <button type="button" onClick={onBack} className="w-full py-2 font-bold text-[var(--dim)] underline">
            Kembali ke peta kuliah
          </button>
        </div>
      </div>
    </div>
  );
}
