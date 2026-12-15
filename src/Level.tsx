// Alur pemula Bicara: perkenalan singkat -> 3 pertanyaan mudah -> level
// terpandu 5 langkah. Satu layar, satu tugas, satu tombol utama.
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, ChevronRight, Clock, Mic, Play, RotateCcw, Star, Wind } from "lucide-react";
import { api } from "./api";
import { VIDEOS, WEEKS } from "./curriculum";
import { BOSSES, XP, computeGame, dayStars } from "./game";
import { Mascot, Stars } from "./game-ui";
import type { AppState } from "./types";

/* Judul level dibuat manusiawi; tugas aslinya tetap dari rencana 28 hari. */
export const LEVEL_INFO: { title: string; goal: string; example: string }[] = [
  { title: "Suara Pertamaku", goal: "Hari ini kamu cuma bicara sendiri di kamar. Tidak ada yang menonton.", example: "Contoh topik gampang: “Saya suka kopi karena…” lalu sebutkan 3 alasan pendek." },
  { title: "Susun Bicara Pendek", goal: "Belajar menyusun bicara supaya tidak bingung di tengah jalan.", example: "Caranya gampang: Pendapat → Alasan → Contoh → Ulangi pendapat." },
  { title: "Dengar Suaraku Sendiri", goal: "Rekam suaramu sebentar, lalu dengarkan tanpa menghakimi.", example: "Cukup 1 menit cerita kegiatan hari ini. Aneh mendengar suara sendiri itu normal." },
  { title: "Napas Tenang Dulu", goal: "Napas pelan membuat grogi turun. Baru setelah itu bicara.", example: "Tarik napas 4 hitungan, tahan 4, hembuskan 4, tahan 4. Ulangi beberapa kali." },
  { title: "Video Pertamaku", goal: "Pertama kali rekam wajahmu bicara. Hanya untuk kamu sendiri.", example: "Letakkan HP setinggi mata, berdiri, bicara 1 menit. Tidak perlu bagus." },
  { title: "Perbaiki Satu Hal Saja", goal: "Tidak usah perbaiki semuanya. Satu hal kecil saja hari ini.", example: "Misalnya bicara lebih pelan, atau senyum di awal. Pilih satu." },
  { title: "Lihat Kemajuanku", goal: "Hari santai. Bandingkan rekaman awal dan rekaman terakhirmu.", example: "Perhatikan satu hal yang sudah lebih baik. Itu bukti kamu maju." },
  { title: "Bicara Pelan dan Jelas", goal: "Bicara pelan terdengar lebih percaya diri daripada bicara cepat.", example: "Baca satu paragraf: cepat, lalu lambat, lalu pakai jeda. Rasakan bedanya." },
  { title: "Diam Itu Boleh", goal: "Ganti kata “eee…” dengan diam sebentar. Diam itu wajar.", example: "Saat lupa kata, berhenti 2 detik, napas, lalu lanjut. Pendengar tidak keberatan." },
  { title: "Suara yang Terdengar", goal: "Latih suara supaya jelas sampai ke orang paling belakang.", example: "Bicara ke dinding seberang ruangan. Buka mulut lebih lebar." },
  { title: "Awal yang Lancar", goal: "Kalau kalimat pertama lancar, grogi biasanya langsung turun.", example: "Latih kalimat pembukamu 10 kali sampai hafal jalannya." },
  { title: "Hitung Kata Pengisi", goal: "Kenali kata “eee, anu, kayak” supaya bisa dikurangi pelan-pelan.", example: "Tidak perlu nol. Berkurang sedikit saja sudah bagus." },
  { title: "Bicara Sambil Bergerak", goal: "Bergerak pelan membantu napas dan membuat bicara lebih alami.", example: "Jalan pelan di ruangan sambil bicara 3 menit." },
  { title: "Bukti Kemajuanku", goal: "Lihat lagi rekaman lama dan baru. Tulis kemajuanmu.", example: "Tulis 3 hal yang sekarang lebih baik dari minggu pertama." },
  { title: "Susun Cerita 3 Bagian", goal: "Bicara yang rapi punya awal, isi, dan penutup.", example: "Awal sebentar, isi 3 poin, penutup sebentar. Sesederhana itu." },
  { title: "Cukup Bawa Catatan Kecil", goal: "Kamu tidak perlu hafal semua kata. Catatan poin saja cukup.", example: "Tulis 3 kata kunci di kertas kecil. Lihat seperlunya saja." },
  { title: "Bicara ke Satu Orang", goal: "Langkah berani pertama: bicara di depan 1 orang yang kamu percaya.", example: "Minta dia memberi 1 pujian dan 1 saran saja. Tidak lebih." },
  { title: "Sambungkan Poin-Poin", goal: "Kata sambung membuat bicaramu gampang diikuti.", example: "Pakai: “pertama… selain itu… terakhir…”." },
  { title: "Lihat Mata Pendengar", goal: "Kontak mata membuat pendengar merasa diajak bicara.", example: "Lihat satu orang untuk satu kalimat, lalu pindah ke orang lain." },
  { title: "Bicara Dadakan", goal: "Latih bicara tanpa persiapan, pakai cara Pendapat–Alasan–Contoh.", example: "Ambil topik apa saja, bicara 1 menit. Salah-salah sedikit tidak apa-apa." },
  { title: "Latihan Seperti Asli", goal: "Coba bicara 3 menit penuh, seperti tampil sungguhan.", example: "Setelah selesai, jawab 2 pertanyaan. Catat rasa grogimu." },
  { title: "Gladi Bersih", goal: "Latihan terakhir sebelum tampil, semirip mungkin dengan aslinya.", example: "Pakai baju yang akan dipakai tampil. Berdiri di tempat yang mirip." },
  { title: "Di Depan Beberapa Orang", goal: "Bicara di depan 3–5 orang yang aman: keluarga atau teman.", example: "Mereka di pihakmu. Selesai bicara saja sudah menang." },
  { title: "Kalau Pikiran Kosong", goal: "Lupa kata itu biasa. Ada cara gampang untuk lanjut lagi.", example: "Berhenti, minum air, ulangi kalimat terakhir, lihat catatan kecilmu." },
  { title: "Siap Ditanya", goal: "Siapkan jawaban untuk pertanyaan yang paling mungkin muncul.", example: "Jawab pendek: pendapat, alasan, contoh. Selesai." },
  { title: "Hari Tampilku", goal: "Hari ini kamu tampil sungguhan di depan kelompok kecil.", example: "Grogi sedikit itu wajar. Yang penting: mulai, dan selesaikan." },
  { title: "Belajar dari Rekaman", goal: "Lihat rekaman tampilmu dan ambil pelajarannya dengan tenang.", example: "Tulis: yang berhasil, dan satu hal untuk diperbaiki lain kali." },
  { title: "Rencanakan Berikutnya", goal: "Supaya tidak berhenti, jadwalkan kesempatan bicara berikutnya.", example: "Dalam 2 minggu: komunitas, acara keluarga, atau presentasi kecil." },
];

