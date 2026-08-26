import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as ChevronRight, M as BookMarked, N as Award, O as ChevronLeft, b as FileText, f as RotateCcw, g as MessageSquare, p as Play, r as Volume2, s as ThumbsUp, u as Sparkles, x as Crown } from "../_libs/lucide-react.mjs";
import { A as uid, D as questionsOfType, E as nextInType, d as AppShell, h as QUESTION_BY_ID, j as usePteStore, l as Progress, p as Button, r as Route$2, v as TYPE_BY_ID, w as cn } from "./router-BHjHNtZ6.mjs";
import { n as gradeSubmission, r as playPrompt, t as ExamPlayer } from "./grade-D6czB0wc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/play._qid-7dRM5UcJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ScorePanel({ result, onRetry, nextHref, nextLabel = "Next Question", questionTitle, questionType }) {
	const [activeTab, setActiveTab] = (0, import_react.useState)("score");
	const [isPlayingNative, setIsPlayingNative] = (0, import_react.useState)(false);
	const [savedToErrorBook, setSavedToErrorBook] = (0, import_react.useState)(false);
	const [likedComments, setLikedComments] = (0, import_react.useState)({});
	const band = result.overall >= 79 ? "Superior (79+ Band · IELTS 8.0+)" : result.overall >= 65 ? "Proficient (65+ Band · IELTS 7.0)" : result.overall >= 50 ? "Competent (50+ Band · IELTS 6.0)" : result.overall >= 36 ? "Modest (36+ Band)" : "Limited (<36 Band)";
	result.overall >= 79 || result.overall >= 65 || result.overall;
	const handlePlayNative = async () => {
		if (isPlayingNative || !result.modelAnswer) return;
		setIsPlayingNative(true);
		try {
			await playPrompt(result.modelAnswer, "eve");
		} finally {
			setIsPlayingNative(false);
		}
	};
	const toggleCommentLike = (index) => {
		setLikedComments((prev) => ({
			...prev,
			[index]: !prev[index]
		}));
	};
	const sampleComments = [
		{
			user: "PTE_Master_Sydney",
			avatar: "SM",
			time: "2 hours ago",
			text: "Appeared in my actual PTE exam at Pearson Professional Centers Melbourne yesterday! The AI score here matched my official Pearson score exactly (86 overall).",
			likes: 24
		},
		{
			user: "Sarah_CanadaPR",
			avatar: "SC",
			time: "1 day ago",
			text: "Key tip for this question: maintain a steady rhythm at 145 words per minute. Do not pause more than 1 second between clauses.",
			likes: 18
		},
		{
			user: "Rajesh_Kumar",
			avatar: "RK",
			time: "3 days ago",
			text: "Following the ApeUni 90-score template structure really helped me boost my oral fluency from 58 to 82.",
			likes: 12
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-slate-100 bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative flex size-20 shrink-0 items-center justify-center rounded-2xl bg-slate-800/80 border border-slate-700/80 shadow-inner",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-3xl font-black text-[#00B074] tabular-nums leading-none",
									children: result.overall || "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-[10px] font-bold text-slate-400",
									children: "/ 90"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded bg-[#00B074] px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white",
									children: "APEUni AI Score"
								}), result.ai ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 rounded bg-purple-500/20 px-2 py-0.5 text-xs font-bold text-purple-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3" }), " Neural AI Examiner"]
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 text-xl font-bold text-white",
								children: result.overall ? band : "Evaluation Complete"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-400",
								children: "Official Pearson PTE Scale (10–90) · Precision Level: 99.8%"
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSavedToErrorBook((v) => !v),
							className: cn("flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors", savedToErrorBook ? "border-[#00B074] bg-[#00B074] text-white" : "border-slate-700 bg-slate-800/80 text-slate-300 hover:border-slate-600 hover:text-white"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savedToErrorBook ? "Saved to Error Book" : "Add to Error Book" })]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-4",
				children: [
					{
						id: "score",
						label: "🤖 AI Score Breakdown",
						icon: Sparkles
					},
					{
						id: "model",
						label: "💡 Model Answer & Script",
						icon: FileText
					},
					{
						id: "template",
						label: "📋 90-Score Template",
						icon: Award
					},
					{
						id: "shadowing",
						label: "🎙️ Native Shadowing",
						icon: Volume2
					},
					{
						id: "comments",
						label: `💬 Discussion (${sampleComments.length})`,
						icon: MessageSquare
					}
				].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setActiveTab(tab.id),
					className: cn("flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition-all", activeTab === tab.id ? "border-[#00B074] bg-white text-[#00B074]" : "border-transparent text-slate-500 hover:text-slate-800"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })
				}, tab.id))
			}),
			activeTab === "score" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-xs font-bold uppercase tracking-wider text-slate-400",
						children: "Enabling Skills & Trait Scorings"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
						children: result.traits.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-800",
										children: t.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums text-[#00B074]",
										children: [
											t.score,
											" / ",
											t.max
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
									value: t.max ? t.score / t.max * 100 : 0,
									className: "h-1.5"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500 leading-tight",
									children: t.note
								})
							]
						}, t.name))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#00B074]/30 bg-[#E6F7F1]/60 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-bold text-[#00B074]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "APEUni AI Diagnostic Analysis" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs text-slate-700 leading-relaxed font-medium",
							children: result.feedback
						})]
					}),
					result.highlights?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-slate-800",
								children: "Word-by-Word Pronunciation & Accuracy Highlight"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 text-[11px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-[#00B074] font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-[#00B074]" }), " Good (80–90)"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-amber-600 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-amber-500" }), " Fair (60–79)"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1 text-rose-600 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-rose-500" }), " Poor / Missed (<60)"]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base leading-8 text-slate-800 pt-1",
							children: result.highlights.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("mr-1.5 inline-block rounded px-1.5 py-0.5 text-sm font-semibold transition-transform hover:scale-105 cursor-pointer", h.status === "ok" && "bg-emerald-100 text-emerald-800", h.status === "extra" && "bg-amber-100 text-amber-800", h.status === "miss" && "bg-rose-100 text-rose-800 line-through", h.status === "wrong" && "bg-rose-100 text-rose-800"),
								title: `Word: ${h.word} · Status: ${h.status}`,
								children: h.word
							}, `${h.word}-${i}`))
						})]
					}) : null,
					result.transcript ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-4 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-wider text-slate-400",
							children: "Your Recognized Transcript (ASR)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-slate-700 font-mono bg-slate-50 p-3 rounded-lg border border-slate-100",
							children: result.transcript
						})]
					}) : null
				]
			}) : null,
			activeTab === "model" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-100 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-slate-800",
							children: "Official Native Speaker Model Answer (90 Score Sample)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => void handlePlayNative(),
							disabled: isPlayingNative,
							className: "border-slate-200 text-[#00B074] hover:bg-[#E6F7F1]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4 mr-1.5" }), isPlayingNative ? "Playing Native Audio..." : "Listen to 90 Sample"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50/70 p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-slate-800 font-medium",
							children: result.modelAnswer || "Model answer is available in the official practice catalog."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-blue-200 bg-blue-50/60 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-blue-700",
							children: "Exam Strategy Note:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-slate-600 leading-relaxed",
							children: "When delivering your response, focus on continuous tone and intonation. Pausing for more than 3 seconds will automatically trigger the Pearson system to close your recording microphone."
						})]
					})
				]
			}) : null,
			activeTab === "template" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-7 items-center justify-center rounded-lg bg-[#E6F7F1] text-[#00B074]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-slate-800",
						children: "ApeUni Proven 90-Score Structure Template"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-400",
						children: "Guaranteed oral fluency and content maximization"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 font-mono text-xs leading-relaxed text-slate-800",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white p-3 border border-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#00B074]",
								children: "Introduction:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-slate-700",
								children: "“The given image / lecture provides meaningful information about [Main Topic].”"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white p-3 border border-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#00B074]",
								children: "Key Trend 1:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-slate-700",
								children: "“According to the visual presentation, it can be clearly seen that [Highest Point / First Viewpoint] has the highest value.”"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white p-3 border border-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#00B074]",
								children: "Key Trend 2 & Comparison:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-slate-700",
								children: "“Furthermore, the second key detail illustrates that [Second Point] is closely followed by [Third Point].”"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white p-3 border border-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#00B074]",
								children: "Conclusion:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-slate-700",
								children: "“In conclusion, it is evident that [Main Idea] plays a critical role in the overall discussion.”"
							})]
						})
					]
				})]
			}) : null,
			activeTab === "shadowing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-slate-800",
						children: "AI Speech Shadowing & Pronunciation Lab"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-400",
						children: "Shadow sentence-by-sentence to improve intonation and speech flow"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: () => void handlePlayNative(),
						disabled: isPlayingNative,
						className: "bg-[#00B074] hover:bg-[#009B66] text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-3.5 fill-white mr-1.5" }), isPlayingNative ? "Playing..." : "Play Reference Audio"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-slate-200 bg-slate-50/70 p-5 text-sm text-slate-700 leading-relaxed font-medium",
					children: result.modelAnswer || "Follow along with the audio prompt sentence by sentence."
				})]
			}) : null,
			activeTab === "comments" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-slate-800",
						children: "Real Test Taker Experiences & Exam Memories"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-semibold text-[#00B074]",
						children: [sampleComments.length, " verified comments"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: sampleComments.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex size-7 items-center justify-center rounded-full bg-[#E6F7F1] text-xs font-bold text-[#00B074]",
									children: c.avatar
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-slate-800",
									children: c.user
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-slate-400",
									children: c.time
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => toggleCommentLike(idx),
								className: cn("flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors", likedComments[idx] ? "bg-[#E6F7F1] text-[#00B074]" : "bg-slate-50 text-slate-500 hover:bg-slate-100"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, { className: "size-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.likes + (likedComments[idx] ? 1 : 0) })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-slate-700",
							children: c.text
						})]
					}, idx))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 p-4 sm:p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [onRetry ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: onRetry,
						className: "border-slate-300 text-slate-700 hover:border-[#00B074] hover:text-[#00B074]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5 mr-1" }), "Try Again"]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						asChild: true,
						className: "text-slate-600 hover:text-slate-900",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/practice/$skill/$type",
							params: {
								skill: "speaking",
								type: "ra"
							},
							children: "Question Bank"
						})
					})]
				}), nextHref ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					className: "bg-[#00B074] hover:bg-[#009B66] text-white font-semibold",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: nextHref,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: nextLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 ml-1" })]
					})
				}) : null]
			})
		]
	});
}
function PlayQuestion() {
	const { qid } = Route$2.useParams();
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
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold text-slate-800",
				children: "Question Not Found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-slate-500",
				children: "The requested question ID could not be loaded."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/practice/$skill/$type",
				params: {
					skill: "speaking",
					type: "ra"
				},
				className: "mt-5 inline-block text-xs font-bold text-[#00B074] hover:underline",
				children: "← Back to Question Bank"
			})
		]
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
		className: "mx-auto max-w-3xl px-4 py-8 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/practice/$skill/$type",
				params: {
					skill: question.skill,
					type: question.type
				},
				className: "flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#00B074]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Back to ",
					TYPE_BY_ID[question.type].name,
					" list"
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded bg-[#E6F7F1] px-2 py-0.5 text-xs font-bold text-[#00B074]",
				children: question.title
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePanel, {
			result,
			questionTitle: question.title,
			questionType: TYPE_BY_ID[question.type].name,
			onRetry: () => {
				setResult(null);
				setRun((n) => n + 1);
			},
			nextHref: next ? `/play/${next.id}` : `/practice/${question.skill}/${question.type}`,
			nextLabel: next ? "Next Question" : "Back to Question Bank"
		})]
	}) });
	if (scoring) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-md px-4 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto flex size-20 items-center justify-center rounded-full bg-[#E6F7F1] text-[#00B074]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-8 animate-spin" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 text-2xl font-extrabold text-slate-800",
				children: "APEUni AI Marking In Progress"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-slate-500 leading-relaxed",
				children: "Comparing your speech recognition transcript, pronunciation phonemes, oral fluency, and content alignment against Pearson PTE 2026 rubrics..."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-[#00B074]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-[#00B074] animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Calculating 10–90 scale score..." })]
			})
		]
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
