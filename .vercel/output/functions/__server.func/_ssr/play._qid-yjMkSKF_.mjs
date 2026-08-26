import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as usePteStore, n as Button, r as Progress, s as cn, t as AppShell, u as uid } from "./store-CKgQe2ka.mjs";
import { a as questionsOfType, i as nextInType, n as QUESTION_BY_ID } from "./bank-Bz65UNKT.mjs";
import { n as gradeSubmission, t as ExamPlayer } from "./grade-K8mmlNP4.mjs";
import { r as Route$1, s as TYPE_BY_ID } from "./router-RYexHNm7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/play._qid-yjMkSKF_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ScorePanel({ result, onRetry, nextHref, nextLabel = "Next question" }) {
	const band = result.overall >= 79 ? "Distinguished" : result.overall >= 65 ? "Proficient" : result.overall >= 50 ? "Competent" : result.overall >= 36 ? "Modest" : "Limited";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl bg-paper-2 p-5 shadow-[var(--shadow-border)] sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-wider text-fg-subtle",
						children: "Estimated PTE score"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl font-medium tabular-nums tracking-tight text-fg",
						children: result.overall || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-fg-muted",
						children: [result.overall ? band : "Not scored", " · 10–90 scale"]
					})
				] }), result.ai ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full bg-ok/12 px-3 py-1 text-xs font-medium text-ok",
					children: "AI examiner"
				}) : result.overall ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full bg-paper-3 px-3 py-1 text-xs font-medium text-fg-muted",
					children: "Instant mark"
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 space-y-3",
				children: result.traits.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: t.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums text-fg-muted",
							children: [
								t.score,
								"/",
								t.max
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: t.max ? t.score / t.max * 100 : 0 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-fg-subtle",
						children: t.note
					})
				] }, t.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 text-sm leading-relaxed text-fg",
				children: result.feedback
			}),
			result.highlights?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm leading-7",
				children: result.highlights.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("mr-1 rounded-sm px-0.5", h.status === "ok" && "bg-ok/12 text-ok", h.status === "miss" && "bg-record/10 text-record line-through", h.status === "extra" && "bg-warn/12 text-warn", h.status === "wrong" && "bg-record/10 text-record"),
					children: h.word
				}, `${h.word}-${i}`))
			}) : null,
			result.transcript ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-md bg-paper px-3 py-2 text-sm text-fg-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-wider text-fg-subtle",
					children: "Your response"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 whitespace-pre-wrap",
					children: result.transcript
				})]
			}) : null,
			result.modelAnswer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 rounded-md bg-paper px-3 py-2 text-sm text-fg-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-wider text-fg-subtle",
					children: "Model / accepted"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1",
					children: result.modelAnswer
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: [
					onRetry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: onRetry,
						children: "Try again"
					}) : null,
					nextHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: nextHref,
							children: nextLabel
						})
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							children: "Dashboard"
						})
					})
				]
			})
		]
	});
}
function PlayQuestion() {
	const { qid } = Route$1.useParams();
	const question = QUESTION_BY_ID[qid];
	const logAttempt = usePteStore((s) => s.logAttempt);
	const [result, setResult] = (0, import_react.useState)(null);
	const [run, setRun] = (0, import_react.useState)(0);
	const [scoring, setScoring] = (0, import_react.useState)(false);
	const bank = (0, import_react.useMemo)(() => question ? questionsOfType(question.type) : [], [question]);
	const index = bank.findIndex((q) => q.id === qid);
	const next = question ? nextInType(question.id) : void 0;
	if (!question) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-lg px-4 py-20 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl",
			children: "Question not found"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className: "mt-4 inline-block text-steel",
			children: "Back to dashboard"
		})]
	}) });
	const submit = async (payload) => {
		setScoring(true);
		const scored = await gradeSubmission(question, payload);
		setResult(scored);
		setScoring(false);
		if (question.type !== "intro") logAttempt({
			id: uid(),
			qid: question.id,
			type: question.type,
			skill: question.skill,
			overall: scored.overall,
			traits: scored.traits,
			skills: scored.skills,
			at: Date.now(),
			mode: "practice"
		});
	};
	if (result) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs uppercase tracking-wider text-fg-subtle",
				children: TYPE_BY_ID[question.type].name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-3xl",
				children: "Score report"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePanel, {
					result,
					onRetry: () => {
						setResult(null);
						setRun((n) => n + 1);
					},
					nextHref: next ? `/play/${next.id}` : `/practice/${question.skill}`,
					nextLabel: next ? "Next question" : "Back to type list"
				})
			})
		]
	}) });
	if (scoring) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-lg px-4 py-24 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-3xl",
			children: "Marking your response"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-fg-muted",
			children: "Comparing against the August 2026 scoring traits."
		})]
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamPlayer, {
		question,
		index: index < 0 ? 0 : index,
		total: bank.length || 1,
		allowReplay: true,
		onSubmit: (p) => void submit(p)
	}, `${question.id}-${run}`);
}
//#endregion
export { PlayQuestion as component };
