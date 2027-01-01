import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Dices, Mic, NotebookPen, Presentation, Sparkles, Square, Video, Zap } from "lucide-react";
import { api } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { TWISTERS, randomTopic } from "./content";
import { chapterOfLevel, countFillers, levelDef } from "./curriculum";
import { LATIHAN_REKAM, latihanRekamOf } from "./kuliah";
import { XP } from "./game";
import { Card, EvaluationCard, PageHeader, fmtDuration, teacherFeedback } from "./components";
import { BreathingTool } from "./Breathing";
import { AudienceRow, CharacterAvatar, SpeechBubble, type CharacterId } from "./game-ui";
import type { EvaluationItem } from "./types";
import { playSound } from "./sound";
import { RUBRIK_LATIHAN, TANGGA_PENDENGAR, tanggaAwalMk } from "./kurikulum-akademik";
import { PilihanGrogi } from "./Level";

const FIELDS = actionFields<typeof Actions>();

type Phase = "setup" | "recording" | "review" | "saved";
type RecMode = "video" | "audio";

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechResultEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}
interface SpeechResultEventLike {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function pickMime(mode: RecMode): string {
  const candidates =
    mode === "video"
      ? ["video/webm;codecs=vp9,opus", "video/webm", "video/mp4"]
      : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
  for (const c of candidates) {
    if (typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(c)) return c;
  }
  return "";
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      resolve(result.split(",")[1] ?? "");
    };
    reader.onerror = () => reject(new Error("Gagal membaca rekaman."));
    reader.readAsDataURL(blob);
  });
}

export type StudioSupportView = "tangga" | "toolkit" | "naskah" | "teori";

const SESSION_TYPES = [
  { id: "video", label: "Rekam Video", desc: "Lihat wajah & bahasa tubuhmu", Icon: Video, character: "sinta" as CharacterId, mode: "video" as const, target: 120 },
  { id: "suara", label: "Rekam Suara", desc: "Ringan, wajah tidak terlihat", Icon: Mic, character: "raka" as CharacterId, mode: "audio" as const, target: 60 },
  { id: "dadakan", label: "Bicara Dadakan", desc: "Topik acak, langsung bicara", Icon: Zap, character: "bibo" as CharacterId, mode: "audio" as const, target: 60 },
  { id: "cerita", label: "Cerita 3 Menit", desc: "Kisah dengan tokoh & masalah", Icon: NotebookPen, character: "tini" as CharacterId, mode: "video" as const, target: 180 },
  { id: "presentasi", label: "Presentasi", desc: "5 menit seperti tampil sungguhan", Icon: Presentation, character: "laras" as CharacterId, mode: "video" as const, target: 300 },
] as const;

