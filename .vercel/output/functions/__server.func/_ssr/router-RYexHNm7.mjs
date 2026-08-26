import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { L as redirect, f as createRouter, g as createRootRoute, h as createFileRoute, l as Scripts, m as lazyRouteComponent, p as Outlet, u as HeadContent, v as useRouter, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog-CYJXka0h.js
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
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-RYexHNm7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
var styles_default = "/assets/styles-tBmn-wby.css";
var APP_NAME = "Meridian PTE";
var Route$5 = createRootRoute({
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
				content: "#0E1014"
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
				href: "https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&display=swap"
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
var $$splitComponentImporter$4 = () => import("./routes-Dlf2LgyX.mjs");
var Route$4 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./mock-Dn44OS_H.mjs");
var Route$3 = createFileRoute("/mock")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./scores-D9K2PKst.mjs");
var Route$2 = createFileRoute("/scores")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./play._qid-yjMkSKF_.mjs");
var Route$1 = createFileRoute("/play/$qid")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./practice._skill-CUjmyaM5.mjs");
var Route = createFileRoute("/practice/$skill")({
	beforeLoad: ({ params }) => {
		const skill = params.skill;
		if (!SKILLS.some((s) => s.id === skill)) throw redirect({ to: "/" });
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$4.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$5
	}),
	MockRoute: Route$3.update({
		id: "/mock",
		path: "/mock",
		getParentRoute: () => Route$5
	}),
	ScoresRoute: Route$2.update({
		id: "/scores",
		path: "/scores",
		getParentRoute: () => Route$5
	}),
	PlayQidRoute: Route$1.update({
		id: "/play/$qid",
		path: "/play/$qid",
		getParentRoute: () => Route$5
	}),
	PracticeSkillRoute: Route.update({
		id: "/practice/$skill",
		path: "/practice/$skill",
		getParentRoute: () => Route$5
	})
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { QUESTION_TYPES as a, typesForSkill as c, MOCK_SEQUENCE as i, Route as n, SKILLS as o, Route$1 as r, TYPE_BY_ID as s, router_exports as t };
