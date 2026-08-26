import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pte-ai-BPlYtxSB.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var ttsCache = /* @__PURE__ */ new Map();
var synthesizeSpeech_createServerFn_handler = createServerRpc({
	id: "14f1e1cf62aba293df5fce15d7fa379c0321b73b946e0b0a2eeb3c781c0b5d5f",
	name: "synthesizeSpeech",
	filename: "src/lib/ai/pte-ai.ts"
}, (opts) => synthesizeSpeech.__executeServer(opts));
var synthesizeSpeech = createServerFn({ method: "POST" }).validator((input) => input).handler(synthesizeSpeech_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "unavailable"
	};
	const key = `${data.voice}::${data.text}`;
	const cached = ttsCache.get(key);
	if (cached) return {
		ok: true,
		audio: cached,
		cached: true
	};
	const res = await fetch("https://api.x.ai/v1/tts", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			text: data.text.slice(0, 4500),
			voice_id: data.voice || "eve",
			language: "en"
		})
	});
	if (!res.ok) return {
		ok: false,
		error: `tts ${res.status}`
	};
	const audio = `data:audio/mpeg;base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
	if (ttsCache.size > 80) ttsCache.clear();
	ttsCache.set(key, audio);
	return {
		ok: true,
		audio,
		cached: false
	};
});
var transcribeAudio_createServerFn_handler = createServerRpc({
	id: "0e691e231b3ca4fda0a9b7074385edc1bc5e2f29e0270d9863dddac1bde2cfff",
	name: "transcribeAudio",
	filename: "src/lib/ai/pte-ai.ts"
}, (opts) => transcribeAudio.__executeServer(opts));
var transcribeAudio = createServerFn({ method: "POST" }).validator((input) => input).handler(transcribeAudio_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "unavailable"
	};
	const raw = Buffer.from(data.audioBase64, "base64");
	const ext = data.mimeType.includes("mp4") ? "mp4" : data.mimeType.includes("mpeg") ? "mp3" : "webm";
	const form = new FormData();
	form.append("file", new Blob([raw], { type: data.mimeType || "audio/webm" }), `recording.${ext}`);
	form.append("model", "grok-stt");
	const res = await fetch("https://api.x.ai/v1/stt", {
		method: "POST",
		headers: { Authorization: `Bearer ${apiKey}` },
		body: form
	});
	if (!res.ok) return {
		ok: false,
		error: `stt ${res.status}`
	};
	return {
		ok: true,
		text: (await res.json()).text ?? ""
	};
});
function asScores(raw) {
	const n = (k) => typeof raw[k] === "number" ? raw[k] : void 0;
	const missed = Array.isArray(raw.missed) ? raw.missed.map(String) : void 0;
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
		feedback: typeof raw.feedback === "string" ? raw.feedback : void 0,
		missed,
		template: raw.template === true
	};
}
var scoreWithGrok_createServerFn_handler = createServerRpc({
	id: "7dffc8e6ff3ed376ca3acff9afc301e09894f12cf4280ebf47b823304dd3d231",
	name: "scoreWithGrok",
	filename: "src/lib/ai/pte-ai.ts"
}, (opts) => scoreWithGrok.__executeServer(opts));
var scoreWithGrok = createServerFn({ method: "POST" }).validator((input) => input).handler(scoreWithGrok_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "unavailable"
	};
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			max_tokens: 700,
			temperature: .2,
			messages: [{
				role: "system",
				content: "You are a strict PTE Academic examiner using the August 2026 Academic & UKVI format. Score only from the response. Penalise memorised templates with content 0. Return JSON only."
			}, {
				role: "user",
				content: JSON.stringify({
					task: data.type,
					instruction: data.instruction,
					source: data.response,
					sourceOrPrompt: data.source,
					keyPoints: data.keyPoints,
					wordLimits: {
						min: data.minWords,
						max: data.maxWords
					},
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
						template: "boolean"
					}
				})
			}]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: `score ${res.status}`
	};
	const raw = (await res.json()).choices[0]?.message.content ?? "{}";
	const jsonStart = raw.indexOf("{");
	const jsonEnd = raw.lastIndexOf("}");
	try {
		return {
			ok: true,
			scores: asScores(JSON.parse(raw.slice(jsonStart, jsonEnd + 1)))
		};
	} catch {
		return {
			ok: false,
			error: "parse"
		};
	}
});
//#endregion
export { scoreWithGrok_createServerFn_handler, synthesizeSpeech_createServerFn_handler, transcribeAudio_createServerFn_handler };