export function Studio({
  initialTopic,
  initialTarget,
  initialMode,
  onRecordingChange,
  onChat,
  onSupport,
}: {
  initialTopic?: string;
  initialTarget?: number;
  initialMode?: "video" | "audio";
  onRecordingChange?: (recording: boolean) => void;
  onChat?: () => void;
  onSupport?: (view: StudioSupportView) => void;
}) {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });
  const appState = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) }).data;
  // Jeda rekam mata kuliah yang sedang berjalan: satu rekaman asli per
  // mata kuliah, bukan tiap pelajaran.
  const doneDays = new Set((appState?.days ?? []).filter((d) => d.done).map((d) => d.day));
  const currentDay = Array.from({ length: 100 }, (_, i) => i + 1).find((d) => !doneDays.has(d)) ?? 100;
  const currentChapter = chapterOfLevel(currentDay);
  const jeda = latihanRekamOf(currentChapter.id);
  const jedaSudah = (appState?.sessions ?? []).some((x) => x.topic === jeda.topic && x.hasMedia);

  const [phase, setPhase] = useState<Phase>("setup");
  const [sessionType, setSessionType] = useState<string>(initialTopic ? "level" : "jeda");
  const [mode, setMode] = useState<RecMode>(initialMode ?? "audio");
  const [topic, setTopic] = useState(() => initialTopic ?? "");
  const [target, setTarget] = useState(initialTarget ?? 60);
  const [error, setError] = useState("");
  const [showWarmup, setShowWarmup] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showTypes, setShowTypes] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [twister, setTwister] = useState(TWISTERS[0]!);

  // Rekaman berjalan
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recogRef = useRef<SpeechRecognitionLike | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const [liveTranscript, setLiveTranscript] = useState("");
  const finalTranscriptRef = useRef("");
  const speechFailedRef = useRef(false);
  const startedAtRef = useRef(0);
  const [speechNote, setSpeechNote] = useState("");

  // Hasil rekaman
  const [blobState, setBlob] = useState<Blob | null>(null);
  const [blobUrl, setBlobUrl] = useState("");
  const [mimeState, setMime] = useState("");
  const [durationState, setDuration] = useState(0);
  const [transcriptState, setTranscript] = useState("");

  // Penilaian mandiri
  const duration = durationState;
  const transcript = transcriptState;
  const [savedId, setSavedId] = useState<number | null>(null);
  const [evaluation, setEvaluation] = useState<EvaluationItem | null>(null);
  const [saveError, setSaveError] = useState("");

  // Catat sesi manual (tanpa rekaman)
  const [showManual, setShowManual] = useState(false);
  const [manMinutes, setManMinutes] = useState("");
  const [manTranscript, setManTranscript] = useState("");
  const [manError, setManError] = useState("");
  const [manNotice, setManNotice] = useState("");
  const [listenerRung, setListenerRung] = useState("rekaman");
  const [scriptMode, setScriptMode] = useState<"naskah" | "kata-kunci" | "bebas">("bebas");
  const [scriptText, setScriptText] = useState("");
  const [anxietyBefore, setAnxietyBefore] = useState(-1);
  const [anxietyAfter, setAnxietyAfter] = useState(-1);
  const [rubric, setRubric] = useState<Record<string, number>>({});
  const [oneFocus, setOneFocus] = useState("");
  const [refleksiNotice, setRefleksiNotice] = useState("");
  const jedaDiterapkan = useRef(false);

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
      const mission = LATIHAN_REKAM.find((l) => l.topic === initialTopic);
      if (mission) setMode(mission.mode);
    }
  }, [initialTopic]);
  useEffect(() => {
    if (initialTarget) setTarget(initialTarget);
  }, [initialTarget]);
  useEffect(() => {
    if (!appState || jedaDiterapkan.current) return;
    jedaDiterapkan.current = true;
    setListenerRung(tanggaAwalMk(currentChapter.id));
    if (!initialTopic) {
      setTopic(jeda.topic);
      setTarget(Math.min(jeda.seconds, 180));
      setMode("audio");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appState]);
  useEffect(() => {
    if (initialMode) setMode(initialMode);
  }, [initialMode]);

  function pickSessionType(id: string) {
    setSessionType(id);
    const def = SESSION_TYPES.find((t) => t.id === id);
    if (!def) return;
    setMode(def.mode);
    setTarget(def.target);
    if (id === "dadakan") {
      setTopic(randomTopic(topic));
    } else if (id === "cerita" && !topic.trim()) {
      setTopic("Ceritakan pengalaman yang mengubah caramu berpikir");
    } else if (id === "presentasi" && !topic.trim()) {
      setTopic("Presentasi: satu ide yang ingin saya sampaikan");
    }
  }

  useEffect(() => {
    onRecordingChange?.(phase === "recording");
  }, [phase, onRecordingChange]);

  useEffect(() => {
    return () => {
      onRecordingChange?.(false);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      if (timerRef.current) window.clearInterval(timerRef.current);
      try {
        recogRef.current?.stop();
      } catch {
        /* abaikan */
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const metrics = countFillers(transcript || liveTranscript);
  const wpm = duration > 0 && metrics.words > 0 ? Math.round((metrics.words / duration) * 60) : 0;

  async function startRecording() {
    setError("");
    if (!topic.trim()) {
      setError("Isi topik latihan dulu — atau tekan tombol acak untuk memilih topik.");
      return;
    }
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("Peramban ini tidak mendukung perekaman. Coba buka Belajar Public Speaking di Chrome/Edge di HP atau laptop.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia(
        mode === "video" ? { video: { facingMode: "user" }, audio: true } : { audio: true },
      );
      streamRef.current = stream;
      if (mode === "video" && videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      const chosenMime = pickMime(mode);
      let recorder: MediaRecorder;
      try {
        recorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
      } catch {
        stream.getTracks().forEach((t) => t.stop());
        setError("Perangkat ini tidak bisa memulai perekaman. Kamu tetap bisa mencatat latihan lewat formulir Catat Sesi Tanpa Rekaman di halaman ini.");
        return;
      }
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = handleRecorderStop;
      recorder.onerror = () => {
        if (timerRef.current) window.clearInterval(timerRef.current);
        streamRef.current?.getTracks().forEach((t) => t.stop());
        setPhase("setup");
        setError("Perekaman berhenti karena gangguan perangkat. Coba rekam lagi, atau catat sesimu lewat formulir Catat Sesi Tanpa Rekaman.");
      };
      recorder.start(1000);
      // Transkrip langsung (bila didukung)
      finalTranscriptRef.current = "";
      speechFailedRef.current = false;
      setLiveTranscript("");
      setSpeechNote("");
      const Ctor = getSpeechRecognitionCtor();
      if (Ctor) {
        try {
          const rec = new Ctor();
          rec.lang = "id-ID";
          rec.continuous = true;
          rec.interimResults = true;
          rec.onresult = (event) => {
            let interim = "";
            for (let i = event.resultIndex; i < event.results.length; i++) {
              const r = event.results[i]!;
              if (r.isFinal) finalTranscriptRef.current += `${r[0].transcript} `;
              else interim += r[0].transcript;
            }
            setLiveTranscript(`${finalTranscriptRef.current}${interim}`.trim());
          };
          rec.onerror = () => {
            speechFailedRef.current = true;
            setSpeechNote("Transkrip langsung tidak berjalan di perangkat ini — kamu bisa mengetik transkrip setelah merekam.");
          };
          rec.onend = () => {
            // continuous recognition kadang berhenti sendiri; nyalakan lagi selama masih merekam
            if (!speechFailedRef.current && recorderRef.current?.state === "recording") {
              try {
                rec.start();
              } catch {
                /* abaikan */
              }
            }
          };
          rec.start();
          recogRef.current = rec;
        } catch {
          setSpeechNote("Transkrip langsung tidak tersedia — kamu bisa mengetik transkrip setelah merekam.");
        }
      } else {
        setSpeechNote("Peramban ini tidak menyediakan transkrip suara langsung. Rekaman tetap tersimpan; transkrip bisa kamu ketik setelah merekam agar AI bisa menilai isinya.");
      }
      elapsedRef.current = 0;
      setElapsed(0);
      startedAtRef.current = Date.now();
      timerRef.current = window.setInterval(() => {
        elapsedRef.current = Math.floor((Date.now() - startedAtRef.current) / 1000);
        setElapsed(elapsedRef.current);
      }, 500);
      setPhase("recording");
      // video preview perlu dipasang setelah elemen tampil
      window.setTimeout(() => {
        if (mode === "video" && videoRef.current && streamRef.current) {
          videoRef.current.srcObject = streamRef.current;
        }
      }, 50);
    } catch {
      setError(
        "Kamera/mikrofon belum diizinkan. Izinkan di pengaturan peramban, lalu coba lagi.",
      );
    }
  }

  function stopRecording() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    elapsedRef.current = Math.max(elapsedRef.current, Math.floor((Date.now() - startedAtRef.current) / 1000));
    try {
      recogRef.current?.stop();
    } catch {
      /* abaikan */
    }
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
  }

  function handleRecorderStop() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    const type = recorderRef.current?.mimeType || pickMime(mode) || (mode === "video" ? "video/webm" : "audio/webm");
    const b = new Blob(chunksRef.current, { type });
    setBlob(b);
    setMime(type);
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    setBlobUrl(URL.createObjectURL(b));
    const dur = elapsedRef.current;
    const tr = finalTranscriptRef.current.trim() || liveTranscript.trim();
    setDuration(dur);
    setTranscript(tr);
    setPhase("review");
    // Berhenti = langsung simpan. Tidak ada bintang, tegang, atau isian.
    saveSession.mutate({ blob: b, mime: type, duration: dur, transcript: tr });
  }

  const saveSession = useMutation({
    mutationFn: async (given?: { blob: Blob; mime: string; duration: number; transcript: string }) => {
      const blob = given?.blob ?? blobState;
      const mime = given?.mime ?? mimeState;
      const duration = given?.duration ?? durationState;
      const transcript = given?.transcript ?? transcriptState;
      let media: { dataBase64: string; mimeType: string } | undefined;
      let mediaSkipped = false;
      if (blob) {
        if (blob.size <= 30_000_000) {
          media = { dataBase64: await blobToBase64(blob), mimeType: mime || blob.type };
        } else {
          mediaSkipped = true;
        }
      }
      const m = countFillers(transcript);
      const res = await api.logSession({
        topic: topic.trim(),
        mode,
        seconds: duration,
        targetSeconds: target,
        words: m.words,
        fillers: m.total,
        anxietyBefore,
        anxietyAfter: -1,
        listenerRung,
        scriptMode,
        transcript: transcript.trim(),
        ...(media ? { media } : {}),
      });
      return { ...res, mediaSkipped };
    },
    onSuccess: (res) => {
      playSound("correct");
      setSavedId(res.id);
      setSaveError(res.mediaSkipped ? "Sesi tersimpan, tapi rekaman terlalu besar (>30MB) untuk disimpan di aplikasi. Metrik dan transkripmu tetap tersimpan." : "");
      setPhase("saved");
    },
    onError: () => {
      playSound("retry");
      setSaveError("Sesi gagal disimpan. Periksa koneksi lalu coba lagi — rekamanmu masih ada di layar ini.");
    },
    onSettled: invalidate,
  });

  const evaluate = useMutation({
    mutationFn: async () => {
      const m = countFillers(transcript);
      return api.evaluateWithAi({
        ...(savedId ? { sessionId: savedId } : {}),
        topic: topic.trim(),
        transcript: transcript.trim(),
        seconds: duration,
        targetSeconds: target,
        words: m.words,
        fillers: m.total,
        anxietyBefore,
        anxietyAfter,
      });
    },
    onSuccess: (res) => {
      // Hasil penilaian: bagus = nada naik, masih perlu perbaikan =
      // nada turun lembut. Skor tengah tidak diberi bunyi khusus.
      if (res.evaluation.overall >= 75) playSound("correct");
      else if (res.evaluation.overall < 50) playSound("retry");
      setEvaluation(res.evaluation);
    },
    onError: (e) => {
      playSound("retry");
      setSaveError(e instanceof Error ? e.message : "Evaluasi AI gagal. Coba lagi sebentar lagi.");
    },
    onSettled: invalidate,
  });

  const saveManual = useMutation({
    mutationFn: async () => {
      if (!topic.trim()) throw new Error("Isi dulu topik latihanmu, lalu simpan sesi manualnya.");
      const mins = Number(manMinutes.replace(",", "."));
      if (!Number.isFinite(mins) || mins <= 0) throw new Error("Isi durasi latihanmu dalam menit, mis. 2 atau 2,5.");
      if (mins > 120) throw new Error("Durasi maksimal 120 menit per sesi. Kalau latihanmu lebih lama, catat sebagai beberapa sesi.");
      const m = countFillers(manTranscript);
      return api.logSession({
        topic: topic.trim(),
        mode: "tanpa-rekam",
        seconds: Math.max(1, Math.round(mins * 60)),
        targetSeconds: target,
        words: m.words,
        fillers: m.total,
        anxietyBefore: -1,
        anxietyAfter: -1,
        transcript: manTranscript.trim(),
      });
    },
    onSuccess: () => {
      playSound("correct");
      setManError("");
      setManNotice("Catatan manual tersimpan di riwayat Latihan di bawah dan tetap ada sesudah reload. Tanpa XP dan bukan bukti bersuara — bukti bersuara hanya rekaman.");
      setManMinutes("");
      setManTranscript("");
    },
    onError: (e) => {
      playSound("retry");
      setManNotice("");
      setManError(e instanceof Error ? e.message : "Sesi manual gagal disimpan. Coba lagi.");
    },
    onSettled: invalidate,
  });

  const resetAll = () => {
    setPhase("setup");
    setBlob(null);
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    setBlobUrl("");
    setTranscript("");
    setLiveTranscript("");
    setElapsed(0);
    setDuration(0);
    setSavedId(null);
    setEvaluation(null);
    setSaveError("");
    setError("");
    setAnxietyBefore(-1);
    setAnxietyAfter(-1);
    setRubric({});
    setOneFocus("");
    setRefleksiNotice("");
  };

  async function simpanRefleksiLatihan() {
    if (!savedId) return;
    try {
      await api.updateSessionMeta({
        id: savedId,
        anxietyAfter,
        rubric: Object.keys(rubric).length ? rubric : null,
        oneFocus: oneFocus.trim(),
      });
      setRefleksiNotice("Grogi, rubrik, dan satu fokusmu tersimpan di riwayat latihan ini.");
      invalidate();
    } catch {
      setRefleksiNotice("Refleksi gagal disimpan. Coba lagi sebentar lagi.");
    }
  }

  const liveMetrics = countFillers(liveTranscript);
  const saranTurunTangga = (() => {
    const recent = (appState?.sessions ?? []).filter((x) => x.anxietyBefore >= 0 && x.anxietyAfter >= 0).slice(0, 3);
    return recent.length >= 2 && recent.filter((x) => x.anxietyAfter > x.anxietyBefore).length >= 2;
  })();

  return (
    <div>
      {!initialTopic && <PageHeader
        title="Ruang Latihan"
        sub="Rekam berkali-kali, berhenti, langsung tersimpan privat di perangkat ini. Penilaian AI opsional; gagal pun rekaman tetap tersimpan belum dinilai."
        character="raka"
        mood="semangat"
        guideName="Raka · Teman latihanmu"
      />}
      {phase === "setup" && showTypes && (
        <section aria-label="Pilih jenis sesi latihan" className="mb-4">
          <h2 className="font-display section-title text-[var(--text)]">Pilih jenis sesi latihan</h2>
          <div className="mt-2.5 grid auto-rows-fr grid-cols-2 gap-2.5">
            {SESSION_TYPES.map(({ id, label, desc, character }) => (
              <button
                key={id}
                type="button"
                aria-pressed={sessionType === id}
                onClick={() => { pickSessionType(id); window.setTimeout(() => document.getElementById("mulai-rekam")?.scrollIntoView({ block: "center", behavior: "smooth" }), 60); }}
                className={`btn-3d flex h-full items-center gap-2 rounded-[16px] border-2 p-2.5 text-left ${
                  sessionType === id
                    ? "border-[var(--accent-strong)] bg-[var(--accent)] text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
                }`}
              >
                <CharacterAvatar character={character} mood="semangat" pose="bicara" size={44} decorative />
                <span className="min-w-0">
                  <span className="block text-[15px] leading-tight font-black">{label}</span>
                  <span className={`mt-0.5 block text-[12.5px] leading-snug font-semibold ${sessionType === id ? "text-white/90" : "text-[var(--dim)]"}`}>{desc}</span>
                </span>
              </button>
            ))}
            {onChat && (
              <button
                type="button"
                onClick={onChat}
                className="btn-3d flex h-full items-center gap-2 rounded-[16px] border-2 border-[var(--border)] bg-[var(--surface)] p-2.5 text-left text-[var(--text)]"
              >
                <CharacterAvatar character="laras" mood="semangat" pose="bicara" size={44} decorative />
                <span className="min-w-0">
                  <span className="block text-[15px] leading-tight font-black">Tanya-Jawab Guru AI</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug font-semibold text-[var(--dim)]">Simulasi penonton & pertanyaan sulit</span>
                </span>
              </button>
            )}
          </div>
        </section>
      )}
      {phase === "setup" && (() => {
        const m = topic.match(/(?:Pertemuan|Level) (\d+)/);
        const def = m ? levelDef(Number(m[1])) : null;
        return def ? (
          <div className="mb-3 rounded-[20px] border-2 border-[var(--border)] bg-[var(--surface)] p-3.5">
            <p className="text-[11.5px] font-black tracking-wide text-[var(--dim)] uppercase">Tugasmu · sekitar {Math.max(1, Math.round(target / 60))} menit</p>
            <p className="mt-1 text-[15px] leading-relaxed font-bold text-[var(--text)]">{def.task}</p>
            <p className="mt-2 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-[13.5px] leading-relaxed font-bold text-[var(--text)]">
              <span className="block text-[11px] font-black tracking-wide text-[var(--dim)] uppercase">Kalimat siap ucap</span>
              {def.example}
            </p>
          </div>
        ) : null;
      })()}
      {phase === "setup" && (
        <>
          <Card className="text-center">
            <p className="text-[11.5px] font-black tracking-wide text-[var(--accent-text)] uppercase">Tema latihanmu</p>
            <p className="font-display mx-auto mt-2 max-w-md text-[21px] leading-snug font-black break-words text-[var(--text)]">{topic.trim() || "Belum ada tema — ketuk Acak Lagi"}</p>
            <p className="mt-2 text-[13px] font-bold text-[var(--dim)]">{mode === "video" ? "Rekam video" : "Rekam suara"} · target {target < 60 ? `${target} detik` : `${Math.round(target / 60)} menit`}</p>
            <p className="mt-2 text-[13px] font-bold text-[var(--dim)]">
              <button type="button" onClick={() => { setTopic(randomTopic(topic)); setShowCustom(false); }} className="min-h-[44px] px-1 font-black text-[var(--accent-text)] underline">Tema acak</button>
              {" · "}
              <button type="button" aria-expanded={showCustom} onClick={() => setShowCustom((v) => !v)} className="min-h-[44px] px-1 font-black text-[var(--accent-text)] underline">Tulis sendiri</button>
              {" · "}
              <button type="button" onClick={() => { setTopic(jeda.topic); setTarget(Math.min(jeda.seconds, 180)); setMode("audio"); }} className="min-h-[44px] px-1 font-black text-[var(--accent-text)] underline">Jeda mata kuliah ini</button>
            </p>
            {showCustom && (
              <div className="mt-3 text-left">
                <label htmlFor="topik-latihan" className="block text-sm font-bold text-[var(--text)]">Tema tulisanmu</label>
                <textarea {...FIELDS.logSession.topic} id="topik-latihan" value={topic} onChange={(e) => setTopic(e.target.value)} rows={2} placeholder="Tulis tema latihanmu di sini" className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]" />
              </div>
            )}

            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-[var(--amber-soft)] p-3 text-sm text-[var(--text)]">
                {error}
              </p>
            )}

            <div className="mt-3 text-left">
              <p className="text-sm font-black text-[var(--text)]">Tangga pendengar</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label="Tangga pendengar">
                {TANGGA_PENDENGAR.map((t) => (
                  <button key={t.id} type="button" aria-pressed={listenerRung === t.id} onClick={() => setListenerRung(t.id)}
                    className={`min-h-[44px] rounded-full px-3 py-1.5 text-[13px] font-black ${listenerRung === t.id ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-2)] text-[var(--text)]"}`}>
                    {t.label}
                  </button>
                ))}
              </div>
              <p className="mt-1 text-[12.5px] font-semibold text-[var(--dim)]">{TANGGA_PENDENGAR.find((t) => t.id === listenerRung)?.desc} Boleh pilih anak tangga setara bila tidak punya orang aman.</p>
              {saranTurunTangga && (
                <p className="mt-2 rounded-xl bg-[var(--amber-soft)] px-3 py-2 text-[13px] font-bold text-[var(--text)]">
                  Grogi sesudah latihanmu naik beberapa kali terakhir. Coba turun satu anak tangga dulu — itu strategi, bukan mundur.
                </p>
              )}
              <p className="mt-3 text-sm font-black text-[var(--text)]">Bantuan bicara</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label="Mode bantuan bicara">
                {([["naskah", "Naskah"], ["kata-kunci", "Kata kunci"], ["bebas", "Bebas"]] as const).map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={scriptMode === id} onClick={() => setScriptMode(id)}
                    className={`min-h-[44px] rounded-full px-3 py-1.5 text-[13px] font-black ${scriptMode === id ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-2)] text-[var(--text)]"}`}>
                    {label}
                  </button>
                ))}
              </div>
              {scriptMode !== "bebas" && (
                <>
                  <label htmlFor="naskah-latihan" className="mt-2 block text-sm font-bold text-[var(--text)]">
                    {scriptMode === "naskah" ? "Naskahmu (tampil saat merekam)" : "Kata kuncimu (tampil saat merekam)"}
                  </label>
                  <textarea id="naskah-latihan" value={scriptText} maxLength={2000} rows={3} onChange={(e) => setScriptText(e.target.value)}
                    placeholder={scriptMode === "naskah" ? "Tulis naskah singkatmu…" : "Mis. sapa — kebutuhan — harga — terima kasih"}
                    className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]" />
                </>
              )}
              <PilihanGrogi label="Rasa grogimu sebelum merekam?" value={anxietyBefore} onPick={setAnxietyBefore} />
              <p className="mt-2 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-[12.5px] leading-snug font-semibold text-[var(--dim)]">
                Privasi: rekaman tetap di IndexedDB perangkat ini. Transkrip langsung peramban dapat mengirim suara ke layanan pengenal suara peramban, dan penilaian AI opsional mengirim transkrip/teks ke layanan AI — keduanya pilihanmu.
              </p>
            </div>

            {/* Tanpa bunyi ketuk: jangan sampai masuk ke rekaman. */}
            <button
              type="button"
              id="mulai-rekam"
              data-sound="none"
              onClick={startRecording}
              className="btn-3d border-[#d92d20] mt-4 flex min-h-[64px] shadow-[0_6px_16px_rgba(43,51,80,0.18)] w-full items-center justify-center gap-2 rounded-2xl bg-[var(--record)] px-6 py-3 text-base font-black text-white uppercase tracking-wide"
            >
              <span className="inline-block h-3 w-3 rounded-full bg-white" aria-hidden="true" />
              Mulai Rekam
            </button>
            <p className="mt-2 text-center text-[12.5px] font-semibold text-[var(--dim)]">Bicara keras saja. Berhenti, rekaman langsung tersimpan.</p>
            <button
              type="button"
              onClick={() => setShowOptions((v) => !v)}
              aria-expanded={showOptions}
              className="mt-3 flex w-full items-center justify-center gap-1.5 py-2 font-bold text-[var(--dim)] underline"
            >
              Video / suara & durasi
              <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${showOptions ? "rotate-180" : ""}`} />
            </button>
            {showOptions && (
              <div className="mt-2 border-t-2 border-[var(--border)] pt-4">
            <p className="text-sm font-semibold text-[var(--text)]">Mode rekam</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={mode === "video"}
                onClick={() => setMode("video")}
                className={`rounded-xl px-4 py-3 text-left ${mode === "video" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--text)]"}`}
              >
                <span className="block font-semibold">Video</span>
                <span className={`text-xs ${mode === "video" ? "text-[var(--on-accent)] opacity-80" : "text-[var(--dim)]"}`}>
                  Kamera depan — lihat juga bahasa tubuhmu
                </span>
              </button>
              <button
                type="button"
                aria-pressed={mode === "audio"}
                onClick={() => setMode("audio")}
                className={`rounded-xl px-4 py-3 text-left ${mode === "audio" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--text)]"}`}
              >
                <span className="block font-semibold">Suara saja</span>
                <span className={`text-xs ${mode === "audio" ? "text-[var(--on-accent)] opacity-80" : "text-[var(--dim)]"}`}>
                  Lebih ringan, wajah tidak terlihat
                </span>
              </button>
            </div>

            <p className="mt-5 text-sm font-semibold text-[var(--text)]">Target durasi</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[30, 60, 120, 180, 300, 420, 600].map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={target === s}
                  onClick={() => setTarget(s)}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${target === s ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface-2)] text-[var(--text)]"}`}
                >
                  {s < 60 ? `${s} detik` : `${s / 60} menit`}
                </button>
              ))}
            </div>


              </div>
            )}
          </Card>

      {phase === "setup" && !initialTopic && (
        <section aria-label="Latihan rekam mata kuliah ini" className="mt-3 rounded-[20px] border-2 border-[var(--accent)] bg-[var(--accent-soft)] p-4">
          <p className="text-[11.5px] font-black tracking-wide text-[var(--accent-text)] uppercase">
            Jeda rekam · {currentChapter.title}{jedaSudah ? " · sudah pernah" : ""}
          </p>
          <h2 className="font-display mt-1 text-[18px] leading-tight font-black text-[var(--text)]">{jeda.title}</h2>
          <p className="mt-1 text-[13.5px] leading-relaxed font-semibold text-[var(--text)]">{jeda.desc}</p>
          <button
            type="button"
            onClick={() => {
              setTopic(jeda.topic);
              setTarget(jeda.seconds);
              setMode(jeda.mode);
              setSessionType("jeda");
              document.getElementById("bicara-scroll")?.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="btn-3d mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white"
          >
            <Mic className="h-5 w-5" aria-hidden="true" /> Jadikan Tema Latihan Ini
          </button>
          <p className="mt-2 text-center text-[12.5px] font-bold text-[var(--dim)]">
            Boleh kapan saja, boleh dilewati. Pelajaranmu jalan terus tanpa ini.
          </p>
        </section>
      )}
          {!showTypes && (
            <button type="button" onClick={() => setShowTypes(true)} className="mt-3 w-full py-2 font-bold text-[var(--accent-text)] underline">
              Latihan lain: video, dadakan, cerita, presentasi
            </button>
          )}
          <Card className="mt-4">
            <button
              type="button"
              onClick={() => setShowWarmup((v) => !v)}
              aria-expanded={showWarmup}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="flex items-center gap-2.5"><CharacterAvatar character="bibo" mood="semangat" pose="bicara" size={42} decorative /><span className="font-display text-base font-semibold text-[var(--text)]">Pemanasan dulu (2–3 menit)</span></span>
              <ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${showWarmup ? "rotate-180" : ""}`} />
            </button>
            {showWarmup && (
              <div className="mt-3 space-y-5">
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">1 · Tenangkan napas</p>
                  <div className="mt-2">
                    <BreathingTool compact />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">2 · Lemaskan lidah (pembelit lidah)</p>
                  <SpeechBubble character="sinta" mood="bangga" pose="bicara" avatarSize={48} name="Sinta · Ikuti aku" className="mt-2">
                    <span className="font-display text-lg">“{twister}”</span>
                    <span className="mt-1 block text-sm font-semibold text-[var(--dim)]">Ucapkan pelan dulu 3x, lalu makin cepat. Salah tidak apa-apa — itu tandanya otot lidah sedang bekerja.</span>
                  </SpeechBubble>
                  <button
                    type="button"
                    onClick={() => setTwister(TWISTERS[Math.floor(Math.random() * TWISTERS.length)]!)}
                    className="btn-3d border-[var(--border)] mt-2 rounded-2xl bg-[var(--surface-2)] px-4 py-2 text-sm font-extrabold text-[var(--text)]"
                  >
                    Ganti kalimatnya
                  </button>
                </div>
              </div>
            )}
          </Card>

          <Card className="mt-4">
            <button
              type="button"
              onClick={() => setShowManual((v) => !v)}
              aria-expanded={showManual}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="flex items-center gap-2.5">
                <CharacterAvatar character="raka" mood="senang" pose="bicara" size={42} decorative />
                <span className="font-display text-base font-semibold text-[var(--text)]">Catat sesi tanpa rekaman</span>
              </span>
              <ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 text-[var(--dim)] transition-transform ${showManual ? "rotate-180" : ""}`} />
            </button>
            {showManual && (
              <div className="mt-3">
                <SpeechBubble character="raka" mood="senang" pose="bicara" avatarSize={48} name="Raka · Teman latihanmu">
                  Sudah latihan di luar aplikasi, atau perangkatmu tidak bisa merekam? Catat di sini — sesi tetap masuk jurnal dan grafik progresmu.
                </SpeechBubble>
                <label htmlFor="topik-manual" className="mt-4 block text-sm font-semibold text-[var(--text)]">
                  Topik latihan
                </label>
                <input
                  {...FIELDS.logSession.topic}
                  id="topik-manual"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Tulis topikmu di sini"
                  className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
                />
                <label htmlFor="durasi-manual" className="mt-4 block text-sm font-semibold text-[var(--text)]">
                  Durasi latihan (menit)
                </label>
                <input
                  id="durasi-manual"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="0.5"
                  value={manMinutes}
                  onChange={(e) => setManMinutes(e.target.value)}
                  placeholder="Mis. 2"
                  className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
                />
                <label htmlFor="transkrip-manual" className="mt-4 block text-sm font-semibold text-[var(--text)]">
                  Isi bicaramu (opsional — untuk menghitung kata &amp; kata pengisi)
                </label>
                <textarea
                  {...FIELDS.logSession.transcript}
                  id="transkrip-manual"
                  value={manTranscript}
                  onChange={(e) => setManTranscript(e.target.value)}
                  rows={3}
                  placeholder="Tulis isi bicaramu semampunya…"
                  className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
                />
                {manError && (
                  <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-medium text-[var(--text)]">
                    {manError}
                  </p>
                )}
                {manNotice && (
                  <div role="status">
                    <SpeechBubble character="bibo" mood="bangga" pose="tepuk" avatarSize={44} name="Bibo" className="mt-3">
                      {manNotice}
                    </SpeechBubble>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => saveManual.mutate()}
                  disabled={saveManual.isPending}
                  className="btn-3d border-[var(--accent-strong)] mt-4 w-full rounded-2xl bg-[var(--accent)] px-6 py-3 text-base font-extrabold text-[var(--on-accent)] disabled:opacity-60 uppercase tracking-wide"
                >
                  {saveManual.isPending
                    ? "Menyimpan…"
                    : "Simpan Catatan Manual (tanpa XP, bukan bukti bersuara)"}
                </button>
              </div>
            )}
          </Card>

          {onSupport && (
            <section aria-label="Pendukung latihan" className="mt-6">
              <SpeechBubble character="bibo" mood="senang" pose="bicara" avatarSize={44} name="Bibo"><span className="font-display text-lg font-black">Pendukung latihan</span><span className="block text-sm font-semibold text-[var(--dim)]">Buka hanya saat kamu butuh.</span></SpeechBubble>
              <div className="mt-2 space-y-2.5">
                {(
                  [
                    ["toolkit", "Bantuan Saat Grogi", "Napas tenang dan daftar cek sebelum tampil.", "laras"],
                    ["naskah", "Naskah Saya", "Tulis kerangka bicaramu supaya tidak bingung di tengah.", "sinta"],
                    ["tangga", "Berani Bertahap", "10 langkah kecil dari bicara sendiri sampai di depan banyak orang.", "raka"],
                  ] as const
                ).map(([view, title, desc, character]) => (
                  <button
                    key={view}
                    type="button"
                    onClick={() => onSupport(view)}
                    className="btn-3d game-card flex w-full items-center gap-3 p-4 text-left"
                  >
                    <CharacterAvatar character={character} mood="senang" pose="bicara" size={48} decorative />
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold text-[var(--text)]">{title}</span>
                      <span className="block text-sm font-medium text-[var(--dim)]">{desc}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {phase === "setup" && <RiwayatLatihan sessions={appState?.sessions ?? []} onChanged={invalidate} />}

      {phase === "recording" && (
        <Card>
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 font-semibold text-[var(--text)]">
              <span className="recording-dot inline-block h-3 w-3 rounded-full bg-[var(--record)]" aria-hidden="true" />
              Merekam {mode === "video" ? "video" : "suara"}…
            </p>
            <p className="font-display text-xl font-bold text-[var(--text)]">
              {fmtDuration(elapsed)} <span className="text-sm font-medium text-[var(--dim)]">/ {fmtDuration(target)}</span>
              {elapsed >= target && (
                <span className="ml-2 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 align-middle text-xs font-extrabold text-[var(--accent-text)]">
                  Target tercapai ✓
                </span>
              )}
            </p>
          </div>
          <p className="font-display mt-2 text-center text-[18px] leading-snug font-black break-words text-[var(--text)]">{topic}</p>
          {scriptMode !== "bebas" && scriptText.trim() && (
            <p className="mt-2 rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-[15px] leading-relaxed font-bold whitespace-pre-wrap text-[var(--text)]">{scriptText}</p>
          )}
          <AudienceRow size={42} caption="Penontonmu mendengarkan: Tini, Nadia, Pak Dedi & Raka." className="mt-2" />
          {mode === "video" ? (
            <video ref={videoRef} autoPlay muted playsInline className="mt-3 aspect-[4/3] w-full max-h-[300px] rounded-xl bg-black object-cover sm:aspect-video" aria-label="Pratinjau kamera" />
          ) : (
            <div className="mt-3 flex flex-col items-center justify-center gap-1 rounded-xl bg-[var(--surface-2)] px-6 py-4">
              <CharacterAvatar character="raka" mood="semangat" pose="bicara" size={72} decorative />
              <p className="font-display text-center text-lg font-semibold text-[var(--text)]">Suaramu sedang direkam — bicara keras dan jelas.</p>
              <p className="text-sm font-semibold text-[var(--dim)]">Raka mendengarkanmu dari barisan penonton.</p>
            </div>
          )}
          <div className="mt-3 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
              <p className="font-display text-base font-semibold text-[var(--text)]">{liveMetrics.words}</p>
              <p className="text-xs text-[var(--dim)]">kata terucap</p>
            </div>
            <div className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
              <p className="font-display text-base font-semibold text-[var(--text)]">{liveMetrics.total}</p>
              <p className="text-xs text-[var(--dim)]">kata pengisi (eee, anu…)</p>
            </div>
          </div>
          {liveTranscript && (
            <p className="mt-3 max-h-28 overflow-y-auto rounded-xl bg-[var(--surface-2)] p-3 text-sm text-[var(--text)]">{liveTranscript}</p>
          )}
          {speechNote && <p className="mt-2 text-xs text-[var(--dim)]">{speechNote}</p>}
          <button
            type="button"
            data-sound="none"
            onClick={stopRecording}
            className="btn-3d sticky-action-safe border-[var(--border)] mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text)] shadow-[0_6px_16px_rgba(43,51,80,0.18)] px-6 py-3.5 text-base font-extrabold text-[var(--bg)] uppercase tracking-wide"
          >
            <Square className="h-4 w-4 fill-current" aria-hidden="true" /> Selesai — Simpan
          </button>
          <SpeechBubble character="laras" mood="senang" pose="mendengar" avatarSize={44} name="Bu Laras · Ingat" className="mt-3">
            Saat ingin berkata “eee”, diam saja 2 detik. Diam terdengar percaya diri.
          </SpeechBubble>
        </Card>
      )}

      {(phase === "review" || phase === "saved") && (
        <>
          <Card>
            <SpeechBubble character="tini" mood="semangat" pose="tepuk" avatarSize={52} name="Tini · Penontonmu">
              <span className="font-display block text-lg font-black">Hasil rekamanmu</span>
              <span className="block text-sm font-semibold text-[var(--dim)]">{topic} · {fmtDuration(duration)} dari target {fmtDuration(target)}. Putar rekamanmu, aku dengarkan.</span>
            </SpeechBubble>
            {blobUrl &&
              (mode === "video" ? (
                <video src={blobUrl} controls playsInline className="mt-3 w-full rounded-xl bg-black" aria-label="Putar rekaman video latihan" />
              ) : (
                <audio src={blobUrl} controls className="mt-3 w-full" aria-label="Putar rekaman suara latihan" />
              ))}
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
                <p className="font-display text-base font-semibold text-[var(--text)]">{metrics.words}</p>
                <p className="text-xs text-[var(--dim)]">kata</p>
              </div>
              <div className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
                <p className="font-display text-base font-semibold text-[var(--text)]">{metrics.total}</p>
                <p className="text-xs text-[var(--dim)]">kata pengisi</p>
              </div>
              <div className="rounded-xl bg-[var(--surface-2)] px-2 py-2">
                <p className="font-display text-base font-semibold text-[var(--text)]">{wpm || "—"}</p>
                <p className="text-xs text-[var(--dim)]">kata/menit (nyaman 120–150)</p>
              </div>
            </div>
            {phase === "review" && (
              <>
                {saveError && (
                  <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm text-[var(--text)]">
                    {saveError}
                  </p>
                )}
                {saveSession.isPending ? (
                  <p role="status" className="mt-4 rounded-2xl bg-[var(--accent-soft)] px-4 py-3.5 text-center text-[15px] font-black text-[var(--accent-text)]">Menyimpan rekamanmu…</p>
                ) : (
                  <button type="button" onClick={() => saveSession.mutate(undefined)} className="btn-3d sticky-action-safe border-[var(--accent-strong)] mt-4 w-full rounded-2xl bg-[var(--accent)] px-6 py-4 shadow-[0_6px_16px_rgba(43,51,80,0.18)] text-base font-extrabold text-[var(--on-accent)] uppercase tracking-wide">Simpan Rekaman</button>
                )}
                <button type="button" onClick={resetAll} className="mt-1 w-full py-2 font-bold text-[var(--dim)] underline">
                  Buang, rekam ulang
                </button>
              </>
            )}
            {phase === "saved" && (
              <p role="status" className="mt-3 rounded-2xl bg-[var(--accent-soft)] px-3.5 py-2.5 text-center text-[14px] font-extrabold text-[var(--accent-text)]">
                Rekaman tersimpan privat di perangkat ini, status: belum dinilai AI. Selesai — boleh kembali kuliah kapan saja, atau minta penilaian opsional di bawah.
              </p>
            )}
          </Card>

          {phase === "saved" && (
            <>
              <Card className="mt-4">
                <SpeechBubble
                  character="laras"
                  mood="bangga"
                  pose="bicara"
                  avatarSize={52}
                  name="Bu Laras · Kata gurumu"
                >
                  Sesi selesai — ini catatanku untukmu.
                </SpeechBubble>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--text)]">
                  {teacherFeedback({
                    ratingVoice: 0,
                    ratingTempo: 0,
                    ratingConfidence: 0,
                    fillers: metrics.total,
                    seconds: duration,
                    words: metrics.words,
                  }).map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
                {saveError && (
                  <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm text-[var(--text)]">
                    {saveError}
                  </p>
                )}
              </Card>

              {!evaluation ? (
                <Card className="mt-4">
                  <SpeechBubble character="laras" mood="semangat" pose="bicara" avatarSize={52} name="Bu Laras · Gurumu">
                    <span className="font-display section-title block">Mau dinilai?</span>
                    <span className="block text-sm font-semibold text-[var(--dim)]">Opsional. Penilaian mengirim transkrip dan metrik sesimu ke layanan AI; rekaman suara tetap di perangkat ini. Aku menilai dari transkrip dan metrik itu. Rekamanmu sudah tersimpan apa pun hasilnya — kalau AI gagal, statusnya tetap belum dinilai AI dan yang tampil hanya penilaian lokal berlabel jujur.</span>
                  </SpeechBubble>
                  <details className="mt-3">
                  <summary className="cursor-pointer text-sm font-bold text-[var(--dim)]">Transkrip (opsional, boleh dilewati)</summary>
                  <label htmlFor="transkrip" className="sr-only">Transkrip bicaramu</label>
                  <textarea
                    {...FIELDS.logSession.transcript}
                    id="transkrip"
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    rows={4}
                    placeholder="Transkrip otomatis muncul di sini bila perangkatmu mendukung. Bila kosong, boleh diketik ringkasannya — atau kosongkan saja, AI menilai dari durasi dan tempomu."
                    className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
                  />
                  </details>
                  <button
                    type="button"
                    onClick={() => evaluate.mutate()}
                    disabled={evaluate.isPending}
                    className="btn-3d border-[#e6a800] mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffc800] px-6 py-3 text-base font-extrabold text-[#7a5200] disabled:opacity-60 uppercase tracking-wide"
                  >
                    <Sparkles className="h-5 w-5" aria-hidden="true" /> {evaluate.isPending ? "Guru AI sedang menilai…" : "Minta Penilaian Guru AI (opsional)"}
                  </button>
                </Card>
              ) : (
                <div className="mt-4">
                  <EvaluationCard ev={evaluation} topic={topic} />
                </div>
              )}

              <Card className="mt-4">
                <PilihanGrogi label="Rasa grogimu sekarang, sesudah merekam?" value={anxietyAfter} onPick={setAnxietyAfter} />
                {anxietyBefore >= 0 && anxietyAfter >= 0 && (
                  <p className="mt-1 text-[13px] font-bold text-[var(--dim)]">
                    Grogi {anxietyBefore} → {anxietyAfter}. {anxietyAfter > anxietyBefore ? "Naik itu sinyal: lain kali turun satu anak tangga pendengar." : "Grogi tidak harus hilang; selesai bicara adalah kemajuannya."}
                  </p>
                )}
                <details className="mt-2">
                  <summary className="min-h-[44px] cursor-pointer py-2 text-[14px] font-black text-[var(--text)]" aria-label="Buka rubrik penilaian diri">
                    Rubrik diri 0–2 (opsional)
                  </summary>
                  <div className="space-y-2 pb-1">
                    {RUBRIK_LATIHAN.map((r) => (
                      <div key={r.id}>
                        <p className="text-sm font-black text-[var(--text)]">{r.label}</p>
                        <p className="text-[12px] font-semibold text-[var(--dim)]">{r.petunjuk}</p>
                        <div className="mt-1 flex gap-1.5" role="group" aria-label={r.label}>
                          {[0, 1, 2].map((v) => (
                            <button key={v} type="button" aria-pressed={rubric[r.id] === v}
                              onClick={() => setRubric((x) => ({ ...x, [r.id]: v }))}
                              className={`min-h-[44px] min-w-[52px] rounded-full px-3 py-1.5 font-black ${rubric[r.id] === v ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-2)] text-[var(--text)]"}`}>
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
                <label htmlFor="satu-fokus" className="mt-2 block text-sm font-black text-[var(--text)]">Satu fokus perbaikan berikutnya</label>
                <input id="satu-fokus" value={oneFocus} maxLength={160} onChange={(e) => setOneFocus(e.target.value)}
                  placeholder="Mis. jeda sebelum menjawab harga"
                  className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--text)]" />
                {refleksiNotice && <p role="status" className="mt-2 rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-sm font-bold text-[var(--text)]">{refleksiNotice}</p>}
                <button type="button" onClick={() => void simpanRefleksiLatihan()}
                  className="btn-3d mt-3 w-full rounded-2xl border-[var(--accent-strong)] bg-[var(--accent)] px-5 py-3 font-black text-white">
                  Simpan Grogi, Rubrik & Satu Fokus
                </button>
              </Card>

              <button
                type="button"
                onClick={resetAll}
                className="btn-3d border-[var(--border)] mt-4 w-full rounded-2xl bg-[var(--surface-2)] px-6 py-3 font-extrabold text-[var(--text)] uppercase tracking-wide"
              >
                Latihan Lagi
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
}

/* Riwayat Latihan: rekaman + catatan manual, privat di perangkat
   ini (IndexedDB). Bisa dihapus satu-satu; status dinilai AI hanya
   untuk penilaian AI sungguhan, bukan penilaian lokal. */
function RiwayatLatihan({
  sessions, onChanged,
}: {
  sessions: {
    id: number; topic: string; mode: string; seconds: number; words: number; fillers: number;
    transcript: string; hasMedia: boolean; dinilaiAi: boolean; created_at: string;
    anxietyBefore: number; anxietyAfter: number;
    listenerRung?: string; scriptMode?: string;
    rubric?: Record<string, number> | null; oneFocus?: string; best?: boolean;
  }[];
  onChanged: () => void;
}) {
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const [showAll, setShowAll] = useState(false);
  const remove = useMutation({
    mutationFn: (id: number) => api.deleteSession({ id }),
    onError: () => setErr("Riwayat gagal dihapus. Coba lagi."),
    onSettled: onChanged,
  });
  const tandaiTerbaik = useMutation({
    mutationFn: (id: number) => api.updateSessionMeta({ id, best: true }),
    onError: () => setErr("Gagal menandai percobaan terbaik. Coba lagi."),
    onSettled: onChanged,
  });
  const ekspor = () => {
    const data = sessions.map(({ transcript: _t, ...rest }) => rest);
    const blob = new Blob([JSON.stringify({ diekspor: new Date().toISOString(), riwayatLatihan: data }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "riwayat-latihan.json";
    a.click();
    URL.revokeObjectURL(url);
  };
  const checkpoints = sessions.filter((x) => x.hasMedia && /^checkpoint/i.test(x.topic));
  const awal = checkpoints[checkpoints.length - 1];
  const akhir = checkpoints[0];
  const metrik = (x: (typeof sessions)[number]) => ({
    durasi: fmtDuration(x.seconds),
    pengisiPerMenit: x.seconds > 0 ? Math.round((x.fillers / x.seconds) * 600) / 10 : 0,
    tempo: x.seconds > 0 && x.words > 0 ? Math.round((x.words / x.seconds) * 60) : 0,
  });
  const tampil = showAll ? sessions : sessions.slice(0, 10);
  return (
    <section aria-label="Riwayat Latihan" className="mt-5">
      <details>
        <summary className="min-h-[44px] cursor-pointer py-2 text-[16px] font-black text-[var(--text)]" aria-label="Buka riwayat latihan">
          Riwayat Latihan ({sessions.length})
        </summary>
        <p className="mt-0.5 text-[13px] font-semibold text-[var(--dim)]">
          Privat: rekaman dan catatan hanya tersimpan di IndexedDB perangkat ini. Catatan manual tanpa XP dan bukan bukti bersuara.
          Ekspor berisi metadata riwayat tanpa berkas rekaman dan tanpa transkrip.
        </p>
        {sessions.length > 0 && (
          <button type="button" onClick={ekspor} className="mt-1 min-h-[44px] px-1 font-black text-[var(--accent-text)] underline">
            Unduh ekspor JSON riwayat
          </button>
        )}
        {err && <p role="alert" className="mt-2 rounded-xl bg-[var(--amber-soft)] p-3 text-sm font-semibold text-[var(--text)]">{err}</p>}
        {awal && akhir && awal.id !== akhir.id && (
          <div className="game-card mt-2 p-3.5">
            <p className="font-display text-[15px] font-black text-[var(--text)]">Perbandingan checkpoint awal vs terakhir</p>
            <p className="mt-1 text-[13.5px] leading-relaxed font-semibold text-[var(--text)]">
              Awal ({awal.topic}): {metrik(awal).durasi}, {metrik(awal).pengisiPerMenit} kata pengisi/menit, tempo {metrik(awal).tempo} kata/menit
              {awal.anxietyBefore >= 0 && awal.anxietyAfter >= 0 ? `, grogi ${awal.anxietyBefore}→${awal.anxietyAfter}` : ""}.
              <br />
              Terakhir ({akhir.topic}): {metrik(akhir).durasi}, {metrik(akhir).pengisiPerMenit} kata pengisi/menit, tempo {metrik(akhir).tempo} kata/menit
              {akhir.anxietyBefore >= 0 && akhir.anxietyAfter >= 0 ? `, grogi ${akhir.anxietyBefore}→${akhir.anxietyAfter}` : ""}.
            </p>
            <p className="mt-1 text-[12.5px] font-semibold text-[var(--dim)]">Metrik hanya dari transkrip yang terukur; tidak ada angka karangan.</p>
          </div>
        )}
        {sessions.length === 0 ? (
          <p className="mt-2 rounded-2xl bg-[var(--surface-2)] px-3.5 py-3 text-sm font-semibold text-[var(--dim)]">
            Belum ada riwayat. Rekam satu sesi pendek di atas — boleh berkali-kali, tidak ada yang menilai tanpa izinmu.
          </p>
        ) : (
          <>
            <ul className="mt-2 space-y-2 lg:grid lg:grid-cols-2 lg:gap-2 lg:space-y-0">
              {tampil.map((x) => (
                <li key={x.id} className="game-card p-3">
                  <div className="flex items-start gap-2">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-extrabold text-[var(--text)]">{x.best ? "★ " : ""}{x.topic}</span>
                      <span className="block text-xs font-semibold text-[var(--dim)]">
                        {new Date(x.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })} ·{" "}
                        {x.hasMedia ? (x.mode === "video" ? "Rekaman video" : "Rekaman suara") : "Catatan manual"} · {fmtDuration(x.seconds)} ·{" "}
                        {x.fillers} kata pengisi ·{" "}
                        {x.hasMedia ? (x.dinilaiAi ? "sudah dinilai AI" : "belum dinilai AI") : "bukan bukti bersuara"}
                        {x.anxietyBefore >= 0 || x.anxietyAfter >= 0 ? ` · grogi ${x.anxietyBefore >= 0 ? x.anxietyBefore : "?"}→${x.anxietyAfter >= 0 ? x.anxietyAfter : "?"}` : ""}
                        {x.listenerRung ? ` · tangga ${x.listenerRung}` : ""}
                        {x.scriptMode ? ` · ${x.scriptMode}` : ""}
                      </span>
                      {x.rubric && Object.keys(x.rubric).length > 0 && (
                        <span className="block text-xs font-semibold text-[var(--dim)]">
                          Rubrik diri: {Object.entries(x.rubric).map(([k, v]) => `${k} ${v}`).join(" · ")}
                        </span>
                      )}
                      {x.oneFocus && <span className="block text-xs font-semibold text-[var(--dim)]">Satu fokus: {x.oneFocus}</span>}
                      {x.transcript && (
                        <span className="mt-1 line-clamp-2 block text-[13px] font-medium text-[var(--dim)]">“{x.transcript}”</span>
                      )}
                      {x.hasMedia && !x.best && (
                        <button type="button" disabled={tandaiTerbaik.isPending} onClick={() => tandaiTerbaik.mutate(x.id)}
                          className="min-h-[44px] px-1 text-[13px] font-black text-[var(--accent-text)] underline">
                          Tandai percobaan terbaik topik ini
                        </button>
                      )}
                    </span>
                    {confirmId === x.id ? (
                      <span className="flex shrink-0 flex-col gap-1">
                        <button type="button" disabled={remove.isPending} onClick={() => remove.mutate(x.id)} className="min-h-[44px] rounded-xl bg-[var(--record)] px-3 py-1.5 text-xs font-extrabold text-white disabled:opacity-60">
                          Ya, hapus
                        </button>
                        <button type="button" onClick={() => setConfirmId(null)} className="min-h-[44px] rounded-xl bg-[var(--surface-2)] px-3 py-1.5 text-xs font-extrabold text-[var(--text)]">
                          Batal
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmId(x.id)}
                        aria-label={`Hapus riwayat ${x.topic}`}
                        className="min-h-[44px] shrink-0 rounded-xl bg-[var(--surface-2)] px-3 py-1.5 text-xs font-extrabold text-[var(--record)]"
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {sessions.length > 10 && !showAll && (
              <button type="button" onClick={() => setShowAll(true)} className="mt-2 min-h-[44px] px-1 font-black text-[var(--accent-text)] underline">
                Tampilkan semua {sessions.length} riwayat
              </button>
            )}
          </>
        )}
      </details>
    </section>
  );
}
