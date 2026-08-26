import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as usePteStore, n as Button, r as Progress, t as AppShell, u as uid } from "./store-CKgQe2ka.mjs";
import { r as buildMockQueue } from "./bank-Bz65UNKT.mjs";
import { n as overallFromSkills, t as aggregateSkills } from "./scoring-DfNOoZ4J.mjs";
import { n as gradeSubmission, t as ExamPlayer } from "./grade-K8mmlNP4.mjs";
import { s as TYPE_BY_ID } from "./router-RYexHNm7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock-Dn44OS_H.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MockTest() {
	const queue = (0, import_react.useMemo)(() => buildMockQueue(), []);
	const [idx, setIdx] = (0, import_react.useState)(0);
	const [started, setStarted] = (0, import_react.useState)(false);
	const [attempts, setAttempts] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const logMock = usePteStore((s) => s.logMock);
	const [doneAt, setDoneAt] = (0, import_react.useState)(null);
	const startedAt = (0, import_react.useMemo)(() => Date.now(), [started]);
	const question = queue[idx];
	const finished = started && (doneAt != null || idx >= queue.length);
	const submit = async (payload) => {
		if (!question || busy) return;
		setBusy(true);
		const scored = await gradeSubmission(question, payload);
		const attempt = {
			id: uid(),
			qid: question.id,
			type: question.type,
			skill: question.skill,
			overall: scored.overall,
			traits: scored.traits,
			skills: scored.skills,
			at: Date.now(),
			mode: "mock"
		};
		const nextAttempts = [...attempts, attempt];
		setAttempts(nextAttempts);
		setBusy(false);
		if (idx + 1 >= queue.length) {
			const skills = aggregateSkills(nextAttempts);
			const overall = overallFromSkills(skills);
			const finishedAt = Date.now();
			setDoneAt(finishedAt);
			logMock({
				id: uid(),
				startedAt,
				finishedAt,
				overall,
				skills,
				attempts: nextAttempts
			});
		} else setIdx((i) => i + 1);
	};
	if (!started) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-2xl px-4 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.18em] text-steel",
				children: "Timed mock"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl tracking-tight",
				children: "Academic mock test"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-fg-muted leading-relaxed",
				children: [queue.length, " items in official order: Speaking and Writing, then Reading, then Listening. Audio plays once unless you are in practice. You cannot go back. Scores appear only at the end, on the 10–90 scale."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-6 space-y-2 text-sm text-fg-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Part 1 — Speaking and Writing, including SGD and RTS" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Part 2 — Reading (dropdown, drag, reorder, MCQ)" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Part 3 — Listening through Write from Dictation" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					onClick: () => setStarted(true),
					children: "Begin test"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "Cancel"
					})
				})]
			})
		]
	}) });
	if (busy) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-lg px-4 py-24 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-3xl",
			children: "Saving this item"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-fg-muted",
			children: "The next question starts automatically."
		})]
	}) });
	if (finished) {
		const skills = aggregateSkills(attempts);
		const overall = overallFromSkills(skills);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-3xl px-4 py-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-wider text-fg-subtle",
					children: "Score report"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-4xl",
					children: "Mock complete"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 font-display text-6xl tabular-nums tracking-tight",
					children: overall || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-fg-muted",
					children: "Overall · PTE Academic 10–90"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 grid gap-4 sm:grid-cols-2",
					children: Object.keys(skills).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-lg bg-paper-2 p-4 shadow-[var(--shadow-border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex justify-between capitalize",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: skills[k] || "—"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: skills[k] ? (skills[k] - 10) / 80 * 100 : 0 })]
					}, k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-8 divide-y divide-line rounded-lg bg-paper-2 shadow-[var(--shadow-border)]",
					children: attempts.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 px-4 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-fg-muted",
							children: [
								i + 1,
								". ",
								TYPE_BY_ID[a.type].shortName
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums font-medium",
							children: a.type === "intro" ? "—" : a.overall
						})]
					}, a.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							children: "Dashboard"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/scores",
							children: "All reports"
						})
					})]
				})
			]
		}) });
	}
	if (!question) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamPlayer, {
		question,
		index: idx,
		total: queue.length,
		allowReplay: false,
		onSubmit: (p) => void submit(p)
	}, question.id);
}
//#endregion
export { MockTest as component };