export function levelTitle(day: number): string {
  return LEVEL_INFO[day - 1]?.title ?? `Level ${day}`;
}

function BigButton({
  children,
  onClick,
  disabled,
  tone = "green",
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  tone?: "green" | "soft";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`btn-3d flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-black tracking-wide uppercase disabled:opacity-60 ${
        tone === "green"
          ? "border-[var(--accent-strong)] bg-[var(--accent)] text-white"
          : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
      }`}
    >
      {children}
    </button>
  );
}

/* ---------- Perkenalan 3 layar + 3 pertanyaan mudah ---------- */

const INTRO = [
  {
    title: "Halo, aku Bibo!",
    text: "Aplikasi ini membantumu berani bicara di depan orang. Pelan-pelan saja, dari yang paling gampang.",
  },
  {
    title: "Caranya gampang",
    text: "Selesaikan satu level kecil setiap hari, sekitar 10 menit. Selesai satu level, lanjut level berikutnya. Itu saja.",
  },
  {
    title: "Grogi itu normal",
    text: "Tidak apa-apa kalau grogi. Semua orang begitu. Di sini tidak ada hukuman dan tidak ada yang menertawakanmu.",
  },
];

const FEARED_SHORT = [
  "Presentasi di kelas / kantor",
  "Bicara di acara keluarga / komunitas",
  "Diminta bicara dadakan",
  "Bicara dengan orang baru / atasan",
];
const EXPERIENCE_SHORT = [
  "Belum pernah bicara di depan orang",
  "Pernah, tapi selalu sangat grogi",
  "Pernah, kadang lancar kadang tidak",
];

