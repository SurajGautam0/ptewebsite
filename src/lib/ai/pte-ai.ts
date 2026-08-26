import { createServerFn } from "@tanstack/react-start";
import type { QuestionTypeId } from "@/lib/pte/types";

const ttsCache = new Map<string, string>();

type ScorePayload = {
  type: QuestionTypeId;
  instruction: string;
  source: string;
  keyPoints: string[];
  response: string;
  minWords?: number;
  maxWords?: number;
};

export type AiScores = {
  content?: number;
  oralFluency?: number;
  pronunciation?: number;
  appropriacy?: number;
  form?: number;
  grammar?: number;
  vocabulary?: number;
  spelling?: number;
  development?: number;
  overall90?: number;
  feedback?: string;
  missed?: string[];
  template?: boolean;
};

export const synthesizeSpeech = createServerFn({ method: "POST" })
  .validator((input: { text: string; voice: string }) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "unavailable" };
    const key = `${data.voice}::${data.text}`;
    const cached = ttsCache.get(key);
    if (cached) return { ok: true as const, audio: cached, cached: true };
    const res = await fetch("https://api.x.ai/v1/tts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        text: data.text.slice(0, 4500),
        voice_id: data.voice || "eve",
        language: "en",
      }),
    });
    if (!res.ok) return { ok: false as const, error: `tts ${res.status}` };
    const buf = Buffer.from(await res.arrayBuffer());
    const audio = `data:audio/mpeg;base64,${buf.toString("base64")}`;
    if (ttsCache.size > 80) ttsCache.clear();
    ttsCache.set(key, audio);
    return { ok: true as const, audio, cached: false };
  });

export const transcribeAudio = createServerFn({ method: "POST" })
  .validator((input: { audioBase64: string; mimeType: string }) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "unavailable" };
    const raw = Buffer.from(data.audioBase64, "base64");
    const ext = data.mimeType.includes("mp4") ? "mp4" : data.mimeType.includes("mpeg") ? "mp3" : "webm";
    const form = new FormData();
    form.append("file", new Blob([raw], { type: data.mimeType || "audio/webm" }), `recording.${ext}`);
    form.append("model", "grok-stt");
    const res = await fetch("https://api.x.ai/v1/stt", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body: form,
    });
    if (!res.ok) return { ok: false as const, error: `stt ${res.status}` };
    const body = (await res.json()) as { text?: string };
    return { ok: true as const, text: body.text ?? "" };
  });

function asScores(raw: Record<string, string | number | boolean | string[] | undefined>): AiScores {
  const n = (k: string) => (typeof raw[k] === "number" ? (raw[k] as number) : undefined);
  const missed = Array.isArray(raw.missed) ? raw.missed.map(String) : undefined;
  return {
    content: n("content"),
    oralFluency: n("oralFluency"),
    pronunciation: n("pronunciation"),
    appropriacy: n("appropriacy"),
    form: n("form"),
    grammar: n("grammar"),
    vocabulary: n("vocabulary"),
    spelling: n("spelling"),
    development: n("development"),
    overall90: n("overall90"),
    feedback: typeof raw.feedback === "string" ? raw.feedback : undefined,
    missed,
    template: raw.template === true,
  };
}

export const scoreWithGrok = createServerFn({ method: "POST" })
  .validator((input: ScorePayload) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "unavailable" };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 700,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content:
              "You are a strict PTE Academic examiner using the August 2026 Academic & UKVI format. Score only from the response. Penalise memorised templates with content 0. Return JSON only.",
          },
          {
            role: "user",
            content: JSON.stringify({
              task: data.type,
              instruction: data.instruction,
              source: data.response,
              sourceOrPrompt: data.source,
              keyPoints: data.keyPoints,
              wordLimits: { min: data.minWords, max: data.maxWords },
              schema: {
                content: "0-5",
                oralFluency: "0-5 or omit if writing",
                pronunciation: "0-5 or omit if writing",
                appropriacy: "0-5 only for rts",
                form: "0-2 writing tasks",
                grammar: "0-2 writing",
                vocabulary: "0-2 writing",
                spelling: "0-2 writing",
                development: "0-5 essay only",
                overall90: "integer 10-90",
                feedback: "2-4 sentences, specific",
                missed: "string[] key points missed",
                template: "boolean",
              },
            }),
          },
        ],
      }),
    });
    if (!res.ok) return { ok: false as const, error: `score ${res.status}` };
    const body = (await res.json()) as { choices: { message: { content: string } }[] };
    const raw = body.choices[0]?.message.content ?? "{}";
    const jsonStart = raw.indexOf("{");
    const jsonEnd = raw.lastIndexOf("}");
    try {
      const parsed = JSON.parse(raw.slice(jsonStart, jsonEnd + 1)) as Record<
        string,
        string | number | boolean | string[] | undefined
      >;
      return { ok: true as const, scores: asScores(parsed) };
    } catch {
      return { ok: false as const, error: "parse" };
    }
  });
