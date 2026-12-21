import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, Dices, Mic, NotebookPen, Presentation, Sparkles, Square, Video, Zap } from "lucide-react";
import { api } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { TOTAL_TOPICS, TWISTERS, randomTopic } from "./content";
import { countFillers, levelDef } from "./curriculum";
import { sessionXp } from "./game";
import { AnxietySlider, Card, EvaluationCard, PageHeader, StarRating, fmtDuration, teacherFeedback } from "./components";
import { BreathingTool } from "./Breathing";
import { AudienceRow, CharacterAvatar, SpeechBubble, type CharacterId } from "./game-ui";
import type { EvaluationItem } from "./types";
import { playSound } from "./sound";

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

  const [phase, setPhase] = useState<Phase>("setup");
  const [sessionType, setSessionType] = useState<string>(initialTopic ? "level" : "video");
  const [mode, setMode] = useState<RecMode>(initialMode ?? "audio");
  const [topic, setTopic] = useState(() => initialTopic ?? randomTopic());
  const [target, setTarget] = useState(initialTarget ?? 60);
  const [anxietyBefore, setAnxietyBefore] = useState(-1);
  const [error, setError] = useState("");
  const [showWarmup, setShowWarmup] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showTypes, setShowTypes] = useState(false);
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
  const [blob, setBlob] = useState<Blob | null>(null);
  const [blobUrl, setBlobUrl] = useState("");
  const [mime, setMime] = useState("");
  const [duration, setDuration] = useState(0);
  const [transcript, setTranscript] = useState("");

  // Penilaian mandiri
  const [anxietyAfter, setAnxietyAfter] = useState(-1);
  const [ratingVoice, setRatingVoice] = useState(0);
  const [ratingTempo, setRatingTempo] = useState(0);
  const [ratingConfidence, setRatingConfidence] = useState(0);
  const [strength, setStrength] = useState("");
  const [improvement, setImprovement] = useState("");
  const [savedId, setSavedId] = useState<number | null>(null);
  const [evaluation, setEvaluation] = useState<EvaluationItem | null>(null);
  const [saveError, setSaveError] = useState("");

  // Catat sesi manual (tanpa rekaman)
  const [showManual, setShowManual] = useState(false);
  const [manMinutes, setManMinutes] = useState("");
  const [manAfter, setManAfter] = useState(-1);
  const [manVoice, setManVoice] = useState(0);
  const [manTempo, setManTempo] = useState(0);
  const [manConf, setManConf] = useState(0);
  const [manStrength, setManStrength] = useState("");
  const [manImprovement, setManImprovement] = useState("");
  const [manTranscript, setManTranscript] = useState("");
  const [manError, setManError] = useState("");
  const [manNotice, setManNotice] = useState("");

  useEffect(() => {
    if (initialTopic) setTopic(initialTopic);
  }, [initialTopic]);
  useEffect(() => {
    if (initialTarget) setTarget(initialTarget);
  }, [initialTarget]);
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
        "Izin kamera/mikrofon ditolak atau perangkat tidak ditemukan. Izinkan akses kamera & mikrofon untuk Belajar Public Speaking di pengaturan peramban, lalu coba lagi. Tanpa rekaman pun latihanmu tetap bisa dicatat lewat formulir “Catat Sesi Tanpa Rekaman” di halaman ini.",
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
    setDuration(elapsedRef.current);
    setTranscript(finalTranscriptRef.current.trim() || liveTranscript.trim());
    setPhase("review");
  }

  const saveSession = useMutation({
    mutationFn: async () => {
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
        anxietyAfter,
        ratingVoice,
        ratingTempo,
        ratingConfidence,
        strength: strength.trim(),
        improvement: improvement.trim(),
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
        anxietyBefore,
        anxietyAfter: manAfter,
        ratingVoice: manVoice,
        ratingTempo: manTempo,
        ratingConfidence: manConf,
        strength: manStrength.trim(),
        improvement: manImprovement.trim(),
        transcript: manTranscript.trim(),
      });
    },
    onSuccess: () => {
      playSound("correct");
      setManError("");
      setManNotice("Sesi manual tersimpan. Kamu bisa melihatnya di menu Profil → Piala & Progres Saya, bagian jurnal.");
      setManMinutes("");
      setManAfter(-1);
      setManVoice(0);
      setManTempo(0);
      setManConf(0);
      setManStrength("");
      setManImprovement("");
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
    setAnxietyAfter(-1);
    setRatingVoice(0);
    setRatingTempo(0);
    setRatingConfidence(0);
    setStrength("");
    setImprovement("");
    setSavedId(null);
    setEvaluation(null);
    setSaveError("");
    setError("");
  };

  const liveMetrics = countFillers(liveTranscript);

  return (
    <div>
      {!initialTopic && <PageHeader
        title="Latihan"
        sub="Satu tugas, satu tombol rekam. Itu saja."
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
      {phase === "setup" && !showTypes && initialTopic && false && (
        <div className="mb-4">
          <SpeechBubble character="bibo" mood="semangat" pose="bicara" avatarSize={52} name="Bibo · Sesi dari levelmu">
            <span className="block font-bold">{initialTopic}</span>
            <span className="block text-sm font-semibold text-[var(--dim)]">Topik dan target durasi sudah diisi. Tinggal tekan Mulai Rekam di bawah.</span>
          </SpeechBubble>
          <button type="button" onClick={() => setShowTypes(true)} className="mt-1 py-1 font-bold text-[var(--accent-text)] underline">
            Pilih jenis sesi lain
          </button>
        </div>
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
          <Card>
            {initialTopic ? (
              <p className="text-[13px] font-extrabold text-[var(--dim)]">{topic} · suara saja, wajah tidak terlihat</p>
            ) : (<>
            <label htmlFor="topik-latihan" className="block text-sm font-semibold text-[var(--text)]">
              Topik latihan
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                {...FIELDS.logSession.topic}
                id="topik-latihan"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Tulis topikmu di sini"
                className="min-w-0 flex-1 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)]"
              />
              <button
                type="button"
                onClick={() => setTopic(randomTopic(topic))}
                className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-3.5 py-2 text-sm font-semibold text-[var(--text)]"
                aria-label="Pilih topik acak"
              >
                <Dices className="h-4 w-4" aria-hidden="true" /> Acak
              </button>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-[var(--dim)]">Bank {TOTAL_TOPICS} topik latihan. Ketuk Acak untuk topik baru, atau tulis topikmu sendiri.</p>
            </>)}

            {error && (
              <p role="alert" className="mt-4 rounded-xl bg-[var(--amber-soft)] p-3 text-sm text-[var(--text)]">
                {error}
              </p>
            )}

            {/* Tanpa bunyi ketuk: jangan sampai masuk ke rekaman. */}
            <button
              type="button"
              id="mulai-rekam"
              data-sound="none"
              onClick={startRecording}
              className="btn-3d border-[#d92d20] mt-4 flex min-h-[64px] w-full items-center justify-center gap-2 rounded-2xl bg-[var(--record)] px-6 py-3 text-base font-black text-white uppercase tracking-wide"
            >
              <span className="inline-block h-3 w-3 rounded-full bg-white" aria-hidden="true" />
              Mulai Rekam
            </button>
            <p className="mt-2 text-center text-xs text-[var(--dim)]">
              Berdiri, letakkan HP setinggi mata, dan bicara dengan suara keras — bukan membaca dalam hati.
            </p>
            <button
              type="button"
              onClick={() => setShowOptions((v) => !v)}
              aria-expanded={showOptions}
              className="mt-3 flex w-full items-center justify-center gap-1.5 py-2 font-bold text-[var(--dim)] underline"
            >
              Pengaturan lain (video, durasi, grogi) — boleh dilewati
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

            <div className="mt-5">
              <AnxietySlider id="cemas-sebelum" label="Seberapa grogi sebelum latihan?" value={anxietyBefore} onChange={setAnxietyBefore} />
            </div>

              </div>
            )}
          </Card>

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
                <div className="mt-4 space-y-3">
                  <StarRating label="Kejelasan suara" value={manVoice} onChange={setManVoice} />
                  <StarRating label="Tempo & jeda" value={manTempo} onChange={setManTempo} />
                  <StarRating label="Rasa percaya diri" value={manConf} onChange={setManConf} />
                </div>
                <div className="mt-4">
                  <AnxietySlider id="cemas-manual-sesudah" label="Seberapa grogi sesudah latihan?" value={manAfter} onChange={setManAfter} />
                </div>
                <label htmlFor="kekuatan-manual" className="mt-4 block text-sm font-semibold text-[var(--text)]">
                  1 kekuatan sesi ini
                </label>
                <input
                  {...FIELDS.logSession.strength}
                  id="kekuatan-manual"
                  value={manStrength}
                  onChange={(e) => setManStrength(e.target.value)}
                  placeholder="Mis. Berani bicara di depan 1 orang"
                  className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
                />
                <label htmlFor="perbaikan-manual" className="mt-4 block text-sm font-semibold text-[var(--text)]">
                  1 perbaikan untuk besok
                </label>
                <input
                  {...FIELDS.logSession.improvement}
                  id="perbaikan-manual"
                  value={manImprovement}
                  onChange={(e) => setManImprovement(e.target.value)}
                  placeholder="Mis. Pelankan tempo di pembuka"
                  className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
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
                    : `Simpan Sesi Manual · +${sessionXp(Math.max(0, Math.round((Number(manMinutes.replace(",", ".")) || 0) * 60)))} XP`}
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
          <p className="mt-1 text-sm text-[var(--dim)]">Topik: {topic}</p>
          <AudienceRow size={42} caption="Penontonmu mendengarkan: Tini, Nadia, Pak Dedi & Raka." className="mt-2" />
          {mode === "video" ? (
            <video ref={videoRef} autoPlay muted playsInline className="mt-3 aspect-[3/4] w-full rounded-xl bg-black object-cover sm:aspect-video" aria-label="Pratinjau kamera" />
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
            className="btn-3d border-[var(--border)] mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--text)] px-6 py-3.5 text-base font-extrabold text-[var(--bg)] uppercase tracking-wide"
          >
            <Square className="h-4 w-4 fill-current" aria-hidden="true" /> Selesai &amp; Lihat Hasil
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
            <label htmlFor="transkrip" className="mt-4 block text-sm font-semibold text-[var(--text)]">
              Transkrip bicaramu
            </label>
            <textarea
              {...FIELDS.logSession.transcript}
              id="transkrip"
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              rows={5}
              disabled={phase === "saved"}
              placeholder="Transkrip otomatis muncul di sini bila perangkatmu mendukung. Bila kosong, ketik ringkasan / isi bicaramu supaya AI bisa menilai struktur dan kejelasanmu."
              className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] disabled:opacity-60"
            />
            <SpeechBubble character="laras" mood="berpikir" pose="mendengar" avatarSize={44} name="Bu Laras · Cara menonton" className="mt-3">
              Tonton/putar rekaman dua kali: pertama untuk isi (apakah pesan jelas?), kedua untuk penyampaian (tempo, jeda, kata pengisi, kontak mata).
            </SpeechBubble>
          </Card>

          {phase === "review" && (
            <Card className="mt-4">
              <SpeechBubble character="bibo" mood="senang" pose="mendengar" avatarSize={48} name="Bibo">
                <span className="font-display block text-lg font-black">Nilai dirimu</span>
                <span className="block text-sm font-semibold text-[var(--dim)]">Jujur saja, jangan keras pada diri sendiri.</span>
              </SpeechBubble>
              <div className="mt-3 space-y-3">
                <StarRating label="Kejelasan suara" value={ratingVoice} onChange={setRatingVoice} />
                <StarRating label="Tempo & jeda" value={ratingTempo} onChange={setRatingTempo} />
                <StarRating label="Rasa percaya diri" value={ratingConfidence} onChange={setRatingConfidence} />
              </div>
              <div className="mt-4">
                <AnxietySlider id="cemas-sesudah" label="Seberapa grogi sesudah latihan?" value={anxietyAfter} onChange={setAnxietyAfter} />
              </div>
              <label htmlFor="kekuatan" className="mt-4 block text-sm font-semibold text-[var(--text)]">
                1 kekuatan sesi ini
              </label>
              <input
                {...FIELDS.logSession.strength}
                id="kekuatan"
                value={strength}
                onChange={(e) => setStrength(e.target.value)}
                placeholder="Mis. Pembuka lancar tanpa melihat catatan"
                className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
              <label htmlFor="perbaikan" className="mt-4 block text-sm font-semibold text-[var(--text)]">
                1 perbaikan untuk besok (cukup satu)
              </label>
              <input
                {...FIELDS.logSession.improvement}
                id="perbaikan"
                value={improvement}
                onChange={(e) => setImprovement(e.target.value)}
                placeholder="Mis. Kurangi 'eee' dengan jeda diam"
                className="mt-1.5 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
              {saveError && (
                <p role="alert" className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm text-[var(--text)]">
                  {saveError}
                </p>
              )}
              <button
                type="button"
                onClick={() => saveSession.mutate()}
                disabled={saveSession.isPending}
                className="btn-3d border-[var(--accent-strong)] mt-4 w-full rounded-2xl bg-[var(--accent)] px-6 py-3.5 text-base font-extrabold text-[var(--on-accent)] disabled:opacity-60 uppercase tracking-wide"
              >
                {saveSession.isPending ? "Menyimpan…" : `Simpan Sesi Latihan · +${sessionXp(duration)} XP`}
              </button>
            </Card>
          )}

          {phase === "saved" && (
            <>
              <Card className="mt-4">
                <SpeechBubble
                  character="laras"
                  mood={ratingConfidence >= 4 ? "bangga" : "semangat"}
                  pose="bicara"
                  avatarSize={52}
                  name="Bu Laras · Kata gurumu"
                >
                  Sesi selesai — ini catatanku untukmu.
                </SpeechBubble>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--text)]">
                  {teacherFeedback({
                    ratingVoice,
                    ratingTempo,
                    ratingConfidence,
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
                    <span className="block text-sm font-semibold text-[var(--dim)]">Aku akan menilai struktur, kejelasan, dan penyampaian dari transkrip &amp; metrik sesimu, lalu memberi satu saran latihan konkret.</span>
                  </SpeechBubble>
                  <button
                    type="button"
                    onClick={() => evaluate.mutate()}
                    disabled={evaluate.isPending}
                    className="btn-3d border-[#e6a800] mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffc800] px-6 py-3 text-base font-extrabold text-[#7a5200] disabled:opacity-60 uppercase tracking-wide"
                  >
                    <Sparkles className="h-5 w-5" aria-hidden="true" /> {evaluate.isPending ? "Guru AI sedang menilai…" : "Minta Penilaian Guru AI · +15 XP"}
                  </button>
                </Card>
              ) : (
                <div className="mt-4">
                  <EvaluationCard ev={evaluation} topic={topic} />
                </div>
              )}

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
