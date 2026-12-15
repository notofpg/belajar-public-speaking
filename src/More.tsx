// Menu PENGATURAN — semua pengaturan di satu tempat, bahasa sederhana:
// 1) Profil (nama + target harian), 2) AI (tidak wajib diubah),
// 3) Reset progres (tombol merah jelas, konfirmasi dua langkah),
// 4) bantuan cara pakai, 5) laporan jadi website (dilipat, untuk nanti).
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Check, Download, Eye, EyeOff, KeyRound, RotateCcw, UserRound } from "lucide-react";
import { api, apiKeyFormatWarning, FIELDS } from "./api";
import { Card, PageHeader, SectionTitle } from "./components";
import { Mascot } from "./game-ui";
import { canInstall, isInstalled, promptInstall, subscribeInstallPrompt } from "./pwa";
import type { AppState } from "./types";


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
        sub="Ubah nama, target harian, AI, atau reset progres di sini. Kalau bingung, tidak usah diubah — aplikasi tetap bisa dipakai."
      />
      <ProfileSettings state={state} />
      <InstallCard />
      <AiSettings state={state} />
      <ResetProgressCard onResetDone={onResetDone} />
      <HelpCard />
      <details className="game-card mt-6 p-4">
        <summary className="cursor-pointer font-extrabold text-[var(--text)]">
          Untuk nanti: cara Bicara jadi website / aplikasi
        </summary>
        <p className="mt-1 text-sm font-medium text-[var(--dim)]">
          Ini laporan rencana jangka panjang. Tidak perlu dibaca untuk belajar hari ini.
        </p>
        <Report />
      </details>
    </div>
  );
}

// Nama lama dipertahankan supaya tautan lama tetap jalan.
export function More({ state }: { state: AppState }) {
  return <Pengaturan state={state} />;
}