export function StartFlow({
  state,
  onStartLevel1,
  onSkipAll,
  skipQuestions = false,
}: {
  state: AppState;
  onStartLevel1: () => void;
  onSkipAll: () => void;
  skipQuestions?: boolean;
}) {
  const queryClient = useQueryClient();
  const [screen, setScreen] = useState(0); // 0-2 perkenalan, 3-5 pertanyaan
  const [anxiety, setAnxiety] = useState<number | null>(null);
  const [feared, setFeared] = useState<string | null>(null);
  const [experience, setExperience] = useState<string | null>(null);
  const [error, setError] = useState("");

  const save = useMutation({
    mutationFn: (experience: string) =>
      api.saveAssessment({
        name: state.profile?.name ?? "",
        baselineAnxiety: anxiety ?? 5,
        fearedSituation: feared ?? FEARED_SHORT[0]!,
        experience,
        goal: state.profile?.goal ?? "",
        dailyMinutes: 10,
        startRung: (anxiety ?? 5) >= 8 ? 1 : (anxiety ?? 5) >= 6 ? 2 : (anxiety ?? 5) >= 4 ? 3 : 4,
      }),
    onSuccess: () => {
      setError("");
      onStartLevel1();
    },
    onError: () => setError("Gagal menyimpan. Periksa koneksi, lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const dots = (
    <div className="flex justify-center gap-1.5" aria-hidden="true">
      {(skipQuestions ? [0, 1, 2] : [0, 1, 2, 3, 4, 5]).map((i) => (
        <span key={i} className={`h-2 w-6 rounded-full ${i <= screen ? "bg-[var(--accent)]" : "bg-[var(--surface-2)]"}`} />
      ))}
    </div>
  );

  const optionBtn = (label: string, onClick: () => void, selected = false) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`btn-3d flex w-full items-center justify-between gap-2 rounded-2xl px-4 py-3.5 text-left font-bold ${
        selected
          ? "border-[var(--accent-strong)] bg-[var(--accent-soft)] text-[var(--text)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
      }`}
    >
      {label}
      {selected ? (
        <Check className="h-5 w-5 shrink-0 text-[var(--accent-text)]" strokeWidth={3} aria-hidden="true" />
      ) : (
        <ChevronRight className="h-5 w-5 shrink-0 text-[var(--dim)]" aria-hidden="true" />
      )}
    </button>
  );

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col pt-2">
      <div className="flex items-center justify-between">
        {screen > 0 ? (
          <button type="button" onClick={() => setScreen(screen - 1)} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
            <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali
          </button>
        ) : (
          <span />
        )}
        <button type="button" onClick={onSkipAll} className="py-2 font-bold text-[var(--dim)] underline">
          Lewati
        </button>
      </div>

      <div className="pop-in flex flex-1 flex-col justify-center py-4 text-center" key={screen}>
        <div className="flex justify-center">
          <Mascot size={130} />
        </div>
        {screen < 3 && (
          <>
            <h1 className="font-display mt-2 text-3xl font-black text-[var(--text)]">{INTRO[screen]!.title}</h1>
            <p className="mx-auto mt-2 max-w-sm text-base leading-relaxed font-semibold text-[var(--dim)]">{INTRO[screen]!.text}</p>
            <div className="mt-6">
              <BigButton onClick={() => (screen === 2 && skipQuestions ? onStartLevel1() : setScreen(screen + 1))}>{screen === 2 ? "Siap, Mulai" : "Lanjut"}</BigButton>
            </div>
          </>
        )}
        {screen === 3 && (
          <>
            <h1 className="font-display mt-2 text-2xl font-black text-[var(--text)]">3 pertanyaan mudah dulu ya</h1>
            <p className="mt-2 font-semibold text-[var(--dim)]">Supaya level pertamamu pas untukmu. Tidak ada jawaban salah.</p>
            <p className="mt-5 text-lg font-extrabold text-[var(--text)]">1. Seberapa grogi kamu bicara di depan orang?</p>
            <div className="mt-3 space-y-2 text-left">
              {[
                ["🙂 Sedikit saja", 3],
                ["😐 Lumayan grogi", 5],
                ["😟 Grogi sekali", 7],
                ["😰 Sangat grogi / panik", 9],
              ].map(([label, value]) =>
                optionBtn(
                  label as string,
                  () => {
                    setAnxiety(value as number);
                    setScreen(4);
                  },
                  anxiety === value,
                ),
              )}
            </div>
          </>
        )}
        {screen === 4 && (
          <>
            <p className="mt-4 text-lg font-extrabold text-[var(--text)]">2. Yang paling membuatmu takut?</p>
            <div className="mt-3 space-y-2 text-left">
              {FEARED_SHORT.map((f) =>
                optionBtn(
                  f,
                  () => {
                    setFeared(f);
                    setScreen(5);
                  },
                  feared === f,
                ),
              )}
            </div>
          </>
        )}
        {screen === 5 && (
          <>
            <p className="mt-4 text-lg font-extrabold text-[var(--text)]">3. Sudah pernah bicara di depan orang?</p>
            <div className="mt-3 space-y-2 text-left">
              {EXPERIENCE_SHORT.map((e) =>
                optionBtn(
                  e,
                  () => {
                    setExperience(e);
                    if (!save.isPending) save.mutate(e);
                  },
                  experience === e,
                ),
              )}
            </div>
            {save.isPending && <p className="mt-3 font-semibold text-[var(--dim)]">Menyimpan…</p>}
            {error && (
              <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">
                {error}
              </p>
            )}
          </>
        )}
      </div>
      <div className="mt-4 pb-2">{dots}</div>
    </div>
  );
}

