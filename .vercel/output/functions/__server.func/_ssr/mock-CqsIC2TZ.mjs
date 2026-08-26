import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as RotateCcw, p as Play, u as Sparkles } from "../_libs/lucide-react.mjs";
import { A as uid, S as buildMockQueue, a as overallFromSkills, d as AppShell, f as Badge, i as aggregateSkills, j as usePteStore, l as Progress, p as Button, v as TYPE_BY_ID, w as cn } from "./router-BHjHNtZ6.mjs";
import { n as gradeSubmission, t as ExamPlayer } from "./grade-D6czB0wc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock-CqsIC2TZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MOCK_PACKS = [
	{
		id: "mock-aug-2026",
		title: "August 2026 New Pattern AI Mock Test",
		badge: "Official 2026",
		badgeVariant: "new",
		desc: "Includes all latest August 2026 tasks: Summarize Group Discussion (SGD) and Respond to a Situation (RTS). Full Pearson timing.",
		questions: 23,
		time: "~2 Hours",
		difficulty: "Official Real Exam Standard"
	},
	{
		id: "mock-a",
		title: "APEUni Scored Academic Mock Test A",
		badge: "High Hit Rate 🔥",
		badgeVariant: "hot",
		desc: "Curated from highest frequency Pearson exam questions in Melbourne and Sydney centers over the past 30 days.",
		questions: 23,
		time: "~2 Hours",
		difficulty: "Medium / Advanced"
	},
	{
		id: "mock-b",
		title: "APEUni Scored Academic Mock Test B",
		badge: "Target 79+ / 90",
		badgeVariant: "vip",
		desc: "Designed for candidates aiming for Superior English band (PTE 79+). Challenging Reading & Writing blanks.",
		questions: 23,
		time: "~2 Hours",
		difficulty: "Advanced"
	},
	{
		id: "mock-speaking",
		title: "Sectional Mock: Speaking & Writing Sprint",
		badge: "Sectional",
		badgeVariant: "real",
		desc: "Intensive 45-minute sprint covering Read Aloud, Repeat Sentence, Describe Image, RTS, SGD, and Essay.",
		questions: 15,
		time: "45 Mins",
		difficulty: "All Levels"
	}
];
function MockTest() {
	const queue = (0, import_react.useMemo)(() => buildMockQueue(), []);
	const [idx, setIdx] = (0, import_react.useState)(0);
	const [started, setStarted] = (0, import_react.useState)(false);
	const [selectedMock, setSelectedMock] = (0, import_react.useState)(MOCK_PACKS[0].id);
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
		className: "mx-auto max-w-5xl px-4 py-10 space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-[#E6F7F1] px-2.5 py-0.5 text-xs font-bold text-[#00B074]",
							children: "APEUni Mock Test Center"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-slate-400",
							children: "Pearson Simulation Engine"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 text-3xl font-extrabold text-slate-900",
						children: "PTE Academic Full Scored AI Mock Tests"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-slate-500 max-w-2xl",
						children: "Experience exact Pearson test environment conditions with official timers, authentic question sequencing, and comprehensive 10–90 diagnostic score report."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					className: "bg-[#00B074] hover:bg-[#009B66] text-white font-bold shadow-md",
					onClick: () => setStarted(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4 fill-white mr-1.5" }), "Begin Timed Test"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-bold text-slate-800",
					children: "Choose a Mock Test"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: MOCK_PACKS.map((pack) => {
						const selected = selectedMock === pack.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => setSelectedMock(pack.id),
							className: cn("cursor-pointer rounded-xl border p-5 transition-all shadow-xs", selected ? "border-[#00B074] bg-[#E6F7F1]/50 ring-2 ring-[#00B074]/30" : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: pack.badgeVariant,
										children: pack.badge
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-slate-400",
										children: pack.time
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mt-3 text-base font-bold text-slate-900",
									children: pack.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-slate-500 leading-relaxed",
									children: pack.desc
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-slate-600",
										children: [pack.questions, " Official Items"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-[#00B074]",
										children: selected ? "Selected ✓" : "Select & Start"
									})]
								})
							]
						}, pack.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-bold uppercase tracking-wider text-slate-400",
					children: "Exam Part Structure & Official Rules"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-slate-50 p-4 border border-slate-100 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-[#00B074]",
								children: "Part 1: Speaking & Writing"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-slate-500 leading-relaxed",
								children: "Personal Intro, Read Aloud, Repeat Sentence, Describe Image, RTS, SGD, Summarize Written Text, and Essay."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-slate-50 p-4 border border-slate-100 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-purple-600",
								children: "Part 2: Reading"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-slate-500 leading-relaxed",
								children: "Reading & Writing Fill in the Blanks, Multiple Choice, Re-order Paragraphs, and Reading Blanks."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-slate-50 p-4 border border-slate-100 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-blue-600",
								children: "Part 3: Listening"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-slate-500 leading-relaxed",
								children: "Summarize Spoken Text, Multiple Choice, Fill in the Blanks, Highlight Incorrect Words, and Write from Dictation."
							})]
						})
					]
				})]
			})
		]
	}) });
	if (busy) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-md px-4 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto flex size-20 items-center justify-center rounded-full bg-[#E6F7F1] text-[#00B074]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-8 animate-spin" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-6 text-2xl font-extrabold text-slate-800",
				children: [
					"Evaluating Question ",
					idx + 1,
					" of ",
					queue.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-slate-500",
				children: "Saving attempt and loading the next official test question..."
			})
		]
	}) });
	if (finished) {
		const skills = aggregateSkills(attempts);
		const overall = overallFromSkills(skills);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "mx-auto max-w-4xl px-4 py-10 space-y-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white sm:p-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex size-24 shrink-0 items-center justify-center rounded-2xl bg-slate-800/90 border border-slate-700 shadow-inner",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-4xl font-black text-[#00B074] tabular-nums leading-none",
										children: overall || "—"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs font-bold text-slate-400",
										children: "/ 90"
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded bg-[#00B074] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white",
									children: "Official Mock Score Report"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-1.5 text-2xl font-extrabold text-white sm:text-3xl",
									children: overall >= 79 ? "Superior Band (79+ · IELTS 8.0+)" : overall >= 65 ? "Proficient Band (65+ · IELTS 7.0)" : "Competent Band (50+ · IELTS 6.0)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-slate-400",
									children: [
										"Completed on ",
										new Date(doneAt ?? Date.now()).toLocaleDateString(),
										" · ",
										attempts.length,
										" Items Evaluated"
									]
								})
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								className: "bg-[#00B074] hover:bg-[#009B66] text-white",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/scores",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4 mr-1" }), "View All Reports"]
								})
							})
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 sm:p-8 space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold uppercase tracking-wider text-slate-400",
							children: "Communicative Skills Breakdown"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: Object.keys(skills).map((k) => {
								const score = skills[k] || 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-sm font-bold capitalize",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-800",
											children: k
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums text-[#00B074]",
											children: [score, " / 90"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
										value: score ? (score - 10) / 80 * 100 : 0,
										className: "h-2"
									})]
								}, k);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 pt-4 border-t border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold uppercase tracking-wider text-slate-400",
								children: "Question-by-Question Marking Record"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-hidden rounded-xl border border-slate-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "divide-y divide-slate-100",
									children: attempts.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center justify-between p-3.5 text-xs hover:bg-slate-50 transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex size-6 items-center justify-center rounded bg-slate-100 font-bold text-slate-600",
													children: i + 1
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-slate-800",
													children: TYPE_BY_ID[a.type].name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded bg-[#E6F7F1] px-1.5 py-0.5 text-[10px] font-bold text-[#00B074]",
													children: TYPE_BY_ID[a.type].shortName
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono font-bold text-sm text-[#00B074] tabular-nums",
											children: a.type === "intro" ? "Passed" : `${a.overall}/90`
										})]
									}, a.id))
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3 pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "lg",
								className: "bg-[#00B074] hover:bg-[#009B66] text-white",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/practice/$skill/$type",
									params: {
										skill: "speaking",
										type: "ra"
									},
									children: "Continue Practice"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								variant: "outline",
								onClick: () => {
									setStarted(false);
									setIdx(0);
									setAttempts([]);
									setDoneAt(null);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4 mr-1" }), "Retake Mock Test"]
							})]
						})
					]
				})]
			})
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
