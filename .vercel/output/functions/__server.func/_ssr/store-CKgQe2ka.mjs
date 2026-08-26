import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as BookOpen, u as ChartColumn } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-CKgQe2ka.js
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
function AppShell({ children, dark = false }) {
	const nav = dark ? "inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-on-ink-muted hover:text-on-ink" : "inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-fg-muted hover:text-fg";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("min-h-dvh", dark ? "bg-ink text-on-ink" : "bg-paper text-fg"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: cn("sticky top-0 z-30 border-b", dark ? "border-line-ink bg-ink/90 backdrop-blur-sm" : "border-line bg-paper/90 backdrop-blur-sm"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex h-14 max-w-6xl items-center justify-between px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("grid size-8 place-items-center rounded-sm font-display text-sm font-semibold", dark ? "bg-paper text-ink" : "bg-ink text-paper"),
						children: "M"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-lg tracking-tight",
						children: ["Meridian ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: dark ? "text-steel-2" : "text-steel",
							children: "PTE"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex items-center gap-1 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: nav,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-4" }), "Practice"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/scores",
						className: nav,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-4" }), "Scores"]
					})]
				})]
			})
		}), children]
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,box-shadow,opacity,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/60 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:not-disabled:scale-[0.96]", {
	variants: {
		variant: {
			default: "bg-navy text-on-ink hover:bg-navy-2",
			ink: "bg-ink text-on-ink hover:bg-ink-2",
			paper: "bg-paper-2 text-fg shadow-[var(--shadow-border)] hover:bg-paper",
			outline: "border border-line-strong bg-transparent text-fg hover:bg-paper-3/40",
			ghost: "text-fg-muted hover:bg-paper-3/50 hover:text-fg",
			exam: "bg-navy-2 text-on-ink hover:bg-navy",
			record: "bg-record text-on-ink hover:bg-record/90",
			steel: "bg-steel text-ink hover:bg-steel-2"
		},
		size: {
			default: "h-11 rounded-md px-4 text-sm",
			sm: "h-9 rounded-sm px-3 text-sm",
			lg: "h-12 rounded-lg px-5 text-base",
			icon: "size-11 rounded-md"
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
function Progress({ value, className, barClassName }) {
	const v = Math.max(0, Math.min(100, value));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("h-1.5 w-full overflow-hidden rounded-full bg-paper-3", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full rounded-full bg-navy transition-[width] duration-250 ease-out", barClassName),
			style: { width: `${v}%` }
		})
	});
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
function averageForSkill(attempts, skill) {
	const xs = attempts.filter((a) => a.skills[skill] != null).map((a) => a.skills[skill]);
	if (!xs.length) return 0;
	return Math.round(xs.reduce((s, n) => s + n, 0) / xs.length);
}
//#endregion
export { averageForSkill as a, formatClock as c, usePteStore as d, wordCount as f, attemptsForType as i, tokenize as l, Button as n, clamp as o, Progress as r, cn as s, AppShell as t, uid as u };