function ProfileSettings({ state }: { state: AppState }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(state.profile?.name ?? "");
  const [dailyMinutes, setDailyMinutes] = useState(state.profile?.dailyMinutes ?? 10);
  const [goal, setGoal] = useState(state.profile?.goal ?? "");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const save = useMutation({
    mutationFn: () =>
      api.updateProfile({ name: name.trim(), dailyMinutes, goal: goal.trim() }),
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
      <SectionTitle sub="Nama ini yang menyapamu di menu Profil. Target harian cukup 10 menit.">
        Profil Saya
      </SectionTitle>
      <Card>
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)]">
            <UserRound className="h-7 w-7" aria-hidden="true" />
          </span>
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

        <p className="mt-4 text-sm font-extrabold text-[var(--text)]">Target latihan per hari</p>
        <div className="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Target latihan per hari">
          {[5, 10, 15].map((m) => (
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
      <SectionTitle sub="Mulai lagi dari Level 1, seperti baru pertama kali memakai Bicara.">
        Reset Progres
      </SectionTitle>
      <div className="rounded-[var(--radius)] border-2 border-[#f3b8b3] bg-[var(--surface)] p-4">
        <p className="font-semibold text-[var(--text)]">
          Reset menghapus level yang sudah selesai, XP, bintang, rekaman latihan, naskah, dan riwayat
          Ngobrol AI. Pengaturan AI dan API key kamu <strong>tidak</strong> dihapus.
        </p>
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
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 pb-safe sm:items-center"
          role="alertdialog"
          aria-modal="true"
          aria-label="Konfirmasi reset semua progres"
        >
          <div className="pop-in max-h-[92dvh] w-full max-w-sm overflow-y-auto rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] p-4 text-center">
            {done ? (
              <>
                <div className="flex justify-center">
                  <Mascot size={90} />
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
                  <li>Semua level, XP, bintang, dan lencana</li>
                  <li>Rekaman dan catatan latihan</li>
                  <li>Naskah dan riwayat Ngobrol AI</li>
                  <li>Jawaban penilaian awal dan nama profil</li>
                </ul>
                <p className="mt-2 text-left font-semibold text-[var(--dim)]">
                  API key AI kamu tetap tersimpan.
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
      <SectionTitle>Cara Pakai Bicara</SectionTitle>
      <Card>
        <ol className="list-decimal space-y-1.5 pl-5 font-semibold text-[var(--text)]">
          <li>Buka menu <strong>Belajar</strong> di bawah.</li>
          <li>Tekan tombol hijau besar <strong>LANJUT</strong>.</li>
          <li>Ikuti 5 langkah kecilnya, sekitar 10 menit.</li>
          <li>Selesai, kamu dapat XP dan bintang.</li>
          <li>Besok, lanjut level berikutnya. Itu saja.</li>
        </ol>
        <p className="mt-3 font-semibold text-[var(--dim)]">
          Menu lain: <strong className="text-[var(--text)]">Video</strong> untuk menonton contoh,{" "}
          <strong className="text-[var(--text)]">Latihan</strong> untuk merekam suara/video,{" "}
          <strong className="text-[var(--text)]">Profil</strong> untuk melihat piala dan progresmu.
        </p>
      </Card>
    </div>
  );
}

function AiSettings({ state }: { state: AppState }) {
  const queryClient = useQueryClient();
  const [provider, setProvider] = useState<"gemini" | "openai">(
    state.ai.provider === "openai" ? "openai" : "gemini",
  );
  const [model, setModel] = useState(state.ai.model || "");
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [testNotice, setTestNotice] = useState("");
  const [testError, setTestError] = useState("");

  // Ikuti keadaan tersimpan supaya formulir tidak menampilkan pilihan lama.
  useEffect(() => {
    setProvider(state.ai.provider === "openai" ? "openai" : "gemini");
    setModel(state.ai.model || "");
  }, [state.ai.provider, state.ai.model]);

  const save = useMutation({
    mutationFn: (clearKey: boolean) =>
      api.saveAiSettings({
        provider,
        model: model.trim(),
        ...(apiKey.trim() ? { apiKey: apiKey.trim() } : {}),
        clearKey,
      }),
    onSuccess: (_res, clearKey) => {
      setApiKey("");
      setError("");
      setNotice(
        clearKey
          ? "API key dihapus dari perangkat ini. Evaluasi AI dan Ngobrol AI belum bisa dipakai sampai kamu mengisi key lagi. Latihan lain tetap jalan."
          : "Pengaturan AI tersimpan di perangkat ini.",
      );
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Pengaturan gagal disimpan. Coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const test = useMutation({
    mutationFn: () =>
      api.testAiKey({
        provider,
        model: model.trim(),
        ...(apiKey.trim() ? { apiKey: apiKey.trim() } : {}),
      }),
    onSuccess: (res) => {
      setTestError("");
      setTestNotice(
        `Berhasil! API key ${res.provider === "gemini" ? "Gemini" : "OpenAI"} kamu sah dan model “${res.model}” menjawab. Jangan lupa tekan Simpan Pengaturan bila key ini belum tersimpan.`,
      );
    },
    onError: (e) => {
      setTestNotice("");
      setTestError(e instanceof Error ? e.message : "Tes API key gagal. Coba lagi sebentar lagi.");
    },
  });

  const formatWarning = apiKeyFormatWarning(provider, apiKey);

  return (
    <div>
      <SectionTitle sub="Evaluasi AI dan Ngobrol AI memakai API key milikmu sendiri. Tanpa key, semua latihan lain tetap bisa dipakai.">
        AI (API Key Kamu)
      </SectionTitle>
      <Card>
        {!state.ai.hasKey && (
          <p role="status" className="mb-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-semibold text-[var(--text)]">
            API key belum diisi, jadi Evaluasi AI dan Ngobrol AI belum bisa dipakai. Tempel key Gemini
            atau OpenAI milikmu di bawah ini.
          </p>
        )}
        <p className="text-sm font-semibold text-[var(--text)]">Pilihan AI untuk evaluasi & ngobrol</p>
        <div className="mt-2 space-y-2">
          {(
            [
              ["gemini", "Google Gemini (API key kamu)", "Bisa dibuat gratis lewat Google AI Studio."],
              ["openai", "OpenAI (API key kamu)", "Memakai akun OpenAI kamu sendiri."],
            ] as const
          ).map(([id, label, desc]) => (
            <label key={id} className="flex cursor-pointer items-start gap-3 rounded-xl bg-[var(--surface-2)] px-3 py-2.5">
              <input
                type="radio"
                name="provider"
                aria-label={label}
                checked={provider === id}
                onChange={() => setProvider(id)}
                className="mt-0.5 h-5 w-5 accent-[var(--accent)]"
              />
              <span className="text-sm text-[var(--text)]">
                <span className="font-semibold">{label}</span>
                <span className="block text-xs text-[var(--dim)]">{desc}</span>
              </span>
            </label>
          ))}
        </div>

        <label htmlFor="model-ai" className="mt-4 block text-sm font-semibold text-[var(--text)]">
          Nama model (boleh kosong)
        </label>
        <input
          {...FIELDS.saveAiSettings.model}
          id="model-ai"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          placeholder={provider === "gemini" ? "gemini-2.0-flash" : "gpt-4o-mini"}
          className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
        />
        <label htmlFor="api-key" className="mt-4 block text-sm font-semibold text-[var(--text)]">
          API key kamu {state.ai.hasKey && <span className="font-normal text-[var(--dim)]">(tersimpan: {state.ai.keyHint})</span>}
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            {...FIELDS.saveAiSettings.apiKey}
            id="api-key"
            type={showKey ? "text" : "password"}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={state.ai.hasKey ? "Kosongkan untuk mempertahankan key lama" : "Tempel API key di sini"}
            className="min-w-0 flex-1 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
          />
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            aria-label={showKey ? "Sembunyikan API key" : "Tampilkan API key"}
            aria-pressed={showKey}
            className="btn-3d flex shrink-0 items-center gap-1.5 rounded-xl border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm font-extrabold text-[var(--text)]"
          >
            {showKey ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
            {showKey ? "Sembunyikan" : "Lihat"}
          </button>
        </div>
        {formatWarning && (
          <p role="status" className="mt-1.5 text-xs leading-relaxed font-semibold text-[var(--amber)]">
            {formatWarning}
          </p>
        )}
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--dim)]">
          Key hanya tersimpan di browser perangkat ini dan hanya dipakai saat kamu memakai Evaluasi AI
          atau Ngobrol AI — tidak pernah ditulis di kode dan tidak dibagikan ke siapa pun. Jangan
          menempel key di perangkat orang lain.
          {provider === "gemini" && (
            <>
              {" "}
              Belum punya key Gemini? Buat gratis di{" "}
              <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="font-semibold text-[var(--accent-text)] underline">
                Google AI Studio → API Keys
              </a>
              , lalu tempel di sini.
            </>
          )}
        </p>
        <p className="mt-2 rounded-xl bg-[var(--surface-2)] p-3 text-xs leading-relaxed font-semibold text-[var(--text)]">
          Catatan untuk website publik: karena panggilan AI berjalan langsung dari browser, key yang
          dimasukkan pengguna bisa terlihat oleh pengguna itu sendiri di perangkatnya. Bila Bicara dibuka
          untuk banyak orang, sebaiknya panggilan AI dilewatkan proxy server milikmu supaya key tidak
          terekspos di browser.
        </p>

        <button
          type="button"
          onClick={() => test.mutate()}
          disabled={test.isPending}
          className="btn-3d mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-[#1899d6] bg-[#1cb0f6] px-5 py-3 font-black tracking-wide text-white uppercase disabled:opacity-60"
        >
          <KeyRound className="h-5 w-5" aria-hidden="true" />
          {test.isPending ? "Mengetes API Key…" : "Tes API Key"}
        </button>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--dim)]">
          Tes mengirim satu permintaan sangat kecil ke {provider === "gemini" ? "Gemini" : "OpenAI"} untuk
          memastikan key dan modelnya benar, sebelum kamu memakainya untuk evaluasi/ngobrol.
        </p>
        {testNotice && (
          <p role="status" className="mt-3 flex items-start gap-1.5 rounded-xl bg-[var(--accent-soft)] p-3 text-sm font-semibold text-[var(--text)]">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" /> {testNotice}
          </p>
        )}
        {testError && (
          <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-semibold text-[var(--text)]">
            {testError}
          </p>
        )}

        {notice && (
          <p role="status" className="mt-3 rounded-xl bg-[var(--accent-soft)] p-3 text-sm text-[var(--text)]">
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-[var(--record)]">
            {error}
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => save.mutate(false)}
            disabled={save.isPending}
            className="btn-3d border-[var(--accent-strong)] rounded-2xl bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)] disabled:opacity-60 uppercase tracking-wide"
          >
            Simpan Pengaturan
          </button>
          {state.ai.hasKey && (
            <button
              type="button"
              onClick={() => save.mutate(true)}
              disabled={save.isPending}
              className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-5 py-2.5 font-extrabold text-[var(--record)] disabled:opacity-60 uppercase tracking-wide"
            >
              Hapus API Key
            </button>
          )}
        </div>
      </Card>
    </div>
  );
}

function Report() {
  return (
    <div>
      <SectionTitle sub="Kondisi versi ini, cara menjalankannya sebagai website, dan batasannya. Panduan lengkapnya ada di README repository.">
        Laporan & Cara Jadi Website / Aplikasi
      </SectionTitle>

      <Card className="border-[var(--accent)]">
        <p className="text-xs font-extrabold tracking-wide text-[var(--accent-text)]">KONDISI SEKARANG</p>
        <h3 className="font-display mt-1 text-xl font-black text-[var(--text)]">
          Ini Bicara versi website mandiri (standalone).
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
          Versi ini berjalan sendiri sebagai website: tidak ada server Bicara dan tidak ada login/akun.
          Progres, naskah, jurnal sesi, rekaman, dan API key tersimpan hanya di browser perangkat ini.
          Data di sini <strong>tidak otomatis sinkron</strong> dengan Bicara di Muse atau perangkat
          lain, dan akan hilang bila data browser untuk situs ini dihapus.
        </p>
      </Card>

      <Card className="mt-4">
        <h3 className="font-display text-lg font-black text-[var(--text)]">Menjalankan & menerbitkan website</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li><strong>Di komputer sendiri:</strong> jalankan <code>npm install</code> lalu <code>npm run dev</code>.</li>
          <li><strong>Build produksi:</strong> <code>npm run build</code> menghasilkan folder <code>dist/</code> yang siap diunggah.</li>
          <li><strong>Hosting:</strong> unggah ke Vercel, Netlify, atau GitHub Pages (langkahnya di README). Hasilnya website dengan alamat sendiri.</li>
          <li><strong>HTTPS wajib untuk kamera/mikrofon:</strong> di website, browser hanya mengizinkan kamera dan mikrofon di alamat HTTPS (atau localhost saat mengembangkan). Hosting modern memberi HTTPS gratis.</li>
          <li><strong>Pasang di layar HP:</strong> dari browser HP, pilih “Tambahkan ke Layar Utama” supaya Bicara terasa seperti aplikasi.</li>
        </ol>
      </Card>

      <Card className="mt-4">
        <h3 className="font-display text-lg font-black text-[var(--text)]">Batasan versi ini (jujur)</h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li>Tidak ada login/akun dan tidak ada sinkronisasi antarperangkat; tiap browser punya progresnya sendiri.</li>
          <li>Evaluasi AI dan Ngobrol AI membutuhkan API key Gemini/OpenAI milik pengguna sendiri (diisi di Pengaturan). Untuk website publik, sebaiknya memakai proxy server agar key tidak terekspos di browser.</li>
          <li>Kamera/mikrofon memerlukan izin browser dan HTTPS; bila izin ditolak atau perangkat tidak mendukung, aplikasi memberi penjelasan dan jalur catat tanpa rekaman tetap bisa dipakai.</li>
          <li>Transkrip langsung hanya bila browser mendukungnya; bila tidak, transkrip bisa diketik manual agar AI menilai isi.</li>
          <li>Rekaman per sesi dibatasi sekitar 30 MB dan tersimpan di perangkat; penyimpanan browser yang penuh bisa membuat rekaman baru tidak ikut tersimpan (catatan sesinya tetap tersimpan).</li>
          <li>Evaluasi AI menilai dari transkrip dan angka sesi, belum dari analisis visual video (kontak mata, gerakan tangan).</li>
          <li>Belum ada pengingat otomatis dan mode tanpa internet penuh.</li>
        </ul>
      </Card>

      <Card className="mt-4">
        <h3 className="font-display text-lg font-black text-[var(--text)]">Langkah berikutnya bila dibuka untuk publik</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li>Tambahkan login pengguna dan database online supaya progres tiap orang terpisah dan bisa pindah perangkat.</li>
          <li>Lewatkan panggilan AI melalui proxy server milikmu, jangan menaruh key terbuka di browser publik.</li>
          <li>Siapkan kebijakan privasi yang jujur (progres, rekaman wajah/suara, cara menghapus data) dan cadangan data berkala.</li>
          <li>Uji di HP Android dan iPhone asli: izin kamera/mikrofon, rekam, transkrip, dan AI.</li>
          <li>Setelah website stabil, bungkus menjadi aplikasi Android/iOS bila memang dibutuhkan.</li>
        </ol>
      </Card>
    </div>
  );
}

function InstallCard() {
  const [, setTick] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => subscribeInstallPrompt(() => setTick((t) => t + 1)), []);

  const installed = isInstalled();
  const installable = canInstall();

  return (
    <div>
      <SectionTitle sub="Pasang Bicara di layar utama HP/komputer seperti aplikasi, bisa dibuka offline setelah kunjungan pertama.">
        Pasang Bicara di HP (PWA)
      </SectionTitle>
      <Card>
        {installed ? (
          <p role="status" className="flex items-center gap-1.5 font-semibold text-[var(--text)]">
            <Check className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />
            Bicara sudah terpasang di perangkat ini. Buka dari ikon Bicara di layar utama.
          </p>
        ) : installable ? (
          <>
            <p className="font-semibold text-[var(--text)]">
              Chrome menawarkan pemasangan Bicara. Tekan tombol di bawah, lalu setujui pemasangannya.
            </p>
            <button
              type="button"
              onClick={async () => {
                const result = await promptInstall();
                setNotice(
                  result === "accepted"
                    ? "Bicara sedang dipasang. Cari ikon Bicara di layar utama HP/komputermu."
                    : "Pemasangan dibatalkan. Kamu tetap bisa memakai Bicara dari browser, atau memasangnya nanti dari menu ini.",
                );
              }}
              className="btn-3d mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3.5 font-black tracking-wide text-white uppercase"
            >
              <Download className="h-5 w-5" aria-hidden="true" /> Install Bicara
            </button>
          </>
        ) : (
          <div className="font-semibold text-[var(--text)]">
            <p>Kalau tombol install belum muncul, pasang manual dari Chrome:</p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5">
              <li>
                <strong>Chrome di HP Android:</strong> ketuk menu titik tiga di kanan atas, lalu pilih
                “Install aplikasi” atau “Tambahkan ke layar Utama”.
              </li>
              <li>
                <strong>Chrome di komputer:</strong> klik ikon install di ujung kanan kolom alamat,
                atau menu titik tiga → “Install Bicara”.
              </li>
              <li>
                Syaratnya: Bicara dibuka dari alamat <strong>HTTPS</strong> (mis. hasil deploy
                Vercel). Di alamat HTTP biasa, Chrome tidak menawarkan install dan kamera/mikrofon
                juga tidak jalan.
              </li>
            </ol>
          </div>
        )}
        {notice && (
          <p role="status" className="mt-3 rounded-xl bg-[var(--accent-soft)] p-3 text-sm font-semibold text-[var(--text)]">
            {notice}
          </p>
        )}
      </Card>
    </div>
  );
}
