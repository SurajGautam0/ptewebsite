import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, Volume2 } from "lucide-react";
import { ExamShell } from "@/components/exam/exam-shell";
import { TaskBody, type TaskAnswer } from "@/components/exam/task-body";
import { Button } from "@/components/ui/button";
import { blobToBase64, playBeep, playPrompt, startRecording, stopSpeech, type LiveRec } from "@/lib/pte/audio-client";
import { TYPE_BY_ID } from "@/lib/pte/catalog";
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
    setStatus("Starting microphone");
    try {
      await playBeep();
      recRef.current = await startRecording();
      setPhase("record");
      setTotalSlot(q.recordSeconds || 15);
      setRemaining(q.recordSeconds || 15);
      setStatus("Recording");
    } catch {
      setPhase("answer");
      setStatus("Microphone blocked — type a transcript instead");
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
    setStatus("Preparation time");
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
    setStatus("Playing");
    setTotalSlot(secs);
    setRemaining(secs);
    try {
      if (q.audioTurns?.length) {
        for (const turn of q.audioTurns) {
          setStatus(`${turn.speaker} speaking`);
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
    // restart only when the item changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    setStatus("Replaying");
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
      nextLabel={busy ? "Scoring…" : "Next"}
      nextDisabled={busy || (phase === "audio" && !audioDone)}
      skill={q.skill}
      typeId={q.type}
    >
      <p className="mb-5 max-w-3xl text-sm leading-relaxed text-fg-muted">{q.instruction}</p>
      {phase === "record" ? (
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-record">
          <span
            className="size-2.5 rounded-full bg-record"
            style={{ animation: "pulse-record 1s ease-in-out infinite" }}
          />
          Recording — speak now
        </div>
      ) : null}
      {phase === "prep" ? (
        <div className="mb-4 text-sm font-medium text-navy">Preparation. Recording starts automatically.</div>
      ) : null}
      <TaskBody
        question={q}
        answer={answer}
        onChange={setAnswer}
        disabled={busy || phase === "audio" || phase === "prep"}
      />
      {needsMic(q) && phase === "answer" ? (
        <textarea
          className="mt-4 min-h-24 w-full rounded-md border border-line-strong bg-paper-2 p-3 text-sm"
          placeholder="Microphone blocked? Type what you would say."
          value={answer.kind === "text" ? answer.value : ""}
          onChange={(e) => setAnswer({ kind: "text", value: e.target.value })}
        />
      ) : null}
      <div className="mt-6 flex flex-wrap gap-2">
        {allowReplay && needsAudio(q) && audioDone ? (
          <Button type="button" variant="outline" onClick={() => void replay()}>
            <Volume2 className="size-4" />
            Replay audio
          </Button>
        ) : null}
        {needsMic(q) && phase !== "record" && phase !== "audio" && phase !== "prep" ? (
          <Button type="button" variant="record" onClick={() => void beginRecord()}>
            <Mic className="size-4" />
            Record
          </Button>
        ) : null}
      </div>
      <p className="mt-8 text-xs text-fg-subtle">August 2026 Academic format · {meta.scoring}</p>
    </ExamShell>
  );
}
