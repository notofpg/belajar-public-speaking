import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BookOpen, NotebookPen, Send, Sparkles, Trash2, Users, Wind, Zap } from "lucide-react";
import { api } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import type { AppState } from "./types";
import { AudienceRow, CharacterAvatar, SpeechBubble } from "./game-ui";
import { playSound } from "./sound";

const FIELDS = actionFields<typeof Actions>();

const MODES = [
  {
    id: "belajar",
    label: "Belajar",
    Icon: BookOpen,
    prompt: "[Mode: Belajar] Ajari aku materi pertemuan kuliahku saat ini langkah demi langkah, dengan contoh kalimat, lalu beri aku satu latihan kecil.",
  },
  {
    id: "dadakan",
    label: "Latihan Dadakan",
    Icon: Zap,
    prompt: "[Mode: Latihan Dadakan] Latih aku bicara dadakan sesuai pertemuan kuliahku: beri satu topik, tunggu jawabanku, lalu nilai jawabanku seperti guru.",
  },
  {
    id: "simulasi",
    label: "Simulasi Penonton",
    Icon: Users,
    prompt: "[Mode: Simulasi Penonton] Berperanlah sebagai penonton/penanya sungguhan untuk topik bicaraku. Ajukan pertanyaan satu per satu, mulai dari yang mudah.",
  },
  {
    id: "naskah",
    label: "Buatkan Naskah",
    Icon: NotebookPen,
    prompt: "[Mode: Buatkan Naskah] Bantu aku membuat kerangka bicara. Tanya dulu topik dan untuk acara apa, lalu buatkan pembuka-isi-penutup yang siap kulatih.",
  },
  {
    id: "tenang",
    label: "Tenangkan Grogi",
    Icon: Wind,
    prompt: "[Mode: Tenangkan Grogi] Aku sedang grogi. Tenangkan aku dengan napas terpandu langkah demi langkah, lalu beri rencana tampil yang singkat dan konkret.",
  },
  {
    id: "kuis",
    label: "Kuis",
    Icon: Sparkles,
    prompt: "[Mode: Kuis] Beri aku satu pertanyaan kuis public speaking sesuai pertemuan kuliahku. Tunggu jawabanku, lalu nilai dan jelaskan singkat.",
  },
] as const;


const FOLLOW_UPS = [
  { label: "Latih aku dadakan", text: MODES[1].prompt },
  { label: "Kuis satu soal", text: MODES[5].prompt },
  { label: "Tenangkan aku", text: MODES[4].prompt },
];

const DRAFT_KEY = "bicara-chat-draft";

/** Prompt mentah mode tidak pernah tampil sebagai pesan pengguna:
 *  tampilkan label bersihnya. Pesan ketikan pengguna apa adanya. */
function labelBersih(text: string): string {
  const m = text.match(/^\[Mode: ([^\]]+)\]\s*/);
  if (m) return `Mode ${m[1]}`;
  if (/^\[Mode: Belajar\] Aku sedang di Pertemuan/.test(text)) return "Mode Belajar";
  return text;
}


// Render teks guru: **tebal** jadi tebal sungguhan, tanpa tanda mentah.
function renderRich(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-black">{part}</strong> : <span key={i}>{part}</span>,
  );
}

