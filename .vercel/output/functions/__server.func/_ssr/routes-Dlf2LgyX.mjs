import { _ as Link, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Mic, d as BookOpen, f as ArrowRight, i as PenLine, o as Headphones } from "../_libs/lucide-react.mjs";
import { a as averageForSkill, d as usePteStore, n as Button, r as Progress, t as AppShell } from "./store-CKgQe2ka.mjs";
import { t as ALL_QUESTIONS } from "./bank-Bz65UNKT.mjs";
import { n as overallFromSkills } from "./scoring-DfNOoZ4J.mjs";
import { a as QUESTION_TYPES, o as SKILLS } from "./router-RYexHNm7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Dlf2LgyX.js
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
	speaking: Mic,
	writing: PenLine,
	reading: BookOpen,
	listening: Headphones
};
function Home() {
	const attempts = usePteStore((s) => s.attempts);
	const skills = {
		speaking: averageForSkill(attempts, "speaking"),
		writing: averageForSkill(attempts, "writing"),
		reading: averageForSkill(attempts, "reading"),
		listening: averageForSkill(attempts, "listening")
	};
	const overall = overallFromSkills(skills);
	const newTypes = QUESTION_TYPES.filter((t) => t.newIn2026);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		dark: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-6xl px-4 pb-20 pt-10 sm:pt-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stagger-in max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-[0.18em] text-steel-2",
							children: "PTE Academic · August 2026"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-4xl font-medium leading-tight tracking-tight text-on-ink sm:text-6xl",
							children: "Practice the real test, not a lookalike."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-xl text-base leading-relaxed text-on-ink-muted sm:text-lg",
							children: "Every scored question type in the current Academic format — including Respond to a Situation and Summarize Group Discussion — with official timers, one-take audio, and instant marking."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "steel",
								size: "lg",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/mock",
									children: ["Start mock test", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "lg",
								className: "border-line-ink text-on-ink hover:bg-ink-3",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/practice/$skill",
									params: { skill: "speaking" },
									children: "Browse question types"
								})
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
					children: SKILLS.map((s) => {
						const Icon = ICONS[s.id];
						const n = ALL_QUESTIONS.filter((q) => q.skill === s.id).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/practice/$skill",
							params: { skill: s.id },
							className: "group rounded-xl bg-ink-2 p-5 shadow-[0_0_0_1px_rgba(237,234,228,0.08)] transition-[background-color,transform] duration-200 hover:bg-ink-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-10 place-items-center rounded-md bg-ink-3 text-steel-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-on-ink-muted",
										children: s.part
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-6 font-display text-2xl text-on-ink",
									children: s.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-on-ink-muted",
									children: s.blurb
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-4 text-xs uppercase tracking-wider text-steel-2",
									children: [
										s.types,
										" types · ",
										n,
										" items · ",
										s.duration
									]
								})
							]
						}, s.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-ink-2 p-6 shadow-[0_0_0_1px_rgba(237,234,228,0.08)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium uppercase tracking-wider text-steel-2",
								children: "New in this format"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-display text-2xl text-on-ink",
								children: "Added 7 August 2025, live in 2026"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 space-y-4",
								children: newTypes.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border-t border-line-ink pt-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium text-on-ink",
											children: t.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-on-ink-muted",
											children: t.blurb
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-steel-2",
											children: [
												t.itemsInTest,
												" per test · ",
												t.durationLabel
											]
										})
									]
								}, t.id))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-paper p-6 text-fg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium uppercase tracking-wider text-fg-subtle",
								children: "Your profile"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-5xl tabular-nums tracking-tight",
								children: overall || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-fg-muted",
								children: [
									"Overall estimate · ",
									attempts.length,
									" scored attempts"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-6 space-y-3",
								children: Object.keys(skills).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-1 flex justify-between text-sm capitalize",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: k }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-fg-muted",
										children: skills[k] || "—"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: skills[k] ? (skills[k] - 10) / 80 * 100 : 0 })] }, k))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-6 w-full",
								variant: "outline",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/scores",
									children: "Open score report"
								})
							})
						]
					})]
				})
			]
		})
	});
}
//#endregion
export { Home as component };
