import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, FIELDS } from "./api";
import { PREP_EXAMPLE } from "./curriculum";
import { Card, PageHeader, fmtDate } from "./components";
import type { AppState, DraftItem } from "./types";


type Kind = "struktur" | "prep";

export function Scripts({ state, onPractice }: { state: AppState; onPractice: (topic?: string) => void }) {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });
  const [editing, setEditing] = useState<DraftItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [kind, setKind] = useState<Kind>("struktur");
  const [title, setTitle] = useState("");
  const [f1, setF1] = useState(""); // pembuka / Point
  const [f2, setF2] = useState(""); // isi / Reason
  const [f3, setF3] = useState(""); // (prep) Example
  const [f4, setF4] = useState(""); // penutup / Point penegas
  const [error, setError] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [listError, setListError] = useState("");

  const openNew = (k: Kind) => {
    setEditing(null);
    setKind(k);
    setTitle("");
    setF1("");
    setF2("");
    setF3("");
    setF4("");
    setError("");
    setShowForm(true);
  };

  const openEdit = (d: DraftItem) => {
    setEditing(d);
    setKind(d.kind === "prep" ? "prep" : "struktur");
    setTitle(d.title);
    if (d.kind === "prep") {
      const [reason = "", example = ""] = d.body.split("\n\n");
      setF1(d.opening);
      setF2(reason);
      setF3(example);
      setF4(d.closing);
    } else {
      setF1(d.opening);
      setF2(d.body);
      setF3("");
      setF4(d.closing);
    }
    setError("");
    setShowForm(true);
  };

  const save = useMutation({
    mutationFn: async () => {
      if (!title.trim()) throw new Error("Judul naskah belum diisi.");
      return api.saveDraft({
        ...(editing ? { id: editing.id } : {}),
        kind,
        title: title.trim(),
        opening: f1,
        body: kind === "prep" ? [f2, f3].filter((x) => x.trim()).join("\n\n") : f2,
        closing: f4,
      });
    },
    onSuccess: () => {
      setShowForm(false);
      setEditing(null);
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Naskah gagal disimpan."),
    onSettled: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: number) => api.deleteDraft({ id }),
    onSuccess: () => setConfirmDeleteId(null),
    onError: () => setListError("Naskah gagal dihapus. Periksa koneksi lalu coba lagi."),
    onSettled: invalidate,
  });

  const labels =
    kind === "prep"
      ? {
          f1: "Pendapat (pesan utama, 1 kalimat)",
          f2: "Alasan (alasan terkuat)",
          f3: "Contoh (satu contoh / cerita nyata)",
          f4: "Penegasan (ulangi pesan utama)",
        }
      : {
          f1: "Pembuka (kait perhatian + pratinjau pesan) — 10–15%",
          f2: "Isi (maksimal 3 poin, masing-masing + 1 contoh) — 70–80%",
          f3: "",
          f4: "Penutup (ulangi pesan utama + ajakan tindakan) — 10–15%",
        };

  return (
    <div>
      <PageHeader
        title="Naskah Saya"
        sub="Tulis poin-poin bicaramu di sini supaya tidak bingung di tengah. Tidak perlu hafal kata per kata."
      />

      {!showForm && (
        <>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => openNew("struktur")}
              className="btn-3d border-[var(--accent-strong)] rounded-2xl bg-[var(--accent)] px-4 py-3 text-left text-[var(--on-accent)]"
            >
              <span className="block font-semibold">+ Naskah 3 Bagian</span>
              <span className="text-xs opacity-80">Untuk bicara 3–5 menit</span>
            </button>
            <button
              type="button"
              onClick={() => openNew("prep")}
              className="btn-3d border-[#e6a800] rounded-2xl bg-[#ffc800] px-4 py-3 text-left text-[#7a5200]"
            >
              <span className="block font-semibold">+ Naskah Pendapat–Alasan–Contoh</span>
              <span className="text-xs opacity-85">Untuk bicara spontan 1–2 menit</span>
            </button>
          </div>

          <Card className="mt-4">
            <p className="text-sm font-semibold text-[var(--text)]">Contoh kartu poin yang cukup (dari laporanmu)</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">
              Pembuka: cerita gagal pertama — Poin 1: persiapan — Poin 2: latihan rekam — Poin 3: mulai dari kelompok kecil — Penutup:
              “mulai dari 1 menit hari ini”.
            </p>
            <p className="mt-2 text-sm text-[var(--dim)]">
              Contoh Pendapat–Alasan–Contoh lengkap: “{PREP_EXAMPLE.point}” → “{PREP_EXAMPLE.reason}” → “{PREP_EXAMPLE.example}” → “{PREP_EXAMPLE.closing}”
            </p>
          </Card>

          {listError && (
            <p role="alert" className="mt-4 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-medium text-[var(--text)]">
              {listError}
            </p>
          )}
          <div className="mt-5 space-y-3">
            {state.drafts.length === 0 && (
              <p className="rounded-xl bg-[var(--surface)] p-4 text-sm text-[var(--dim)]">
                Belum ada naskah. Buat naskah pertamamu — mulai dari topik yang paling kamu kuasai.
              </p>
            )}
            {state.drafts.map((d) => (
              <Card key={d.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--text)]">{d.title}</p>
                    <p className="text-xs text-[var(--dim)]">
                      {d.kind === "prep" ? "Pendapat–Alasan–Contoh" : "Struktur 3 bagian"} · diubah {fmtDate(d.updated_at)}
                    </p>
                  </div>
                </div>
                <div className="mt-2 space-y-1.5 text-sm text-[var(--text)]">
                  {d.opening && (
                    <p>
                      <span className="font-medium text-[var(--accent-text)]">{d.kind === "prep" ? "Pendapat: " : "Pembuka: "}</span>
                      {d.opening}
                    </p>
                  )}
                  {d.body && (
                    <p>
                      <span className="font-medium text-[var(--accent-text)]">{d.kind === "prep" ? "Alasan & Contoh: " : "Isi: "}</span>
                      {d.body}
                    </p>
                  )}
                  {d.closing && (
                    <p>
                      <span className="font-medium text-[var(--accent-text)]">{d.kind === "prep" ? "Penegasan: " : "Penutup: "}</span>
                      {d.closing}
                    </p>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(d)}
                    className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-4 py-2 text-sm font-extrabold text-[var(--text)]"
                  >
                    Ubah
                  </button>
                  <button
                    type="button"
                    onClick={() => onPractice(d.title)}
                    className="btn-3d border-[var(--accent-strong)] rounded-2xl bg-[var(--accent)] px-4 py-2 text-sm font-extrabold text-[var(--on-accent)]"
                  >
                    Latih Naskah Ini →
                  </button>
                  {confirmDeleteId === d.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => remove.mutate(d.id)}
                        disabled={remove.isPending}
                        className="btn-3d border-[#d92d20] rounded-2xl bg-[var(--record)] px-4 py-2 text-sm font-extrabold text-white disabled:opacity-60"
                      >
                        Ya, hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-4 py-2 text-sm font-extrabold text-[var(--text)]"
                      >
                        Batal
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(d.id)}
                      className="rounded-full px-4 py-2 text-sm font-semibold text-[var(--record)]"
                      aria-label={`Hapus naskah ${d.title}`}
                    >
                      Hapus
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {showForm && (
        <Card>
          <h3 className="font-display text-lg font-semibold text-[var(--text)]">
            {editing ? "Ubah naskah" : kind === "prep" ? "Naskah Pendapat–Alasan–Contoh baru" : "Naskah 3 bagian baru"}
          </h3>
          <label htmlFor="judul-naskah" className="mt-3 block text-sm font-semibold text-[var(--text)]">
            Judul / topik
          </label>
          <input
            {...FIELDS.saveDraft.title}
            id="judul-naskah"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Mis. Sambutan perpisahan kelas"
            className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
          />
          <Field id="f1" label={labels.f1} value={f1} onChange={setF1} rows={3} fieldProps={FIELDS.saveDraft.opening} />
          <Field id="f2" label={labels.f2} value={f2} onChange={setF2} rows={kind === "prep" ? 3 : 6} fieldProps={FIELDS.saveDraft.body} />
          {kind === "prep" && <Field id="f3" label={labels.f3} value={f3} onChange={setF3} rows={3} fieldProps={FIELDS.saveDraft.body} />}
          <Field id="f4" label={labels.f4} value={f4} onChange={setF4} rows={3} fieldProps={FIELDS.saveDraft.closing} />
          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-[var(--record)]">
              {error}
            </p>
          )}
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => save.mutate()}
              disabled={save.isPending}
              className="btn-3d border-[var(--accent-strong)] flex-1 rounded-2xl bg-[var(--accent)] px-6 py-3 font-extrabold text-[var(--on-accent)] disabled:opacity-60 uppercase tracking-wide"
            >
              {save.isPending ? "Menyimpan…" : "Simpan Naskah"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-3d border-[var(--border)] rounded-2xl bg-[var(--surface-2)] px-5 py-3 font-extrabold text-[var(--text)] uppercase tracking-wide"
            >
              Batal
            </button>
          </div>
        </Card>
      )}
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  rows,
  fieldProps,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows: number;
  fieldProps?: Record<string, unknown>;
}) {
  return (
    <div>
      <label htmlFor={id} className="mt-4 block text-sm font-semibold text-[var(--text)]">
        {label}
      </label>
      <textarea
        {...fieldProps}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
      />
    </div>
  );
}
