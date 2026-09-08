import { useCallback, useEffect, useRef, useState } from "react";
import {
  FileText,
  Flame,
  HelpCircle,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ExamShell } from "@/components/exam/exam-shell";
import { TaskBody, type TaskAnswer } from "@/components/exam/task-body";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { blobToBase64, playBeep, playPrompt, startRecording, stopSpeech, type LiveRec } from "@/lib/pte/audio-client";
import { TYPE_BY_ID } from "@/lib/pte/catalog";
import { difficultyOf, isPredicted } from "@/lib/pte/preview";
import { cn } from "@/lib/utils";
import type { Question } from "@/lib/pte/types";

export type PlayerSubmit = {
  answer: unknown;
  transcript: string;
  audioBase64?: string;
  mimeType?: string;
};

type Phase = "audio" | "prep" | "record" | "answer";

function initialAnswer(q: Question): TaskAnswer {
  if (q.type === "rop") return { kind: "list", value: shuffle(q.paragraphs.map((p) => p.id)) };
  if (q.type === "rwfib") return { kind: "list", value: q.blanks.map(() => "") };
  if (q.type === "rfib") return { kind: "list", value: q.blanks.map(() => "") };
  if (q.type === "lfib") return { kind: "list", value: q.answers.map(() => "") };
  if (q.type === "hiw") return { kind: "index", value: [] };
  if (
    q.type === "rmcma" ||
    q.type === "rmcsa" ||
    q.type === "lmcma" ||
    q.type === "lmcsa" ||
    q.type === "hcs" ||
    q.type === "smw"
  ) {
    return { kind: "list", value: [] };
  }
  return { kind: "text", value: "" };
}

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

function needsMic(q: Question) {
  return ["intro", "ra", "rs", "di", "rtl", "asq", "sgd", "rts"].includes(q.type);
}

function needsAudio(q: Question) {
  return Boolean(q.audioText || q.audioTurns?.length);
}

function firstPhase(q: Question): Phase {
  if (needsAudio(q)) return "audio";
  if (q.prepSeconds > 0) return "prep";
  if (needsMic(q)) return "record";
  return "answer";
}

