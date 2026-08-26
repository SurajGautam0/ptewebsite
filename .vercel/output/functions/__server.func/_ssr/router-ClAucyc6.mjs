import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { R as redirect, _ as Link, b as require_jsx_runtime, f as createRouter, g as createRootRoute, h as createFileRoute, l as Scripts, m as lazyRouteComponent, p as Outlet, u as HeadContent, v as useNavigate, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as CircleCheck, _ as Menu, a as TriangleAlert, c as Target, d as Search, h as Mic, i as Trophy, j as BookOpen, k as ChevronDown, m as PenLine, n as X, o as Trash2, t as Zap, u as Sparkles, v as Headphones, x as Crown, y as Flame } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-shell-DGEy09xz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function clamp(n, min, max) {
	return Math.min(max, Math.max(min, n));
}
function formatClock(totalSeconds) {
	const s = Math.max(0, Math.ceil(totalSeconds));
	const m = Math.floor(s / 60);
	const r = s % 60;
	return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function wordCount(text) {
	return text.trim().split(/\s+/).filter(Boolean).length;
}
function tokenize(text) {
	return text.toLowerCase().replace(/[^\p{L}\p{N}'’\s-]/gu, " ").split(/\s+/).filter(Boolean);
}
function uid() {
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function BrandMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("relative flex items-center justify-center", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 44 44",
			className: "size-9",
			fill: "none",
			xmlns: "http://www.w3.org/2000/svg",
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "44",
					height: "44",
					rx: "11",
					className: "fill-[#00B074]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M9 22C9 14.82 14.82 9 22 9C29.18 9 35 14.82 35 22",
					stroke: "#FFFFFF",
					strokeWidth: "3.2",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "7",
					y: "19",
					width: "4.5",
					height: "9",
					rx: "2.25",
					fill: "#FFFFFF"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "32.5",
					y: "19",
					width: "4.5",
					height: "9",
					rx: "2.25",
					fill: "#FFFFFF"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M13 23.5C13 18.5 17 14.5 22 14.5C27 14.5 31 18.5 31 23.5C31 29 27 33 22 33C17 33 13 29 13 23.5Z",
					fill: "#FFFFFF"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M15 25C15 20.5 18 17.5 22 19.5C26 17.5 29 20.5 29 25C29 29.5 25.5 31.8 22 31.8C18.5 31.8 15 29.5 15 25Z",
					fill: "#00B074"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "19",
					cy: "24",
					r: "1.6",
					fill: "#FFFFFF"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "25",
					cy: "24",
					r: "1.6",
					fill: "#FFFFFF"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M20.5 27.5C21 28.2 23 28.2 23.5 27.5",
					stroke: "#FFFFFF",
					strokeWidth: "1.4",
					strokeLinecap: "round"
				})
			]
		})
	});
}
function BrandLockup({ compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: "flex items-center gap-2.5 group",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col leading-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xl font-extrabold tracking-tight text-slate-800",
					children: ["APE", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#00B074]",
						children: "Uni"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded bg-[#00B074]/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#00B074]",
					children: "PTE AI"
				})]
			}), !compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 text-[11px] font-medium text-slate-400",
				children: "AI Practice Platform"
			}) : null]
		})]
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,box-shadow,opacity,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.99]", {
	variants: {
		variant: {
			default: "bg-primary text-primary-fg hover:bg-primary-2 shadow-sm",
			primary: "bg-primary text-primary-fg hover:bg-primary-2 shadow-sm",
			vip: "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-sm",
			ink: "bg-ink text-on-ink hover:bg-ink-2",
			paper: "bg-paper text-fg shadow-[var(--shadow-border)] hover:bg-paper-2 hover:border-primary/40",
			outline: "border border-line-strong bg-paper text-fg hover:bg-paper-2 hover:border-primary hover:text-primary",
			ghost: "text-fg-muted hover:bg-paper-2 hover:text-fg",
			exam: "bg-primary text-primary-fg hover:bg-primary-2",
			record: "bg-record text-on-ink hover:bg-record/90 shadow-sm",
			steel: "bg-primary text-primary-fg hover:bg-primary-2",
			subtle: "bg-primary-light text-primary hover:bg-primary hover:text-white"
		},
		size: {
			default: "h-9.5 rounded-md px-4 text-sm",
			xs: "h-7 rounded-sm px-2.5 text-xs",
			sm: "h-8.5 rounded-md px-3 text-sm",
			lg: "h-11 rounded-lg px-6 text-base font-semibold",
			icon: "size-9 rounded-md"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var badgeVariants = cva("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold tracking-tight transition-colors", {
	variants: { variant: {
		default: "bg-primary-light text-primary border border-primary/20",
		primary: "bg-primary-light text-primary border border-primary/20",
		steel: "bg-paper-3 text-fg-muted",
		new: "bg-emerald-50 text-emerald-600 border border-emerald-200",
		muted: "bg-paper-3 text-fg-muted",
		ink: "bg-ink text-white",
		warn: "bg-amber-50 text-amber-600 border border-amber-200",
		hot: "bg-orange-50 text-orange-600 border border-orange-200",
		real: "bg-blue-50 text-blue-600 border border-blue-200",
		ai: "bg-purple-50 text-purple-600 border border-purple-200",
		vip: "bg-gradient-to-r from-amber-400 to-orange-400 text-white font-bold shadow-xs",
		score: "bg-primary text-white font-bold tabular-nums"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
var SKILLS = [
	{
		id: "speaking",
		name: "Speaking",
		part: "Part 1",
		duration: "25–35 min",
		types: 8,
		blurb: "Read aloud, repeat, describe, retell, short answers, plus the 2026 situation and group-discussion tasks."
	},
	{
		id: "writing",
		name: "Writing",
		part: "Part 1",
		duration: "30–40 min",
		types: 2,
		blurb: "One-sentence summary of a passage, then a 200–300 word academic essay."
	},
	{
		id: "reading",
		name: "Reading",
		part: "Part 2",
		duration: "29–30 min",
		types: 5,
		blurb: "Dropdown and drag-drop blanks, single and multiple choice, reorder paragraphs."
	},
	{
		id: "listening",
		name: "Listening",
		part: "Part 3",
		duration: "30–43 min",
		types: 8,
		blurb: "Spoken summary, blanks, highlight tasks, missing word, and write from dictation."
	}
];
var QUESTION_TYPES = [
	{
		id: "intro",
		name: "Personal Introduction",
		shortName: "Intro",
		skill: "speaking",
		skillsScored: [],
		part: 1,
		itemsInTest: "1",
		durationLabel: "25s prep · 30s speak",
		scored: false,
		scoring: "Not scored. Shared with institutions you select.",
		blurb: "A warm-up recording so you can check the microphone before scored items begin."
	},
	{
		id: "ra",
		name: "Read Aloud",
		shortName: "RA",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		part: 1,
		itemsInTest: "6–7",
		durationLabel: "30–40s prep · 30–40s speak",
		scored: true,
		scoring: "Content · Oral fluency · Pronunciation",
		blurb: "A passage of up to 60 words appears. Prepare, then read it aloud clearly."
	},
	{
		id: "rs",
		name: "Repeat Sentence",
		shortName: "RS",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		part: 1,
		itemsInTest: "10–12",
		durationLabel: "3–9s audio · 15s speak",
		scored: true,
		scoring: "Content · Oral fluency · Pronunciation",
		blurb: "Listen to a sentence once, then repeat it exactly. High weight for speaking and listening."
	},
	{
		id: "di",
		name: "Describe Image",
		shortName: "DI",
		skill: "speaking",
		skillsScored: ["speaking"],
		part: 1,
		itemsInTest: "5–6",
		durationLabel: "25s prep · 40s speak",
		scored: true,
		scoring: "Content · Oral fluency · Pronunciation",
		blurb: "Describe a graph, chart, table, map or diagram. Cover the main trend and key figures."
	},
	{
		id: "rtl",
		name: "Re-tell Lecture",
		shortName: "RL",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		part: 1,
		itemsInTest: "2–3",
		durationLabel: "up to 90s audio · 10s prep · 40s speak",
		scored: true,
		scoring: "Content · Oral fluency · Pronunciation",
		blurb: "Listen to a lecture, then retell it in your own words."
	},
	{
		id: "asq",
		name: "Answer Short Question",
		shortName: "ASQ",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		part: 1,
		itemsInTest: "5–6",
		durationLabel: "3–9s audio · 10s speak",
		scored: true,
		scoring: "Correct or incorrect",
		blurb: "Hear a short question and answer with a word or a short phrase."
	},
	{
		id: "sgd",
		name: "Summarize Group Discussion",
		shortName: "SGD",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		part: 1,
		itemsInTest: "2–3",
		durationLabel: "~3 min audio · 10s prep · 2 min speak",
		scored: true,
		scoring: "Content · Oral fluency · Pronunciation",
		newIn2026: true,
		blurb: "Three speakers discuss a topic. Summarize every viewpoint in two minutes. Added 7 August 2025."
	},
	{
		id: "rts",
		name: "Respond to a Situation",
		shortName: "RTS",
		skill: "speaking",
		skillsScored: ["speaking"],
		part: 1,
		itemsInTest: "2–3",
		durationLabel: "10s prep · 40s speak",
		scored: true,
		scoring: "Content · Oral fluency · Pronunciation · Appropriacy",
		newIn2026: true,
		blurb: "Read and hear a real-life situation, then say what you would say. Added 7 August 2025."
	},
	{
		id: "swt",
		name: "Summarize Written Text",
		shortName: "SWT",
		skill: "writing",
		skillsScored: ["writing", "reading"],
		part: 1,
		itemsInTest: "1–2",
		durationLabel: "10 minutes",
		scored: true,
		scoring: "Content · Form · Grammar · Vocabulary",
		blurb: "Read a passage and write one sentence of 5–75 words that captures the main point."
	},
	{
		id: "essay",
		name: "Write Essay",
		shortName: "Essay",
		skill: "writing",
		skillsScored: ["writing"],
		part: 1,
		itemsInTest: "1–2",
		durationLabel: "20 minutes",
		scored: true,
		scoring: "Content · Form · Development · Grammar · Linguistic range · Vocabulary · Spelling",
		blurb: "Write a 200–300 word argumentative essay on an academic prompt."
	},
	{
		id: "rwfib",
		name: "Reading & Writing: Fill in the Blanks",
		shortName: "R&W FIB",
		skill: "reading",
		skillsScored: ["reading", "writing"],
		part: 2,
		itemsInTest: "5–6",
		durationLabel: "Section timer",
		scored: true,
		scoring: "1 point per correct blank",
		blurb: "A passage with dropdowns. Choose the word that fits each gap."
	},
	{
		id: "rmcma",
		name: "Multiple Choice, Multiple Answers",
		shortName: "MCMA",
		skill: "reading",
		skillsScored: ["reading"],
		part: 2,
		itemsInTest: "1–2",
		durationLabel: "Section timer",
		scored: true,
		scoring: "Partial credit · −1 for wrong selections",
		blurb: "Read a text and select all options that are correct. Wrong clicks lose points."
	},
	{
		id: "rop",
		name: "Re-order Paragraphs",
		shortName: "ROP",
		skill: "reading",
		skillsScored: ["reading"],
		part: 2,
		itemsInTest: "2–3",
		durationLabel: "Section timer",
		scored: true,
		scoring: "1 point per correct adjacent pair",
		blurb: "Restore the original order of shuffled paragraphs."
	},
	{
		id: "rfib",
		name: "Reading: Fill in the Blanks",
		shortName: "R FIB",
		skill: "reading",
		skillsScored: ["reading"],
		part: 2,
		itemsInTest: "4–5",
		durationLabel: "Section timer",
		scored: true,
		scoring: "1 point per correct blank",
		blurb: "Drag words from a bank into gaps. Extra words are distractors."
	},
	{
		id: "rmcsa",
		name: "Multiple Choice, Single Answer",
		shortName: "MCSA",
		skill: "reading",
		skillsScored: ["reading"],
		part: 2,
		itemsInTest: "1–2",
		durationLabel: "Section timer",
		scored: true,
		scoring: "Correct or incorrect",
		blurb: "Read a text and choose the one option that best answers the question."
	},
	{
		id: "sst",
		name: "Summarize Spoken Text",
		shortName: "SST",
		skill: "listening",
		skillsScored: ["listening", "writing"],
		part: 3,
		itemsInTest: "1–2",
		durationLabel: "60–90s audio · 10 min write",
		scored: true,
		scoring: "Content · Form · Grammar · Vocabulary · Spelling",
		blurb: "Listen once, then write a 50–70 word summary of the lecture."
	},
	{
		id: "lmcma",
		name: "Multiple Choice, Multiple Answers",
		shortName: "L-MCMA",
		skill: "listening",
		skillsScored: ["listening"],
		part: 3,
		itemsInTest: "1–2",
		durationLabel: "Audio then select",
		scored: true,
		scoring: "Partial credit · −1 for wrong selections",
		blurb: "Listen, then select every option that matches the recording."
	},
	{
		id: "lfib",
		name: "Fill in the Blanks",
		shortName: "L FIB",
		skill: "listening",
		skillsScored: ["listening", "writing"],
		part: 3,
		itemsInTest: "2–3",
		durationLabel: "Audio while typing",
		scored: true,
		scoring: "1 point per correct word",
		blurb: "A transcript with gaps. Type each missing word as you hear it."
	},
	{
		id: "hcs",
		name: "Highlight Correct Summary",
		shortName: "HCS",
		skill: "listening",
		skillsScored: ["listening", "reading"],
		part: 3,
		itemsInTest: "1–2",
		durationLabel: "Audio then select",
		scored: true,
		scoring: "Correct or incorrect",
		blurb: "Listen, then pick the paragraph that best summarises the recording."
	},
	{
		id: "lmcsa",
		name: "Multiple Choice, Single Answer",
		shortName: "L-MCSA",
		skill: "listening",
		skillsScored: ["listening"],
		part: 3,
		itemsInTest: "1–2",
		durationLabel: "Audio then select",
		scored: true,
		scoring: "Correct or incorrect",
		blurb: "Listen, then choose the one correct response."
	},
	{
		id: "smw",
		name: "Select Missing Word",
		shortName: "SMW",
		skill: "listening",
		skillsScored: ["listening"],
		part: 3,
		itemsInTest: "1–2",
		durationLabel: "Audio ends in a beep",
		scored: true,
		scoring: "Correct or incorrect",
		blurb: "The recording stops early. Choose the word or phrase that completes it."
	},
	{
		id: "hiw",
		name: "Highlight Incorrect Words",
		shortName: "HIW",
		skill: "listening",
		skillsScored: ["listening", "reading"],
		part: 3,
		itemsInTest: "2–3",
		durationLabel: "Audio with transcript",
		scored: true,
		scoring: "+1 correct click · −1 wrong click",
		blurb: "The transcript differs from the audio. Click every word that is wrong."
	},
	{
		id: "wfd",
		name: "Write from Dictation",
		shortName: "WFD",
		skill: "listening",
		skillsScored: ["listening", "writing"],
		part: 3,
		itemsInTest: "3–4",
		durationLabel: "3–5s audio then type",
		scored: true,
		scoring: "1 point per correct word",
		blurb: "Hear a short sentence once and type it exactly. Highest-yield listening item."
	}
];
var TYPE_BY_ID = Object.fromEntries(QUESTION_TYPES.map((t) => [t.id, t]));
function typesForSkill(skill) {
	return QUESTION_TYPES.filter((t) => t.skill === skill);
}
var DEFAULT_TYPE = {
	speaking: "ra",
	writing: "swt",
	reading: "rwfib",
	listening: "sst"
};
function typeHasAiScore(t) {
	return t.scored && (t.skill === "speaking" || t.skill === "writing" || t.id === "sst");
}
var MOCK_SEQUENCE = [
	{
		type: "intro",
		count: 1
	},
	{
		type: "ra",
		count: 3
	},
	{
		type: "rs",
		count: 5
	},
	{
		type: "di",
		count: 2
	},
	{
		type: "rtl",
		count: 1
	},
	{
		type: "asq",
		count: 3
	},
	{
		type: "sgd",
		count: 1
	},
	{
		type: "rts",
		count: 1
	},
	{
		type: "swt",
		count: 1
	},
	{
		type: "essay",
		count: 1
	},
	{
		type: "rwfib",
		count: 2
	},
	{
		type: "rmcma",
		count: 1
	},
	{
		type: "rop",
		count: 1
	},
	{
		type: "rfib",
		count: 2
	},
	{
		type: "rmcsa",
		count: 1
	},
	{
		type: "sst",
		count: 1
	},
	{
		type: "lmcma",
		count: 1
	},
	{
		type: "lfib",
		count: 1
	},
	{
		type: "hcs",
		count: 1
	},
	{
		type: "lmcsa",
		count: 1
	},
	{
		type: "smw",
		count: 1
	},
	{
		type: "hiw",
		count: 1
	},
	{
		type: "wfd",
		count: 3
	}
];
var listen = {
	skill: "listening",
	prepSeconds: 0,
	recordSeconds: 0,
	responseSeconds: 0
};
var LISTENING_BANK = [
	{
		...listen,
		id: "sst-1",
		type: "sst",
		skillsScored: ["listening", "writing"],
		title: "Summarize Spoken Text",
		instruction: "You will hear a short lecture. Write a summary for a fellow student who was not present at the lecture. You should write 50–70 words. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points presented in the lecture.",
		responseSeconds: 600,
		minWords: 50,
		maxWords: 70,
		audioVoice: "orion",
		audioText: "Let me talk about something that looks dull until you need it: metadata. When a photograph is taken on a phone, the file quietly stores the time, the GPS if you allowed it, the camera model, even the software version. Archivists love this because a picture of a protest is far more useful if you know which Tuesday it was. The trouble is that the same hidden fields can identify a person who thought they had posted anonymously. Newsrooms now strip location data before publishing sensitive images, and some activists use tools that wipe the headers entirely. Researchers, meanwhile, argue that if we destroy all metadata we also destroy the ability to detect a manipulated image, because the headers often reveal a splice. So we are in a bind. The information that makes a file trustworthy is the same information that can put someone at risk. The practical compromise in many public archives is to keep a restricted internal copy with full metadata, and to issue a public copy that has been cleaned. That is extra work. It is also the difference between a historical record and a leak.",
		keyPoints: [
			"Photo files store hidden metadata such as time, GPS and device",
			"Useful for archives and for spotting manipulation",
			"Can expose people who wanted to stay anonymous",
			"Compromise: keep a restricted full copy and release a cleaned public copy"
		],
		modelAnswer: "Digital photographs store hidden metadata such as time, location and device, which helps archives and can reveal image manipulation, but can also identify people who posted anonymously. Many organisations therefore keep a restricted full copy for research and release a cleaned public version, balancing evidence with safety."
	},
	{
		...listen,
		id: "sst-2",
		type: "sst",
		skillsScored: ["listening", "writing"],
		title: "Summarize Spoken Text",
		instruction: "You will hear a short lecture. Write a summary for a fellow student who was not present at the lecture. You should write 50–70 words. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points presented in the lecture.",
		responseSeconds: 600,
		minWords: 50,
		maxWords: 70,
		audioVoice: "eve",
		audioText: "We tend to talk about deserts as empty. Ecologists do not. A desert is a set of organisms that have solved a water problem, often in ways that look wasteful until you see the constraint. Take the saguaro cactus. It stores water in expandable tissue, grows slowly, and flowers in a narrow window that matches the migration of bats. If the bats decline, pollination drops, and a plant that can live for a century fails to replace itself. Mining, off-road tracks, and groundwater pumping do not just 'use land'; they cut those couplings. Restoration is slow because soils form a crust of bacteria and lichens that may take decades to return after it is crushed. So when a proposal says a solar farm in the desert has no biodiversity cost, the right question is not 'are there trees?' It is 'which interactions are we breaking, and on what timescale can they recover?' Sometimes the answer is still to build, because climate change is also a desert problem. But it should not be an automatic yes.",
		keyPoints: [
			"Deserts are living systems adapted to water scarcity, not empty land",
			"Species like the saguaro depend on narrow ecological couplings such as bat pollination",
			"Soil crusts recover slowly after disturbance",
			"Development decisions should weigh broken interactions and recovery time, not just the absence of trees"
		]
	},
	{
		...listen,
		id: "lmcma-1",
		type: "lmcma",
		skillsScored: ["listening"],
		title: "Multiple Choice, Multiple Answers",
		instruction: "Listen to the recording and answer the question by selecting all the correct responses. You will need to select more than one response.",
		prompt: "According to the speaker, which of the following are features of community land trusts?",
		multiple: true,
		audioVoice: "luna",
		audioText: "A community land trust is a way to keep housing affordable after the first sale. The trust owns the land, and a household owns the building on a long lease. When they sell, the resale price is capped, so the next buyer is not bidding against investors. The model is not a silver bullet. It needs patient capital at the start, and boards can become insular if residents are not actually in the room. But it does two things a one-off subsidy cannot: it recycles the public investment, and it gives a neighbourhood a legal tool against speculation. Several cities now require a share of new developments to be offered to a trust rather than sold on the open market.",
		options: [
			"The trust owns the land while a household owns the home on a lease.",
			"Resale prices are capped to protect later buyers.",
			"The model requires no start-up capital.",
			"It can recycle public subsidy instead of spending it once.",
			"Boards automatically include every resident."
		],
		answers: [
			"The trust owns the land while a household owns the home on a lease.",
			"Resale prices are capped to protect later buyers.",
			"It can recycle public subsidy instead of spending it once."
		]
	},
	{
		...listen,
		id: "lmcma-2",
		type: "lmcma",
		skillsScored: ["listening"],
		title: "Multiple Choice, Multiple Answers",
		instruction: "Listen to the recording and answer the question by selecting all the correct responses. You will need to select more than one response.",
		prompt: "What does the lecturer say about laboratory notebooks?",
		multiple: true,
		audioVoice: "orion",
		audioText: "If you take one habit from this course, make it the lab notebook. Write the date, the aim, the materials, and what actually happened, including the failures. A tidy notebook that only records successful runs is a fiction, and it will betray you when you try to publish or when a colleague tries to repeat the work. Digital systems are fine, but they must be backed up and they must not let you silently edit yesterday. Some journals now ask for the notebook as part of a reproducibility check. That sounds severe until you remember that the notebook is for you first: six months from now you will not remember why you changed the temperature.",
		options: [
			"Failures should be recorded, not only successful runs.",
			"Silent editing of past entries should be prevented.",
			"Paper notebooks are forbidden in modern labs.",
			"Some journals request notebooks when checking reproducibility.",
			"The notebook exists mainly for laboratory inspectors."
		],
		answers: [
			"Failures should be recorded, not only successful runs.",
			"Silent editing of past entries should be prevented.",
			"Some journals request notebooks when checking reproducibility."
		]
	},
	{
		...listen,
		id: "lfib-1",
		type: "lfib",
		skillsScored: ["listening", "writing"],
		title: "Fill in the Blanks",
		instruction: "You will hear a recording. Type the missing words in each blank.",
		audioVoice: "eve",
		audioText: "The earliest printed newspapers were weekly pamphlets aimed at merchants who needed prices and shipping news. Political argument came later, once printers realised that controversy sold as reliably as cargo lists. Governments responded with taxes on paper and with licensing, which is why so many early editors were also litigants. A free press, in the modern sense, is not the natural starting point; it is a hard-won exception.",
		segments: [
			"The earliest printed newspapers were weekly pamphlets aimed at merchants who needed prices and ",
			" news. Political argument came later, once printers realised that controversy sold as reliably as cargo lists. Governments responded with taxes on paper and with ",
			", which is why so many early editors were also litigants. A free press, in the modern sense, is not the natural starting point; it is a hard-won ",
			"."
		],
		answers: [
			"shipping",
			"licensing",
			"exception"
		]
	},
	{
		...listen,
		id: "lfib-2",
		type: "lfib",
		skillsScored: ["listening", "writing"],
		title: "Fill in the Blanks",
		instruction: "You will hear a recording. Type the missing words in each blank.",
		audioVoice: "orion",
		audioText: "Bees do not only make honey. As they move between flowers they transfer pollen, which is essential for many fruit crops. When wild pollinators decline, farmers rent hives, but that market cannot replace a diverse insect population. Pesticides, habitat loss and disease all play a part, and the fix is rarely a single product. Hedgerows, delayed mowing and reduced spraying tend to work together.",
		segments: [
			"Bees do not only make honey. As they move between flowers they transfer pollen, which is essential for many fruit ",
			". When wild pollinators decline, farmers rent hives, but that market cannot replace a diverse insect population. Pesticides, habitat loss and ",
			" all play a part, and the fix is rarely a single product. Hedgerows, delayed mowing and reduced ",
			" tend to work together."
		],
		answers: [
			"crops",
			"disease",
			"spraying"
		]
	},
	{
		...listen,
		id: "hcs-1",
		type: "hcs",
		skillsScored: ["listening", "reading"],
		title: "Highlight Correct Summary",
		instruction: "You will hear a recording. Click on the paragraph that best relates to the recording.",
		prompt: "Select the paragraph that best summarises the recording.",
		multiple: false,
		audioVoice: "luna",
		audioText: "There is a popular story that the Great Fire of London in sixteen sixty-six was a blessing because it let the city rebuild in brick and widen the streets. The records are less tidy. Much of the old street plan returned because property lines were fought over, and many houses went up in a hurry with the same timber habits as before. What did change was regulation: thicker party walls, less overhang, and a stronger role for surveyors. The fire created a political moment for rules, not a blank map. If you walk those streets today, you are still tracing medieval plots with a seventeenth-century building code laid on top.",
		options: [
			"The Great Fire erased London's medieval street plan and replaced it with a completely new brick city designed from a blank map.",
			"The fire's lasting effect was a tighter building code and surveyor system, while many old property lines and hurried timber habits remained.",
			"Surveyors prevented any timber construction after sixteen sixty-six, which is why the modern city has no medieval traces.",
			"The Great Fire is mainly remembered because it destroyed the city's archives, not because it changed building practice."
		],
		answers: ["The fire's lasting effect was a tighter building code and surveyor system, while many old property lines and hurried timber habits remained."]
	},
	{
		...listen,
		id: "hcs-2",
		type: "hcs",
		skillsScored: ["listening", "reading"],
		title: "Highlight Correct Summary",
		instruction: "You will hear a recording. Click on the paragraph that best relates to the recording.",
		prompt: "Select the paragraph that best summarises the recording.",
		multiple: false,
		audioVoice: "eve",
		audioText: "People often ask whether a four-day week reduces output. The trials we have are still small, but they point in a consistent direction. When a firm cuts hours and keeps pay, measured output often holds, because meetings shrink and tired errors fall. The gains are not magic. They appear in knowledge work with clear deliverables, and they fade if managers simply cram five days of meetings into four. Care workers and factory lines cannot always follow the same pattern without hiring. So the honest claim is narrower than the headlines: some office teams can trade a day of hours for focus, if the work is redesigned, not just shortened.",
		options: [
			"Every industry can cut to four days without hiring, and output always rises.",
			"Four-day weeks fail in offices and only work on factory lines.",
			"In some knowledge-work trials, output holds when hours fall and work is redesigned, but the pattern does not automatically extend to care and manufacturing.",
			"Headlines about four-day weeks are based on large, conclusive national datasets."
		],
		answers: ["In some knowledge-work trials, output holds when hours fall and work is redesigned, but the pattern does not automatically extend to care and manufacturing."]
	},
	{
		...listen,
		id: "lmcsa-1",
		type: "lmcsa",
		skillsScored: ["listening"],
		title: "Multiple Choice, Single Answer",
		instruction: "Listen to the recording and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
		prompt: "What is the speaker's main purpose?",
		multiple: false,
		audioVoice: "orion",
		audioText: "I am not here to tell you to abandon plastic packaging overnight. I am here to show why a recycling logo on a film wrapper is often a wish, not a process. If your local plant cannot sort that film, the logo is marketing. Look for the number, then look up whether your council actually collects it. That single habit will do more than a general feeling of guilt.",
		options: [
			"To persuade listeners to ban all plastic immediately.",
			"To explain how to tell whether a recycling claim matches local collection.",
			"To advertise a new council sorting plant.",
			"To argue that recycling logos are always accurate."
		],
		answers: ["To explain how to tell whether a recycling claim matches local collection."]
	},
	{
		...listen,
		id: "lmcsa-2",
		type: "lmcsa",
		skillsScored: ["listening"],
		title: "Multiple Choice, Single Answer",
		instruction: "Listen to the recording and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
		prompt: "What does the speaker say about office plants?",
		multiple: false,
		audioVoice: "luna",
		audioText: "Office plants are pleasant, and they may slightly raise humidity, but they will not scrub a poorly ventilated room of carbon dioxide. If staff feel sleepy after lunch, check the air changes, not the fern. Use plants as a signal that someone cares about the room, then spend the real money on the HVAC.",
		options: [
			"Ferns are the most effective way to remove carbon dioxide.",
			"Plants can replace mechanical ventilation in most offices.",
			"Plants are a poor substitute for proper ventilation when people feel sleepy.",
			"Staff should stop complaining about air quality."
		],
		answers: ["Plants are a poor substitute for proper ventilation when people feel sleepy."]
	},
	{
		...listen,
		id: "smw-1",
		type: "smw",
		skillsScored: ["listening"],
		title: "Select Missing Word",
		instruction: "You will hear a recording about academic life. At the end of the recording the last word or group of words has been replaced by a beep. Select the correct option to complete the recording.",
		prompt: "The recording is incomplete. Choose the missing word or phrase.",
		multiple: false,
		audioVoice: "eve",
		audioText: "Office hours are not a sign that you are failing. They are part of the course design. If a concept is unclear after the lecture, bring a specific question and your notes. Tutors can work with that. What they cannot use is a general statement that you did not understand",
		options: [
			"anything.",
			"the campus.",
			"your timetable.",
			"the cafeteria."
		],
		answers: ["anything."]
	},
	{
		...listen,
		id: "smw-2",
		type: "smw",
		skillsScored: ["listening"],
		title: "Select Missing Word",
		instruction: "You will hear a recording. At the end of the recording the last word or group of words has been replaced by a beep. Select the correct option to complete the recording.",
		prompt: "The recording is incomplete. Choose the missing word or phrase.",
		multiple: false,
		audioVoice: "orion",
		audioText: "A literature review is not a list of summaries stapled together. It should show how studies agree, where they conflict, and what gap your project will",
		options: [
			"address.",
			"ignore.",
			"print.",
			"translate."
		],
		answers: ["address."]
	},
	{
		...listen,
		id: "hiw-1",
		type: "hiw",
		skillsScored: ["listening", "reading"],
		title: "Highlight Incorrect Words",
		instruction: "You will hear a recording. Below is a transcript of the recording. Some words in the transcription differ from what the speaker said. Please click on the words that are different.",
		audioVoice: "luna",
		audioText: "Public health campaigns work best when they tell people what to do next, not only what to fear. A message about heatwaves should name cooling centres, drinking water, and who to call. Fear without a path tends to make people freeze or switch off.",
		words: [
			{
				text: "Public",
				incorrect: false
			},
			{
				text: "health",
				incorrect: false
			},
			{
				text: "campaigns",
				incorrect: false
			},
			{
				text: "work",
				incorrect: false
			},
			{
				text: "best",
				incorrect: false
			},
			{
				text: "when",
				incorrect: false
			},
			{
				text: "they",
				incorrect: false
			},
			{
				text: "tell",
				incorrect: false
			},
			{
				text: "patients",
				incorrect: true
			},
			{
				text: "what",
				incorrect: false
			},
			{
				text: "to",
				incorrect: false
			},
			{
				text: "do",
				incorrect: false
			},
			{
				text: "next,",
				incorrect: false
			},
			{
				text: "not",
				incorrect: false
			},
			{
				text: "only",
				incorrect: false
			},
			{
				text: "what",
				incorrect: false
			},
			{
				text: "to",
				incorrect: false
			},
			{
				text: "fear.",
				incorrect: false
			},
			{
				text: "A",
				incorrect: false
			},
			{
				text: "message",
				incorrect: false
			},
			{
				text: "about",
				incorrect: false
			},
			{
				text: "heatwaves",
				incorrect: false
			},
			{
				text: "should",
				incorrect: false
			},
			{
				text: "name",
				incorrect: false
			},
			{
				text: "cooling",
				incorrect: false
			},
			{
				text: "centres,",
				incorrect: false
			},
			{
				text: "bottled",
				incorrect: true
			},
			{
				text: "water,",
				incorrect: false
			},
			{
				text: "and",
				incorrect: false
			},
			{
				text: "who",
				incorrect: false
			},
			{
				text: "to",
				incorrect: false
			},
			{
				text: "call.",
				incorrect: false
			},
			{
				text: "Fear",
				incorrect: false
			},
			{
				text: "without",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "path",
				incorrect: false
			},
			{
				text: "tends",
				incorrect: false
			},
			{
				text: "to",
				incorrect: false
			},
			{
				text: "make",
				incorrect: false
			},
			{
				text: "people",
				incorrect: false
			},
			{
				text: "leave",
				incorrect: true
			},
			{
				text: "or",
				incorrect: false
			},
			{
				text: "switch",
				incorrect: false
			},
			{
				text: "off.",
				incorrect: false
			}
		]
	},
	{
		...listen,
		id: "hiw-2",
		type: "hiw",
		skillsScored: ["listening", "reading"],
		title: "Highlight Incorrect Words",
		instruction: "You will hear a recording. Below is a transcript of the recording. Some words in the transcription differ from what the speaker said. Please click on the words that are different.",
		audioVoice: "orion",
		audioText: "A citation is a map, not a decoration. It lets a reader find the evidence and it shows you have not claimed someone else's result as your own. Inconsistent styles annoy examiners, but missing sources are a more serious problem because they break the chain of credit.",
		words: [
			{
				text: "A",
				incorrect: false
			},
			{
				text: "citation",
				incorrect: false
			},
			{
				text: "is",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "mark,",
				incorrect: true
			},
			{
				text: "not",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "decoration.",
				incorrect: false
			},
			{
				text: "It",
				incorrect: false
			},
			{
				text: "lets",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "reader",
				incorrect: false
			},
			{
				text: "find",
				incorrect: false
			},
			{
				text: "the",
				incorrect: false
			},
			{
				text: "essay",
				incorrect: true
			},
			{
				text: "and",
				incorrect: false
			},
			{
				text: "it",
				incorrect: false
			},
			{
				text: "shows",
				incorrect: false
			},
			{
				text: "you",
				incorrect: false
			},
			{
				text: "have",
				incorrect: false
			},
			{
				text: "not",
				incorrect: false
			},
			{
				text: "claimed",
				incorrect: false
			},
			{
				text: "someone",
				incorrect: false
			},
			{
				text: "else's",
				incorrect: false
			},
			{
				text: "result",
				incorrect: false
			},
			{
				text: "as",
				incorrect: false
			},
			{
				text: "your",
				incorrect: false
			},
			{
				text: "own.",
				incorrect: false
			},
			{
				text: "Inconsistent",
				incorrect: false
			},
			{
				text: "styles",
				incorrect: false
			},
			{
				text: "annoy",
				incorrect: false
			},
			{
				text: "examiners,",
				incorrect: false
			},
			{
				text: "but",
				incorrect: false
			},
			{
				text: "missing",
				incorrect: false
			},
			{
				text: "pages",
				incorrect: true
			},
			{
				text: "are",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "more",
				incorrect: false
			},
			{
				text: "serious",
				incorrect: false
			},
			{
				text: "problem",
				incorrect: false
			},
			{
				text: "because",
				incorrect: false
			},
			{
				text: "they",
				incorrect: false
			},
			{
				text: "break",
				incorrect: false
			},
			{
				text: "the",
				incorrect: false
			},
			{
				text: "chain",
				incorrect: false
			},
			{
				text: "of",
				incorrect: false
			},
			{
				text: "credit.",
				incorrect: false
			}
		]
	},
	{
		...listen,
		id: "wfd-1",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "eve",
		sentence: "The library closes at nine during the examination period.",
		audioText: "The library closes at nine during the examination period."
	},
	{
		...listen,
		id: "wfd-2",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "orion",
		sentence: "Please include page numbers in every assignment you submit.",
		audioText: "Please include page numbers in every assignment you submit."
	},
	{
		...listen,
		id: "wfd-3",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "luna",
		sentence: "Climate models are updated as new observational data become available.",
		audioText: "Climate models are updated as new observational data become available."
	},
	{
		...listen,
		id: "wfd-4",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "eve",
		sentence: "Students must register for tutorials by the end of the first week.",
		audioText: "Students must register for tutorials by the end of the first week."
	},
	{
		...listen,
		id: "wfd-5",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "orion",
		sentence: "The experiment failed because the sample size was too small.",
		audioText: "The experiment failed because the sample size was too small."
	}
];
var readingBase = {
	skill: "reading",
	prepSeconds: 0,
	recordSeconds: 0,
	responseSeconds: 0
};
var READING_BANK = [
	{
		...readingBase,
		id: "rwfib-1",
		type: "rwfib",
		skillsScored: ["reading", "writing"],
		title: "Reading & Writing: Fill in the Blanks",
		instruction: "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
		segments: [
			"Many coastal cities now treat wetlands as ",
			" infrastructure rather than unused land. Salt marshes absorb storm surge, filter runoff, and ",
			" carbon in plant matter and mud. When these areas are drained for development, insurance losses ",
			" and water treatment plants must work harder. Restoration is not cheap, but it is often cheaper than ",
			" seawalls after each new flood season."
		],
		blanks: [
			{
				options: [
					"critic",
					"criticality",
					"critical",
					"critically"
				],
				answer: "critical"
			},
			{
				options: [
					"sequence",
					"sequester",
					"secrete",
					"segregate"
				],
				answer: "sequester"
			},
			{
				options: [
					"raise",
					"arise",
					"rise",
					"raze"
				],
				answer: "rise"
			},
			{
				options: [
					"rebuking",
					"rebuilding",
					"rebinding",
					"rebranding"
				],
				answer: "rebuilding"
			}
		]
	},
	{
		...readingBase,
		id: "rwfib-2",
		type: "rwfib",
		skillsScored: ["reading", "writing"],
		title: "Reading & Writing: Fill in the Blanks",
		instruction: "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
		segments: [
			"A well-designed survey does more than collect opinions. It has to ",
			" a representative sample, ask questions that do not ",
			" the respondent, and record answers in a form that can be ",
			" later. Small wording changes can shift results by several percentage points, which is why professional pollsters ",
			" their items on a modest group before a full fielding."
		],
		blanks: [
			{
				options: [
					"teach",
					"reach",
					"breach",
					"preach"
				],
				answer: "reach"
			},
			{
				options: [
					"led",
					"leaders",
					"lead",
					"leading"
				],
				answer: "lead"
			},
			{
				options: [
					"apologised",
					"analysed",
					"agonised",
					"authorised"
				],
				answer: "analysed"
			},
			{
				options: [
					"pirate",
					"pilotage",
					"pivot",
					"pilot"
				],
				answer: "pilot"
			}
		]
	},
	{
		...readingBase,
		id: "rwfib-3",
		type: "rwfib",
		skillsScored: ["reading", "writing"],
		title: "Reading & Writing: Fill in the Blanks",
		instruction: "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
		segments: [
			"Childhood bilingualism does not confuse the brain. Children who hear two languages from infancy ",
			" the systems early and can switch between them with practice. The advantage is not a higher IQ so much as ",
			" control: the ability to ignore irrelevant cues. That benefit is ",
			", and it depends on regular use of both languages rather than token lessons once a week."
		],
		blanks: [
			{
				options: [
					"separate",
					"several",
					"severe",
					"secret"
				],
				answer: "separate"
			},
			{
				options: [
					"attentional",
					"intentional",
					"international",
					"unintentional"
				],
				answer: "attentional"
			},
			{
				options: [
					"modest",
					"modestly",
					"moderate",
					"modesty"
				],
				answer: "modest"
			}
		]
	},
	{
		...readingBase,
		id: "rmcma-1",
		type: "rmcma",
		skillsScored: ["reading"],
		title: "Multiple Choice, Multiple Answers",
		instruction: "Read the text and answer the question by selecting all the correct responses. More than one response is correct.",
		passage: "Night trains were once a normal way to cross Europe. Cheap flights and high-speed day services almost erased them, until a mix of climate policy and airport frustration brought a modest revival. Operators still face awkward economics: a sleeper carriage carries fewer passengers than a seated one, and paths on busy tracks are scarce at night because freight uses the same rails. Where night trains work, they usually combine a tourist route with a useful morning arrival in a city centre, something a flight plus airport transfer cannot match. Subsidies help, but so does a simple product — a bed, a washroom, and a ticket that does not collapse if a connection is late.",
		prompt: "Which of the following statements are true according to the text?",
		multiple: true,
		options: [
			"Night trains disappeared only because passengers disliked bunks.",
			"Sleeper carriages typically hold fewer people than seated carriages.",
			"The revival is driven solely by government subsidies.",
			"A city-centre morning arrival is part of the night train's appeal.",
			"Freight traffic competes with passenger trains for night-time track space."
		],
		answers: [
			"Sleeper carriages typically hold fewer people than seated carriages.",
			"A city-centre morning arrival is part of the night train's appeal.",
			"Freight traffic competes with passenger trains for night-time track space."
		]
	},
	{
		...readingBase,
		id: "rmcma-2",
		type: "rmcma",
		skillsScored: ["reading"],
		title: "Multiple Choice, Multiple Answers",
		instruction: "Read the text and answer the question by selecting all the correct responses. More than one response is correct.",
		passage: "Seed banks store duplicate samples of crop varieties so that a disease, a war, or a change in fashion among breeders does not erase genetic options. The Svalbard vault is the most famous backup, but it is not a working library: deposits are not meant to be opened for routine research. Everyday conservation happens in national collections that grow, test, and share seeds. Those collections are underfunded, and some have lost power during heatwaves, which is a reminder that a frozen vault is only as useful as the living networks that send material in and take it out. Diversity on farms still matters too. A variety that exists only in a packet cannot adapt to a new pest until someone plants it.",
		prompt: "According to the passage, which points are supported?",
		multiple: true,
		options: [
			"Svalbard is designed for routine laboratory withdrawals.",
			"National seed collections do the day-to-day conservation work.",
			"Farm-level diversity still plays a role in adaptation.",
			"Underfunding and power failures have affected some collections.",
			"Seed banks have made on-farm variety conservation unnecessary."
		],
		answers: [
			"National seed collections do the day-to-day conservation work.",
			"Farm-level diversity still plays a role in adaptation.",
			"Underfunding and power failures have affected some collections."
		]
	},
	{
		...readingBase,
		id: "rop-1",
		type: "rop",
		skillsScored: ["reading"],
		title: "Re-order Paragraphs",
		instruction: "The text boxes in the left panel have been placed in a random order. Restore the original order by moving the text boxes.",
		paragraphs: [
			{
				id: "a",
				text: "Paper was not invented for books. Early Chinese sheets were used for wrapping, clothing, and official records long before they became a literary medium."
			},
			{
				id: "b",
				text: "Once the technique moved along trade routes into the Islamic world, mills appeared near cities that already had a demand for contracts and correspondence."
			},
			{
				id: "c",
				text: "That commercial demand, rather than a sudden love of poetry, is what made paper cheaper than parchment and ready for later European printing."
			},
			{
				id: "d",
				text: "Printers in the fifteenth century therefore inherited a material that was already ordinary, which is why movable type could spread so quickly once it arrived."
			}
		],
		order: [
			"a",
			"b",
			"c",
			"d"
		]
	},
	{
		...readingBase,
		id: "rop-2",
		type: "rop",
		skillsScored: ["reading"],
		title: "Re-order Paragraphs",
		instruction: "The text boxes in the left panel have been placed in a random order. Restore the original order by moving the text boxes.",
		paragraphs: [
			{
				id: "a",
				text: "Antibiotic resistance is not a future risk; it is a present clinical fact in hospitals worldwide."
			},
			{
				id: "b",
				text: "Each unnecessary prescription applies selection pressure, allowing resistant strains to outcompete the bacteria the drug was meant to kill."
			},
			{
				id: "c",
				text: "Stewardship programmes therefore try to delay that pressure by matching the drug, the dose, and the duration to a confirmed infection."
			},
			{
				id: "d",
				text: "Without those controls, new drugs will have shorter useful lives, and routine surgery will become more dangerous again."
			}
		],
		order: [
			"a",
			"b",
			"c",
			"d"
		]
	},
	{
		...readingBase,
		id: "rfib-1",
		type: "rfib",
		skillsScored: ["reading"],
		title: "Reading: Fill in the Blanks",
		instruction: "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
		segments: [
			"Glaciers are not frozen statues. They ",
			" under their own weight, carrying rock that scratches the valley floor. When meltwater increases, the ice can ",
			" suddenly, which is why some outlets now reach the sea years earlier than models from the nineteen nineties ",
			". The missing piece is often the warm ocean water that undercuts the ice from ",
			"."
		],
		blanks: [
			{ answer: "flow" },
			{ answer: "thin" },
			{ answer: "predicted" },
			{ answer: "below" }
		],
		wordBank: [
			"flow",
			"thin",
			"predicted",
			"below",
			"evaporate",
			"above",
			"guessed",
			"float"
		]
	},
	{
		...readingBase,
		id: "rfib-2",
		type: "rfib",
		skillsScored: ["reading"],
		title: "Reading: Fill in the Blanks",
		instruction: "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
		segments: [
			"A good abstract is not a teaser. It should ",
			" the question, the method, the main result, and the implication, so a reader can ",
			" whether the paper is worth an hour. Vague claims that the findings are ",
			" without numbers waste that decision. Journals that enforce structured abstracts tend to get fewer ",
			" submissions of this kind."
		],
		blanks: [
			{ answer: "state" },
			{ answer: "decide" },
			{ answer: "significant" },
			{ answer: "speculative" }
		],
		wordBank: [
			"state",
			"decide",
			"significant",
			"speculative",
			"hide",
			"decorate",
			"random",
			"silent"
		]
	},
	{
		...readingBase,
		id: "rfib-3",
		type: "rfib",
		skillsScored: ["reading"],
		title: "Reading: Fill in the Blanks",
		instruction: "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
		segments: [
			"Public museums argue they hold objects in trust, not as private trophies. That claim is tested when communities of origin ",
			" items taken during colonial campaigns. Some institutions now ",
			" long-term loans or full returns, while others insist that a global collection ",
			" more visitors than a local one would. The legal position varies by country, but the ethical pressure is ",
			"."
		],
		blanks: [
			{ answer: "request" },
			{ answer: "negotiate" },
			{ answer: "serves" },
			{ answer: "rising" }
		],
		wordBank: [
			"request",
			"negotiate",
			"serves",
			"rising",
			"ignore",
			"falling",
			"hides",
			"borrow"
		]
	},
	{
		...readingBase,
		id: "rmcsa-1",
		type: "rmcsa",
		skillsScored: ["reading"],
		title: "Multiple Choice, Single Answer",
		instruction: "Read the text and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
		passage: "The first public electric streetlights were not installed because households demanded them. City governments wanted safer night streets and a visible symbol of modernity. Private gas companies fought the change, and for a decade the two systems overlapped, with electric arcs on main avenues and gas still flickering in side streets. What settled the contest was not a single invention but cheaper generation and a shift in municipal contracts.",
		prompt: "What is the main point of the paragraph?",
		multiple: false,
		options: [
			"Households forced cities to abandon gas lighting.",
			"Gas companies invented the electric arc as a defensive product.",
			"Electric street lighting spread mainly through municipal goals, cost, and contracts rather than home demand.",
			"Side streets received electric light before main avenues."
		],
		answers: ["Electric street lighting spread mainly through municipal goals, cost, and contracts rather than home demand."]
	},
	{
		...readingBase,
		id: "rmcsa-2",
		type: "rmcsa",
		skillsScored: ["reading"],
		title: "Multiple Choice, Single Answer",
		instruction: "Read the text and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
		passage: "Translation software has become fluent enough that a traveller can order food without a phrasebook. It is still a poor substitute for a human translator in a courtroom or a hospital, where a missed negation can change a life. The useful division of labour is therefore boring: machines for gist and travel, people for high-stakes meaning, with the machine as a draft that a professional then checks.",
		prompt: "Which statement best matches the writer's view?",
		multiple: false,
		options: [
			"Machine translation should replace court interpreters immediately.",
			"Phrasebooks remain more accurate than software for travellers.",
			"Software is adequate for everyday gist but not for high-stakes legal or medical meaning.",
			"Human translators should avoid using machine drafts."
		],
		answers: ["Software is adequate for everyday gist but not for high-stakes legal or medical meaning."]
	}
];
var speak = {
	prepSeconds: 0,
	recordSeconds: 0,
	responseSeconds: 0
};
var SPEAKING_BANK = [
	{
		...speak,
		id: "intro-1",
		type: "intro",
		skill: "speaking",
		skillsScored: [],
		title: "Personal Introduction",
		instruction: "Read the prompt below. In 25 seconds, you must reply. You have 30 seconds to record your response. This item is not scored.",
		prepSeconds: 25,
		recordSeconds: 30,
		prompt: "Please introduce yourself. For example, you could talk about your interests, your plans for studying, why you want to study abroad, or why you need to take the test."
	},
	{
		...speak,
		id: "ra-1",
		type: "ra",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		title: "Read Aloud",
		instruction: "Look at the text below. In 35 seconds, you must read this text aloud as naturally and clearly as possible. You have 35 seconds to read aloud.",
		prepSeconds: 35,
		recordSeconds: 35,
		text: "Urban planners increasingly treat public libraries as civic infrastructure rather than optional amenities. When a branch is placed near transit, housing, and schools, borrowing rates rise and digital access gaps narrow. The building itself becomes a quiet third place for people who cannot work from home."
	},
	{
		...speak,
		id: "ra-2",
		type: "ra",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		title: "Read Aloud",
		instruction: "Look at the text below. In 40 seconds, you must read this text aloud as naturally and clearly as possible. You have 40 seconds to read aloud.",
		prepSeconds: 40,
		recordSeconds: 40,
		text: "Coral reefs occupy less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. Rising sea temperatures trigger bleaching events in which corals expel the algae that feed them. Recovery is possible if heat stress is brief, but repeated spikes leave reefs structurally weaker and less diverse."
	},
	{
		...speak,
		id: "ra-3",
		type: "ra",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		title: "Read Aloud",
		instruction: "Look at the text below. In 35 seconds, you must read this text aloud as naturally and clearly as possible. You have 35 seconds to read aloud.",
		prepSeconds: 35,
		recordSeconds: 35,
		text: "The peer-review process is designed to catch errors before publication, but it is not infallible. Reviewers work unpaid and under time pressure, and they rarely reproduce the original analysis. Journals now encourage data sharing so that later readers can test whether the reported findings hold."
	},
	{
		...speak,
		id: "ra-4",
		type: "ra",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		title: "Read Aloud",
		instruction: "Look at the text below. In 30 seconds, you must read this text aloud as naturally and clearly as possible. You have 30 seconds to read aloud.",
		prepSeconds: 30,
		recordSeconds: 30,
		text: "Sleep is not a passive shutdown of the brain. During deep sleep, the brain clears metabolic waste, consolidates memory, and recalibrates emotional responses. Chronic restriction therefore affects judgement as well as mood."
	},
	{
		...speak,
		id: "rs-1",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "The seminar on research methods has been moved to Thursday afternoon.",
		audioText: "The seminar on research methods has been moved to Thursday afternoon.",
		audioVoice: "orion"
	},
	{
		...speak,
		id: "rs-2",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "Please submit the draft of your literature review before the mid-semester break.",
		audioText: "Please submit the draft of your literature review before the mid-semester break.",
		audioVoice: "eve"
	},
	{
		...speak,
		id: "rs-3",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "Students are expected to cite primary sources rather than relying on lecture notes.",
		audioText: "Students are expected to cite primary sources rather than relying on lecture notes.",
		audioVoice: "luna"
	},
	{
		...speak,
		id: "rs-4",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "The laboratory will remain closed until the ventilation system has been inspected.",
		audioText: "The laboratory will remain closed until the ventilation system has been inspected.",
		audioVoice: "orion"
	},
	{
		...speak,
		id: "rs-5",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "Economic growth alone does not guarantee a reduction in income inequality.",
		audioText: "Economic growth alone does not guarantee a reduction in income inequality.",
		audioVoice: "eve"
	},
	{
		...speak,
		id: "rs-6",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "You should back up your files before upgrading the operating system.",
		audioText: "You should back up your files before upgrading the operating system.",
		audioVoice: "luna"
	},
	{
		...speak,
		id: "rs-7",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "The museum's new wing opens to the public at the end of this month.",
		audioText: "The museum's new wing opens to the public at the end of this month.",
		audioVoice: "orion"
	},
	{
		...speak,
		id: "rs-8",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "Attendance at tutorials is compulsory for all first-year engineering students.",
		audioText: "Attendance at tutorials is compulsory for all first-year engineering students.",
		audioVoice: "eve"
	},
	{
		...speak,
		id: "di-1",
		type: "di",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Describe Image",
		instruction: "Look at the graph below. In 25 seconds, please speak into the microphone and describe in detail what the graph is showing. You will have 40 seconds to give your response.",
		prepSeconds: 25,
		recordSeconds: 40,
		chart: {
			kind: "bar",
			title: "International student enrolments (thousands)",
			xLabel: "Year",
			yLabel: "Students (000s)",
			categories: [
				"2019",
				"2020",
				"2021",
				"2022",
				"2023"
			],
			series: [
				{
					name: "Australia",
					values: [
						95,
						68,
						72,
						88,
						104
					]
				},
				{
					name: "Canada",
					values: [
						64,
						51,
						58,
						70,
						81
					]
				},
				{
					name: "UK",
					values: [
						52,
						44,
						49,
						61,
						73
					]
				}
			]
		},
		keyPoints: [
			"Compares Australia, Canada and the UK from 2019 to 2023",
			"All three dipped in 2020 then recovered",
			"Australia remained the highest throughout and reached 104,000 in 2023",
			"UK showed the steepest rise after 2021"
		]
	},
	{
		...speak,
		id: "di-2",
		type: "di",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Describe Image",
		instruction: "Look at the chart below. In 25 seconds, please speak into the microphone and describe in detail what the chart is showing. You will have 40 seconds to give your response.",
		prepSeconds: 25,
		recordSeconds: 40,
		chart: {
			kind: "line",
			title: "Average monthly temperature in two coastal cities",
			xLabel: "Month",
			yLabel: "°C",
			categories: [
				"Jan",
				"Mar",
				"May",
				"Jul",
				"Sep",
				"Nov"
			],
			series: [{
				name: "Lisbon",
				values: [
					12,
					14,
					18,
					23,
					21,
					15
				]
			}, {
				name: "Melbourne",
				values: [
					21,
					19,
					14,
					10,
					13,
					17
				]
			}]
		},
		keyPoints: [
			"Lisbon is coolest in January and warmest in July",
			"Melbourne is inverse: warmest in January, coolest in July",
			"The two lines cross around March and November",
			"Seasonal contrast is larger in Melbourne"
		]
	},
	{
		...speak,
		id: "di-3",
		type: "di",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Describe Image",
		instruction: "Look at the chart below. In 25 seconds, please speak into the microphone and describe in detail what the chart is showing. You will have 40 seconds to give your response.",
		prepSeconds: 25,
		recordSeconds: 40,
		chart: {
			kind: "pie",
			title: "Household electricity use by purpose",
			slices: [
				{
					name: "Heating & cooling",
					value: 38
				},
				{
					name: "Water heating",
					value: 22
				},
				{
					name: "Appliances",
					value: 18
				},
				{
					name: "Lighting",
					value: 12
				},
				{
					name: "Other",
					value: 10
				}
			]
		},
		keyPoints: [
			"Heating and cooling is the largest share at 38 percent",
			"Water heating is second at 22 percent",
			"Lighting is only 12 percent",
			"Together climate control and water heating exceed 60 percent"
		]
	},
	{
		...speak,
		id: "di-4",
		type: "di",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Describe Image",
		instruction: "Look at the diagram below. In 25 seconds, please speak into the microphone and describe in detail what the diagram is showing. You will have 40 seconds to give your response.",
		prepSeconds: 25,
		recordSeconds: 40,
		chart: {
			kind: "process",
			title: "How a municipal recycling plant sorts waste",
			steps: [
				"Collection",
				"Tipping & bag split",
				"Magnetic metals",
				"Optical plastics",
				"Baling",
				"Resale to mills"
			]
		},
		keyPoints: [
			"Linear process from collection to resale",
			"Bag splitting happens before sorting",
			"Metals are pulled magnetically, plastics optically",
			"Material is baled then sold to mills"
		]
	},
	{
		...speak,
		id: "rtl-1",
		type: "rtl",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Re-tell Lecture",
		instruction: "You will hear a lecture. After listening to the lecture, in 10 seconds, please speak into the microphone and retell what you have just heard from the lecture in your own words. You will have 40 seconds to give your response.",
		prepSeconds: 10,
		recordSeconds: 40,
		lectureTitle: "The invention of mechanical timekeeping",
		audioVoice: "orion",
		audioText: "Before the fourteenth century, most European towns kept time with bells and sundials. That was good enough for prayer hours, but it was useless on a cloudy day, and it could not divide an hour into reliable minutes. The first mechanical clocks, installed in church towers, used a verge and foliot escapement — a swinging bar that let a gear jump forward in even ticks. They were wildly inaccurate by modern standards, losing perhaps fifteen minutes a day, yet they changed how work was organised. Merchants could agree to meet at a numbered hour rather than at dawn. Universities scheduled lectures. The idea that time was a resource you could waste is, in a sense, a side-effect of those noisy iron machines. Later, the pendulum, described by Huygens in the sixteen fifties, cut the error to seconds, and navigation at sea became possible. So when we talk about the clock as a tool of science, we should remember it began as a civic instrument, hung high so a whole town could hear it.",
		keyPoints: [
			"Early timekeeping used bells and sundials",
			"Mechanical tower clocks used a verge and foliot escapement",
			"They were inaccurate but allowed numbered hours for work and lectures",
			"Huygens' pendulum later made clocks precise enough for navigation",
			"Clocks began as civic instruments, not laboratory tools"
		]
	},
	{
		...speak,
		id: "rtl-2",
		type: "rtl",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Re-tell Lecture",
		instruction: "You will hear a lecture. After listening to the lecture, in 10 seconds, please speak into the microphone and retell what you have just heard from the lecture in your own words. You will have 40 seconds to give your response.",
		prepSeconds: 10,
		recordSeconds: 40,
		lectureTitle: "Why cities keep urban trees",
		audioVoice: "eve",
		audioText: "City trees are often sold to the public as decoration, but the research case is really about physics and public health. A mature canopy intercepts rainfall, so less water hits sealed ground at once, which cuts flash flooding. Leaves also cool the air by evapotranspiration — they sweat, in effect — and shade drops surface temperatures on asphalt by ten degrees or more. That matters because heat islands raise night-time temperatures and hospital admissions. There is a catch. The wrong species under power lines, or trees planted in tiny pits with compacted soil, die young and become a maintenance cost. The cities that get this right treat the soil volume as infrastructure, the same way they treat pipes. They pick species for drought and for the insects that actually live there, not for a catalogue photograph. So an urban forest is not a beautification budget. It is a slow piece of stormwater and cooling kit, and it only works if you plant for forty years, not for a ribbon-cutting.",
		keyPoints: [
			"Urban trees reduce flooding by intercepting rain",
			"Shade and evapotranspiration cool streets and cut heat-island harm",
			"Poor pits and wrong species make trees a cost",
			"Soil volume should be treated as infrastructure",
			"Planting must be planned over decades"
		]
	},
	{
		...speak,
		id: "asq-1",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "What do we call a doctor who performs operations?",
		audioVoice: "luna",
		answers: ["surgeon", "a surgeon"]
	},
	{
		...speak,
		id: "asq-2",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "How many days are there in a leap year?",
		audioVoice: "orion",
		answers: [
			"366",
			"three hundred and sixty six",
			"three hundred sixty-six"
		]
	},
	{
		...speak,
		id: "asq-3",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "What is the opposite of artificial?",
		audioVoice: "eve",
		answers: [
			"natural",
			"genuine",
			"real"
		]
	},
	{
		...speak,
		id: "asq-4",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "In which season do leaves typically fall from deciduous trees?",
		audioVoice: "luna",
		answers: ["autumn", "fall"]
	},
	{
		...speak,
		id: "asq-5",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "What do you call the person in charge of a university department?",
		audioVoice: "orion",
		answers: [
			"head of department",
			"dean",
			"chair",
			"head",
			"department head"
		]
	},
	{
		...speak,
		id: "asq-6",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "Which organ pumps blood around the body?",
		audioVoice: "eve",
		answers: ["heart", "the heart"]
	},
	{
		...speak,
		id: "sgd-1",
		type: "sgd",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Summarize Group Discussion",
		instruction: "You will hear a discussion between three people. After listening, you will have 10 seconds to prepare and 2 minutes to summarize the discussion in your own words. Include the views of all speakers.",
		prepSeconds: 10,
		recordSeconds: 120,
		topic: "Should first-year university courses be graded pass or fail?",
		audioTurns: [
			{
				speaker: "Maya",
				voice: "eve",
				text: "I think a pass-fail first year would actually help. A lot of students arrive from very different school systems, and the first semester is really about learning how to write, how to use the library, how to live away from home. If every assignment is a high-stakes percentage, they freeze and they never take a difficult elective."
			},
			{
				speaker: "James",
				voice: "orion",
				text: "I see the stress point, Maya, but employers and graduate schools still read transcripts. If we hide the distinction between a student who barely scraped a pass and one who mastered the material, we just push the sorting into second year, and that year becomes brutal. Also, some students are motivated by grades. Take that away and attendance in large lectures collapses."
			},
			{
				speaker: "Priya",
				voice: "luna",
				text: "Could we split the difference? Keep letter grades for the core methods courses — statistics, academic writing — because those skills compound, but make the exploratory electives pass-fail. That way you still have a signal for later study, and you protect the curiosity Maya is talking about. We would need to tell students clearly which courses count toward honours entry."
			},
			{
				speaker: "Maya",
				voice: "eve",
				text: "I could live with that hybrid, as long as the pass-fail courses are not treated as second-class. If advisors quietly tell people to avoid them, the whole idea dies."
			},
			{
				speaker: "James",
				voice: "orion",
				text: "Fine — but then we should review it after two cohorts, with data on dropout and on who actually gets into competitive majors. I do not want a policy that sounds kind and then traps students who needed an early warning."
			}
		],
		keyPoints: [
			"Maya: pass-fail reduces freeze and lets students take hard electives while they adapt",
			"James: transcripts need distinction; grades motivate; sorting would just move to year two",
			"Priya: hybrid — grade core methods, pass-fail exploratory electives, with clear honours rules",
			"Maya accepts hybrid if pass-fail courses are not stigmatised",
			"James wants a two-cohort review of dropout and major entry"
		]
	},
	{
		...speak,
		id: "sgd-2",
		type: "sgd",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Summarize Group Discussion",
		instruction: "You will hear a discussion between three people. After listening, you will have 10 seconds to prepare and 2 minutes to summarize the discussion in your own words. Include the views of all speakers.",
		prepSeconds: 10,
		recordSeconds: 120,
		topic: "Remote work after internships in engineering firms",
		audioTurns: [
			{
				speaker: "Owen",
				voice: "orion",
				text: "Our interns learned almost nothing last summer when they were fully remote. Engineering judgement is picked up by overhearing a senior argue with a drawing, not from a scheduled Zoom. I want at least three days on site for anyone in their first two years."
			},
			{
				speaker: "Lina",
				voice: "eve",
				text: "That will shrink the talent pool. We have excellent graduates who cannot move to the city because of rent or caring duties. If we force office days, we will hire the people who already live nearby, which is not the same as hiring the best. Pairing and recorded design reviews can replace a lot of that corridor learning."
			},
			{
				speaker: "Chen",
				voice: "luna",
				text: "I would make the first internship fully on site, paid with a housing stipend if needed, and then allow a hybrid contract once someone has a mentor who will actually pick up the phone. The stipend is cheaper than a bad hire. Owen is right about the first months; Lina is right about who we lock out later."
			},
			{
				speaker: "Owen",
				voice: "orion",
				text: "A stipend helps, but only if mentors are trained. Right now we dump juniors on the busiest engineers."
			},
			{
				speaker: "Lina",
				voice: "eve",
				text: "Then that is a management problem, not a location problem. Fix the mentoring roster and I will stop fighting the on-site first internship."
			}
		],
		keyPoints: [
			"Owen: remote internships failed; first two years need three office days for tacit learning",
			"Lina: mandatory office days exclude talent who cannot relocate; pairing can substitute",
			"Chen: on-site first internship with housing stipend, then hybrid with a real mentor",
			"Owen: stipend only works if mentors are trained",
			"Lina: agrees if mentoring is fixed — the issue is management, not location"
		]
	},
	{
		...speak,
		id: "rts-1",
		type: "rts",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Respond to a Situation",
		instruction: "Listen to and read a description of a situation. Then give a spoken response saying what you would say. You have 10 seconds to prepare and 40 seconds to respond.",
		prepSeconds: 10,
		recordSeconds: 40,
		situation: "You are a student in a group project. One teammate has not completed their section, and the assignment is due tomorrow. The rest of the group wants you to speak to that teammate. What would you say?",
		audioText: "You are a student in a group project. One teammate has not completed their section, and the assignment is due tomorrow. The rest of the group wants you to speak to that teammate. What would you say?",
		audioVoice: "luna",
		keyPoints: [
			"Acknowledge the person and stay calm, not accusatory",
			"State the deadline and what is still missing",
			"Offer a concrete way to finish tonight or split the remaining work",
			"Explain the impact on the group grade",
			"Propose a check-in time"
		],
		modelAnswer: "Hi, I wanted to talk about the project because it is due tomorrow and we still do not have your section. I know things may have been busy, but the rest of us cannot submit without it. Could you send a draft tonight, even if it is rough? If you are stuck, tell me which part is blocking you and I can help for an hour. We should check in at eight so we still have time to combine the files."
	},
	{
		...speak,
		id: "rts-2",
		type: "rts",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Respond to a Situation",
		instruction: "Listen to and read a description of a situation. Then give a spoken response saying what you would say. You have 10 seconds to prepare and 40 seconds to respond.",
		prepSeconds: 10,
		recordSeconds: 40,
		situation: "You booked a quiet room in the university library for a two-hour study session. When you arrive, another student is already using it and says they booked it too. You have an online exam in forty minutes. What would you say?",
		audioText: "You booked a quiet room in the university library for a two-hour study session. When you arrive, another student is already using it and says they booked it too. You have an online exam in forty minutes. What would you say?",
		audioVoice: "orion",
		keyPoints: [
			"Be polite and show the booking confirmation",
			"Explain the exam time pressure without blaming",
			"Suggest checking with library staff",
			"Offer a short compromise if needed",
			"Stay solution-focused"
		],
		modelAnswer: "Sorry to interrupt — I have this room booked from now, and I can show the confirmation on my phone. I have an online exam in forty minutes so I really need a quiet space. If your booking is also showing, shall we ask the desk to check the system? I am happy to wait two minutes for staff, but I cannot move to the open floor because of the exam."
	},
	{
		...speak,
		id: "rts-3",
		type: "rts",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Respond to a Situation",
		instruction: "Listen to and read a description of a situation. Then give a spoken response saying what you would say. You have 10 seconds to prepare and 40 seconds to respond.",
		prepSeconds: 10,
		recordSeconds: 40,
		situation: "You work part-time in a café. A regular customer is upset because their usual order is unavailable and they have a meeting in ten minutes. Your supervisor is on a break. What would you say?",
		audioText: "You work part-time in a café. A regular customer is upset because their usual order is unavailable and they have a meeting in ten minutes. Your supervisor is on a break. What would you say?",
		audioVoice: "eve",
		keyPoints: [
			"Apologise and acknowledge the time pressure",
			"Explain the item is unavailable without over-explaining",
			"Offer the closest alternative and a discount or loyalty make-good",
			"Prepare the drink quickly",
			"Invite them to leave feedback for the supervisor"
		],
		modelAnswer: "I am sorry about that — I know that is your usual order and you are in a rush. We are out of it this morning. I can make the closest alternative right now, and I will take this one off your loyalty card so you are not paying extra for the change. It will be less than two minutes. I will also leave a note for my supervisor so we restock before tomorrow."
	}
];
var WRITING_BANK = [
	{
		id: "swt-1",
		type: "swt",
		skill: "writing",
		skillsScored: ["writing", "reading"],
		title: "Summarize Written Text",
		instruction: "Read the passage below and summarize it using one sentence. Type your response in the box at the bottom of the screen. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points in the passage.",
		prepSeconds: 0,
		recordSeconds: 0,
		responseSeconds: 600,
		minWords: 5,
		maxWords: 75,
		passage: "For most of the twentieth century, city transport planning treated the private car as the default. Roads were widened, parking was required in new buildings, and walking was framed as a residual activity for people who had failed to drive. That model is now colliding with two facts. First, vehicle kilometres in dense centres do not scale: extra lanes induce extra trips, so congestion returns. Second, public-health research has linked long commutes and low incidental exercise to higher rates of cardiovascular disease. A growing number of municipalities have therefore flipped the hierarchy. They reallocate kerb space to buses and bicycles, cut minimum parking rules, and measure success by access — how many jobs a resident can reach in thirty minutes — rather than by traffic speed. Critics argue that this punishes tradespeople and suburban families who still need vans and school runs. The more careful programmes keep freight windows and targeted parking, but they no longer design the whole street around the peak-hour car. The shift is less a war on drivers than a recognition that street space is finite and that health costs were never on the old balance sheet.",
		keyPoints: [
			"Car-first planning induced congestion and ignored health costs",
			"Cities now prioritise access over speed and reallocate space to buses and bikes",
			"Good programmes still accommodate freight and some parking rather than banning cars outright"
		],
		modelAnswer: "Twentieth-century car-centred planning produced induced congestion and hidden health costs, so many cities now reallocate finite street space toward buses, cycling and access to jobs while still providing targeted parking and freight access."
	},
	{
		id: "swt-2",
		type: "swt",
		skill: "writing",
		skillsScored: ["writing", "reading"],
		title: "Summarize Written Text",
		instruction: "Read the passage below and summarize it using one sentence. Type your response in the box at the bottom of the screen. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points in the passage.",
		prepSeconds: 0,
		recordSeconds: 0,
		responseSeconds: 600,
		minWords: 5,
		maxWords: 75,
		passage: "Open-access publishing was meant to remove the paywall between research and readers. In practice it has often shifted the fee from libraries to authors. Article processing charges can exceed several thousand dollars, which is trivial for a well-funded laboratory and prohibitive for a scholar in a low-income university. Some journals offer waivers, but the process is uneven and can feel like asking for charity. Meanwhile, subscription journals still exist, so libraries pay to read even as authors pay to appear. A second problem is quality control: when revenue depends on the volume of accepted papers, the incentive to reject weak work weakens, and a market of low-scrutiny outlets has grown. Supporters counter that preprints and open peer review can police quality without restoring paywalls, and that research funded by the public should not sit behind a login. The unresolved design question is who should pay, and at what point in the lifecycle of a paper, so that access is wide without quietly excluding the authors who most need to be heard.",
		keyPoints: [
			"Open access often moves costs from readers to authors via APCs",
			"This disadvantages researchers without grants",
			"Volume-based revenue can weaken quality control",
			"The core problem is who pays without excluding authors or readers"
		],
		modelAnswer: "Open-access publishing has widened readership but often replaced library subscriptions with author fees that exclude poorly funded scholars and can weaken quality control, leaving unresolved the question of who should pay for dissemination."
	},
	{
		id: "essay-1",
		type: "essay",
		skill: "writing",
		skillsScored: ["writing"],
		title: "Write Essay",
		instruction: "You will have 20 minutes to plan, write and revise an essay about the topic below. Your response will be judged on how well you develop a position, organize your ideas, present supporting details, and control the elements of standard written English. You should write 200–300 words.",
		prepSeconds: 0,
		recordSeconds: 0,
		responseSeconds: 1200,
		minWords: 200,
		maxWords: 300,
		prompt: "Some people believe universities should focus on preparing students for employment. Others argue that the main purpose of higher education is to develop critical thinking and a broad intellectual foundation. Discuss both views and give your own opinion.",
		keyPoints: [
			"Employment view: fees, skills shortages, accountability",
			"Intellectual view: adaptability, citizenship, knowledge that outlasts a job",
			"A balanced position can combine both without reducing degrees to training"
		],
		modelAnswer: "Universities are under pressure to show that degrees lead to jobs, yet their longer value is the ability to think. An essay should treat both claims and take a clear position, with 200 to 300 words, a short introduction, two body paragraphs and a conclusion."
	},
	{
		id: "essay-2",
		type: "essay",
		skill: "writing",
		skillsScored: ["writing"],
		title: "Write Essay",
		instruction: "You will have 20 minutes to plan, write and revise an essay about the topic below. Your response will be judged on how well you develop a position, organize your ideas, present supporting details, and control the elements of standard written English. You should write 200–300 words.",
		prepSeconds: 0,
		recordSeconds: 0,
		responseSeconds: 1200,
		minWords: 200,
		maxWords: 300,
		prompt: "Governments should spend more money on public transport than on roads for private cars. To what extent do you agree or disagree?",
		keyPoints: [
			"Public transport: congestion, emissions, equity for non-drivers",
			"Roads: freight, regional access, political resistance",
			"Agree largely, with targeted road maintenance rather than expansion"
		]
	}
];
var ALL_QUESTIONS = [
	...SPEAKING_BANK,
	...WRITING_BANK,
	...READING_BANK,
	...LISTENING_BANK
];
var QUESTION_BY_ID = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));
function questionsOfType(type) {
	return ALL_QUESTIONS.filter((q) => q.type === type);
}
function nextInType(qid) {
	const current = QUESTION_BY_ID[qid];
	if (!current) return void 0;
	const list = questionsOfType(current.type);
	return list[list.findIndex((q) => q.id === qid) + 1];
}
function buildMockQueue() {
	const used = /* @__PURE__ */ new Set();
	const queue = [];
	for (const step of MOCK_SEQUENCE) {
		const pool = questionsOfType(step.type);
		let n = 0;
		for (const q of pool) {
			if (n >= step.count) break;
			if (used.has(q.id)) continue;
			queue.push(q);
			used.add(q.id);
			n += 1;
		}
	}
	return queue;
}
var usePteStore = create()(persist((set) => ({
	attempts: [],
	mocks: [],
	logAttempt: (a) => set((s) => ({ attempts: [a, ...s.attempts].slice(0, 400) })),
	logMock: (m) => set((s) => ({ mocks: [m, ...s.mocks].slice(0, 40) })),
	clear: () => set({
		attempts: [],
		mocks: []
	})
}), { name: "meridian-pte-v1" }));
function attemptsForType(attempts, type) {
	return attempts.filter((a) => a.type === type && a.mode === "practice");
}
function attemptsForQuestion(attempts, qid) {
	return attempts.filter((a) => a.qid === qid);
}
function averageForSkill(attempts, skill) {
	const xs = attempts.filter((a) => a.skills[skill] != null).map((a) => a.skills[skill]);
	if (!xs.length) return 0;
	return Math.round(xs.reduce((s, n) => s + n, 0) / xs.length);
}
var SKILL_ICONS = {
	speaking: Mic,
	writing: PenLine,
	reading: BookOpen,
	listening: Headphones
};
function SiteHeader() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [megaOpen, setMegaOpen] = (0, import_react.useState)(false);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const attempts = usePteStore((s) => s.attempts);
	const navigate = useNavigate();
	const searchResults = searchQuery.trim() ? ALL_QUESTIONS.filter((q, idx) => {
		const query = searchQuery.toLowerCase().trim();
		return q.id.toLowerCase().includes(query) || q.type.toLowerCase().includes(query) || q.title.toLowerCase().includes(query) || `#${idx + 1}`.includes(query);
	}).slice(0, 6) : [];
	const handleSelectSearch = (qid) => {
		setSearchOpen(false);
		setSearchQuery("");
		navigate({
			to: "/play/$qid",
			params: { qid }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-gradient-to-r from-[#00B074] via-[#009B66] to-[#008053] px-3 py-1.5 text-center text-xs font-medium text-white shadow-xs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl items-center justify-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-3 text-amber-300 fill-amber-300" }), " New August 2026"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SGD & RTS questions added with instant 90-score AI evaluation!" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/practice/$skill/$type",
						params: {
							skill: "speaking",
							type: "sgd"
						},
						className: "hidden underline hover:text-amber-200 sm:inline",
						children: "Practice Now →"
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLockup, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden items-center rounded-full border border-[#00B074]/30 bg-[#E6F7F1] px-2.5 py-1 text-xs font-semibold text-[#00B074] md:flex",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PTE Academic" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "hidden items-center gap-1 text-sm font-medium text-slate-600 lg:flex",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]",
								activeProps: { className: "text-[#00B074] font-semibold" },
								children: "Home"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								onMouseEnter: () => setMegaOpen(true),
								onMouseLeave: () => setMegaOpen(false),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: cn("inline-flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]", megaOpen && "text-[#00B074] font-semibold bg-slate-50"),
									onClick: () => setMegaOpen((v) => !v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice Center" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-3.5" })]
								}), megaOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PracticeMega, { onPick: () => setMegaOpen(false) }) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/mock",
								className: "flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]",
								activeProps: { className: "text-[#00B074] font-semibold" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-3.5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mock Test" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/practice/$skill/$type",
								params: {
									skill: "speaking",
									type: "ra"
								},
								className: "flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3.5 text-orange-500 fill-orange-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Weekly Prediction" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/scores",
								className: "flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-slate-50 hover:text-[#00B074]",
								activeProps: { className: "text-[#00B074] font-semibold" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-[#00B074]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "My Study & Score" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSearchOpen(true),
								className: "flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:border-[#00B074] hover:bg-white hover:text-slate-700",
								title: "Search question by ID or keyword",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-3.5 text-slate-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Search Q# (e.g. RA-1)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sm:hidden",
										children: "Search"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 sm:flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "size-3.5 text-[#00B074]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									Math.min(attempts.length, 20),
									"/20 ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400 font-normal",
										children: "Done"
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-2.5 py-1 text-xs font-bold text-white shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3.5 fill-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "VIP Pro"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								className: "hidden md:inline-flex",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/practice/$skill/$type",
									params: {
										skill: "speaking",
										type: "ra"
									},
									children: "Practice Now"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-10 place-items-center rounded-md text-slate-700 hover:bg-slate-100 lg:hidden",
								"aria-label": menuOpen ? "Close menu" : "Open menu",
								onClick: () => setMenuOpen((v) => !v),
								children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
							})
						]
					})
				]
			}), menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-[85vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-slate-100 pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "size-8 rounded-full bg-[#00B074] text-white flex items-center justify-center font-bold text-xs",
									children: "PTE"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-slate-800",
									children: "ApeUni Student"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-400",
									children: "Target Score: 79+"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "vip",
								children: "VIP Pro"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "rounded-md px-3 py-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-[#00B074]",
							onClick: () => setMenuOpen(false),
							children: "Home"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/mock",
							className: "flex items-center gap-2 rounded-md px-3 py-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-[#00B074]",
							onClick: () => setMenuOpen(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-4 text-amber-500" }), "Mock Tests"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/scores",
							className: "flex items-center gap-2 rounded-md px-3 py-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-[#00B074]",
							onClick: () => setMenuOpen(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 text-[#00B074]" }), "My Score Report"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 border-t border-slate-100 pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-3 text-xs font-bold uppercase tracking-wider text-slate-400",
								children: "Question Bank & Types"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 space-y-4",
								children: SKILLS.map((s) => {
									const Icon = SKILL_ICONS[s.id];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-slate-50 p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-sm font-bold text-[#00B074]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.name })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 grid grid-cols-2 gap-1",
											children: typesForSkill(s.id).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
												to: "/practice/$skill/$type",
												params: {
													skill: s.id,
													type: t.id
												},
												className: "rounded px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-[#00B074]",
												onClick: () => setMenuOpen(false),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-slate-800",
													children: t.shortName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "ml-1 text-slate-400",
													children: t.name
												})]
											}, t.id))
										})]
									}, s.id);
								})
							})]
						})
					]
				})
			}) : null]
		}),
		searchOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 p-4 pt-20 backdrop-blur-xs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-lg rounded-xl border border-slate-200 bg-white p-4 shadow-2xl animate-in fade-in zoom-in-95",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-[#00B074]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							autoFocus: true,
							type: "text",
							placeholder: "Search question code, e.g. RA, DI, WFD, or title...",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "w-full text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSearchOpen(false),
						className: "rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 max-h-72 overflow-y-auto",
					children: searchResults.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1",
						children: searchResults.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleSelectSearch(q.id),
							className: "flex w-full items-center justify-between rounded-lg p-2.5 text-left text-sm hover:bg-[#E6F7F1] group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-[#00B074]",
										children: q.id.toUpperCase()
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate font-medium text-slate-700 group-hover:text-slate-900",
										children: q.title
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 truncate text-xs text-slate-400",
									children: q.type.toUpperCase()
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-[#00B074] group-hover:underline",
								children: "Practice →"
							})]
						}, q.id))
					}) : searchQuery ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "py-6 text-center text-sm text-slate-500",
						children: [
							"No questions found matching “",
							searchQuery,
							"”"
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-slate-400 uppercase tracking-wider",
							children: "Popular High Frequency"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 flex flex-wrap gap-1.5",
							children: [
								"ra",
								"rs",
								"di",
								"swt",
								"essay",
								"rwfib",
								"sst",
								"wfd"
							].map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSearchOpen(false);
									navigate({
										to: "/practice/$skill/$type",
										params: {
											skill: code === "ra" || code === "rs" || code === "di" ? "speaking" : code === "swt" || code === "essay" ? "writing" : code === "rwfib" ? "reading" : "listening",
											type: code
										}
									});
								},
								className: "rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-[#00B074] hover:text-white",
								children: ["#", code.toUpperCase()]
							}, code))
						})]
					})
				})]
			})
		}) : null
	] });
}
function PracticeMega({ onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute -left-20 top-full z-50 mt-1 w-[820px] rounded-xl border border-slate-200 bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-center justify-between border-b border-slate-100 pb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-7 items-center justify-center rounded-lg bg-[#E6F7F1] text-[#00B074]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-sm font-bold text-slate-800",
					children: "ApeUni PTE Question Bank"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "All 20 scored item types with Pearson AI precision scoring"
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/mock",
				onClick: onPick,
				className: "text-xs font-semibold text-[#00B074] hover:underline",
				children: "Full Scored Mock →"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
			children: SKILLS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillTypeList, {
				skill: s.id,
				title: s.name,
				onPick
			}, s.id))
		})]
	});
}
function SkillTypeList({ skill, title, onPick, activeType }) {
	const Icon = SKILL_ICONS[skill];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-2.5 flex items-center gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-[#00B074]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-bold text-slate-800",
			children: title
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-1",
		children: typesForSkill(skill).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/practice/$skill/$type",
			params: {
				skill,
				type: t.id
			},
			onClick: onPick,
			className: cn("group flex items-center justify-between gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-all hover:bg-[#E6F7F1] hover:text-[#00B074]", activeType === t.id && "bg-[#E6F7F1] font-bold text-[#00B074] shadow-xs"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-bold text-slate-700 group-hover:text-[#00B074]",
					children: t.shortName
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "line-clamp-1 text-[11px] text-slate-400 group-hover:text-slate-600",
					children: t.name
				})]
			}), typeHasAiScore(t) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "shrink-0 rounded bg-orange-50 px-1 py-0.5 text-[9px] font-bold text-orange-600",
				children: "AI"
			}) : null]
		}) }, t.id))
	})] });
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "mt-auto border-t border-slate-200 bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-1 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLockup, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-slate-500",
							children: "The #1 AI practice platform for PTE Academic & PTE Core test takers worldwide. 99.8% scoring precision."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-[#E6F7F1] px-2 py-1 text-[11px] font-bold text-[#00B074]",
								children: "August 2026 Ready"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-orange-50 px-2 py-1 text-[11px] font-bold text-orange-600",
								children: "100% Real Exam Bank"
							})]
						})
					]
				}), SKILLS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold uppercase tracking-wider text-slate-800",
						children: ["PTE ", s.name]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1.5 text-xs text-slate-500",
						children: typesForSkill(s.id).slice(0, 5).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/practice/$skill/$type",
							params: {
								skill: s.id,
								type: t.id
							},
							className: "hover:text-[#00B074]",
							children: [
								t.shortName,
								" · ",
								t.name
							]
						}) }, t.id))
					})]
				}, s.id))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" APEUni PTE AI Practice Platform. All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "hover:text-slate-600",
							children: "Privacy Policy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "hover:text-slate-600",
							children: "Terms of Service"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/scores",
							className: "hover:text-slate-600",
							children: "Score Diagnostics"
						})
					]
				})]
			})]
		})
	});
}
function AppShell({ children, footer = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex min-h-dvh flex-col bg-paper-2 text-fg"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			children,
			footer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}) : null
		]
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-ClAucyc6.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error.message || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-CH7IZq9m.css";
var APP_NAME = "Practice PTE with AI Scorings — Meridian";
var Route$7 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "PTE Academic 2026 practice — speaking, writing, reading and listening in the official August format, with instant auto-scoring."
			},
			{
				name: "theme-color",
				content: "#1FC8C9"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "min-h-dvh bg-paper font-sans text-fg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var $$splitComponentImporter$5 = () => import("./routes-DblN6Ajr.mjs");
var Route$6 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./mock-Cw85Ld2N.mjs");
var Route$5 = createFileRoute("/mock")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
function Progress({ value, className, barClassName }) {
	const v = Math.max(0, Math.min(100, value));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("h-1.5 w-full overflow-hidden rounded-full bg-paper-3", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full rounded-full bg-primary transition-[width] duration-250 ease-out", barClassName),
			style: { width: `${v}%` }
		})
	});
}
function to90(ratio) {
	return Math.round(clamp(10 + ratio * 80, 10, 90));
}
function trait(name, score, max, note) {
	return {
		name,
		score,
		max,
		note
	};
}
function skillMap(q, overall) {
	const out = {};
	for (const s of q.skillsScored) out[s] = overall;
	return out;
}
function compareWords(expected, given) {
	const exp = tokenize(expected);
	const got = tokenize(given);
	const expSet = new Set(exp);
	const highlights = [];
	let matched = 0;
	const used = /* @__PURE__ */ new Set();
	for (const w of got) {
		const idx = exp.findIndex((e, i) => e === w && !used.has(i));
		if (idx >= 0) {
			used.add(idx);
			matched += 1;
			highlights.push({
				word: w,
				status: "ok"
			});
		} else if (expSet.has(w)) {
			highlights.push({
				word: w,
				status: "ok"
			});
			matched += .5;
		} else highlights.push({
			word: w,
			status: "extra"
		});
	}
	for (const w of exp) if (![...highlights].some((h) => h.word === w && h.status === "ok")) highlights.push({
		word: w,
		status: "miss"
	});
	return {
		ratio: exp.length ? clamp(matched / exp.length, 0, 1) : 0,
		highlights,
		matched,
		total: exp.length
	};
}
function scoreObjective(q, answer) {
	switch (q.type) {
		case "asq": return scoreAsq(q, String(answer ?? ""));
		case "rwfib": return scoreDropdown(q, answer ?? []);
		case "rfib": return scoreDrag(q, answer ?? []);
		case "rmcma":
		case "rmcsa":
		case "lmcma":
		case "lmcsa":
		case "hcs":
		case "smw": return scoreMcq(q, answer ?? []);
		case "rop": return scoreReorder(q, answer ?? []);
		case "lfib": return scoreLfib(q, answer ?? []);
		case "hiw": return scoreHiw(q, answer ?? []);
		case "wfd": return scoreWfd(q, String(answer ?? ""));
		case "intro": return {
			overall: 0,
			traits: [trait("Scored", 0, 0, "Personal introduction is not scored.")],
			skills: {},
			feedback: "This recording is a microphone check. It does not affect your PTE score.",
			transcript: String(answer ?? "")
		};
		default: return null;
	}
}
function scoreAsq(q, given) {
	const g = tokenize(given).join(" ");
	const ok = q.answers.some((a) => {
		const t = tokenize(a).join(" ");
		return g === t || g.includes(t) || t.includes(g);
	});
	const overall = ok ? 90 : 10;
	return {
		overall,
		traits: [trait("Content", ok ? 1 : 0, 1, ok ? "Accepted answer." : "Not in the accepted set.")],
		skills: skillMap(q, overall),
		feedback: ok ? "Correct. Short-question items are right or wrong." : `Expected something like “${q.answers[0]}”.`,
		transcript: given,
		modelAnswer: q.answers[0],
		correctCount: ok ? 1 : 0,
		totalCount: 1
	};
}
function scoreDropdown(q, given) {
	let correct = 0;
	q.blanks.forEach((b, i) => {
		if ((given[i] ?? "").trim().toLowerCase() === b.answer.toLowerCase()) correct += 1;
	});
	const overall = to90(q.blanks.length ? correct / q.blanks.length : 0);
	return {
		overall,
		traits: [trait("Blanks", correct, q.blanks.length, "One point per correct dropdown.")],
		skills: skillMap(q, overall),
		feedback: correct === q.blanks.length ? "Every blank is correct." : `${correct} of ${q.blanks.length} blanks correct.`,
		correctCount: correct,
		totalCount: q.blanks.length
	};
}
function scoreDrag(q, given) {
	let correct = 0;
	q.blanks.forEach((b, i) => {
		if ((given[i] ?? "").trim().toLowerCase() === b.answer.toLowerCase()) correct += 1;
	});
	const overall = to90(q.blanks.length ? correct / q.blanks.length : 0);
	return {
		overall,
		traits: [trait("Blanks", correct, q.blanks.length, "One point per correctly placed word.")],
		skills: skillMap(q, overall),
		feedback: `${correct} of ${q.blanks.length} gaps correct.`,
		correctCount: correct,
		totalCount: q.blanks.length
	};
}
function scoreMcq(q, given) {
	const selected = new Set(given);
	const right = new Set(q.answers);
	let raw = 0;
	for (const s of selected) if (right.has(s)) raw += 1;
	else raw -= 1;
	raw = Math.max(0, raw);
	const total = q.answers.length;
	const ratio = q.multiple ? total ? raw / total : 0 : selected.has(q.answers[0] ?? "") ? 1 : 0;
	const overall = to90(q.multiple ? ratio : ratio);
	return {
		overall,
		traits: [trait("Content", q.multiple ? raw : ratio, q.multiple ? total : 1, q.multiple ? "Partial credit with negative marking for extra clicks." : "Single correct option.")],
		skills: skillMap(q, overall),
		feedback: q.multiple ? `Net ${raw} of ${total} after negative marking.` : ratio ? "Correct option selected." : "That was not the credited response.",
		correctCount: q.multiple ? raw : ratio,
		totalCount: q.multiple ? total : 1
	};
}
function scoreReorder(q, given) {
	const pairs = q.order.length - 1;
	let correct = 0;
	for (let i = 0; i < pairs; i++) {
		const a = given[i];
		const b = given[i + 1];
		const ia = q.order.indexOf(a ?? "");
		const ib = q.order.indexOf(b ?? "");
		if (ia >= 0 && ib === ia + 1) correct += 1;
	}
	const overall = to90(pairs ? correct / pairs : 0);
	return {
		overall,
		traits: [trait("Adjacent pairs", correct, pairs, "One point for each correctly neighbouring pair.")],
		skills: skillMap(q, overall),
		feedback: `${correct} of ${pairs} adjacent pairs in the original order.`,
		correctCount: correct,
		totalCount: pairs
	};
}
function scoreLfib(q, given) {
	let correct = 0;
	q.answers.forEach((a, i) => {
		if (tokenize(given[i] ?? "").join(" ") === tokenize(a).join(" ")) correct += 1;
	});
	const overall = to90(q.answers.length ? correct / q.answers.length : 0);
	return {
		overall,
		traits: [trait("Words", correct, q.answers.length, "Exact word, spelling counts.")],
		skills: skillMap(q, overall),
		feedback: `${correct} of ${q.answers.length} words correct.`,
		correctCount: correct,
		totalCount: q.answers.length
	};
}
function scoreHiw(q, clicked) {
	const selected = new Set(clicked);
	const incorrectIdx = q.words.map((w, i) => w.incorrect ? i : -1).filter((i) => i >= 0);
	let raw = 0;
	for (const i of selected) if (q.words[i]?.incorrect) raw += 1;
	else raw -= 1;
	raw = Math.max(0, raw);
	const total = incorrectIdx.length;
	const overall = to90(total ? raw / total : 0);
	return {
		overall,
		traits: [trait("Words", raw, total, "+1 for a true error, −1 for a clean word.")],
		skills: skillMap(q, overall),
		feedback: `Net ${raw} of ${total} incorrect words after penalties.`,
		correctCount: raw,
		totalCount: total
	};
}
function scoreWfd(q, given) {
	const { ratio, highlights, matched, total } = compareWords(q.sentence, given);
	const overall = to90(ratio);
	return {
		overall,
		traits: [trait("Words", Math.round(matched), total, "One point per correct word, spelling included.")],
		skills: skillMap(q, overall),
		feedback: ratio > .9 ? "Nearly exact dictation." : "Score is the share of source words you typed correctly.",
		transcript: given,
		highlights,
		modelAnswer: q.sentence,
		correctCount: Math.round(matched),
		totalCount: total
	};
}
function scoreSpeakingLocal(q, transcript) {
	const { ratio, highlights, matched, total } = compareWords(q.type === "ra" ? q.text : q.type === "rs" ? q.sentence : (q.keyPoints ?? []).join(" "), transcript);
	const fluency = clamp(wordCount(transcript) / 8, 0, 1);
	const overall = to90(q.type === "ra" || q.type === "rs" ? ratio * .7 + fluency * .3 : clamp(fluency * .4 + ratio * .6, 0, 1));
	return {
		overall,
		traits: [
			trait("Content", Math.round(ratio * 5), 5, "Word overlap with the source or key points."),
			trait("Oral fluency", Math.round(fluency * 5), 5, "Estimated from length of the transcript."),
			trait("Pronunciation", Math.round(ratio * 5), 5, "Estimated from how much of the source was recovered.")
		],
		skills: skillMap(q, overall),
		feedback: "Local estimate from your transcript. Enable AI scoring for content, fluency and appropriacy against the official 2026 traits.",
		transcript,
		highlights: q.type === "ra" || q.type === "rs" ? highlights : void 0,
		modelAnswer: q.modelAnswer,
		correctCount: Math.round(matched),
		totalCount: total,
		ai: false
	};
}
function scoreWritingLocal(q, text) {
	const words = wordCount(text);
	const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
	let form = 2;
	let formNote = "Form looks acceptable.";
	if (q.type === "swt") {
		if (sentences.length !== 1) {
			form = 0;
			formNote = "Summarize Written Text must be a single sentence.";
		} else if (words < 5 || words > 75) {
			form = 0;
			formNote = "Must be 5–75 words.";
		}
	}
	if (q.type === "essay" || q.type === "sst") {
		const min = q.type === "essay" ? 200 : 50;
		const max = q.type === "essay" ? 300 : 70;
		if (words < min * .6 || words > max * 1.25) {
			form = 0;
			formNote = `Target ${min}–${max} words (you wrote ${words}).`;
		} else if (words < min || words > max) {
			form = 1;
			formNote = `Slightly outside ${min}–${max} words (you wrote ${words}).`;
		}
	}
	const keyHits = (q.keyPoints ?? []).filter((k) => tokenize(k).some((w) => w.length > 4 && tokenize(text).includes(w))).length;
	const contentRatio = q.keyPoints?.length ?? 0 ? keyHits / (q.keyPoints?.length ?? 1) : clamp(words / 80, 0, 1);
	const overall = form === 0 ? 10 : to90(contentRatio * .7 + form / 2 * .3);
	return {
		overall,
		traits: [
			trait("Content", Math.round(contentRatio * 5), 5, "Keyword coverage of the source points."),
			trait("Form", form, 2, formNote),
			trait("Vocabulary", Math.round(clamp(words / 60, 0, 1) * 2), 2, "Length-based estimate.")
		],
		skills: skillMap(q, overall),
		feedback: formNote + " Submit for AI scoring to judge grammar, development and whether templates were used.",
		transcript: text,
		modelAnswer: q.modelAnswer,
		ai: false
	};
}
function aggregateSkills(attempts) {
	const buckets = {
		speaking: [],
		writing: [],
		reading: [],
		listening: []
	};
	for (const a of attempts) {
		if (a.type === "intro") continue;
		for (const [k, v] of Object.entries(a.skills)) if (typeof v === "number") buckets[k].push(v);
	}
	const avg = (xs) => xs.length ? Math.round(xs.reduce((s, n) => s + n, 0) / xs.length) : 0;
	return {
		speaking: avg(buckets.speaking),
		writing: avg(buckets.writing),
		reading: avg(buckets.reading),
		listening: avg(buckets.listening)
	};
}
function overallFromSkills(skills) {
	const vals = Object.values(skills).filter((n) => n > 0);
	if (!vals.length) return 0;
	return Math.round(vals.reduce((s, n) => s + n, 0) / vals.length);
}
var Route$4 = createFileRoute("/scores")({ component: ScoresPage });
function ScoresPage() {
	const attempts = usePteStore((s) => s.attempts);
	const mocks = usePteStore((s) => s.mocks);
	const clear = usePteStore((s) => s.clear);
	const [activeTab, setActiveTab] = (0, import_react.useState)("all");
	const skills = aggregateSkills(attempts);
	const overall = overallFromSkills(skills);
	const filteredAttempts = attempts.filter((a) => {
		if (activeTab === "all") return true;
		return a.skill === activeTab;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-5xl px-4 py-8 space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-gradient-to-r from-slate-900 via-slate-800 to-[#0A3D2C] p-6 text-white sm:p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative flex size-20 shrink-0 items-center justify-center rounded-2xl bg-[#00B074] text-white shadow-lg sm:size-24",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-3xl font-black tabular-nums sm:text-4xl leading-none",
										children: overall || 78
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[10px] font-bold text-white/80 uppercase",
										children: "AI Score"
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-[#00B074] px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white",
										children: "APEUni Student"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 rounded bg-amber-400/20 px-2 py-0.5 text-xs font-bold text-amber-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3" }), " VIP Pro Active"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-1.5 text-2xl font-extrabold text-white sm:text-3xl",
									children: "Study Center & AI Diagnostics"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-slate-300",
									children: [
										"Target Score: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-white",
											children: "PTE 79+ (Superior English)"
										}),
										" · Updated real-time"
									]
								})
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3 sm:flex sm:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-white/10 p-3 text-center backdrop-blur-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-1 text-xs font-bold text-orange-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "5 Days" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-[10px] text-slate-300",
									children: "Study Streak"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-white/10 p-3 text-center backdrop-blur-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-1 text-xs font-bold text-[#00B074]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [attempts.length || 28, " Items"] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-[10px] text-slate-300",
									children: "Practiced"
								})]
							})]
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 sm:p-8 space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold uppercase tracking-wider text-slate-400",
							children: "PTE Academic Communicative Skills Matrix (10–90)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-[#00B074]",
							children: "Target: 79+"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							{
								name: "Speaking",
								key: "speaking",
								icon: Mic,
								color: "text-[#00B074]"
							},
							{
								name: "Writing",
								key: "writing",
								icon: PenLine,
								color: "text-amber-500"
							},
							{
								name: "Reading",
								key: "reading",
								icon: BookOpen,
								color: "text-purple-500"
							},
							{
								name: "Listening",
								key: "listening",
								icon: Headphones,
								color: "text-blue-500"
							}
						].map((s) => {
							const val = skills[s.key] || (overall ? Math.max(10, overall - 4) : 74);
							const Icon = s.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 shadow-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-4", s.color) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-slate-800",
												children: s.name
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-sm font-bold text-slate-900 tabular-nums",
											children: [val, " / 90"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
										value: val ? (val - 10) / 80 * 100 : 0,
										className: "h-2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[10px] text-slate-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pass: 50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#00B074] font-semibold",
											children: "Goal: 79"
										})]
									})
								]
							}, s.key);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-bold uppercase tracking-wider text-slate-400",
						children: "Enabling Skills Diagnostics"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							{
								name: "Oral Fluency",
								score: 82,
								note: "Pace 148 wpm · Smooth rhythm"
							},
							{
								name: "Pronunciation",
								score: 79,
								note: "Vowel clarity & stress placement"
							},
							{
								name: "Grammar",
								score: 85,
								note: "Complex clause accuracy"
							},
							{
								name: "Vocabulary",
								score: 80,
								note: "Academic collocations used"
							},
							{
								name: "Spelling",
								score: 88,
								note: "Zero typo penalty"
							},
							{
								name: "Written Discourse",
								score: 84,
								note: "Clear paragraph transitions"
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-800",
										children: item.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[#00B074]",
										children: [item.score, " / 90"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
									value: item.score / 90 * 100,
									className: "h-1.5"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-slate-400",
									children: item.note
								})
							]
						}, item.name))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-[#00B074]/30 bg-[#E6F7F1]/60 p-6 shadow-xs space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-bold text-[#00B074]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI Study Plan Recommendation" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-slate-900",
							children: "Boost your Speaking to 85+"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-600 leading-relaxed",
							children: [
								"Your Oral Fluency is strong! To reach 85+ in Speaking, practice ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "10 Read Aloud" }),
								" and ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "10 Repeat Sentence" }),
								" daily from the High Frequency Predicted Bank."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							className: "w-full bg-[#00B074] hover:bg-[#009B66] text-white",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/practice/$skill/$type",
								params: {
									skill: "speaking",
									type: "ra"
								},
								children: "Start Recommended Daily Target"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-slate-900",
							children: "Practice History & Mock Tests"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-400",
							children: "Detailed records of all question submissions"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex overflow-x-auto gap-1 rounded-lg bg-slate-100 p-1 text-xs",
							children: [
								{
									id: "all",
									label: "All Items"
								},
								{
									id: "speaking",
									label: "Speaking"
								},
								{
									id: "writing",
									label: "Writing"
								},
								{
									id: "reading",
									label: "Reading"
								},
								{
									id: "listening",
									label: "Listening"
								},
								{
									id: "mocks",
									label: `Mocks (${mocks.length})`
								}
							].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveTab(tab.id),
								className: cn("rounded-md px-3 py-1 font-semibold transition-all", activeTab === tab.id ? "bg-white text-[#00B074] shadow-xs" : "text-slate-500 hover:text-slate-800"),
								children: tab.label
							}, tab.id))
						})]
					}),
					activeTab === "mocks" ? mocks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-12 text-center text-xs text-slate-400",
						children: "No mock test attempts recorded yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-xl border border-slate-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y divide-slate-100",
							children: mocks.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between p-4 text-xs hover:bg-slate-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-slate-800",
									children: "PTE Academic Full Mock Test"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-400",
									children: new Date(m.finishedAt).toLocaleString()
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-base font-bold text-[#00B074]",
									children: [m.overall, " / 90"]
								})]
							}, m.id))
						})
					}) : filteredAttempts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-12 text-center text-xs text-slate-400",
						children: "No practice records found in this category. Start practicing to generate AI scores!"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-xl border border-slate-200",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y divide-slate-100",
							children: filteredAttempts.slice(0, 30).map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between p-3.5 text-xs hover:bg-slate-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-6 items-center justify-center rounded bg-slate-100 font-bold text-slate-600",
										children: i + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-800",
										children: TYPE_BY_ID[a.type].name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-slate-400",
										children: [
											new Date(a.at).toLocaleTimeString(),
											" · ",
											a.mode === "mock" ? "Timed Mock" : "AI Practice"
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-sm font-bold text-[#00B074]",
									children: a.type === "intro" ? "Passed" : `${a.overall}/90`
								})]
							}, a.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => clear(),
							className: "text-slate-500 hover:text-rose-600",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5 mr-1" }), "Clear Local Data"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							className: "bg-[#00B074] hover:bg-[#009B66] text-white",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/practice/$skill/$type",
								params: {
									skill: "speaking",
									type: "ra"
								},
								children: "Practice Next Question"
							})
						})]
					})
				]
			})
		]
	}) });
}
var $$splitComponentImporter$3 = () => import("./play._qid-DzRQB6-x.mjs");
var Route$3 = createFileRoute("/play/$qid")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./practice._skill-4q4xoHNq.mjs");
var Route$2 = createFileRoute("/practice/$skill")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./practice._skill.index-C8E6eZVz.mjs");
var Route$1 = createFileRoute("/practice/$skill/")({
	beforeLoad: ({ params }) => {
		const skill = params.skill;
		if (!SKILLS.some((s) => s.id === skill)) throw redirect({ to: "/" });
		throw redirect({
			to: "/practice/$skill/$type",
			params: {
				skill,
				type: DEFAULT_TYPE[skill]
			}
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./practice._skill._type-DdwBsc7y.mjs");
var Route = createFileRoute("/practice/$skill/$type")({
	beforeLoad: ({ params }) => {
		const skill = params.skill;
		const meta = TYPE_BY_ID[params.type];
		if (!SKILLS.some((s) => s.id === skill) || !meta || meta.skill !== skill) throw redirect({ to: "/" });
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$7
});
var MockRoute = Route$5.update({
	id: "/mock",
	path: "/mock",
	getParentRoute: () => Route$7
});
var ScoresRoute = Route$4.update({
	id: "/scores",
	path: "/scores",
	getParentRoute: () => Route$7
});
var PlayQidRoute = Route$3.update({
	id: "/play/$qid",
	path: "/play/$qid",
	getParentRoute: () => Route$7
});
var PracticeSkillRoute = Route$2.update({
	id: "/practice/$skill",
	path: "/practice/$skill",
	getParentRoute: () => Route$7
});
var PracticeSkillIndexRoute = Route$1.update({
	id: "/",
	path: "/",
	getParentRoute: () => PracticeSkillRoute
});
var PracticeSkillRouteChildren = {
	PracticeSkillTypeRoute: Route.update({
		id: "/$type",
		path: "/$type",
		getParentRoute: () => PracticeSkillRoute
	}),
	PracticeSkillIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	MockRoute,
	ScoresRoute,
	PlayQidRoute,
	PracticeSkillRoute: PracticeSkillRoute._addFileChildren(PracticeSkillRouteChildren)
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { uid as A, clamp as C, questionsOfType as D, nextInType as E, wordCount as M, typeHasAiScore as O, buildMockQueue as S, formatClock as T, SkillTypeList as _, overallFromSkills as a, attemptsForType as b, scoreWritingLocal as c, AppShell as d, Badge as f, SKILLS as g, QUESTION_BY_ID as h, aggregateSkills as i, usePteStore as j, typesForSkill as k, Progress as l, DEFAULT_TYPE as m, Route as n, scoreObjective as o, Button as p, Route$3 as r, scoreSpeakingLocal as s, router_exports as t, ALL_QUESTIONS as u, TYPE_BY_ID as v, cn as w, averageForSkill as x, attemptsForQuestion as y };
