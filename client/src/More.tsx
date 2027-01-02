// Menu PENGATURAN (di dalam Profil) — semua pengaturan di satu tempat:
// 1) Profil, 2) Guru AI & API key otomatis, 3) Reset progres,
// 4) bantuan cara pakai. Tidak ada laporan panjang yang membingungkan.
import { useState, useSyncExternalStore } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Check, KeyRound, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { api } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { Card, PageHeader, SectionTitle } from "./components";
import { CharacterAvatar, Mascot, SpeechBubble } from "./game-ui";
import { isSoundEnabled, playSound, setSoundEnabled, subscribeSoundEnabled } from "./sound";
import type { AppState } from "./types";
import { TARGET_CHOICES } from "./DailyTarget";
import { bacaTugasAkademik } from "./akademik-store";
import { latihanAllSessions } from "./latihan-db";
import { todayKey } from "./game";
import { APP_VERSION_LABEL } from "./version";

const FIELDS = actionFields<typeof Actions>();

export function Pengaturan({
  state,
  onResetDone,
}: {
  state: AppState;
  onResetDone?: () => void;
}) {
  return (
    <div className="w-full">
      <PageHeader
        title="Pengaturan"
        sub="Atur suara tombol, nama, target harian, AI, atau reset progres di sini. Kalau bingung, tidak usah diubah — aplikasi tetap bisa dipakai."
        character="laras"
        mood="senang"
        guideName="Bu Laras · Gurumu"
      />
      <SoundSettings />
      <ProfileSettings state={state} />
      <BackupSettings state={state} />
      <details className="mt-2">
        <summary className="min-h-[44px] cursor-pointer py-2 text-[15px] font-black text-[var(--dim)]" aria-label="Buka pengaturan kunci AI sendiri">
          Kunci AI sendiri (opsional, untuk yang paham)
        </summary>
        <AiSettings state={state} />
      </details>
      <ResetProgressCard onResetDone={onResetDone} />
      <HelpCard />
      <p className="mt-6 text-center text-[12.5px] font-bold text-[var(--dim)]">
        Belajar Public Speaking · {APP_VERSION_LABEL}
      </p>
    </div>
  );
}

// Nama lama dipertahankan supaya tautan lama tetap jalan.
export function More({ state }: { state: AppState }) {
  return <Pengaturan state={state} />;
}

/* Pengaturan suara tombol: satu saklar jelas menyala/mati.
   Pilihan tersimpan di perangkat ini dan sama dengan ikon speaker
   di bagian atas layar. */