export function ExamPlayer({
  question,
  index,
  total,
  allowReplay,
  onSubmit,
}: {
  question: Question;
  index: number;
  total: number;
  allowReplay: boolean;
  onSubmit: (payload: PlayerSubmit) => void;
}) {
  const q = question;
  const meta = TYPE_BY_ID[q.type];
  const [phase, setPhase] = useState<Phase>(() => firstPhase(q));
  const [remaining, setRemaining] = useState(() =>
    needsAudio(q) ? 8 : q.prepSeconds || q.recordSeconds || q.responseSeconds || 120,
  );
  const [totalSlot, setTotalSlot] = useState(() => remaining);
  const [answer, setAnswer] = useState<TaskAnswer>(() => initialAnswer(q));
  const [status, setStatus] = useState("Starting");
  const [busy, setBusy] = useState(false);
  const [audioDone, setAudioDone] = useState(!needsAudio(q));
  const [examMode, setExamMode] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);

  const recRef = useRef<LiveRec | null>(null);
  const phaseRef = useRef(phase);
  const answerRef = useRef(answer);
  const busyRef = useRef(busy);
  const onSubmitRef = useRef(onSubmit);
  phaseRef.current = phase;
  answerRef.current = answer;
  busyRef.current = busy;
  onSubmitRef.current = onSubmit;

  const beginRecord = useCallback(async () => {
    if (!needsMic(q)) {
      setPhase("answer");
      const t = q.responseSeconds || 120;
      setTotalSlot(t);
      setRemaining(t);
      setStatus("Answer the question");
      return;
    }
    setStatus("Starting microphone...");
    try {
      await playBeep();
      recRef.current = await startRecording();
      setPhase("record");
      setTotalSlot(q.recordSeconds || 15);
      setRemaining(q.recordSeconds || 15);
      setStatus("Recording");
    } catch {
      setPhase("answer");
      setStatus("Microphone blocked — type transcript below");
      setTotalSlot(q.recordSeconds || 40);
      setRemaining(q.recordSeconds || 40);
    }
  }, [q]);

  const beginPrep = useCallback(() => {
    const t = q.prepSeconds || 0;
    if (t <= 0) {
      void beginRecord();
      return;
    }
    setPhase("prep");
    setTotalSlot(t);
    setRemaining(t);
    setStatus(`Preparation time: ${t}s`);
  }, [q.prepSeconds, beginRecord]);

  const beginAnswer = useCallback(() => {
    setPhase("answer");
    const t = q.responseSeconds || (q.type === "wfd" ? 25 : 90);
    setTotalSlot(t);
    setRemaining(t);
    setStatus("Answer the question");
  }, [q]);

  const playAudio = useCallback(async () => {
    const words =
      q.audioTurns?.reduce((n, t) => n + t.text.split(/\s+/).length, 0) ??
      q.audioText?.split(/\s+/).length ??
      20;
    const secs = Math.max(10, Math.round(words / 2.2));
    setPhase("audio");
    setStatus("Audio playing...");
    setTotalSlot(secs);
    setRemaining(secs);
    try {
      if (q.audioTurns?.length) {
        for (const turn of q.audioTurns) {
          setStatus(`${turn.speaker} speaking...`);
          await playPrompt(turn.text, turn.voice);
        }
      } else if (q.audioText) {
        await playPrompt(q.audioText, q.audioVoice ?? "eve");
      }
    } catch {
      setStatus("Audio finished");
    }
    setAudioDone(true);
    if (needsMic(q)) beginPrep();
    else beginAnswer();
  }, [q, beginPrep, beginAnswer]);

  const finish = useCallback(async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    stopSpeech();
    let transcript = "";
    let audioBase64: string | undefined;
    let mimeType: string | undefined;
    if (recRef.current) {
      const rec = await recRef.current.stop();
      recRef.current = null;
      transcript = rec.transcript;
      if (rec.blob.size > 200) {
        audioBase64 = await blobToBase64(rec.blob);
        mimeType = rec.blob.type;
      }
    }
    const current = answerRef.current;
    const value =
      current.kind === "text" ? current.value : current.kind === "list" ? current.value : current.value;
    if (current.kind === "text" && current.value.trim()) transcript = current.value;
    onSubmitRef.current({ answer: value, transcript, audioBase64, mimeType });
  }, []);

  const beginRecordRef = useRef(beginRecord);
  const finishRef = useRef(finish);
  beginRecordRef.current = beginRecord;
  finishRef.current = finish;

  useEffect(() => {
    setAnswer(initialAnswer(q));
    setAudioDone(!needsAudio(q));
    recRef.current = null;
    stopSpeech();
    const p = firstPhase(q);
    setPhase(p);
    if (p === "audio") void playAudio();
    else if (p === "prep") beginPrep();
    else if (p === "record") void beginRecord();
    else beginAnswer();
    return () => {
      stopSpeech();
      void recRef.current?.stop();
    };
  }, [q.id]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (phaseRef.current === "audio") return;
      setRemaining((r) => {
        if (r <= 1) {
          window.clearInterval(id);
          const p = phaseRef.current;
          if (p === "prep") void beginRecordRef.current();
          else if (p === "record" || p === "answer") void finishRef.current();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, q.id]);

  const replay = async () => {
    if (!allowReplay || !needsAudio(q)) return;
    setStatus("Replaying audio...");
    try {
      if (q.audioTurns?.length) {
        for (const turn of q.audioTurns) await playPrompt(turn.text, turn.voice);
      } else if (q.audioText) {
        await playPrompt(q.audioText, q.audioVoice ?? "eve");
      }
    } finally {
      setStatus(phase === "record" ? "Recording" : "Answer the question");
    }
  };

  return (
    <ExamShell
      typeName={meta.name}
      itemLabel={`${meta.shortName} #${index + 1} / ${total}`}
      status={status}
      remaining={remaining}
      total={totalSlot}
      onNext={() => void finish()}
      nextLabel={busy ? "Scoring with AI…" : "Submit & Score"}
      nextDisabled={busy || (phase === "audio" && !audioDone)}
      skill={q.skill}
      typeId={q.type}
      examMode={examMode}
      onToggleExamMode={() => setExamMode((v) => !v)}
    >
      {/* Top Question Instruction Banner */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]">
            {meta.shortName} #{index + 1}
          </span>
          {isPredicted(q.id) ? (
            <Badge variant="hot">🔥 High Frequency Prediction</Badge>
          ) : null}
          {meta.newIn2026 ? (
            <Badge variant="new">🆕 August 2026</Badge>
          ) : null}
        </div>

        <p className="text-xs font-medium text-slate-400">
          Scoring: <span className="font-semibold text-slate-700">{meta.scoring}</span>
        </p>
      </div>

      <p className="mb-5 max-w-3xl text-sm leading-relaxed text-slate-700 font-medium">
        {q.instruction}
      </p>

      {/* ── WHAT TO DO NOW ── Clear phase-based action guide */}
      {phase === "audio" && !audioDone ? (
        <div className="mb-5 flex items-start gap-3.5 rounded-xl border border-blue-200 bg-blue-50 p-4 animate-in fade-in">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <Volume2 className="size-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-blue-800">🎧 Listen carefully to the audio</p>
            <p className="mt-0.5 text-xs text-blue-600">
              The audio is playing automatically. Do <strong>not</strong> speak yet — listen to every word. You {allowReplay ? "can replay once after" : "cannot replay this in the real exam"}.
            </p>
          </div>
        </div>
      ) : null}

      {phase === "prep" ? (
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-[#00B074]/30 bg-[#E6F7F1] p-4 animate-in fade-in">
          <div className="flex items-start gap-3.5">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#00B074] text-white font-bold text-sm">
              {remaining}
            </div>
            <div>
              <p className="text-sm font-bold text-[#00B074]">📖 Preparation Time — Read &amp; Plan</p>
              <p className="mt-0.5 text-xs text-slate-600">
                Read the text aloud mentally. Plan your response. Recording starts automatically in <strong>{remaining}s</strong>.
              </p>
            </div>
          </div>
          <Button
            size="xs"
            variant="default"
            onClick={() => void beginRecord()}
            className="bg-[#00B074] hover:bg-[#009B66] shrink-0"
          >
            <Mic className="size-3.5 mr-1" /> Start Recording Now
          </Button>
        </div>
      ) : null}

      {/* SurajPTE Recording Visualizer Bar */}
      {phase === "record" ? (
        <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50/60 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 animate-in fade-in">
          <div className="flex items-start gap-3.5">
            <span className="mt-1 flex size-3.5 shrink-0 rounded-full bg-rose-600 animate-ping" />
            <div>
              <p className="text-sm font-bold text-rose-700">🎙️ Speak now — Microphone is Recording</p>
              <p className="text-xs text-rose-500 mt-0.5">Speak clearly at a natural pace (140–160 words/min). Avoid long pauses. Stops automatically at {q.recordSeconds || 15}s.</p>
            </div>
          </div>
          {/* Pulsing Audio Equalizer Waves */}
          <div className="flex items-center gap-1.5 h-6 shrink-0">
            <span className="w-1 bg-rose-500 rounded-full animate-[sound-wave-1_0.6s_ease-in-out_infinite]" />
            <span className="w-1 bg-rose-500 rounded-full animate-[sound-wave-2_0.8s_ease-in-out_infinite]" />
            <span className="w-1 bg-rose-500 rounded-full animate-[sound-wave-3_0.5s_ease-in-out_infinite]" />
            <span className="w-1 bg-rose-500 rounded-full animate-[sound-wave-1_0.7s_ease-in-out_infinite]" />
            <span className="w-1 bg-rose-500 rounded-full animate-[sound-wave-2_0.6s_ease-in-out_infinite]" />
            <span className="w-1 bg-rose-500 rounded-full animate-[sound-wave-3_0.9s_ease-in-out_infinite]" />
          </div>
        </div>
      ) : null}

      {phase === "answer" && !needsMic(q) ? (
        <div className="mb-5 flex items-start gap-3.5 rounded-xl border border-purple-200 bg-purple-50 p-4 animate-in fade-in">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-600">
            <FileText className="size-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-purple-800">✍️ Answer the question below</p>
            <p className="mt-0.5 text-xs text-purple-600">
              Complete your response in the area below, then click <strong>Submit &amp; Score</strong> to get your AI score.
              {q.minWords ? ` Aim for ${q.minWords}–${q.maxWords} words.` : ""}
            </p>
          </div>
        </div>
      ) : null}

      {/* Question Specific Interactive Body */}
      <TaskBody
        question={q}
        answer={answer}
        onChange={setAnswer}
        disabled={busy || phase === "audio" || phase === "prep"}
      />

      {/* Manual Text input fallback if mic is blocked */}
      {needsMic(q) && phase === "answer" ? (
        <div className="mt-4 space-y-1.5">
          <label className="text-xs font-semibold text-slate-500">
            Microphone fallback transcript:
          </label>
          <textarea
            className="min-h-24 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none focus:border-[#00B074] focus:bg-white"
            placeholder="Type what you would say to test AI scoring..."
            value={answer.kind === "text" ? answer.value : ""}
            onChange={(e) => setAnswer({ kind: "text", value: e.target.value })}
          />
        </div>
      ) : null}

      {/* SurajPTE Bottom Toolbar Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {allowReplay && needsAudio(q) && audioDone ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void replay()}
              className="border-slate-200 text-slate-700 hover:border-[#00B074] hover:text-[#00B074]"
            >
              <Volume2 className="size-4 mr-1 text-[#00B074]" />
              Replay Audio
            </Button>
          ) : null}

          {needsMic(q) && phase !== "record" && phase !== "audio" && phase !== "prep" ? (
            <Button
              type="button"
              variant="record"
              size="sm"
              onClick={() => void beginRecord()}
              className="bg-rose-600 hover:bg-rose-700 text-white"
            >
              <Mic className="size-4 mr-1" />
              Re-Record
            </Button>
          ) : null}
        </div>

        <p className="text-xs text-slate-400">
          Pearson Official Academic Simulation · AI Marking Engine v4.8
        </p>
      </div>
    </ExamShell>
  );
}

