import { f as wordCount, l as tokenize, o as clamp } from "./store-CKgQe2ka.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scoring-DfNOoZ4J.js
function to90(ratio) {
	return Math.round(clamp(10 + ratio * 80, 10, 90));
}
function trait(name, score, max, note) {
	return {
		name,
		score,
		max,
		note
	};
}
function skillMap(q, overall) {
	const out = {};
	for (const s of q.skillsScored) out[s] = overall;
	return out;
}
function compareWords(expected, given) {
	const exp = tokenize(expected);
	const got = tokenize(given);
	const expSet = new Set(exp);
	const highlights = [];
	let matched = 0;
	const used = /* @__PURE__ */ new Set();
	for (const w of got) {
		const idx = exp.findIndex((e, i) => e === w && !used.has(i));
		if (idx >= 0) {
			used.add(idx);
			matched += 1;
			highlights.push({
				word: w,
				status: "ok"
			});
		} else if (expSet.has(w)) {
			highlights.push({
				word: w,
				status: "ok"
			});
			matched += .5;
		} else highlights.push({
			word: w,
			status: "extra"
		});
	}
	for (const w of exp) if (![...highlights].some((h) => h.word === w && h.status === "ok")) highlights.push({
		word: w,
		status: "miss"
	});
	return {
		ratio: exp.length ? clamp(matched / exp.length, 0, 1) : 0,
		highlights,
		matched,
		total: exp.length
	};
}
function scoreObjective(q, answer) {
	switch (q.type) {
		case "asq": return scoreAsq(q, String(answer ?? ""));
		case "rwfib": return scoreDropdown(q, answer ?? []);
		case "rfib": return scoreDrag(q, answer ?? []);
		case "rmcma":
		case "rmcsa":
		case "lmcma":
		case "lmcsa":
		case "hcs":
		case "smw": return scoreMcq(q, answer ?? []);
		case "rop": return scoreReorder(q, answer ?? []);
		case "lfib": return scoreLfib(q, answer ?? []);
		case "hiw": return scoreHiw(q, answer ?? []);
		case "wfd": return scoreWfd(q, String(answer ?? ""));
		case "intro": return {
			overall: 0,
			traits: [trait("Scored", 0, 0, "Personal introduction is not scored.")],
			skills: {},
			feedback: "This recording is a microphone check. It does not affect your PTE score.",
			transcript: String(answer ?? "")
		};
		default: return null;
	}
}
function scoreAsq(q, given) {
	const g = tokenize(given).join(" ");
	const ok = q.answers.some((a) => {
		const t = tokenize(a).join(" ");
		return g === t || g.includes(t) || t.includes(g);
	});
	const overall = ok ? 90 : 10;
	return {
		overall,
		traits: [trait("Content", ok ? 1 : 0, 1, ok ? "Accepted answer." : "Not in the accepted set.")],
		skills: skillMap(q, overall),
		feedback: ok ? "Correct. Short-question items are right or wrong." : `Expected something like “${q.answers[0]}”.`,
		transcript: given,
		modelAnswer: q.answers[0],
		correctCount: ok ? 1 : 0,
		totalCount: 1
	};
}
function scoreDropdown(q, given) {
	let correct = 0;
	q.blanks.forEach((b, i) => {
		if ((given[i] ?? "").trim().toLowerCase() === b.answer.toLowerCase()) correct += 1;
	});
	const overall = to90(q.blanks.length ? correct / q.blanks.length : 0);
	return {
		overall,
		traits: [trait("Blanks", correct, q.blanks.length, "One point per correct dropdown.")],
		skills: skillMap(q, overall),
		feedback: correct === q.blanks.length ? "Every blank is correct." : `${correct} of ${q.blanks.length} blanks correct.`,
		correctCount: correct,
		totalCount: q.blanks.length
	};
}
function scoreDrag(q, given) {
	let correct = 0;
	q.blanks.forEach((b, i) => {
		if ((given[i] ?? "").trim().toLowerCase() === b.answer.toLowerCase()) correct += 1;
	});
	const overall = to90(q.blanks.length ? correct / q.blanks.length : 0);
	return {
		overall,
		traits: [trait("Blanks", correct, q.blanks.length, "One point per correctly placed word.")],
		skills: skillMap(q, overall),
		feedback: `${correct} of ${q.blanks.length} gaps correct.`,
		correctCount: correct,
		totalCount: q.blanks.length
	};
}
function scoreMcq(q, given) {
	const selected = new Set(given);
	const right = new Set(q.answers);
	let raw = 0;
	for (const s of selected) if (right.has(s)) raw += 1;
	else raw -= 1;
	raw = Math.max(0, raw);
	const total = q.answers.length;
	const ratio = q.multiple ? total ? raw / total : 0 : selected.has(q.answers[0] ?? "") ? 1 : 0;
	const overall = to90(q.multiple ? ratio : ratio);
	return {
		overall,
		traits: [trait("Content", q.multiple ? raw : ratio, q.multiple ? total : 1, q.multiple ? "Partial credit with negative marking for extra clicks." : "Single correct option.")],
		skills: skillMap(q, overall),
		feedback: q.multiple ? `Net ${raw} of ${total} after negative marking.` : ratio ? "Correct option selected." : "That was not the credited response.",
		correctCount: q.multiple ? raw : ratio,
		totalCount: q.multiple ? total : 1
	};
}
function scoreReorder(q, given) {
	const pairs = q.order.length - 1;
	let correct = 0;
	for (let i = 0; i < pairs; i++) {
		const a = given[i];
		const b = given[i + 1];
		const ia = q.order.indexOf(a ?? "");
		const ib = q.order.indexOf(b ?? "");
		if (ia >= 0 && ib === ia + 1) correct += 1;
	}
	const overall = to90(pairs ? correct / pairs : 0);
	return {
		overall,
		traits: [trait("Adjacent pairs", correct, pairs, "One point for each correctly neighbouring pair.")],
		skills: skillMap(q, overall),
		feedback: `${correct} of ${pairs} adjacent pairs in the original order.`,
		correctCount: correct,
		totalCount: pairs
	};
}
function scoreLfib(q, given) {
	let correct = 0;
	q.answers.forEach((a, i) => {
		if (tokenize(given[i] ?? "").join(" ") === tokenize(a).join(" ")) correct += 1;
	});
	const overall = to90(q.answers.length ? correct / q.answers.length : 0);
	return {
		overall,
		traits: [trait("Words", correct, q.answers.length, "Exact word, spelling counts.")],
		skills: skillMap(q, overall),
		feedback: `${correct} of ${q.answers.length} words correct.`,
		correctCount: correct,
		totalCount: q.answers.length
	};
}
function scoreHiw(q, clicked) {
	const selected = new Set(clicked);
	const incorrectIdx = q.words.map((w, i) => w.incorrect ? i : -1).filter((i) => i >= 0);
	let raw = 0;
	for (const i of selected) if (q.words[i]?.incorrect) raw += 1;
	else raw -= 1;
	raw = Math.max(0, raw);
	const total = incorrectIdx.length;
	const overall = to90(total ? raw / total : 0);
	return {
		overall,
		traits: [trait("Words", raw, total, "+1 for a true error, −1 for a clean word.")],
		skills: skillMap(q, overall),
		feedback: `Net ${raw} of ${total} incorrect words after penalties.`,
		correctCount: raw,
		totalCount: total
	};
}
function scoreWfd(q, given) {
	const { ratio, highlights, matched, total } = compareWords(q.sentence, given);
	const overall = to90(ratio);
	return {
		overall,
		traits: [trait("Words", Math.round(matched), total, "One point per correct word, spelling included.")],
		skills: skillMap(q, overall),
		feedback: ratio > .9 ? "Nearly exact dictation." : "Score is the share of source words you typed correctly.",
		transcript: given,
		highlights,
		modelAnswer: q.sentence,
		correctCount: Math.round(matched),
		totalCount: total
	};
}
function scoreSpeakingLocal(q, transcript) {
	const { ratio, highlights, matched, total } = compareWords(q.type === "ra" ? q.text : q.type === "rs" ? q.sentence : (q.keyPoints ?? []).join(" "), transcript);
	const words = wordCount(transcript);
	const fluency = clamp(words / 8, 0, 1);
	const overall = to90(q.type === "ra" || q.type === "rs" ? ratio * .7 + fluency * .3 : clamp(fluency * .4 + ratio * .6, 0, 1));
	return {
		overall,
		traits: [
			trait("Content", Math.round(ratio * 5), 5, "Word overlap with the source or key points."),
			trait("Oral fluency", Math.round(fluency * 5), 5, "Estimated from length of the transcript."),
			trait("Pronunciation", Math.round(ratio * 5), 5, "Estimated from how much of the source was recovered.")
		],
		skills: skillMap(q, overall),
		feedback: "Local estimate from your transcript. Enable AI scoring for content, fluency and appropriacy against the official 2026 traits.",
		transcript,
		highlights: q.type === "ra" || q.type === "rs" ? highlights : void 0,
		modelAnswer: q.modelAnswer,
		correctCount: Math.round(matched),
		totalCount: total,
		ai: false
	};
}
function scoreWritingLocal(q, text) {
	const words = wordCount(text);
	const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
	let form = 2;
	let formNote = "Form looks acceptable.";
	if (q.type === "swt") {
		if (sentences.length !== 1) {
			form = 0;
			formNote = "Summarize Written Text must be a single sentence.";
		} else if (words < 5 || words > 75) {
			form = 0;
			formNote = "Must be 5–75 words.";
		}
	}
	if (q.type === "essay" || q.type === "sst") {
		const min = q.type === "essay" ? 200 : 50;
		const max = q.type === "essay" ? 300 : 70;
		if (words < min * .6 || words > max * 1.25) {
			form = 0;
			formNote = `Target ${min}–${max} words (you wrote ${words}).`;
		} else if (words < min || words > max) {
			form = 1;
			formNote = `Slightly outside ${min}–${max} words (you wrote ${words}).`;
		}
	}
	const keyHits = (q.keyPoints ?? []).filter((k) => tokenize(k).some((w) => w.length > 4 && tokenize(text).includes(w))).length;
	const contentRatio = q.keyPoints?.length ?? 0 ? keyHits / (q.keyPoints?.length ?? 1) : clamp(words / 80, 0, 1);
	const overall = form === 0 ? 10 : to90(contentRatio * .7 + form / 2 * .3);
	return {
		overall,
		traits: [
			trait("Content", Math.round(contentRatio * 5), 5, "Keyword coverage of the source points."),
			trait("Form", form, 2, formNote),
			trait("Vocabulary", Math.round(clamp(words / 60, 0, 1) * 2), 2, "Length-based estimate.")
		],
		skills: skillMap(q, overall),
		feedback: formNote + " Submit for AI scoring to judge grammar, development and whether templates were used.",
		transcript: text,
		modelAnswer: q.modelAnswer,
		ai: false
	};
}
function aggregateSkills(attempts) {
	const buckets = {
		speaking: [],
		writing: [],
		reading: [],
		listening: []
	};
	for (const a of attempts) {
		if (a.type === "intro") continue;
		for (const [k, v] of Object.entries(a.skills)) if (typeof v === "number") buckets[k].push(v);
	}
	const avg = (xs) => xs.length ? Math.round(xs.reduce((s, n) => s + n, 0) / xs.length) : 0;
	return {
		speaking: avg(buckets.speaking),
		writing: avg(buckets.writing),
		reading: avg(buckets.reading),
		listening: avg(buckets.listening)
	};
}
function overallFromSkills(skills) {
	const vals = Object.values(skills).filter((n) => n > 0);
	if (!vals.length) return 0;
	return Math.round(vals.reduce((s, n) => s + n, 0) / vals.length);
}
//#endregion
export { scoreWritingLocal as a, scoreSpeakingLocal as i, overallFromSkills as n, scoreObjective as r, aggregateSkills as t };
