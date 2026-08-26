import { _ as Link, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { d as usePteStore, i as attemptsForType, n as Button, r as Progress, s as cn, t as AppShell } from "./store-CKgQe2ka.mjs";
import { a as questionsOfType } from "./bank-Bz65UNKT.mjs";
import { c as typesForSkill, n as Route, o as SKILLS } from "./router-RYexHNm7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/practice._skill-CUjmyaM5.js
var import_jsx_runtime = require_jsx_runtime();
var badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide", {
	variants: { variant: {
		default: "bg-navy/10 text-navy",
		steel: "bg-steel/15 text-navy",
		new: "bg-ok/12 text-ok",
		muted: "bg-paper-3 text-fg-muted",
		ink: "bg-ink-3 text-on-ink-muted",
		warn: "bg-warn/12 text-warn"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
function PracticeSkill() {
	const { skill } = Route.useParams();
	const meta = SKILLS.find((s) => s.id === skill);
	const types = typesForSkill(skill);
	const attempts = usePteStore((s) => s.attempts);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.18em] text-steel",
				children: meta.part
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl tracking-tight",
				children: meta.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-fg-muted",
				children: meta.blurb
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-3",
				children: types.map((t) => {
					const bank = questionsOfType(t.id);
					const done = attemptsForType(attempts, t.id);
					const avg = done.length ? Math.round(done.reduce((s, a) => s + a.overall, 0) / done.length) : 0;
					const first = bank[0];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "grid gap-4 rounded-xl bg-paper-2 p-5 shadow-[var(--shadow-border)] sm:grid-cols-[1fr_auto] sm:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl",
										children: t.name
									}),
									t.newIn2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "new",
										children: "2026"
									}) : null,
									!t.scored ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "muted",
										children: "Unscored"
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-fg-muted",
								children: t.blurb
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-xs text-fg-subtle",
								children: [
									t.itemsInTest,
									" in the real test · ",
									t.durationLabel,
									" · ",
									t.scoring
								]
							}),
							done.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 max-w-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-1 flex justify-between text-xs text-fg-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										done.length,
										" attempt",
										done.length === 1 ? "" : "s"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums",
										children: ["avg ", avg]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: (avg - 10) / 80 * 100 })]
							}) : null
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2 sm:items-end",
							children: [first ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/play/$qid",
									params: { qid: first.id },
									children: ["Practice", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
								})
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-fg-subtle",
								children: [bank.length, " questions in this bank"]
							})]
						})]
					}, t.id);
				})
			})
		]
	}) });
}
//#endregion
export { PracticeSkill as component };
