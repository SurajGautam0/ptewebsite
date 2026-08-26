//#region node_modules/.nitro/vite/services/ssr/assets/preview-D_eTqVdW.js
function questionPreview(q) {
	switch (q.type) {
		case "ra": return q.text;
		case "rs":
		case "wfd": return q.sentence;
		case "asq": return q.audioText ?? q.title;
		case "swt": return q.passage;
		case "essay": return q.prompt;
		case "intro": return q.prompt;
		case "rts": return q.situation;
		case "sgd": return q.topic;
		case "rtl": return q.lectureTitle;
		case "di": return q.chart.title;
		case "rwfib":
		case "rfib":
		case "lfib": return q.segments.join(" ");
		case "rop": return q.paragraphs[0]?.text ?? q.title;
		case "rmcma":
		case "rmcsa":
		case "lmcma":
		case "lmcsa":
		case "hcs":
		case "smw": return q.prompt;
		case "sst": return q.audioText ?? q.title;
		case "hiw": return q.words.map((w) => w.text).join(" ");
		default: return q.title ?? "PTE Question";
	}
}
function difficultyOf(id) {
	let n = 0;
	for (const c of id) n += c.charCodeAt(0);
	return n % 5 + 1;
}
function isPredicted(id) {
	let n = 0;
	for (const c of id) n += c.charCodeAt(0);
	return n % 3 === 0;
}
//#endregion
export { isPredicted as n, questionPreview as r, difficultyOf as t };
