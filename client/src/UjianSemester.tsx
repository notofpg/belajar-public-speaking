// Layar Ujian Semester: intro singkat -> soal skenario satu per layar
// (pendek, pas satu layar HP tanpa scroll, judul utuh, tanpa suara)
// -> hasil. Lulus 70+ membuka semester berikutnya. Belum lulus:
// ulasan terarah per mata kuliah + pembahasan soal yang terlewat,
// boleh coba lagi kapan saja, tanpa hukuman dan tanpa skor turun
// (yang disimpan skor terbaik).
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, ChevronRight, GraduationCap, RotateCcw } from "lucide-react";
import { api } from "./api";
import { SKOR_LULUS, semesterInfo, skorUjian } from "./ujian";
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
    try { return window.localStorage.getItem(`bicara-ujian-refleksi-${semester}`) ?? ""; } catch { return ""; }
  });
  const [idx, setIdx] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [error, setError] = useState("");

  const benar = answers.filter((a, i) => a === soal[i]?.correct).length;
  const skor = soal.length > 0 ? Math.round((benar / soal.length) * 100) : 0;
  const lulus = skor >= SKOR_LULUS;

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
              Ujian campuran: {soal.length} soal transfer situasi BARU dari {info.mataKuliah.map((m) => m.title).join(" dan ")}
              {" "}(bukan soal yang sama dengan kuis pelajaran), lalu performa rekam singkat dan refleksi.
              Tekniknya sudah diajarkan; situasinya baru, untuk membuktikan kamu bisa memakainya.
            </span>
          </SpeechBubble>
          <ul className="mt-3 space-y-1.5 rounded-2xl bg-[var(--surface-2)] px-3.5 py-3 text-[13.5px] leading-snug font-bold text-[var(--text)]">
            <li>Lulus: skor {SKOR_LULUS} atau lebih{semester < 8 ? `, Semester ${semester + 1} terbuka` : ". Wisuda juga menunggu bukti rekaman dinilai dan misi nyata"}. </li>
            <li>Belum lulus: dapat ulasan bagian yang perlu diulang, lalu boleh coba lagi. Tanpa hukuman.</li>
            <li>Soal tanpa suara, pembahasan hanya sesudah menjawab. Skor terbaikmu yang disimpan{best > 0 ? ` (sekarang ${best})` : ""}.</li>
            <li>Performa dan refleksi tidak mengunci kelulusan semester; keduanya bukti untuk transkrip dan Wisuda.</li>
          </ul>
          <button
            type="button"
            onClick={mulai}
            className="btn-3d sticky-action-safe mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-[#5b21b6] bg-[#7c3aed] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)]"
          >
            <GraduationCap className="h-5 w-5" aria-hidden="true" /> Mulai Ujian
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
    return (
      <div className="w-full">
        {header}
        <div className="pop-in mt-3">
          <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={52} name="Bu Laras · Performa & refleksi ujian" className="text-left">
            Kuis transfer selesai. Sekarang bagian performa: rekam suara singkat memakai teknik semester ini di situasi baru, lalu tulis refleksinya. Boleh dilewati — kelulusan semester tidak dikunci oleh ini, tapi transkrip dan Wisuda membaca buktinya.
          </SpeechBubble>
          {onPractice && (
            <button
              type="button"
              onClick={() => onPractice(`Ujian Semester ${semester} performa: situasi baru`, 120)}
              className="btn-3d mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white"
            >
              Rekam Performa di Menu Latihan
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
              try { window.localStorage.setItem(`bicara-ujian-refleksi-${semester}`, e.target.value); } catch { /* abaikan */ }
            }}
            placeholder="Situasi barunya apa? Kalimat/teknik apa yang kamu pakai? Hasilnya? Yang akan kamu ubah?"
            className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--text)]"
          />
          <button
            type="button"
            onClick={() => setPhase("hasil")}
            className="btn-3d sticky-action-safe mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-[#5b21b6] bg-[#7c3aed] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)]"
          >
            Lihat Hasil Ujian <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPhase("hasil")} className="mt-1 w-full py-2 font-bold text-[var(--dim)] underline">
            Lewati performa & refleksi — tanpa hukuman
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
          {lulus ? `Lulus! Skor ${skor}` : `Skor ${skor} — sedikit lagi`}
        </h2>
        <p className="mt-1 text-[14px] font-bold text-[var(--dim)]">
          {benar} dari {soal.length} soal betul · lulus mulai {SKOR_LULUS}
          {best > skor ? ` · skor terbaikmu tetap ${best}` : ""}
        </p>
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
              ? "Ujian akhir lulus — itu bukti paham yang kuat. Wisuda juga menunggu rekaman yang dinilai dan misi nyata plus refleksi di menu Latihan dan Profil."
              : `Semester ${semester} tuntas dan ujiannya lulus. Semester ${semester + 1} terbuka di atas peta — naik satu tingkat lagi.`
            : "Belum lulus bukan gagal. Baca ulasan di bawah, ulangi pertemuan yang ditunjuk, lalu coba lagi. Skor terbaikmu tidak akan turun."}
        </SpeechBubble>

        {!lulus && salahPerMk.length > 0 && (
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
        {!lulus && salah.length > 0 && (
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
          {lulus ? (
            <button
              type="button"
              onClick={onLanjut}
              className="btn-3d sticky-action-safe flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 text-base font-black tracking-wide text-white uppercase shadow-[0_6px_16px_rgba(43,51,80,0.18)]"
            >
              {semester === 8 ? "Lanjut ke Bukti Wisuda" : `Lanjut Semester ${semester + 1}`}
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
          <button type="button" onClick={onBack} className="w-full py-2 font-bold text-[var(--dim)] underline">
            Kembali ke peta kuliah
          </button>
        </div>
      </div>
    </div>
  );
}