export function Chat({
  state,
  goSettings: _goSettings,
  initialPrompt,
  onPromptConsumed,
}: {
  state: AppState;
  goSettings: () => void;
  initialPrompt?: string;
  onPromptConsumed?: () => void;
}) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState(() => {
    try {
      return window.sessionStorage.getItem(DRAFT_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [error, setError] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const [pendingText, setPendingText] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const messages = state.chat;

  const send = useMutation({
    mutationFn: (text: string) => api.sendChatMessage({ text }),
    onError: (e) => {
      playSound("retry");
      setError(e instanceof Error ? e.message : "Pesan gagal terkirim. Coba lagi.");
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const clear = useMutation({
    mutationFn: () => api.clearChat({}),
    onSuccess: () => setConfirmClear(false),
    onError: () => setError("Riwayat gagal dihapus. Coba lagi."),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, send.isPending, pendingText]);

  const updateDraft = (v: string) => {
    setDraft(v);
    try {
      if (v) window.sessionStorage.setItem(DRAFT_KEY, v);
      else window.sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* abaikan */
    }
  };

  const sentInitialRef = useRef<string | null>(null);
  useEffect(() => {
    if (!initialPrompt || sentInitialRef.current === initialPrompt) return;
    sentInitialRef.current = initialPrompt;
    onPromptConsumed?.();
    submit(initialPrompt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const submit = (text: string) => {
    const t = text.trim();
    if (!t || send.isPending) return;
    setError("");
    updateDraft("");
    setPendingText(t);
    send.mutate(t, {
      onError: () => {
        // Kembalikan teks ke kolom ketik supaya pesan tidak hilang — kecuali
        // pengguna sudah mengetik pesan baru, jangan timpa ketikannya.
        setDraft((cur) => {
          if (cur.trim()) return cur;
          try {
            window.sessionStorage.setItem(DRAFT_KEY, t);
          } catch {
            /* abaikan */
          }
          return t;
        });
      },
      onSettled: () => setPendingText(null),
    });
  };

  const lastPath = state.ai.lastPath;
  const aiStatus: { dot: string; label: string } = send.isPending
    ? { dot: "var(--dim)", label: "Bu Laras sedang menyiapkan jawaban…" }
    : lastPath === "lokal"
      ? { dot: "#ff9600", label: "Mode panduan aplikasi (bukan AI)" }
      : lastPath === "server" || lastPath === "key"
        ? { dot: "#58cc02", label: "Bu Laras siap" }
        : { dot: "var(--dim)", label: "Bu Laras dicek saat pesan pertama — ketuk satu mode atau tulis pertanyaanmu" };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-start justify-between gap-2.5 pt-2">
        <CharacterAvatar character="laras" mood="semangat" pose="bicara" size={44} decorative />
        <div className="min-w-0 flex-1">
          <h1 className="font-display page-title text-[var(--text)]">Guru AI</h1>
          <p className="body-dim mt-0.5">Bu Laras tahu posisi kuliahmu dan menemanimu langkah demi langkah.</p>
          <p className="mt-0.5 flex items-start gap-1.5 text-xs font-semibold text-[var(--dim)]" role="status">
            <span className="mt-[3px] h-2 w-2 shrink-0 rounded-full" style={{ background: aiStatus.dot }} aria-hidden="true" />
            {aiStatus.label}
          </p>
        </div>
        {messages.length > 0 &&
          (confirmClear ? (
            <div className="flex shrink-0 gap-1.5">
              <button
                type="button"
                onClick={() => clear.mutate()}
                disabled={clear.isPending}
                className="btn-3d border-[#d92d20] rounded-2xl bg-[var(--record)] px-3 py-1.5 text-xs font-extrabold text-white disabled:opacity-60"
              >
                Ya, hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-3 py-1.5 text-xs font-extrabold text-[var(--text)]"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              aria-label="Hapus riwayat percakapan"
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--dim)] border-2 border-[var(--border)]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> <span className="hidden min-[400px]:inline">Hapus chat</span>
            </button>
          ))}
      </div>

      {messages.length > 0 && (
        <details className="mt-3">
          <summary className="min-h-[44px] cursor-pointer py-2 text-[14px] font-black text-[var(--accent-text)]" aria-label="Buka mode belajar lain">
            Mode belajar lain
          </summary>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Mode belajar Guru AI">
            {MODES.map(({ id, label, Icon, prompt }) => (
              <button key={id} type="button" disabled={send.isPending} onClick={() => submit(prompt)}
                className="btn-3d flex min-h-[48px] items-center gap-2 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-left text-[13.5px] leading-tight font-black text-[var(--text)] disabled:opacity-50">
                <Icon className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
        </details>
      )}
      {messages.length === 0 && (
      <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="Mode belajar Guru AI">
        {MODES.map(({ id, label, Icon, prompt }) => (
          <button
            key={id}
            type="button"
            disabled={send.isPending}
            onClick={() => submit(prompt)}
            className="btn-3d flex min-h-[48px] items-center gap-2 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-left text-[13.5px] leading-tight font-black text-[var(--text)] disabled:opacity-50"
          >
            <Icon className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      )}

      <div ref={scrollRef} className="mt-3 min-h-0 flex-1 space-y-3 overflow-y-auto pr-0.5 pb-2">
        {messages.length === 0 && (
          <>
            <SpeechBubble character="laras" mood="senang" pose="bicara" avatarSize={56} name="Bu Laras · Gurumu">
              Halo{state.profile?.name ? `, ${state.profile.name}` : ""}! Aku Bu Laras, gurumu. Ketuk satu mode di atas untuk mulai, atau tulis pertanyaanmu di bawah.
            </SpeechBubble>
            <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-3">
              <AudienceRow size={44} caption="Mode Simulasi Penonton: Tini, Nadia, Pak Dedi & Raka akan mendengar dan bertanya satu per satu." />
            </div>
          </>
        )}

        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex items-start justify-end gap-2">
              <div data-speech-bubble="kamu" className="msg-in relative max-w-[calc(100%-56px)] min-w-0 rounded-2xl rounded-tr-md bg-[var(--accent)] px-3.5 py-2.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-white">
                <p className="text-[11px] font-black tracking-wide text-white/85 uppercase">Kamu</p>
                {labelBersih(m.text)}
              </div>
              <CharacterAvatar character="kamu" mood="senang" pose="bicara" size={44} decorative />
            </div>
          ) : (
            <div key={m.id} className="flex items-start gap-2">
              <CharacterAvatar character="laras" mood="senang" pose="bicara" size={44} decorative />
              <div data-speech-bubble="laras" className="msg-in relative max-w-[calc(100%-56px)] min-w-0 rounded-2xl rounded-tl-md border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm leading-relaxed break-words whitespace-pre-wrap text-[var(--text)]">
                <p className="text-[11px] font-black tracking-wide text-[#0e9594] uppercase">Bu Laras · Gurumu</p>
                {renderRich(m.text)}
              </div>
            </div>
          ),
        )}

        {pendingText && (
          <div className="flex items-start justify-end gap-2">
            <div data-speech-bubble="kamu" className="msg-in max-w-[calc(100%-56px)] min-w-0 rounded-2xl rounded-tr-md bg-[var(--accent)] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap text-white opacity-75">
              <p className="text-[11px] font-black tracking-wide text-white/85 uppercase">Kamu</p>
              {labelBersih(pendingText)}
            </div>
            <CharacterAvatar character="kamu" mood="berpikir" pose="mendengar" size={44} decorative />
          </div>
        )}

        {send.isPending && (
          <div className="flex items-start gap-2" aria-live="polite">
            <CharacterAvatar character="laras" mood="berpikir" pose="mendengar" size={44} decorative />
            <div data-speech-bubble="laras" className="rounded-2xl rounded-tl-md border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
              <p className="text-[11px] font-black tracking-wide text-[#0e9594] uppercase">Bu Laras · Gurumu</p>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-[var(--dim)]">
                Sedang mengetik
                <span className="typing-dot h-2 w-2 rounded-full bg-[var(--dim)]" aria-hidden="true" />
                <span className="typing-dot h-2 w-2 rounded-full bg-[var(--dim)]" aria-hidden="true" />
                <span className="typing-dot h-2 w-2 rounded-full bg-[var(--dim)]" aria-hidden="true" />
              </p>
            </div>
          </div>
        )}

        {messages.length > 0 && !send.isPending && (
          <div className="flex flex-wrap gap-2 pt-1">
            {FOLLOW_UPS.map(({ label, text }) => (
              <button
                key={label}
                type="button"
                onClick={() => submit(text)}
                className="min-h-[44px] rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] font-bold text-[var(--text)]"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mb-2 rounded-xl bg-[var(--amber-soft)] px-3.5 py-2.5 text-sm font-medium text-[var(--text)]">
          {error}
        </p>
      )}

      <form
        className="flex items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          submit(draft);
        }}
      >
        <label htmlFor="chat-input" className="sr-only">
          Tulis pesan untuk Guru AI
        </label>
        <textarea
          {...FIELDS.sendChatMessage.text}
          id="chat-input"
          value={draft}
          onChange={(e) => updateDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit(draft);
            }
          }}
          rows={1}
          placeholder="Tulis pesan untuk gurumu…"
          className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--text)]"
        />
        <button
          type="submit"
          disabled={send.isPending || !draft.trim()}
          aria-label="Kirim pesan"
          className="btn-3d flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[var(--accent-strong)] bg-[var(--accent)] text-[var(--on-accent)] disabled:opacity-50"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