function SoundSettings() {
  const soundOn = useSyncExternalStore(subscribeSoundEnabled, isSoundEnabled, () => false);

  const toggle = () => {
    if (soundOn) {
      setSoundEnabled(false);
    } else {
      setSoundEnabled(true);
      playSound("select");
    }
  };

  return (
    <div>
      <SectionTitle sub="Bawaannya mati. Nyalakan hanya kalau kamu suka: pop lembut dan pendek saat mengetuk tombol, volume kecil.">
        Suara
      </SectionTitle>
      <Card>
        <div className="flex items-center gap-3">
          <CharacterAvatar character="bibo" mood="senang" pose="bicara" size={52} decorative />
          <div className="min-w-0 flex-1">
            <p className="font-extrabold text-[var(--text)]">Suara ketuk tombol</p>
            <p className="text-sm font-semibold text-[var(--dim)]">
              Sekarang:{" "}
              <span className={soundOn ? "text-[var(--accent-text)]" : "text-[var(--text)]"}>
                {soundOn ? "Menyala" : "Mati"}
              </span>
              . Bunyinya beda tipis untuk tombol utama, pilihan, benar, perlu perbaikan, dan selesai level.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={soundOn}
            aria-label="Suara ketuk tombol"
            data-sound="none"
            onClick={toggle}
            className="flex shrink-0 items-center justify-center rounded-full px-1"
          >
            <span
              aria-hidden="true"
              className={`relative block h-8 w-14 rounded-full transition-colors ${soundOn ? "bg-[var(--accent)]" : "bg-[var(--surface-2)]"}`}
            >
              <span
                className={`absolute top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow transition-all ${
                  soundOn ? "left-7 text-[var(--accent-text)]" : "left-1 text-[var(--dim)]"
                }`}
              >
                {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              </span>
            </span>
          </button>
        </div>
        <p className="mt-3 text-sm font-semibold text-[var(--dim)]">
          Suara mengikuti mode senyap HP sebisa mungkin dan tidak pernah bunyi sendiri. Kalau mau benar-benar diam,
          matikan saklar ini — bisa juga lewat ikon speaker di bagian atas layar.
        </p>
        <button
          type="button"
          data-sound="primary"
          disabled={!soundOn}
          onClick={() => undefined}
          className="btn-3d mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--border)] bg-[var(--surface-2)] px-5 py-3 font-black tracking-wide text-[var(--text)] uppercase disabled:opacity-50"
        >
          <Volume2 className="h-5 w-5" aria-hidden="true" />
          {soundOn ? "Coba Suaranya" : "Suara Sedang Mati"}
        </button>
      </Card>
    </div>
  );
}

function ProfileSettings({ state }: { state: AppState }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(state.profile?.name ?? "");
  const [dailyMinutes, setDailyMinutes] = useState(state.daily.targetMinutes);
  const [goal, setGoal] = useState(state.profile?.goal ?? "");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const save = useMutation({
    mutationFn: async () => {
      await api.updateProfile({ name: name.trim(), dailyMinutes, goal: goal.trim() });
      return api.setDailyTarget({ minutes: dailyMinutes, today: todayKey() });
    },
    onSuccess: () => {
      setError("");
      setNotice("Profil tersimpan.");
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Profil gagal disimpan. Coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  return (
    <div>
      <SectionTitle sub="Nama ini yang menyapamu di menu Profil. Target harian adalah menit belajar aktif yang menyalakan api hari beruntunmu.">
        Profil Saya
      </SectionTitle>
      <Card>
        <div className="flex items-center gap-3">
          <CharacterAvatar character="bibo" mood="senang" pose="bicara" size={52} decorative />
          <div className="min-w-0 flex-1">
            <label htmlFor="nama-profil" className="block text-sm font-extrabold text-[var(--text)]">
              Nama panggilan
            </label>
            <input
              {...FIELDS.updateProfile.name}
              id="nama-profil"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mis. x"
              autoComplete="nickname"
              className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
            />
          </div>
        </div>

        <p className="mt-4 text-sm font-extrabold text-[var(--text)]">Target belajar per hari</p>
        <p className="mt-0.5 text-[13px] font-semibold text-[var(--dim)]">
          Capai menit ini, api hari itu menyala. Kecil tapi tiap hari lebih kuat daripada besar sekali lalu berhenti.
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Target belajar per hari">
          {TARGET_CHOICES.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={dailyMinutes === m}
              onClick={() => setDailyMinutes(m)}
              className={`btn-3d rounded-2xl px-3 py-3 font-black ${
                dailyMinutes === m
                  ? "border-[var(--accent-strong)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
              }`}
            >
              {m} menit
            </button>
          ))}
        </div>

        <label htmlFor="tujuan-profil" className="mt-4 block text-sm font-extrabold text-[var(--text)]">
          Tujuanmu (boleh kosong)
        </label>
        <input
          {...FIELDS.updateProfile.goal}
          id="tujuan-profil"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Mis. Berani presentasi di kelas"
          className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
        />

        {notice && (
          <p role="status" className="mt-3 flex items-center gap-1.5 rounded-xl bg-[var(--accent-soft)] p-3 font-semibold text-[var(--text)]">
            <Check className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" /> {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">
            {error}
          </p>
        )}
        <button
          type="button"
          onClick={() => save.mutate()}
          disabled={save.isPending}
          className="btn-3d mt-4 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3.5 font-black tracking-wide text-white uppercase disabled:opacity-60"
        >
          {save.isPending ? "Menyimpan…" : "Simpan Profil"}
        </button>
      </Card>
    </div>
  );
}


/* Cadangan JSON progres + peringatan data lokal. Rekaman berkasnya
   sendiri tetap di IndexedDB; cadangan berisi metadata riwayat,
   progres, dan tulisan akademik supaya tidak hilang diam-diam. */
function BackupSettings({ state }: { state: AppState }) {
  const [notice, setNotice] = useState("");
  const unduh = async () => {
    let riwayat: unknown[] = [];
    try {
      riwayat = await latihanAllSessions();
    } catch {
      riwayat = [];
    }
    const data = {
      diekspor: new Date().toISOString(),
      aplikasi: "Belajar Public Speaking",
      profil: state.profile,
      pertemuan: state.days,
      ujianSemester: state.exams,
      misi: state.missions,
      sesiTercatat: state.sessions,
      evaluasi: state.evaluations,
      naskah: state.drafts,
      targetHarian: state.daily,
      tugasAkademik: bacaTugasAkademik(),
      riwayatLatihanPerangkat: riwayat,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cadangan-progres-public-speaking.json";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice("Cadangan JSON terunduh. Simpan di tempat aman ya.");
  };
  return (
    <div>
      <SectionTitle sub="Progres dan rekaman latihan hidup di perangkat/browser ini. Bila data browser dihapus, data lokal bisa hilang — unduh cadangan berkala.">
        Cadangan Progres
      </SectionTitle>
      <Card>
        <p className="text-sm leading-relaxed font-semibold text-[var(--text)]">
          Riwayat dan rekaman menu Latihan tersimpan privat di IndexedDB perangkat ini; ekspor/hapus riwayat ada di menu Latihan.
          Cadangan di bawah berisi progres, metadata riwayat, dan tulisan akademik (bukan berkas rekaman suaranya).
        </p>
        {notice && <p role="status" className="mt-2 rounded-xl bg-[var(--accent-soft)] p-3 font-semibold text-[var(--text)]">{notice}</p>}
        <button type="button" onClick={() => void unduh()} className="btn-3d mt-3 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3.5 font-black tracking-wide text-white uppercase">
          Unduh Cadangan JSON Progres
        </button>
      </Card>
    </div>
  );
}

/* Tombol RESET — dipakai di menu Pengaturan dan menu Profil.
   Dua langkah: tekan Reset -> baca peringatan -> tekan Ya, Reset Semua. */
export function ResetProgressCard({ onResetDone }: { onResetDone?: () => void }) {
  const queryClient = useQueryClient();
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const reset = useMutation({
    mutationFn: () => api.resetProgress({}),
    onSuccess: () => {
      try {
        window.localStorage.removeItem("bicara-game-xp");
        window.localStorage.removeItem("bicara-start-dismissed");
      } catch {
        /* abaikan */
      }
      setError("");
      setDone(true);
    },
    onError: (e) =>
      setError(e instanceof Error ? e.message : "Reset gagal. Periksa koneksi, lalu coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  return (
    <div>
      <SectionTitle sub="Mulai lagi dari Level 1, seperti baru pertama kali memakai Belajar Public Speaking.">
        Reset Progres
      </SectionTitle>
      <div className="rounded-[var(--radius)] border-2 border-[#f3b8b3] bg-[var(--surface)] p-4">
        <SpeechBubble character="raka" mood="grogi" pose="mendengar" avatarSize={48} name="Raka · Hati-hati ya">
          Reset menghapus progres pertemuan, XP, bintang, sesi latihan tercatat, naskah, dan riwayat Guru AI. Riwayat rekaman di perangkat ini dihapus dari menu Latihan. Kunci AI sendirimu (kalau kamu memasangnya) <strong>tidak</strong> dihapus.
        </SpeechBubble>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setError("");
            setConfirming(true);
          }}
          className="btn-3d mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-[#b42318] bg-[var(--record)] px-5 py-3.5 font-black tracking-wide text-white uppercase"
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" /> Reset Semua Progres
        </button>
      </div>

      {confirming && (
        <div
          className="modal-bottom-safe fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 sm:items-center"
          role="alertdialog"
          aria-modal="true"
          aria-label="Konfirmasi reset semua progres"
        >
          <div className="pop-in max-h-[92dvh] w-full max-w-sm overflow-y-auto rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-4 text-center">
            {done ? (
              <>
                <div className="flex justify-center">
                  <Mascot size={84} mood="semangat" />
                </div>
                <h2 className="font-display mt-1 text-2xl font-black text-[var(--text)]">Reset selesai!</h2>
                <p className="mt-1.5 font-semibold text-[var(--dim)]">
                  Progresmu kembali ke nol. Kamu mulai lagi dari Level 1.
                </p>
                <button
                  type="button"
                  autoFocus
                  onClick={() => {
                    setConfirming(false);
                    setDone(false);
                    onResetDone?.();
                  }}
                  className="btn-3d mt-4 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-3.5 font-black tracking-wide text-white uppercase"
                >
                  Mulai dari Level 1
                </button>
              </>
            ) : (
              <>
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#ffe3e3] text-[var(--record)]">
                  <AlertTriangle className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="font-display mt-1.5 text-2xl font-black text-[var(--text)]">
                  Yakin mau reset?
                </h2>
                <p className="mt-1.5 text-left font-semibold text-[var(--dim)]">
                  Yang akan hilang dan <strong className="text-[var(--text)]">tidak bisa dikembalikan</strong>:
                </p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-left font-semibold text-[var(--text)]">
                  <li>Semua progres pertemuan, XP, bintang, dan lencana</li>
                  <li>Rekaman dan catatan latihan</li>
                  <li>Naskah dan riwayat Guru AI</li>
                  <li>Jawaban penilaian awal dan nama profil</li>
                </ul>
                <p className="mt-2 text-left font-semibold text-[var(--dim)]">
                  Kunci AI sendirimu tetap tersimpan.
                </p>
                {error && (
                  <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 font-semibold text-[var(--text)]">
                    {error}
                  </p>
                )}
                <button
                  type="button"
                  autoFocus
                  onClick={() => setConfirming(false)}
                  disabled={reset.isPending}
                  className="btn-3d mt-4 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-3.5 font-black tracking-wide text-white uppercase disabled:opacity-60"
                >
                  Batal, Jangan Reset
                </button>
                <button
                  type="button"
                  onClick={() => reset.mutate()}
                  disabled={reset.isPending}
                  className="mt-2 w-full rounded-full px-6 py-2.5 font-black text-[var(--record)] disabled:opacity-60"
                >
                  {reset.isPending ? "Mereset…" : "Ya, Reset Semua"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function HelpCard() {
  return (
    <div>
      <SectionTitle>Cara Pakai Belajar Public Speaking</SectionTitle>
      <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={52} name="Bibo · Cara pakainya gampang" className="mb-3">
        Ikuti 5 langkah ini saja. Sisanya biar aku dan Bu Laras yang menemani.
      </SpeechBubble>
      <Card>
        <ol className="list-decimal space-y-1.5 pl-5 font-semibold text-[var(--text)]">
          <li>Buka menu <strong>Belajar</strong> di bawah — itu peta kuliah 8 semester, 13 mata kuliah, 100 pertemuan.</li>
          <li>Tekan tombol hijau besar <strong>LANJUT NAIK</strong>.</li>
          <li>Ikuti langkahnya satu per layar: Tujuan, Teknik singkat, Video bab bila ada, Contoh, Bicara (rekam), Cek Paham, Umpan Balik, Selesai. Membacanya sebentar, bicaranya yang lama.</li>
          <li>XP dan bintang hanya dari bukti: kuis benar, rekaman di menu Latihan, dan misi nyata plus refleksi. Lewati selalu boleh tanpa hukuman.</li>
          <li>Besok, lanjut level berikutnya. Satu level sehari sudah bagus.</li>
        </ol>
        <p className="mt-3 font-semibold text-[var(--dim)]">
          Menu lain: <strong className="text-[var(--text)]">Materi</strong> untuk pelajaran, video, dan bacaan;{" "}
          <strong className="text-[var(--text)]">Latihan</strong> untuk sesi rekam video/suara;{" "}
          <strong className="text-[var(--text)]">Guru AI</strong> untuk diajar dan dilatih AI;{" "}
          <strong className="text-[var(--text)]">Profil</strong> untuk piala, progres, dan pengaturan ini.
        </p>
      </Card>
    </div>
  );
}

/* Pengaturan API key yang sangat sederhana:
   pengguna CUKUP menempel API key. Sistem mendeteksi providernya
   (Gemini AIza/AQ., OpenAI, Anthropic, Groq, OpenRouter), memilih
   model yang tersedia, mengetes key, lalu menyimpannya.
   Banyak key boleh disimpan; key cadangan dipakai otomatis
   bila key aktif gagal. Tanpa key pun Guru AI tetap jalan
   dengan AI bawaan. */
function detectKeyLabel(raw: string): string | null {
  const key = raw.replace(/\s+/g, "");
  if (key.length < 4) return null;
  if (/^AIza/.test(key) || /^AQ\./.test(key)) return "Google Gemini";
  if (/^sk-ant-/.test(key)) return "Anthropic Claude";
  if (/^sk-or-/.test(key)) return "OpenRouter";
  if (/^gsk_/.test(key)) return "Groq";
  if (/^sk-/.test(key)) return "OpenAI";
  return null;
}

function AiSettings({ state }: { state: AppState }) {
  const queryClient = useQueryClient();
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const detected = detectKeyLabel(apiKey);
  const activeKey = state.ai.keys.find((k) => k.active);
  const usingOwnKey = state.ai.mode === "key" && activeKey;

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });

  const addKey = useMutation({
    mutationFn: () => api.addAiKey({ apiKey: apiKey.trim() }),
    onSuccess: (res) => {
      playSound("correct");
      setApiKey("");
      setShowKey(false);
      setError("");
      setNotice(`Berhasil! Terdeteksi ${res.label}, model ${res.model} dipilih otomatis, dan key ${res.keyHint} sudah dites jalan. Guru AI sekarang memakai key kamu.`);
    },
    onError: (e) => {
      playSound("retry");
      setNotice("");
      setError(e instanceof Error ? e.message : "API key gagal disimpan. Coba lagi.");
    },
    onSettled: invalidate,
  });

  const removeKey = useMutation({
    mutationFn: (id: string) => api.removeAiKey({ id }),
    onSuccess: () => {
      setError("");
      setNotice("API key dihapus.");
    },
    onError: (e) => setError(e instanceof Error ? e.message : "API key gagal dihapus. Coba lagi."),
    onSettled: invalidate,
  });

  const setMode = useMutation({
    mutationFn: (args: { mode: "bawaan" | "key"; keyId?: string }) => api.setAiMode(args),
    onSuccess: (_res, args) => {
      setError("");
      setNotice(args.mode === "bawaan" ? "Sekarang memakai AI bawaan server. API key kamu tetap tersimpan." : "Key itu sekarang yang dipakai Guru AI.");
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Pengaturan gagal diubah. Coba lagi."),
    onSettled: invalidate,
  });

  const busy = addKey.isPending || removeKey.isPending || setMode.isPending;

  return (
    <div>
      <SectionTitle sub="Tidak wajib. Tanpa key pun Guru AI jalan memakai AI bawaan server. Kalau kamu pasang key sendiri, key kamulah yang didahulukan. Kalau server sedang tidak bisa dihubungi, aplikasi memberi panduan lokal yang jelas berlabel bukan AI.">
        Guru AI &amp; API Key
      </SectionTitle>
      <Card>
        <SpeechBubble character="laras" mood="semangat" pose="bicara" avatarSize={44} name="Bu Laras · Gurumu">
          <span className="text-sm">
            Cukup tempel API key-mu di bawah, aku yang mendeteksi dan mengetesnya. Sekarang Guru AI memakai:{" "}
            {usingOwnKey ? (
              <span className="text-[var(--accent-text)]">
                {activeKey.label} · {activeKey.model} (key {activeKey.keyHint})
              </span>
            ) : (
              <span className="text-[var(--accent-text)]">AI bawaan server (tanpa key, langsung bisa)</span>
            )}
          </span>
          {usingOwnKey && state.ai.keys.length > 1 && (
            <span className="mt-0.5 block text-sm font-medium text-[var(--dim)]">
              {state.ai.keys.length} key tersimpan. Bila key aktif gagal/kuota habis, key cadangan dipakai otomatis.
            </span>
          )}
        </SpeechBubble>

        <label htmlFor="api-key" className="mt-4 block text-sm font-extrabold text-[var(--text)]">
          Tempel API key kamu di sini
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            {...FIELDS.addAiKey.apiKey}
            id="api-key"
            type={showKey ? "text" : "password"}
            value={apiKey}
            onChange={(e) => {
              setApiKey(e.target.value);
              setError("");
              setNotice("");
            }}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="Tempel API key… (Gemini, OpenAI, Claude, Groq, OpenRouter)"
            className="min-w-0 flex-1 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--text)]"
          />
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            aria-pressed={showKey}
            className="btn-3d shrink-0 rounded-xl border-[var(--border)] bg-[var(--surface-2)] px-3.5 font-extrabold text-[var(--text)]"
          >
            {showKey ? "Sembunyi" : "Lihat"}
          </button>
        </div>

        {apiKey.trim() &&
          (detected ? (
            <p role="status" className="mt-2 flex items-center gap-1.5 rounded-xl bg-[var(--accent-soft)] p-3 text-sm font-bold text-[var(--text)]">
              <Check className="h-5 w-5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              Terdeteksi: {detected}. Tekan tombol di bawah — model dipilih dan key dites otomatis.
            </p>
          ) : (
            <p role="status" className="mt-2 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-bold text-[var(--text)]">
              Format key ini belum dikenali. Yang didukung: Gemini (AIza… atau AQ.…), OpenAI (sk-…), Claude (sk-ant-…), Groq
              (gsk_…), OpenRouter (sk-or-…). Pastikan key disalin utuh, tidak terpotong.
            </p>
          ))}

        <button
          type="button"
          disabled={busy || !apiKey.trim()}
          onClick={() => addKey.mutate()}
          className="btn-3d mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-6 py-3 text-base font-black tracking-wide text-white uppercase disabled:opacity-50"
        >
          <KeyRound className="h-5 w-5" aria-hidden="true" />
          {addKey.isPending ? "Mendeteksi & mengetes key…" : "Simpan & Tes Otomatis"}
        </button>
        <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">
          Kamu tidak perlu memilih provider atau mengisi nama model. Key hanya disimpan di browser HP ini dan dikirim langsung
          ke providernya saat kamu memakai Guru AI / penilaian AI. Tidak pernah ditampilkan lagi utuh dan tidak dibagikan ke siapa pun.
          Key Gemini gratis bisa dibuat di{" "}
          <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="font-semibold text-[var(--accent-text)] underline">
            Google AI Studio → API Keys
          </a>
          . Key Gemini format baru yang diawali AQ. juga didukung.
        </p>

        {state.ai.keys.length > 0 && (
          <div className="mt-5">
            <p className="text-sm font-extrabold text-[var(--text)]">API key tersimpan ({state.ai.keys.length})</p>
            <ul className="mt-2 space-y-2">
              {state.ai.keys.map((k) => (
                <li key={k.id} className="flex items-center gap-2 rounded-2xl bg-[var(--surface-2)] p-3">
                  <span className="min-w-0 flex-1">
                    <span className="block font-extrabold text-[var(--text)]">
                      {k.label} <span className="font-bold text-[var(--dim)]">{k.keyHint}</span>
                      {k.active && usingOwnKey && (
                        <span className="ml-2 rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-black text-white">DIPAKAI</span>
                      )}
                    </span>
                    <span className="block truncate text-sm font-medium text-[var(--dim)]">Model: {k.model}</span>
                  </span>
                  {!(k.active && usingOwnKey) && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => setMode.mutate({ mode: "key", keyId: k.id })}
                      className="btn-3d shrink-0 rounded-xl border-[var(--accent-strong)] bg-[var(--accent)] px-3.5 py-2 text-sm font-extrabold text-white disabled:opacity-50"
                    >
                      Pakai
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => removeKey.mutate(k.id)}
                    aria-label={`Hapus API key ${k.label} ${k.keyHint}`}
                    className="btn-3d shrink-0 rounded-xl border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-extrabold text-[var(--record)] disabled:opacity-50"
                  >
                    Hapus
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs font-medium text-[var(--dim)]">
              Boleh simpan banyak key dari layanan berbeda sebagai cadangan. Tempel key berikutnya di kolom atas.
            </p>
          </div>
        )}

        {usingOwnKey && (
          <button
            type="button"
            disabled={busy}
            onClick={() => setMode.mutate({ mode: "bawaan" })}
            className="btn-3d mt-4 w-full rounded-2xl border-[var(--border)] bg-[var(--surface-2)] px-5 py-3 font-extrabold text-[var(--text)] uppercase tracking-wide disabled:opacity-50"
          >
            Pakai AI Bawaan Server Saja
          </button>
        )}

        {notice && (
          <p role="status" className="mt-3 flex items-start gap-1.5 rounded-xl bg-[var(--accent-soft)] p-3 text-sm font-semibold text-[var(--text)]">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" /> {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-semibold text-[var(--text)]">
            {error}
          </p>
        )}
      </Card>
    </div>
  );
}

