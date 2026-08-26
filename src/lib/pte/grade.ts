import { scoreWithGrok, transcribeAudio, type AiScores } from "@/lib/ai/pte-ai";
import { scoreObjective, scoreSpeakingLocal, scoreWritingLocal } from "@/lib/pte/scoring";
import type { PlayerSubmit } from "@/components/exam/exam-player";
import type { Question, ScoreResult, Skill, TraitScore } from "@/lib/pte/types";
import { clamp } from "@/lib/utils";

function sourceText(q: Question) {
  if (q.type === "ra") return q.text;
  if (q.type === "rs" || q.type === "wfd") return q.sentence;
  if (q.type === "di") return `${q.chart.title}. ${(q.keyPoints ?? []).join("; ")}`;
  if (q.type === "rtl") return q.audioText ?? q.lectureTitle;
  if (q.type === "asq") return q.audioText ?? "";
  if (q.type === "rts") return q.situation;
  if (q.type === "sgd") return (q.audioTurns ?? []).map((t) => `${t.speaker}: ${t.text}`).join("\n");
  if (q.type === "swt") return q.passage;
  if (q.type === "essay") return q.prompt;
  if (q.type === "sst") return q.audioText ?? "";
  return q.instruction;
}

function traitsFromAi(parsed: AiScores, q: Question): TraitScore[] {
  const num = (v: number | undefined, max: number) => (typeof v === "number" ? clamp(v, 0, max) : null);
  const out: TraitScore[] = [];
  const content = num(parsed.content, 5);
  if (content != null) out.push({ name: "Content", score: content, max: 5, note: "Task fulfilment against key points." });
  if (["intro", "ra", "rs", "di", "rtl", "asq", "sgd", "rts"].includes(q.type)) {
    const f = num(parsed.oralFluency, 5);
    const p = num(parsed.pronunciation, 5);
    if (f != null) out.push({ name: "Oral fluency", score: f, max: 5, note: "Rhythm, phrasing, hesitation." });
    if (p != null) out.push({ name: "Pronunciation", score: p, max: 5, note: "Intelligibility of vowels, consonants and stress." });
  }
  if (q.type === "rts") {
    const a = num(parsed.appropriacy, 5);
    if (a != null) out.push({ name: "Appropriacy", score: a, max: 5, note: "Tone and usefulness for the situation." });
  }
  if (["swt", "essay", "sst"].includes(q.type)) {
    const form = num(parsed.form, 2);
    const g = num(parsed.grammar, 2);
    const v = num(parsed.vocabulary, 2);
    const s = num(parsed.spelling, 2);
    if (form != null) out.push({ name: "Form", score: form, max: 2, note: "Word count and required shape." });
    if (g != null) out.push({ name: "Grammar", score: g, max: 2, note: "Control of sentence structure." });
    if (v != null) out.push({ name: "Vocabulary", score: v, max: 2, note: "Precision and range." });
    if (s != null) out.push({ name: "Spelling", score: s, max: 2, note: "Accuracy of written forms." });
  }
  if (q.type === "essay") {
    const d = num(parsed.development, 5);
    if (d != null) out.push({ name: "Development", score: d, max: 5, note: "Structure, coherence, supporting detail." });
  }
  return out;
}

export async function gradeSubmission(q: Question, payload: PlayerSubmit): Promise<ScoreResult> {
  const objective = scoreObjective(q, payload.answer);
  if (objective && q.type !== "intro") {
    if (q.type === "asq" && payload.transcript && !objective.overall) {
      const again = scoreObjective(q, payload.transcript);
      if (again) return { ...again, transcript: payload.transcript };
    }
    return { ...objective, transcript: payload.transcript || objective.transcript };
  }
  if (q.type === "intro") {
    return (
      objective ?? {
        overall: 0,
        traits: [],
        skills: {},
        feedback: "Not scored.",
        transcript: payload.transcript,
      }
    );
  }

  let transcript = payload.transcript?.trim() ?? "";
  if (!transcript && payload.audioBase64) {
    try {
      const stt = await transcribeAudio({
        data: { audioBase64: payload.audioBase64, mimeType: payload.mimeType || "audio/webm" },
      });
      if (stt.ok) transcript = stt.text;
    } catch {
      /* local fallback */
    }
  }
  if (!transcript && typeof payload.answer === "string") transcript = payload.answer;

  const writing = q.type === "swt" || q.type === "essay" || q.type === "sst";
  const local = writing ? scoreWritingLocal(q, transcript) : scoreSpeakingLocal(q, transcript);

  try {
    const ai = await scoreWithGrok({
      data: {
        type: q.type,
        instruction: q.instruction,
        source: sourceText(q),
        keyPoints: q.keyPoints ?? [],
        response: transcript,
        minWords: "minWords" in q ? q.minWords : undefined,
        maxWords: "maxWords" in q ? q.maxWords : undefined,
      },
    });
    if (ai.ok) {
      const parsed = ai.scores;
      const overall =
        typeof parsed.overall90 === "number" ? clamp(Math.round(parsed.overall90), 10, 90) : local.overall;
      const skills: Partial<Record<Skill, number>> = {};
      for (const s of q.skillsScored) skills[s] = overall;
      const missed = parsed.missed ?? [];
      const template = parsed.template === true;
      const traits = traitsFromAi(parsed, q);
      return {
        overall: template ? 10 : overall,
        traits: traits.length ? traits : local.traits,
        skills,
        feedback:
          (parsed.feedback ?? local.feedback) +
          (template ? " Memorised template detected — content scored at zero per 2026 rules." : "") +
          (missed.length ? ` Missed: ${missed.join("; ")}.` : ""),
        transcript,
        modelAnswer: q.modelAnswer,
        ai: true,
      };
    }
  } catch {
    /* local */
  }
  return { ...local, transcript };
}
