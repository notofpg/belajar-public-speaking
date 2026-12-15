import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MessagesSquare, Send, Sparkles, Trash2 } from "lucide-react";
import { api, FIELDS } from "./api";
import type { AppState } from "./types";


const STARTERS = [
  "Besok aku harus presentasi. Tolong tenangkan aku dan beri rencana singkat.",
  "Buatkan contoh kalimat pembuka presentasi tentang perkenalan diri.",
  "Kenapa aku selalu bilang 'eee' saat bicara? Bagaimana cara menguranginya?",
  "Latih aku: ajukan 1 pertanyaan dadakan, lalu nilai jawabanku.",
  "Buatkan kerangka bicara Pendapat–Alasan–Contoh tentang pentingnya belajar bicara di depan umum.",
  "Langkah Berani Bertahap apa yang cocok untukku minggu ini?",
];

// Saran lanjutan berlabel pendek supaya tidak memenuhi layar HP.
const FOLLOW_UPS = [
  { label: "Tenangkan aku", text: STARTERS[0]! },
  { label: "Contoh kalimat pembuka", text: STARTERS[1]! },
  { label: "Latih aku dadakan", text: STARTERS[3]! },
];

const DRAFT_KEY = "bicara-chat-draft";

export function Chat({ state, goSettings }: { state: AppState; goSettings: () => void }) {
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
    onError: (e) => setError(e instanceof Error ? e.message : "Pesan gagal terkirim. Coba lagi."),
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

  const providerLabel = !state.ai.hasKey
    ? "API key belum diisi"
    : state.ai.provider === "openai"
      ? "OpenAI (API key kamu)"
      : "Gemini (API key kamu)";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-start justify-between gap-3 pt-2">
        <div>
          <h1 className="font-display text-[26px] leading-tight font-bold text-[var(--text)]">Ngobrol AI</h1>
          <p className="mt-0.5 text-sm text-[var(--dim)]">
            Tanya apa saja soal bicara &amp; grogi. Pelatih AI ini tahu progresmu. Setiap pesanmu +5 XP. ({providerLabel}){" "}
            <button type="button" onClick={goSettings} className="font-semibold text-[var(--accent-text)] underline">
              Ganti di Pengaturan AI
            </button>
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
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Hapus chat
            </button>
          ))}
      </div>

      {!state.ai.hasKey && (
        <div role="status" className="mt-3 rounded-2xl bg-[var(--amber-soft)] p-3.5">
          <p className="text-sm font-semibold text-[var(--text)]">
            Ngobrol AI memakai API key Gemini/OpenAI milikmu sendiri, dan key-nya belum diisi.
            Isi sekali di Pengaturan, lalu pelatih AI bisa diajak ngobrol. Menu Belajar, Video, dan
            Latihan tetap bisa dipakai tanpa AI.
          </p>
          <button
            type="button"
            onClick={goSettings}
            className="btn-3d mt-2.5 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-4 py-2.5 text-sm font-black tracking-wide text-white uppercase"
          >
            Isi API Key di Pengaturan
          </button>
        </div>
      )}

      <div ref={scrollRef} className="mt-3 min-h-0 flex-1 space-y-3 overflow-y-auto pr-0.5 pb-2">
        {messages.length === 0 && (
          <div className="rounded-2xl border-b-4 border-[var(--accent-strong)] bg-[var(--accent)] p-4 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <p className="text-sm font-extrabold tracking-wide uppercase">Pelatih Bicara</p>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed">
              Halo{state.profile?.name ? `, ${state.profile.name}` : ""}! Aku pelatih bicaramu. Ceritakan yang sedang kamu rasakan,
              minta contoh kalimat, atau minta aku melatihmu menjawab pertanyaan dadakan. Mulai dari salah satu ini, atau tulis
              sendiri di bawah:
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => submit(s)}
                  className="rounded-xl bg-white/12 px-3.5 py-2.5 text-left text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <div className="msg-in max-w-[85%] rounded-2xl rounded-br-md bg-[var(--accent)] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap text-white">
                {m.text}
              </div>
            </div>
          ) : (
            <div key={m.id} className="flex items-start gap-2">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <MessagesSquare className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="msg-in max-w-[85%] rounded-2xl rounded-tl-md border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap text-[var(--text)]">
                {m.text}
              </div>
            </div>
          ),
        )}

        {pendingText && (
          <div className="flex justify-end">
            <div className="msg-in max-w-[85%] rounded-2xl rounded-br-md bg-[var(--accent)] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap text-white opacity-75">
              {pendingText}
            </div>
          </div>
        )}

        {send.isPending && (
          <div className="flex items-start gap-2" aria-live="polite">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)]">
              <MessagesSquare className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3">
              <span className="typing-dot h-2 w-2 rounded-full bg-[var(--dim)]" />
              <span className="typing-dot h-2 w-2 rounded-full bg-[var(--dim)]" />
              <span className="typing-dot h-2 w-2 rounded-full bg-[var(--dim)]" />
              <span className="sr-only">Pelatih sedang mengetik…</span>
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
                className="rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--text)]"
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
          Tulis pesan untuk pelatih AI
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
          placeholder="Tulis pesanmu…"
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
