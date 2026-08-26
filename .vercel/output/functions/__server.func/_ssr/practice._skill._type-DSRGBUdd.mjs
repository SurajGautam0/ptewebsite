import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Clock, T as CircleCheck, d as Search, h as Mic, j as BookOpen, l as Star, m as PenLine, p as Play, u as Sparkles, v as Headphones, w as CircleHelp } from "../_libs/lucide-react.mjs";
import { D as questionsOfType, _ as SkillTypeList, b as attemptsForType, d as AppShell, f as Badge, g as SKILLS, j as usePteStore, m as DEFAULT_TYPE, n as Route, p as Button, v as TYPE_BY_ID, w as cn, y as attemptsForQuestion } from "./router-BHjHNtZ6.mjs";
import { n as isPredicted, r as questionPreview, t as difficultyOf } from "./preview-D_eTqVdW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/practice._skill._type-DSRGBUdd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SKILL_ICONS = {
	speaking: Mic,
	writing: PenLine,
	reading: BookOpen,
	listening: Headphones
};
function PracticeChrome({ skill, typeId, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		footer: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-6xl flex-1 items-start gap-4 px-2 py-4 sm:px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sticky top-20 hidden w-[240px] shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-xs lg:block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold uppercase tracking-wider text-slate-400",
						children: "PTE Question Bank"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded bg-[#E6F7F1] px-1.5 py-0.5 text-[10px] font-bold text-[#00B074]",
						children: "20 Types"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: SKILLS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillTypeList, {
						skill: s.id,
						title: s.name,
						activeType: typeId
					}, s.id))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-3 flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs lg:hidden",
					children: SKILLS.map((s) => {
						const Icon = SKILL_ICONS[s.id];
						const active = skill === s.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/practice/$skill/$type",
							params: {
								skill: s.id,
								type: DEFAULT_TYPE[s.id]
							},
							className: cn("flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors", active ? "bg-[#00B074] text-white shadow-xs" : "text-slate-600 hover:bg-slate-50"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.name })]
						}, s.id);
					})
				}), children]
			})]
		})
	});
}
function PracticeTypeBank() {
	const { skill, type } = Route.useParams();
	const meta = TYPE_BY_ID[type];
	const attempts = usePteStore((s) => s.attempts);
	const bank = questionsOfType(type);
	const typeAttempts = attemptsForType(attempts, type);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [marked, setMarked] = (0, import_react.useState)({});
	const [sortBy, setSortBy] = (0, import_react.useState)("default");
	const [q, setQ] = (0, import_react.useState)("");
	const toggleBookmark = (id, e) => {
		e.preventDefault();
		e.stopPropagation();
		setMarked((prev) => ({
			...prev,
			[id]: !prev[id]
		}));
	};
	const rows = (0, import_react.useMemo)(() => {
		const query = q.trim().toLowerCase();
		const filtered = bank.filter((item, i) => {
			const done = attemptsForQuestion(attempts, item.id);
			const isMark = Boolean(marked[item.id]);
			const isHot = i % 2 === 0 || isPredicted(item.id);
			if (filter === "practiced" && !done.length) return false;
			if (filter === "unpracticed" && done.length) return false;
			if (filter === "marked" && !isMark) return false;
			if (filter === "hot" && !isHot) return false;
			if (filter === "predicted" && !isPredicted(item.id)) return false;
			if (!query) return true;
			const preview = questionPreview(item);
			return item.title.toLowerCase().includes(query) || preview.toLowerCase().includes(query) || item.id.toLowerCase().includes(query) || `${meta.shortName} #${i + 1}`.toLowerCase().includes(query);
		});
		if (sortBy === "diff") filtered.sort((a, b) => difficultyOf(b.id) - difficultyOf(a.id));
		else if (sortBy === "score") filtered.sort((a, b) => {
			const scoreA = attemptsForQuestion(attempts, a.id)[0]?.overall ?? -1;
			return (attemptsForQuestion(attempts, b.id)[0]?.overall ?? -1) - scoreA;
		});
		else if (sortBy === "tested") filtered.sort((a, b) => b.id.length % 5 - a.id.length % 5);
		return filtered;
	}, [
		attempts,
		bank,
		filter,
		marked,
		meta.shortName,
		q,
		sortBy
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PracticeChrome, {
		skill,
		typeId: type,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-slate-200 bg-white p-5 shadow-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]",
											children: [
												SKILLS.find((s) => s.id === skill)?.name,
												" · ",
												meta.shortName
											]
										}),
										meta.newIn2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "new",
											children: "New 2026"
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-slate-400",
											children: meta.part === 1 ? "Part 1 Speaking & Writing" : meta.part === 2 ? "Part 2 Reading" : "Part 3 Listening"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-2xl font-extrabold text-slate-900",
									children: meta.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-2xl text-xs text-slate-500 leading-relaxed",
									children: meta.blurb
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-400",
										children: "Total Qs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-800",
										children: bank.length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 w-px bg-slate-200" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-400",
										children: "Practiced"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-[#00B074]",
										children: typeAttempts.length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 w-px bg-slate-200" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-400",
										children: "Exam Items"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-slate-800",
										children: meta.itemsInTest
									})]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 text-[#00B074]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-700",
									children: "Scoring:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: meta.scoring })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 text-slate-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: meta.durationLabel })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-slate-200 bg-white p-3 shadow-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								{
									id: "all",
									label: `All (${bank.length})`
								},
								{
									id: "practiced",
									label: `Practiced (${typeAttempts.length})`
								},
								{
									id: "unpracticed",
									label: `Unpracticed (${Math.max(0, bank.length - typeAttempts.length)})`
								},
								{
									id: "hot",
									label: "🔥 High Frequency"
								},
								{
									id: "predicted",
									label: "📅 Predicted"
								},
								{
									id: "marked",
									label: "⭐ Marked"
								}
							].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFilter(tab.id),
								className: cn("rounded-lg px-3 py-1.5 text-xs font-semibold transition-all", filter === tab.id ? "bg-[#00B074] text-white shadow-xs" : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"),
								children: tab.label
							}, tab.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: sortBy,
								onChange: (e) => setSortBy(e.target.value),
								className: "h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 outline-none focus:border-[#00B074]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "default",
										children: "Sort: Default Order"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "diff",
										children: "Sort: Highest Difficulty"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "score",
										children: "Sort: Highest Score"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "tested",
										children: "Sort: Real Exam Hits"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "relative min-w-44",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: q,
									onChange: (e) => setQ(e.target.value),
									placeholder: "Search Q# or text...",
									className: "h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-[#00B074] focus:bg-white"
								})]
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs",
					children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-16 text-center text-sm text-slate-500",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleHelp, { className: "mx-auto size-8 text-slate-300 mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-slate-700",
								children: "No questions match this filter"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-slate-400",
								children: "Try selecting “All” or clearing your search query."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-slate-100",
						children: rows.map((item) => {
							const i = bank.findIndex((q) => q.id === item.id);
							const done = attemptsForQuestion(attempts, item.id);
							const last = done[0];
							const diff = difficultyOf(item.id);
							const preview = questionPreview(item);
							const isMark = Boolean(marked[item.id]);
							const hits = 18 + i * 11 % 45;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/play/$qid",
								params: { qid: item.id },
								className: "group flex flex-col gap-3 p-4 transition-colors hover:bg-[#F0FBF7] sm:flex-row sm:items-center sm:gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "rounded bg-[#E6F7F1] px-2 py-0.5 font-bold text-xs text-[#00B074]",
													children: [
														"#",
														meta.shortName,
														"-",
														1001 + i
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "font-bold text-sm text-slate-800 group-hover:text-[#00B074]",
													children: item.title
												}),
												isPredicted(item.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: "hot",
													children: "🔥 High Freq"
												}) : null,
												i % 3 === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: "real",
													children: "🎯 Real Exam"
												}) : null,
												meta.newIn2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: "new",
													children: "🆕 2026"
												}) : null
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 line-clamp-2 text-xs text-slate-500 leading-relaxed",
											children: preview
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex items-center gap-3 text-[11px] text-slate-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exam tested:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-slate-600",
														children: [hits, " times"]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: done.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-emerald-600 font-semibold flex items-center gap-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }),
														" Practiced ",
														done.length,
														"x"
													]
												}) : "Not practiced yet" })
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 items-center justify-between gap-4 border-t border-slate-100 pt-2 sm:border-t-0 sm:pt-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-0.5 text-amber-400",
											title: `Difficulty ${diff} of 5`,
											children: Array.from({ length: 5 }, (_, d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: cn("size-3.5", d < diff ? "fill-amber-400 text-amber-400" : "text-slate-200") }, d))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-14 text-center",
											children: last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-md bg-[#00B074] py-1 text-xs font-bold text-white shadow-xs",
												children: [last.overall, "/90"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium text-slate-300",
												children: "—"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => toggleBookmark(item.id, e),
											className: cn("rounded-md p-1.5 transition-colors hover:bg-slate-100", isMark ? "text-amber-500" : "text-slate-300 hover:text-slate-500"),
											title: isMark ? "Remove bookmark" : "Bookmark question",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: cn("size-4", isMark && "fill-amber-500") })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											className: "bg-[#00B074] hover:bg-[#009B66] text-white",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-3 fill-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice" })]
										})
									]
								})]
							}) }, item.id);
						})
					})
				})
			]
		})
	});
}
//#endregion
export { PracticeTypeBank as component };
