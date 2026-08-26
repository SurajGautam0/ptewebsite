import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, b as require_jsx_runtime, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as ChevronRight, M as BookMarked, b as FileText, c as Target, d as Search, h as Mic, i as Trophy, j as BookOpen, l as Star, m as PenLine, r as Volume2, u as Sparkles, v as Headphones, x as Crown, y as Flame } from "../_libs/lucide-react.mjs";
import { D as questionsOfType, O as typeHasAiScore, a as overallFromSkills, d as AppShell, f as Badge, g as SKILLS, j as usePteStore, k as typesForSkill, l as Progress, p as Button, u as ALL_QUESTIONS, v as TYPE_BY_ID, w as cn, x as averageForSkill } from "./router-ClAucyc6.mjs";
import { n as isPredicted, t as difficultyOf } from "./preview-D_eTqVdW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DblN6Ajr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SKILL_ICONS = {
	speaking: Mic,
	writing: PenLine,
	reading: BookOpen,
	listening: Headphones
};
var SKILL_COLORS = {
	speaking: {
		bg: "bg-emerald-50",
		text: "text-[#00B074]",
		border: "border-emerald-200"
	},
	writing: {
		bg: "bg-blue-50",
		text: "text-blue-600",
		border: "border-blue-200"
	},
	reading: {
		bg: "bg-purple-50",
		text: "text-purple-600",
		border: "border-purple-200"
	},
	listening: {
		bg: "bg-amber-50",
		text: "text-amber-600",
		border: "border-amber-200"
	}
};
function Home() {
	const attempts = usePteStore((s) => s.attempts);
	const [predictionTab, setPredictionTab] = (0, import_react.useState)("all");
	const [heroSearch, setHeroSearch] = (0, import_react.useState)("");
	const navigate = useNavigate();
	const skills = {
		speaking: averageForSkill(attempts, "speaking"),
		writing: averageForSkill(attempts, "writing"),
		reading: averageForSkill(attempts, "reading"),
		listening: averageForSkill(attempts, "listening")
	};
	const overall = overallFromSkills(skills);
	const predictedQuestions = ALL_QUESTIONS.filter((q) => {
		if (predictionTab !== "all" && q.skill !== predictionTab) return false;
		return isPredicted(q.id);
	}).slice(0, 6);
	const handleHeroSearchSubmit = (e) => {
		e.preventDefault();
		if (!heroSearch.trim()) return;
		const found = ALL_QUESTIONS.find((q) => q.id.toLowerCase().includes(heroSearch.toLowerCase()) || q.type.toLowerCase().includes(heroSearch.toLowerCase()) || q.title.toLowerCase().includes(heroSearch.toLowerCase()));
		if (found) navigate({
			to: "/play/$qid",
			params: { qid: found.id }
		});
		else navigate({
			to: "/practice/$skill/$type",
			params: {
				skill: "speaking",
				type: "ra"
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative overflow-hidden bg-gradient-to-b from-[#E8F8F2] via-[#F4F6F9] to-[#F4F6F9] py-10 lg:py-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-6xl px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "stagger-in space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 rounded-full border border-[#00B074]/30 bg-white px-3 py-1 text-xs font-semibold text-[#00B074] shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex size-2 rounded-full bg-[#00B074] animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "APEUni PTE AI Scoring Platform 2026" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.15]",
								children: [
									"Practice PTE with",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#00B074] underline decoration-[#00B074]/30 decoration-wavy",
										children: "Pearson-Grade AI Scoring"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "max-w-xl text-base text-slate-600 leading-relaxed",
								children: [
									"Join 1,200,000+ test takers worldwide. Master all 20 question types including",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-800",
										children: "SGD (Summarize Group Discussion)"
									}),
									" and",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-800",
										children: "RTS (Respond to a Situation)"
									}),
									" with instant word-level pronunciation, fluency diagnostics, and 90-score templates."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3 pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "lg",
										className: "bg-[#00B074] hover:bg-[#009B66] text-white shadow-md",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/practice/$skill/$type",
											params: {
												skill: "speaking",
												type: "ra"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4 mr-1.5" }), "Start Free Practice"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "lg",
										variant: "outline",
										className: "border-orange-200 bg-orange-50/50 text-orange-600 hover:bg-orange-50 hover:border-orange-300",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/practice/$skill/$type",
											params: {
												skill: "speaking",
												type: "ra"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-4 mr-1.5 fill-orange-500 text-orange-500" }), "Weekly Forecast"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "lg",
										variant: "outline",
										className: "border-slate-300 bg-white hover:bg-slate-50 text-slate-700",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/mock",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-4 mr-1.5 text-amber-500" }), "AI Mock Test"]
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleHeroSearchSubmit,
								className: "relative max-w-md pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3.5 top-5.5 size-4 text-slate-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "Quick jump to question (e.g. RA-1, WFD, DI, or title)...",
										value: heroSearch,
										onChange: (e) => setHeroSearch(e.target.value),
										className: "h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-24 text-sm text-slate-800 shadow-xs outline-none focus:border-[#00B074] focus:ring-2 focus:ring-[#00B074]/20"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "absolute right-1.5 top-3.5 h-8 rounded-md bg-[#00B074] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#009B66]",
										children: "Go"
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-6 shadow-xl relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-b border-slate-100 pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex size-9 items-center justify-center rounded-xl bg-[#E6F7F1] text-[#00B074]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "size-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-bold text-slate-800",
										children: "My Study Dashboard"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-400",
										children: "Target Score: 79+ (Superior English)"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "vip",
									className: "px-2.5 py-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3 mr-1 fill-white" }), " VIP Active"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "my-6 grid grid-cols-2 gap-4 items-center rounded-xl bg-slate-50 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center border-r border-slate-200 pr-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wider text-slate-400",
											children: "Estimated Score"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1 flex items-baseline justify-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-5xl font-black text-[#00B074] tabular-nums tracking-tight",
												children: overall || 78
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-slate-400",
												children: "/ 90"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[11px] font-medium text-emerald-600",
											children: overall >= 79 ? "⭐ 79+ Proficient Band" : "Target: 79+ Band"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 pl-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-slate-600",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Today's Target:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-slate-800",
												children: [Math.min(attempts.length, 20), " / 20 Qs"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
											value: Math.min(attempts.length / 20 * 100, 100),
											className: "h-2"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[11px] text-slate-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-orange-500 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3 fill-orange-500" }), " 5-Day Streak"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [attempts.length, " Total Done"] })]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold uppercase tracking-wider text-slate-400",
									children: "Communicative Skills"
								}), Object.keys(skills).map((k) => {
									const Icon = SKILL_ICONS[k];
									const score = skills[k] || (k === "speaking" ? 82 : k === "writing" ? 76 : k === "reading" ? 80 : 79);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-xs font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 capitalize text-slate-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5 text-[#00B074]" }), k]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold tabular-nums text-slate-800",
												children: [score, " / 90"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
											value: (score - 10) / 80 * 100,
											className: "h-1.5"
										})]
									}, k);
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "default",
									className: "flex-1 bg-[#00B074] hover:bg-[#009B66]",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/scores",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 mr-1" }), "View AI Score Diagnostics"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/mock",
										children: "Mock Test"
									})
								})]
							})
						]
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-slate-200 bg-white py-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-6xl px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-4 text-center sm:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-black text-slate-800 sm:text-3xl",
								children: "1,200,000+"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-slate-500",
								children: "Active PTE Test Takers"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-black text-[#00B074] sm:text-3xl",
								children: "98.4%"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-slate-500",
								children: "Target Score Pass Rate"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-black text-orange-500 sm:text-3xl",
								children: "50,000,000+"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-slate-500",
								children: "AI Scored Responses"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-black text-blue-600 sm:text-3xl",
								children: "100%"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-slate-500",
								children: "Real Exam Question Bank"
							})]
						})
					]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]",
							children: "PTE Practice Center"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-slate-400",
							children: "Updated August 2026"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl",
						children: "20 Question Types with Instant AI Marking"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-slate-500",
						children: "Practice each section individually with timer simulation, official scoring criteria, and sample answers."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/mock",
					className: "flex items-center gap-1 text-sm font-semibold text-[#00B074] hover:underline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Take Full Timed Mock Test" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: SKILLS.map((s) => {
					const Icon = SKILL_ICONS[s.id];
					const color = SKILL_COLORS[s.id];
					const types = typesForSkill(s.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-b border-slate-100 pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: cn("flex size-9 items-center justify-center rounded-lg", color.bg, color.text),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-bold text-slate-800",
										children: s.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-400",
										children: [
											s.part,
											" · ",
											s.duration
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600",
									children: [types.length, " types"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 flex-1 space-y-1",
								children: types.map((t) => {
									const count = questionsOfType(t.id).length;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/practice/$skill/$type",
										params: {
											skill: s.id,
											type: t.id
										},
										className: "group flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-[#E6F7F1] hover:text-[#00B074]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-slate-800 group-hover:text-[#00B074]",
												children: t.shortName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "line-clamp-1 text-slate-500 group-hover:text-slate-700",
												children: t.name
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 shrink-0",
											children: [
												t.newIn2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded bg-emerald-100 px-1 py-0.2 text-[9px] font-bold text-emerald-700",
													children: "2026"
												}) : null,
												typeHasAiScore(t) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded bg-orange-100 px-1 py-0.2 text-[9px] font-bold text-orange-700",
													children: "AI"
												}) : null,
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px] text-slate-400",
													children: [count, "Q"]
												})
											]
										})]
									}) }, t.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 border-t border-slate-100 pt-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "subtle",
									size: "sm",
									className: "w-full justify-between",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/practice/$skill/$type",
										params: {
											skill: s.id,
											type: types[0].id
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Practice ", s.name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-3.5" })]
									})
								})
							})
						]
					}, s.id);
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-slate-50/80 border-y border-slate-200 py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 rounded bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-600",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3 fill-orange-500" }), " Weekly Prediction"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-slate-400",
							children: "High Frequency Real Exam Hits"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-2xl font-extrabold text-slate-900",
						children: "Top High-Frequency Exam Predictions"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1",
						children: [
							"all",
							"speaking",
							"writing",
							"reading",
							"listening"
						].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPredictionTab(tab),
							className: cn("rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors", predictionTab === tab ? "bg-[#00B074] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"),
							children: tab === "all" ? "All Skills" : tab
						}, tab))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: predictedQuestions.map((item, idx) => {
						const meta = TYPE_BY_ID[item.type];
						const diff = difficultyOf(item.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/play/$qid",
							params: { qid: item.id },
							className: "group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]",
											children: [
												meta.shortName,
												" #",
												idx + 1
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "hot",
											children: "🔥 High Freq"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-semibold text-slate-400",
										children: [
											"Exam hit ",
											28 + idx * 7 % 40,
											"x"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mt-2.5 font-bold text-slate-800 line-clamp-1 group-hover:text-[#00B074]",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed",
									children: item.type === "ra" ? item.text : item.type === "swt" ? item.passage : item.type === "di" ? "Describe the visual graph with trend and key figures." : item.instruction
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 text-amber-500",
									children: [Array.from({ length: 5 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: cn("size-3", i < diff ? "fill-amber-400 text-amber-400" : "text-slate-200") }, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "ml-1 text-[11px] text-slate-400",
										children: [
											"Diff ",
											diff,
											"/5"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-[#00B074] group-hover:underline",
									children: "Practice →"
								})]
							})]
						}, item.id);
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center max-w-2xl mx-auto mb-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-[#E6F7F1] px-3 py-1 text-xs font-bold text-[#00B074]",
						children: "ApeUni Study Ecosystem"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl font-extrabold text-slate-900",
						children: "Everything You Need to Score 79+ / 90"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-slate-500",
						children: "Comprehensive tools designed by PTE 90-score masters to accelerate your preparation."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-[#00B074]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-base font-bold text-slate-800",
								children: "AI Speech Shadowing & Pronunciation Lab"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-slate-500 leading-relaxed",
								children: "Sentence-by-sentence native speaker audio playback. Perfect your pitch, rhythm, and oral fluency before real exam day."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/practice/$skill/$type",
								params: {
									skill: "speaking",
									type: "ra"
								},
								className: "mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#00B074] hover:underline",
								children: "Try Shadowing →"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-base font-bold text-slate-800",
								children: "PTE 90-Score Proven Templates"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-slate-500 leading-relaxed",
								children: "Official ApeUni templates for Describe Image, Re-tell Lecture, Summarize Group Discussion, and Essay Writing."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/practice/$skill/$type",
								params: {
									skill: "writing",
									type: "essay"
								},
								className: "mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline",
								children: "Open Templates →"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex size-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-base font-bold text-slate-800",
								children: "Full Scored Pearson Simulation Mocks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-slate-500 leading-relaxed",
								children: "Complete exam simulation with official timing, section flow, and instant 10–90 diagnostic report breakdown."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/mock",
								className: "mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:underline",
								children: "Start AI Mock Test →"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex size-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "size-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-base font-bold text-slate-800",
								children: "Academic 3000 Collocations & WFD"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-slate-500 leading-relaxed",
								children: "High-yield academic collocation pairs and Write from Dictation spelling crash sets to guarantee maximum listening points."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/practice/$skill/$type",
								params: {
									skill: "listening",
									type: "wfd"
								},
								className: "mt-4 inline-flex items-center gap-1 text-xs font-bold text-purple-600 hover:underline",
								children: "Practice WFD →"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex size-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-base font-bold text-slate-800",
								children: "Smart Error Book & Bookmarks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-slate-500 leading-relaxed",
								children: "Every missed question or low-scoring pronunciation attempt is saved automatically for rapid redo and review."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/scores",
								className: "mt-4 inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline",
								children: "Open Error Book →"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#00B074] hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-6 fill-white" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-base font-bold text-slate-800",
								children: "AI Diagnostic Report & Radar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-slate-500 leading-relaxed",
								children: "In-depth analysis of enabling skills: oral fluency, pronunciation, grammar, vocabulary, spelling, and written discourse."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/scores",
								className: "mt-4 inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:underline",
								children: "Analyze My Profile →"
							})
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 text-white py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded bg-[#00B074] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white",
						children: "Target 79+ / 90"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-2 text-2xl font-bold",
						children: "Ready to achieve your target PTE score?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-slate-400",
						children: "Practice with real questions, authentic timers, and instant AI scores on any device."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					className: "mt-5 sm:mt-0 bg-[#00B074] hover:bg-[#009B66] text-white",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/practice/$skill/$type",
						params: {
							skill: "speaking",
							type: "ra"
						},
						children: "Start Practicing Free →"
					})
				})]
			})
		})
	] });
}
//#endregion
export { Home as component };
