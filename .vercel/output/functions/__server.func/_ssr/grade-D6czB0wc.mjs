import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Check, C as Clock3, E as ChevronUp, h as Mic, k as ChevronDown, n as X, r as Volume2 } from "../_libs/lucide-react.mjs";
import { C as clamp, M as wordCount, T as formatClock, c as scoreWritingLocal, f as Badge, o as scoreObjective, p as Button, s as scoreSpeakingLocal, v as TYPE_BY_ID, w as cn } from "./router-BHjHNtZ6.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { n as isPredicted } from "./preview-D_eTqVdW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/grade-D6czB0wc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ExamShell({ typeName, itemLabel, status, remaining, total, onNext, nextLabel = "Next", nextDisabled, skill, typeId, examMode = false, onToggleExamMode, children }) {
	const ratio = total > 0 ? remaining / total : 0;
	const isRecording = status.toLowerCase().includes("recording");
	const isPrep = status.toLowerCase().includes("prep") || status.toLowerCase().includes("start");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col bg-[#F4F6F9] text-slate-800",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-slate-200 bg-white shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-3 sm:px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/practice/$skill/$type",
							params: {
								skill,
								type: typeId
							},
							className: "flex size-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
							"aria-label": "Exit Practice",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]",
								children: "APEUni"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs font-bold text-slate-800 sm:text-sm",
									children: typeName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-medium text-slate-400",
									children: itemLabel
								})]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [
							onToggleExamMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onToggleExamMode,
								className: "hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-white sm:flex",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: examMode ? "font-bold text-orange-600" : "font-bold text-[#00B074]",
									children: examMode ? "Exam Mode (Strict)" : "Practice Mode (AI)"
								})
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-slate-700 sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: remaining <= 5 ? "size-3.5 text-rose-500 animate-pulse" : "size-3.5 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: remaining <= 5 ? "text-rose-600 font-bold" : "",
									children: formatClock(remaining)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								className: "bg-[#00B074] hover:bg-[#009B66] text-white font-semibold",
								onClick: onNext,
								disabled: nextDisabled,
								children: nextLabel
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1 w-full bg-slate-100",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "exam-progress h-full transition-[transform] duration-200 ease-linear",
						style: {
							transform: `scaleX(${ratio})`,
							backgroundColor: isRecording ? "#EF4444" : isPrep ? "#00B074" : "#FF9800"
						}
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-slate-200 bg-white px-3 py-2 text-xs sm:px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: isRecording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5 font-bold text-rose-600",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-rose-600 animate-ping" }), "Recording in progress — Speak clearly into the microphone"]
						}) : isPrep ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-[#00B074] flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-3.5" }), "Preparation time: Recording will begin automatically"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-slate-600",
							children: status
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tabular-nums text-slate-500 sm:hidden",
						children: formatClock(remaining)
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "mx-auto flex w-full max-w-5xl flex-1 flex-col px-3 py-4 sm:px-4 sm:py-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7",
					children
				})
			})
		]
	});
}
var PALETTE = [
	"#1b2a41",
	"#6b8499",
	"#9a6b2f",
	"#2f6b4f",
	"#8a847a"
];
function ExamChart({ data }) {
	if (data.kind === "bar") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart, { data });
	if (data.kind === "line") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineChart, { data });
	if (data.kind === "pie") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PieChart, { data });
	if (data.kind === "process") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProcessChart, { data });
	if (data.kind === "table") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableChart, { data });
	return null;
}
function Frame({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "overflow-hidden rounded-lg bg-paper-2 shadow-[var(--shadow-border)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
			className: "border-b border-line px-4 py-2.5 font-display text-sm font-medium text-fg",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-3 py-4",
			children
		})]
	});
}
function BarChart({ data }) {
	const cats = data.categories ?? [];
	const series = data.series ?? [];
	const max = Math.max(1, ...series.flatMap((s) => s.values));
	const w = Math.max(420, cats.length * 72 + 56);
	const h = 220;
	const plotL = 40;
	const plotH = 168;
	const plotW = w - plotL - 12;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		title: data.title,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: `0 0 ${w} ${h}`,
			className: "h-auto w-full",
			role: "img",
			"aria-label": data.title,
			children: [[
				0,
				.25,
				.5,
				.75,
				1
			].map((t) => {
				const y = 16 + plotH * (1 - t);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: plotL,
					x2: w - 8,
					y1: y,
					y2: y,
					stroke: "#e7e1d6",
					strokeWidth: "1"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 34,
					y: y + 3,
					textAnchor: "end",
					fontSize: "10",
					fill: "#8a847a",
					children: Math.round(max * t)
				})] }, t);
			}), cats.map((c, i) => {
				const gw = plotW / cats.length;
				const x0 = plotL + i * gw;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [series.map((s, si) => {
					const bw = Math.min(16, (gw - 16) / series.length);
					const x = x0 + 10 + si * (bw + 3);
					const bh = (s.values[i] ?? 0) / max * plotH;
					const y = 184 - bh;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x,
						y,
						width: bw,
						height: bh,
						fill: PALETTE[si % PALETTE.length],
						rx: "1"
					}, s.name);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: x0 + gw / 2,
					y: 208,
					textAnchor: "middle",
					fontSize: "11",
					fill: "#5c5852",
					children: c
				})] }, c);
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { series: series.map((s) => s.name) })]
	});
}
function LineChart({ data }) {
	const cats = data.categories ?? [];
	const series = data.series ?? [];
	const max = Math.max(1, ...series.flatMap((s) => s.values));
	const w = 480;
	const h = 220;
	const plotL = 40;
	const plotT = 16;
	const plotW = 424;
	const plotH = 172;
	const xAt = (i) => plotL + (cats.length <= 1 ? plotW / 2 : i / (cats.length - 1) * plotW);
	const yAt = (v) => plotT + plotH * (1 - v / max);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		title: data.title,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: `0 0 ${w} ${h}`,
			className: "h-auto w-full",
			role: "img",
			"aria-label": data.title,
			children: [cats.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: xAt(i),
				y: 208,
				textAnchor: "middle",
				fontSize: "11",
				fill: "#5c5852",
				children: c
			}, c)), series.map((s, si) => {
				const d = s.values.map((v, i) => `${i === 0 ? "M" : "L"} ${xAt(i)} ${yAt(v)}`).join(" ");
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d,
					fill: "none",
					stroke: PALETTE[si % PALETTE.length],
					strokeWidth: "2.2"
				}), s.values.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: xAt(i),
					cy: yAt(v),
					r: "3.2",
					fill: PALETTE[si % PALETTE.length]
				}, i))] }, s.name);
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { series: series.map((s) => s.name) })]
	});
}
function PieChart({ data }) {
	const slices = data.slices ?? [];
	const total = slices.reduce((s, x) => s + x.value, 0) || 1;
	const cx = 110;
	const cy = 110;
	const r = 78;
	let angle = -Math.PI / 2;
	const paths = slices.map((sl, i) => {
		const a = sl.value / total * Math.PI * 2;
		const x1 = cx + r * Math.cos(angle);
		const y1 = cy + r * Math.sin(angle);
		angle += a;
		const x2 = cx + r * Math.cos(angle);
		const y2 = cy + r * Math.sin(angle);
		return {
			sl,
			i,
			d: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x2} ${y2} Z`
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		title: data.title,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-4 sm:flex-row sm:justify-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 220 220",
				className: "size-52",
				role: "img",
				"aria-label": data.title,
				children: paths.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: p.d,
					fill: PALETTE[p.i % PALETTE.length]
				}, p.sl.name))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-1.5 text-sm",
				children: slices.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-2 text-fg-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "size-2.5 rounded-sm",
							style: { background: PALETTE[i % PALETTE.length] }
						}),
						s.name,
						" · ",
						s.value,
						"%"
					]
				}, s.name))
			})]
		})
	});
}
function ProcessChart({ data }) {
	const steps = data.steps ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		title: data.title,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center",
			children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex h-10 items-center rounded-md bg-navy px-3 text-sm font-medium text-on-ink",
					children: [
						i + 1,
						". ",
						step
					]
				}), i < steps.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden text-steel sm:inline",
					children: "→"
				}) : null]
			}, step))
		})
	});
}
function TableChart({ data }) {
	const table = data.table;
	if (!table) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		title: data.title,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-80 text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
					className: "border-b border-line",
					children: table.headers.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-2 py-2 font-medium text-fg",
						children: h
					}, h))
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: table.rows.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
					className: "border-b border-line/60",
					children: row.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-2 py-2 text-fg-muted",
						children: c
					}, j))
				}, i)) })]
			})
		})
	});
}
function Legend({ series }) {
	if (!series.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-2 flex flex-wrap gap-3 px-1 text-xs text-fg-muted",
		children: series.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-center gap-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "size-2 rounded-sm",
				style: { background: PALETTE[i % PALETTE.length] }
			}), s]
		}, s))
	});
}
function TaskBody({ question, answer, onChange, disabled }) {
	const q = question;
	if (q.type === "intro") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptCard, { text: q.prompt });
	if (q.type === "ra") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Passage, { text: q.text });
	if (q.type === "rs" || q.type === "asq" || q.type === "wfd") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-slate-200 bg-slate-50/80 p-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-slate-600",
			children: "Audio prompt plays automatically. Listen carefully once."
		}), q.type === "wfd" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "text-xs font-semibold text-slate-500",
				children: "Type the exact sentence you heard:"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				className: "mt-1.5 min-h-28 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-base text-slate-800 outline-none focus:border-[#00B074] focus:ring-2 focus:ring-[#00B074]/20",
				value: textOf(answer),
				disabled,
				onChange: (e) => onChange({
					kind: "text",
					value: e.target.value
				}),
				placeholder: "Type the sentence here..."
			})]
		}) : null]
	});
	if (q.type === "di") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamChart, { data: q.chart });
	if (q.type === "rtl") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptCard, {
		kicker: "Lecture Topic",
		text: q.lectureTitle,
		hint: "Take notes on key ideas and details while the lecture plays."
	});
	if (q.type === "sgd") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptCard, {
		kicker: "Group Discussion Topic",
		text: q.topic,
		hint: "Three speakers will discuss this topic. Summarize all three viewpoints in your response."
	});
	if (q.type === "rts") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptCard, {
		kicker: "Real-Life Situation",
		text: q.situation
	});
	if (q.type === "swt") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteBox, {
		passage: q.passage,
		value: textOf(answer),
		onChange: (v) => onChange({
			kind: "text",
			value: v
		}),
		min: q.minWords,
		max: q.maxWords,
		disabled,
		rows: 5,
		placeholder: "Write a single summary sentence of 5–75 words that expresses the key point of the passage."
	});
	if (q.type === "essay") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteBox, {
		passage: q.prompt,
		value: textOf(answer),
		onChange: (v) => onChange({
			kind: "text",
			value: v
		}),
		min: q.minWords,
		max: q.maxWords,
		disabled,
		rows: 12,
		placeholder: "Write 200–300 words. Support your opinion with clear reasons and examples."
	});
	if (q.type === "sst") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WriteBox, {
		value: textOf(answer),
		onChange: (v) => onChange({
			kind: "text",
			value: v
		}),
		min: q.minWords,
		max: q.maxWords,
		disabled,
		rows: 8,
		placeholder: "Write a 50–70 word summary of the spoken lecture."
	});
	if (q.type === "rwfib") {
		const list = listOf(answer, q.blanks.length);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-xl border border-slate-200 bg-white p-5 leading-loose text-slate-800 sm:text-lg",
			children: q.segments.map((seg, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [seg, q.blanks[i] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				className: "mx-1 inline-block h-8 min-w-32 rounded-md border border-slate-300 bg-slate-50 px-2 text-sm font-medium text-slate-800 outline-none focus:border-[#00B074] focus:bg-white",
				value: list[i] ?? "",
				disabled,
				onChange: (e) => {
					const next = [...list];
					next[i] = e.target.value;
					onChange({
						kind: "list",
						value: next
					});
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "-- Select --"
				}), q.blanks[i].options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: o,
					children: o
				}, o))]
			}) : null] }, i))
		});
	}
	if (q.type === "rfib") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DragBlanks, {
		segments: q.segments,
		bank: q.wordBank,
		values: listOf(answer, q.blanks.length),
		onChange: (value) => onChange({
			kind: "list",
			value
		}),
		disabled
	});
	if (q.type === "lfib") {
		const list = listOf(answer, q.answers.length);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-xl border border-slate-200 bg-white p-5 leading-loose text-slate-800 sm:text-base",
			children: q.segments.map((seg, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [seg, i < q.answers.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "mx-1 inline-block h-8 w-32 rounded-md border border-slate-300 bg-slate-50 px-2 text-sm font-medium text-slate-800 outline-none focus:border-[#00B074] focus:bg-white",
				value: list[i] ?? "",
				disabled,
				onChange: (e) => {
					const next = [...list];
					next[i] = e.target.value;
					onChange({
						kind: "list",
						value: next
					});
				}
			}) : null] }, i))
		});
	}
	if (q.type === "rmcma" || q.type === "rmcsa" || q.type === "lmcma" || q.type === "lmcsa" || q.type === "hcs" || q.type === "smw") {
		const selected = new Set(listOf(answer, 0));
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				q.passage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Passage, { text: q.passage }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-lg bg-slate-50 p-3 text-sm font-bold text-slate-800",
					children: q.prompt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2.5",
					children: q.options.map((opt) => {
						const on = selected.has(opt);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled,
							onClick: () => {
								if (q.multiple) {
									const next = new Set(selected);
									if (on) next.delete(opt);
									else next.add(opt);
									onChange({
										kind: "list",
										value: [...next]
									});
								} else onChange({
									kind: "list",
									value: [opt]
								});
							},
							className: cn("flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm leading-relaxed transition-all", on ? "border-[#00B074] bg-[#E6F7F1] text-slate-900 font-medium shadow-xs" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border transition-colors", q.multiple ? "rounded-md" : "rounded-full", on ? "border-[#00B074] bg-[#00B074] text-white" : "border-slate-300 bg-white"),
								children: on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3" }) : null
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
						}) }, opt);
					})
				})
			]
		});
	}
	if (q.type === "rop") {
		const order = listOf(answer, q.paragraphs.length);
		const ids = order.length === q.paragraphs.length ? order : q.paragraphs.map((p) => p.id);
		const byId = Object.fromEntries(q.paragraphs.map((p) => [p.id, p]));
		const move = (i, dir) => {
			const j = i + dir;
			if (j < 0 || j >= ids.length) return;
			const next = [...ids];
			const tmp = next[i];
			next[i] = next[j];
			next[j] = tmp;
			onChange({
				kind: "list",
				value: next
			});
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 font-medium",
				children: "Use the arrow buttons to arrange the paragraphs into their original chronological order:"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-2.5",
				children: ids.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 shadow-xs hover:border-[#00B074]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-0.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex size-7 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30",
								onClick: () => move(i, -1),
								disabled: disabled || i === 0,
								"aria-label": "Move up",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex size-7 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30",
								onClick: () => move(i, 1),
								disabled: disabled || i === ids.length - 1,
								"aria-label": "Move down",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#E6F7F1] text-xs font-bold text-[#00B074]",
							children: i + 1
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 text-sm text-slate-800 leading-relaxed",
							children: byId[id]?.text
						})
					]
				}, id))
			})]
		});
	}
	if (q.type === "hiw") {
		const clicked = new Set(answer.kind === "index" ? answer.value : []);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-xl border border-slate-200 bg-white p-5 leading-loose text-slate-800 sm:text-lg",
			children: q.words.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled,
				onClick: () => {
					const next = new Set(clicked);
					if (next.has(i)) next.delete(i);
					else next.add(i);
					onChange({
						kind: "index",
						value: [...next]
					});
				},
				className: cn("mr-1.5 rounded px-1 py-0.5 transition-colors", clicked.has(i) ? "bg-rose-100 font-bold text-rose-700 underline decoration-2 decoration-rose-500" : "hover:bg-slate-100 text-slate-800"),
				children: w.text
			}, `${w.text}-${i}`))
		});
	}
	return null;
}
function textOf(a) {
	return a.kind === "text" ? a.value : "";
}
function listOf(a, len) {
	if (a.kind !== "list") return Array.from({ length: len }, () => "");
	if (!len) return a.value;
	return Array.from({ length: len }, (_, i) => a.value[i] ?? "");
}
function Passage({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-base leading-relaxed text-slate-800 sm:text-lg font-medium",
			children: text
		})
	});
}
function PromptCard({ kicker, text, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-slate-200 bg-slate-50/60 p-5 shadow-xs",
		children: [
			kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-1.5 text-xs font-bold uppercase tracking-wider text-[#00B074]",
				children: kicker
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-base leading-relaxed text-slate-800 sm:text-lg font-medium",
				children: text
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-slate-500",
				children: hint
			}) : null
		]
	});
}
function WriteBox({ passage, value, onChange, min, max, disabled, rows, placeholder }) {
	const n = wordCount(value);
	const ok = n >= min && n <= max;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-5 lg:grid-cols-2",
		children: [passage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-h-[50vh] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/70 p-5 shadow-xs lg:max-h-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-slate-700",
				children: passage
			})
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("space-y-2", !passage && "lg:col-span-2"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-slate-600",
					children: "Your Response:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("rounded-full px-2.5 py-0.5 font-bold tabular-nums", ok ? "bg-[#E6F7F1] text-[#00B074]" : n > max ? "bg-rose-100 text-rose-600" : "bg-slate-100 text-slate-500"),
					children: [
						n,
						" words · Target: ",
						min,
						"–",
						max,
						" words"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				rows,
				disabled,
				value,
				placeholder,
				onChange: (e) => onChange(e.target.value),
				className: "w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 leading-relaxed outline-none focus:border-[#00B074] focus:ring-2 focus:ring-[#00B074]/20 shadow-xs"
			})]
		})]
	});
}
function DragBlanks({ segments, bank, values, onChange, disabled }) {
	const used = new Set(values.filter(Boolean));
	const remaining = bank.filter((w) => !used.has(w));
	const place = (word, index) => {
		const next = [...values];
		next[index] = word;
		onChange(next);
	};
	const clear = (index) => {
		const next = [...values];
		next[index] = "";
		onChange(next);
	};
	const empty = (0, import_react.useMemo)(() => values.findIndex((v) => !v), [values]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-xl border border-slate-200 bg-white p-5 leading-loose text-slate-800 sm:text-base",
			children: segments.map((seg, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [seg, i < values.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled,
				onClick: () => clear(i),
				className: cn("mx-1 inline-flex h-8 min-w-24 items-center justify-center rounded-lg border px-3 text-xs font-bold transition-all", values[i] ? "border-[#00B074] bg-[#00B074] text-white shadow-xs" : "border-dashed border-slate-300 bg-slate-50 text-slate-400 hover:border-[#00B074]"),
				children: values[i] || "[ Blank ]"
			}) : null] }, i))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-bold uppercase tracking-wider text-slate-500",
				children: "Word Bank (Tap to fill gap):"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: remaining.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: disabled || empty < 0,
					onClick: () => empty >= 0 && place(w, empty),
					className: "rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:border-[#00B074] hover:text-[#00B074] active:scale-95 disabled:opacity-40",
					children: w
				}, w))
			})]
		})]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var synthesizeSpeech = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("14f1e1cf62aba293df5fce15d7fa379c0321b73b946e0b0a2eeb3c781c0b5d5f"));
var transcribeAudio = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("0e691e231b3ca4fda0a9b7074385edc1bc5e2f29e0270d9863dddac1bde2cfff"));
var scoreWithGrok = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("7dffc8e6ff3ed376ca3acff9afc301e09894f12cf4280ebf47b823304dd3d231"));
var urlCache = /* @__PURE__ */ new Map();
async function playBeep(freq = 880, ms = 180) {
	const ctx = new AudioContext();
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	osc.frequency.value = freq;
	osc.type = "sine";
	gain.gain.value = .08;
	osc.connect(gain);
	gain.connect(ctx.destination);
	osc.start();
	await new Promise((r) => setTimeout(r, ms));
	osc.stop();
	await ctx.close();
}
function speakBrowser(text) {
	return new Promise((resolve) => {
		const u = new SpeechSynthesisUtterance(text);
		u.rate = .92;
		u.lang = "en-GB";
		const voices = window.speechSynthesis.getVoices();
		const pick = voices.find((v) => v.lang.startsWith("en-GB")) ?? voices.find((v) => v.lang.startsWith("en"));
		if (pick) u.voice = pick;
		u.onend = () => resolve();
		u.onerror = () => resolve();
		window.speechSynthesis.cancel();
		window.speechSynthesis.speak(u);
	});
}
async function playPrompt(text, voice = "eve") {
	const cacheKey = `${voice}::${text}`;
	const cached = urlCache.get(cacheKey);
	if (cached) {
		await playUrl(cached);
		return;
	}
	try {
		const res = await synthesizeSpeech({ data: {
			text,
			voice
		} });
		if (res.ok) {
			urlCache.set(cacheKey, res.audio);
			await playUrl(res.audio);
			return;
		}
	} catch {}
	await speakBrowser(text);
}
function playUrl(url) {
	return new Promise((resolve, reject) => {
		const audio = new Audio(url);
		audio.onended = () => resolve();
		audio.onerror = () => reject(/* @__PURE__ */ new Error("audio"));
		audio.play().catch(reject);
	});
}
function stopSpeech() {
	window.speechSynthesis?.cancel();
}
async function startRecording() {
	const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
	const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : MediaRecorder.isTypeSupported("audio/mp4") ? "audio/mp4" : "";
	const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : void 0);
	const chunks = [];
	rec.ondataavailable = (e) => {
		if (e.data.size) chunks.push(e.data);
	};
	let live = "";
	const SR = window.SpeechRecognition ?? window.webkitSpeechRecognition;
	let recognition = null;
	if (SR) {
		recognition = new SR();
		recognition.lang = "en-US";
		recognition.continuous = true;
		recognition.interimResults = true;
		recognition.onresult = (ev) => {
			let t = "";
			for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript + " ";
			live = t.trim();
		};
		try {
			recognition.start();
		} catch {
			recognition = null;
		}
	}
	rec.start();
	return { stop: () => new Promise((resolve) => {
		rec.onstop = () => {
			stream.getTracks().forEach((t) => t.stop());
			try {
				recognition?.stop();
			} catch {}
			resolve({
				blob: new Blob(chunks, { type: rec.mimeType || "audio/webm" }),
				transcript: live
			});
		};
		if (rec.state === "inactive") {
			stream.getTracks().forEach((t) => t.stop());
			resolve({
				blob: new Blob(chunks, { type: "audio/webm" }),
				transcript: live
			});
			return;
		}
		rec.stop();
	}) };
}
async function blobToBase64(blob) {
	const buf = await blob.arrayBuffer();
	const bytes = new Uint8Array(buf);
	let binary = "";
	const chunk = 32768;
	for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
	return btoa(binary);
}
function initialAnswer(q) {
	if (q.type === "rop") return {
		kind: "list",
		value: shuffle(q.paragraphs.map((p) => p.id))
	};
	if (q.type === "rwfib") return {
		kind: "list",
		value: q.blanks.map(() => "")
	};
	if (q.type === "rfib") return {
		kind: "list",
		value: q.blanks.map(() => "")
	};
	if (q.type === "lfib") return {
		kind: "list",
		value: q.answers.map(() => "")
	};
	if (q.type === "hiw") return {
		kind: "index",
		value: []
	};
	if (q.type === "rmcma" || q.type === "rmcsa" || q.type === "lmcma" || q.type === "lmcsa" || q.type === "hcs" || q.type === "smw") return {
		kind: "list",
		value: []
	};
	return {
		kind: "text",
		value: ""
	};
}
function shuffle(arr) {
	const a = [...arr];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}
function needsMic(q) {
	return [
		"intro",
		"ra",
		"rs",
		"di",
		"rtl",
		"asq",
		"sgd",
		"rts"
	].includes(q.type);
}
function needsAudio(q) {
	return Boolean(q.audioText || q.audioTurns?.length);
}
function firstPhase(q) {
	if (needsAudio(q)) return "audio";
	if (q.prepSeconds > 0) return "prep";
	if (needsMic(q)) return "record";
	return "answer";
}
function ExamPlayer({ question, index, total, allowReplay, onSubmit }) {
	const q = question;
	const meta = TYPE_BY_ID[q.type];
	const [phase, setPhase] = (0, import_react.useState)(() => firstPhase(q));
	const [remaining, setRemaining] = (0, import_react.useState)(() => needsAudio(q) ? 8 : q.prepSeconds || q.recordSeconds || q.responseSeconds || 120);
	const [totalSlot, setTotalSlot] = (0, import_react.useState)(() => remaining);
	const [answer, setAnswer] = (0, import_react.useState)(() => initialAnswer(q));
	const [status, setStatus] = (0, import_react.useState)("Starting");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [audioDone, setAudioDone] = (0, import_react.useState)(!needsAudio(q));
	const [examMode, setExamMode] = (0, import_react.useState)(false);
	const [playbackSpeed, setPlaybackSpeed] = (0, import_react.useState)(1);
	const recRef = (0, import_react.useRef)(null);
	const phaseRef = (0, import_react.useRef)(phase);
	const answerRef = (0, import_react.useRef)(answer);
	const busyRef = (0, import_react.useRef)(busy);
	const onSubmitRef = (0, import_react.useRef)(onSubmit);
	phaseRef.current = phase;
	answerRef.current = answer;
	busyRef.current = busy;
	onSubmitRef.current = onSubmit;
	const beginRecord = (0, import_react.useCallback)(async () => {
		if (!needsMic(q)) {
			setPhase("answer");
			const t = q.responseSeconds || 120;
			setTotalSlot(t);
			setRemaining(t);
			setStatus("Answer the question");
			return;
		}
		setStatus("Starting microphone...");
		try {
			await playBeep();
			recRef.current = await startRecording();
			setPhase("record");
			setTotalSlot(q.recordSeconds || 15);
			setRemaining(q.recordSeconds || 15);
			setStatus("Recording");
		} catch {
			setPhase("answer");
			setStatus("Microphone blocked — type transcript below");
			setTotalSlot(q.recordSeconds || 40);
			setRemaining(q.recordSeconds || 40);
		}
	}, [q]);
	const beginPrep = (0, import_react.useCallback)(() => {
		const t = q.prepSeconds || 0;
		if (t <= 0) {
			beginRecord();
			return;
		}
		setPhase("prep");
		setTotalSlot(t);
		setRemaining(t);
		setStatus(`Preparation time: ${t}s`);
	}, [q.prepSeconds, beginRecord]);
	const beginAnswer = (0, import_react.useCallback)(() => {
		setPhase("answer");
		const t = q.responseSeconds || (q.type === "wfd" ? 25 : 90);
		setTotalSlot(t);
		setRemaining(t);
		setStatus("Answer the question");
	}, [q]);
	const playAudio = (0, import_react.useCallback)(async () => {
		const words = q.audioTurns?.reduce((n, t) => n + t.text.split(/\s+/).length, 0) ?? q.audioText?.split(/\s+/).length ?? 20;
		const secs = Math.max(10, Math.round(words / 2.2));
		setPhase("audio");
		setStatus("Audio playing...");
		setTotalSlot(secs);
		setRemaining(secs);
		try {
			if (q.audioTurns?.length) for (const turn of q.audioTurns) {
				setStatus(`${turn.speaker} speaking...`);
				await playPrompt(turn.text, turn.voice);
			}
			else if (q.audioText) await playPrompt(q.audioText, q.audioVoice ?? "eve");
		} catch {
			setStatus("Audio finished");
		}
		setAudioDone(true);
		if (needsMic(q)) beginPrep();
		else beginAnswer();
	}, [
		q,
		beginPrep,
		beginAnswer
	]);
	const finish = (0, import_react.useCallback)(async () => {
		if (busyRef.current) return;
		busyRef.current = true;
		setBusy(true);
		stopSpeech();
		let transcript = "";
		let audioBase64;
		let mimeType;
		if (recRef.current) {
			const rec = await recRef.current.stop();
			recRef.current = null;
			transcript = rec.transcript;
			if (rec.blob.size > 200) {
				audioBase64 = await blobToBase64(rec.blob);
				mimeType = rec.blob.type;
			}
		}
		const current = answerRef.current;
		const value = current.kind === "text" ? current.value : current.kind === "list" ? current.value : current.value;
		if (current.kind === "text" && current.value.trim()) transcript = current.value;
		onSubmitRef.current({
			answer: value,
			transcript,
			audioBase64,
			mimeType
		});
	}, []);
	const beginRecordRef = (0, import_react.useRef)(beginRecord);
	const finishRef = (0, import_react.useRef)(finish);
	beginRecordRef.current = beginRecord;
	finishRef.current = finish;
	(0, import_react.useEffect)(() => {
		setAnswer(initialAnswer(q));
		setAudioDone(!needsAudio(q));
		recRef.current = null;
		stopSpeech();
		const p = firstPhase(q);
		setPhase(p);
		if (p === "audio") playAudio();
		else if (p === "prep") beginPrep();
		else if (p === "record") beginRecord();
		else beginAnswer();
		return () => {
			stopSpeech();
			recRef.current?.stop();
		};
	}, [q.id]);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => {
			if (phaseRef.current === "audio") return;
			setRemaining((r) => {
				if (r <= 1) {
					window.clearInterval(id);
					const p = phaseRef.current;
					if (p === "prep") beginRecordRef.current();
					else if (p === "record" || p === "answer") finishRef.current();
					return 0;
				}
				return r - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [phase, q.id]);
	const replay = async () => {
		if (!allowReplay || !needsAudio(q)) return;
		setStatus("Replaying audio...");
		try {
			if (q.audioTurns?.length) for (const turn of q.audioTurns) await playPrompt(turn.text, turn.voice);
			else if (q.audioText) await playPrompt(q.audioText, q.audioVoice ?? "eve");
		} finally {
			setStatus(phase === "record" ? "Recording" : "Answer the question");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExamShell, {
		typeName: meta.name,
		itemLabel: `${meta.shortName} #${index + 1} / ${total}`,
		status,
		remaining,
		total: totalSlot,
		onNext: () => void finish(),
		nextLabel: busy ? "Scoring with AI…" : "Submit & Score",
		nextDisabled: busy || phase === "audio" && !audioDone,
		skill: q.skill,
		typeId: q.type,
		examMode,
		onToggleExamMode: () => setExamMode((v) => !v),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]",
							children: [
								meta.shortName,
								" #",
								index + 1
							]
						}),
						isPredicted(q.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "hot",
							children: "🔥 High Frequency Prediction"
						}) : null,
						meta.newIn2026 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "new",
							children: "🆕 August 2026"
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-slate-400",
					children: ["Scoring: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-slate-700",
						children: meta.scoring
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-5 max-w-3xl text-sm leading-relaxed text-slate-700 font-medium",
				children: q.instruction
			}),
			phase === "record" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 rounded-xl border border-rose-200 bg-rose-50/60 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex size-3.5 rounded-full bg-rose-600 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-rose-700",
						children: "Microphone Recording Active"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-rose-500",
						children: "Speak naturally at 140–160 words/min without long pauses"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 h-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 bg-rose-500 rounded-full animate-[sound-wave-1_0.6s_ease-in-out_infinite]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 bg-rose-500 rounded-full animate-[sound-wave-2_0.8s_ease-in-out_infinite]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 bg-rose-500 rounded-full animate-[sound-wave-3_0.5s_ease-in-out_infinite]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 bg-rose-500 rounded-full animate-[sound-wave-1_0.7s_ease-in-out_infinite]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 bg-rose-500 rounded-full animate-[sound-wave-2_0.6s_ease-in-out_infinite]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 bg-rose-500 rounded-full animate-[sound-wave-3_0.9s_ease-in-out_infinite]" })
					]
				})]
			}) : null,
			phase === "prep" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 rounded-xl border border-[#00B074]/30 bg-[#E6F7F1] p-4 flex items-center justify-between gap-3 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-7 items-center justify-center rounded-full bg-[#00B074] text-white font-bold text-xs",
						children: remaining
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-bold text-[#00B074]",
						children: [
							"Preparation Time: ",
							remaining,
							"s remaining"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Read through the prompt and organize your thoughts."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "xs",
					variant: "default",
					onClick: () => void beginRecord(),
					className: "bg-[#00B074] hover:bg-[#009B66]",
					children: "Start Now"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskBody, {
				question: q,
				answer,
				onChange: setAnswer,
				disabled: busy || phase === "audio" || phase === "prep"
			}),
			needsMic(q) && phase === "answer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "text-xs font-semibold text-slate-500",
					children: "Microphone fallback transcript:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "min-h-24 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none focus:border-[#00B074] focus:bg-white",
					placeholder: "Type what you would say to test AI scoring...",
					value: answer.kind === "text" ? answer.value : "",
					onChange: (e) => setAnswer({
						kind: "text",
						value: e.target.value
					})
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [allowReplay && needsAudio(q) && audioDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: () => void replay(),
						className: "border-slate-200 text-slate-700 hover:border-[#00B074] hover:text-[#00B074]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4 mr-1 text-[#00B074]" }), "Replay Audio"]
					}) : null, needsMic(q) && phase !== "record" && phase !== "audio" && phase !== "prep" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "record",
						size: "sm",
						onClick: () => void beginRecord(),
						className: "bg-rose-600 hover:bg-rose-700 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-4 mr-1" }), "Re-Record"]
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "Pearson Official Academic Simulation · AI Marking Engine v4.8"
				})]
			})
		]
	});
}
function sourceText(q) {
	if (q.type === "ra") return q.text;
	if (q.type === "rs" || q.type === "wfd") return q.sentence;
	if (q.type === "di") return `${q.chart.title}. ${(q.keyPoints ?? []).join("; ")}`;
	if (q.type === "rtl") return q.audioText ?? q.lectureTitle;
	if (q.type === "asq") return q.audioText ?? "";
	if (q.type === "rts") return q.situation;
	if (q.type === "sgd") return (q.audioTurns ?? []).map((t) => `${t.speaker}: ${t.text}`).join("\n");
	if (q.type === "swt") return q.passage;
	if (q.type === "essay") return q.prompt;
	if (q.type === "sst") return q.audioText ?? "";
	return q.instruction;
}
function traitsFromAi(parsed, q) {
	const num = (v, max) => typeof v === "number" ? clamp(v, 0, max) : null;
	const out = [];
	const content = num(parsed.content, 5);
	if (content != null) out.push({
		name: "Content",
		score: content,
		max: 5,
		note: "Task fulfilment against key points."
	});
	if ([
		"intro",
		"ra",
		"rs",
		"di",
		"rtl",
		"asq",
		"sgd",
		"rts"
	].includes(q.type)) {
		const f = num(parsed.oralFluency, 5);
		const p = num(parsed.pronunciation, 5);
		if (f != null) out.push({
			name: "Oral fluency",
			score: f,
			max: 5,
			note: "Rhythm, phrasing, hesitation."
		});
		if (p != null) out.push({
			name: "Pronunciation",
			score: p,
			max: 5,
			note: "Intelligibility of vowels, consonants and stress."
		});
	}
	if (q.type === "rts") {
		const a = num(parsed.appropriacy, 5);
		if (a != null) out.push({
			name: "Appropriacy",
			score: a,
			max: 5,
			note: "Tone and usefulness for the situation."
		});
	}
	if ([
		"swt",
		"essay",
		"sst"
	].includes(q.type)) {
		const form = num(parsed.form, 2);
		const g = num(parsed.grammar, 2);
		const v = num(parsed.vocabulary, 2);
		const s = num(parsed.spelling, 2);
		if (form != null) out.push({
			name: "Form",
			score: form,
			max: 2,
			note: "Word count and required shape."
		});
		if (g != null) out.push({
			name: "Grammar",
			score: g,
			max: 2,
			note: "Control of sentence structure."
		});
		if (v != null) out.push({
			name: "Vocabulary",
			score: v,
			max: 2,
			note: "Precision and range."
		});
		if (s != null) out.push({
			name: "Spelling",
			score: s,
			max: 2,
			note: "Accuracy of written forms."
		});
	}
	if (q.type === "essay") {
		const d = num(parsed.development, 5);
		if (d != null) out.push({
			name: "Development",
			score: d,
			max: 5,
			note: "Structure, coherence, supporting detail."
		});
	}
	return out;
}
async function gradeSubmission(q, payload) {
	const objective = scoreObjective(q, payload.answer);
	if (objective && q.type !== "intro") {
		if (q.type === "asq" && payload.transcript && !objective.overall) {
			const again = scoreObjective(q, payload.transcript);
			if (again) return {
				...again,
				transcript: payload.transcript
			};
		}
		return {
			...objective,
			transcript: payload.transcript || objective.transcript
		};
	}
	if (q.type === "intro") return objective ?? {
		overall: 0,
		traits: [],
		skills: {},
		feedback: "Not scored.",
		transcript: payload.transcript
	};
	let transcript = payload.transcript?.trim() ?? "";
	if (!transcript && payload.audioBase64) try {
		const stt = await transcribeAudio({ data: {
			audioBase64: payload.audioBase64,
			mimeType: payload.mimeType || "audio/webm"
		} });
		if (stt.ok) transcript = stt.text;
	} catch {}
	if (!transcript && typeof payload.answer === "string") transcript = payload.answer;
	const local = q.type === "swt" || q.type === "essay" || q.type === "sst" ? scoreWritingLocal(q, transcript) : scoreSpeakingLocal(q, transcript);
	try {
		const ai = await scoreWithGrok({ data: {
			type: q.type,
			instruction: q.instruction,
			source: sourceText(q),
			keyPoints: q.keyPoints ?? [],
			response: transcript,
			minWords: "minWords" in q ? q.minWords : void 0,
			maxWords: "maxWords" in q ? q.maxWords : void 0
		} });
		if (ai.ok) {
			const parsed = ai.scores;
			const overall = typeof parsed.overall90 === "number" ? clamp(Math.round(parsed.overall90), 10, 90) : local.overall;
			const skills = {};
			for (const s of q.skillsScored) skills[s] = overall;
			const missed = parsed.missed ?? [];
			const template = parsed.template === true;
			const traits = traitsFromAi(parsed, q);
			return {
				overall: template ? 10 : overall,
				traits: traits.length ? traits : local.traits,
				skills,
				feedback: (parsed.feedback ?? local.feedback) + (template ? " Memorised template detected — content scored at zero per 2026 rules." : "") + (missed.length ? ` Missed: ${missed.join("; ")}.` : ""),
				transcript,
				modelAnswer: q.modelAnswer,
				ai: true
			};
		}
	} catch {}
	return {
		...local,
		transcript
	};
}
//#endregion
export { gradeSubmission as n, playPrompt as r, ExamPlayer as t };