/* ---------- Level terpandu 5 langkah ---------- */

export function GuidedLevel({
  state,
  day,
  step,
  setStep,
  onBack,
  onNextDay,
  onPractice,
  onToolkit,
}: {
  state: AppState;
  day: number;
  step: number;
  setStep: (s: number) => void;
  onBack: () => void;
  onNextDay: (day: number) => void;
  onPractice: (topic: string) => void;
  onToolkit: () => void;
}) {
  const queryClient = useQueryClient();
  const info = LEVEL_INFO[day - 1]!;
  const week = WEEKS[Math.floor((day - 1) / 7)]!;
  const task = week.days.find((d) => d.day === day)?.task ?? "";
  const rec = state.days.find((d) => d.day === day);
  // Ditangkap sekali saat level dibuka: setelah simpan, data segar membuat
  // rec.done=true — tanpa ini pesan selesai berubah jadi "mengulang".
  const [wasDone] = useState(() => rec?.done ?? false);
  // Selesai sekali dalam kunjungan ini: pengulangan berikutnya tidak memberi
  // XP baru, jadi pesannya harus berubah jadi pesan mengulang.
  const [completedThisVisit, setCompletedThisVisit] = useState(false);
  const [repeatMessage, setRepeatMessage] = useState(wasDone);
  const [feeling, setFeeling] = useState<number | null>(null);
  const [error, setError] = useState("");
  const video = VIDEOS.find((v) => v.weekNums.includes(week.week));
  const boss = BOSSES[week.week - 1]!;
  const isWeekEnd = day % 7 === 0;
  const bossDone = computeGame(state).bossDone[week.week - 1] ?? false;
  const effectiveBefore = rec && rec.anxietyBefore >= 0 ? rec.anxietyBefore : (state.profile?.baselineAnxiety ?? 5);

  const save = useMutation({
    mutationFn: (after: number) =>
      api.setDayProgress({
        day,
        done: true,
        anxietyBefore: effectiveBefore,
        anxietyAfter: after,
      }),
    onSuccess: () => {
      setError("");
      setRepeatMessage(wasDone || completedThisVisit);
      setCompletedThisVisit(true);
      setStep(5);
    },
    onError: () => setError("Gagal menyimpan. Periksa koneksi, lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const stepNames = ["Tujuan", "Contoh", "Latihan", "Nilai diri", "Selesai"];

  return (
    <div className="w-full">
      <button type="button" onClick={onBack} className="flex items-center gap-1 py-2 font-bold text-[var(--dim)]">
        <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Kembali ke Peta
      </button>

      <p className="text-sm font-extrabold text-[var(--accent-text)]">
        Level {day} dari 28 · Minggu {week.week}
      </p>
      <h1 className="font-display text-3xl leading-tight font-black text-[var(--text)]">{info.title}</h1>
      <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[var(--dim)]">
        <Clock className="h-4 w-4" aria-hidden="true" /> Sekitar 10 menit · Langkah {step} dari 5: {stepNames[step - 1]}
      </p>
      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={`h-2.5 flex-1 rounded-full ${i <= step ? "bg-[var(--accent)]" : "bg-[var(--surface-2)]"}`} />
        ))}
      </div>

      <div className="pop-in mt-5" key={step}>
        {step === 1 && (
          <div className="text-center">
            <div className="flex justify-center">
              <Mascot size={110} />
            </div>
            <div className="game-card mt-2 p-4 text-left">
              <p className="font-bold text-[var(--accent-text)]">Bibo bilang:</p>
              <p className="mt-1 text-lg leading-relaxed font-semibold text-[var(--text)]">{info.goal}</p>
            </div>
            <div className="mt-4">
              <BigButton onClick={() => setStep(2)}>Siap, Lanjut</BigButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-display text-xl font-black text-[var(--text)]">Contohnya begini</h2>
            <div className="game-card mt-3 p-4">
              <p className="text-base leading-relaxed font-semibold text-[var(--text)]">{info.example}</p>
            </div>
            {video && (
              <a
                href={video.url}
                target="_blank"
                rel="noreferrer"
                className="btn-3d mt-3 flex items-center gap-3 rounded-2xl border-[var(--border)] bg-[var(--surface)] p-4 text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ffe3e3] text-[#d92d20]">
                  <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-extrabold text-[var(--text)]">Video bantuan minggu ini (boleh dilewati)</span>
                  <span className="block text-sm font-semibold text-[var(--dim)]">{video.title}</span>
                </span>
              </a>
            )}
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(3)}>Paham, Mulai Latihan</BigButton>
              <BigButton tone="soft" onClick={() => setStep(1)}>Kembali</BigButton>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-display text-xl font-black text-[var(--text)]">Sekarang giliranmu</h2>
            <p className="mt-1 font-semibold text-[var(--dim)]">Lakukan ini pelan-pelan. Tidak perlu sempurna.</p>
            <div className="mt-3 rounded-2xl border-2 border-[var(--accent)] bg-[var(--accent-soft)] p-4">
              <p className="text-lg leading-relaxed font-bold text-[var(--text)]">{task}</p>
            </div>
            <div className="mt-4 space-y-2">
              <BigButton onClick={() => setStep(4)}>
                <Check className="h-5 w-5" aria-hidden="true" /> Sudah Kulakukan
              </BigButton>
              <BigButton
                tone="soft"
                onClick={() => {
                  setStep(4);
                  onPractice(`Level ${day}: ${info.title}`);
                }}
              >
                <Mic className="h-5 w-5" aria-hidden="true" /> Latihan Pakai Rekaman Dulu
              </BigButton>
              <button type="button" onClick={onToolkit} className="flex w-full items-center justify-center gap-1.5 py-2 font-bold text-[var(--accent-text)] underline">
                <Wind className="h-4 w-4" aria-hidden="true" /> Grogi? Tenangkan napas dulu
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="font-display text-xl font-black text-[var(--text)]">Gimana rasanya sekarang?</h2>
            <p className="mt-1 font-semibold text-[var(--dim)]">Pilih yang paling mirip. Jujur saja, ini untuk melihat kemajuanmu.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                ["🙂", "Tenang", 2],
                ["😐", "Lumayan", 4],
                ["😟", "Masih grogi", 6],
                ["😰", "Grogi banget", 8],
              ].map(([face, label, value]) => (
                <button
                  key={label as string}
                  type="button"
                  aria-pressed={feeling === value}
                  onClick={() => setFeeling(value as number)}
                  className={`btn-3d rounded-2xl px-4 py-4 font-extrabold ${
                    feeling === value
                      ? "border-[var(--accent-strong)] bg-[var(--accent)] text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
                  }`}
                >
                  <span className="block text-3xl" aria-hidden="true">{face}</span>
                  {label}
                </button>
              ))}
            </div>
            {error && (
              <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">
                {error}
              </p>
            )}
            <div className="mt-4 space-y-2">
              <BigButton disabled={feeling === null || save.isPending} onClick={() => feeling !== null && save.mutate(feeling)}>
                {save.isPending ? "Menyimpan…" : feeling === null ? "Pilih Dulu di Atas" : "Selesai, Simpan"}
              </BigButton>
              <BigButton tone="soft" onClick={() => setStep(3)}>Kembali ke Latihan</BigButton>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="text-center">
            <div className="flex justify-center">
              <Mascot size={110} />
            </div>
            <div className="mt-1 flex justify-center">
              <Stars value={Math.max(1, dayStars({ done: true, anxietyBefore: effectiveBefore, anxietyAfter: feeling ?? rec?.anxietyAfter ?? -1 }))} size="h-9 w-9" />
            </div>
            <h2 className="font-display mt-2 text-3xl font-black text-[var(--text)]">Level {day} Selesai!</h2>
            <p className="mt-1 font-semibold text-[var(--dim)]">
              {repeatMessage ? "Kamu mengulang level ini. Pengulangan membuatmu makin berani." : `Kerja bagus! Kamu dapat +${XP.day} XP.`}
            </p>
            {isWeekEnd && !bossDone && (
              <p className="mx-auto mt-3 max-w-sm rounded-2xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">
                Minggu {week.week} selesai! Berikutnya: <strong>{boss.title}</strong> — {boss.challenge}
              </p>
            )}
            <div className="mt-5 space-y-2">
              {isWeekEnd && !bossDone ? (
                <BigButton onClick={() => onPractice(boss.topic)}>
                  Mulai Tantangan Akhir Minggu
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </BigButton>
              ) : day < 28 ? (
                <BigButton onClick={() => onNextDay(day + 1)}>
                  Lanjut ke Level {day + 1}
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </BigButton>
              ) : (
                <BigButton onClick={onBack}>
                  <Star className="h-5 w-5" aria-hidden="true" /> Semua Level Selesai — ke Peta
                </BigButton>
              )}
              <BigButton tone="soft" onClick={() => setStep(1)}>
                <RotateCcw className="h-5 w-5" aria-hidden="true" /> Ulangi Level Ini
              </BigButton>
              <button type="button" onClick={onBack} className="w-full py-2 font-bold text-[var(--dim)] underline">
                Kembali ke Peta
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
