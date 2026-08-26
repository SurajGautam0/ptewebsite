import { i as MOCK_SEQUENCE } from "./router-RYexHNm7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bank-Bz65UNKT.js
var listen = {
	skill: "listening",
	prepSeconds: 0,
	recordSeconds: 0,
	responseSeconds: 0
};
var LISTENING_BANK = [
	{
		...listen,
		id: "sst-1",
		type: "sst",
		skillsScored: ["listening", "writing"],
		title: "Summarize Spoken Text",
		instruction: "You will hear a short lecture. Write a summary for a fellow student who was not present at the lecture. You should write 50–70 words. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points presented in the lecture.",
		responseSeconds: 600,
		minWords: 50,
		maxWords: 70,
		audioVoice: "orion",
		audioText: "Let me talk about something that looks dull until you need it: metadata. When a photograph is taken on a phone, the file quietly stores the time, the GPS if you allowed it, the camera model, even the software version. Archivists love this because a picture of a protest is far more useful if you know which Tuesday it was. The trouble is that the same hidden fields can identify a person who thought they had posted anonymously. Newsrooms now strip location data before publishing sensitive images, and some activists use tools that wipe the headers entirely. Researchers, meanwhile, argue that if we destroy all metadata we also destroy the ability to detect a manipulated image, because the headers often reveal a splice. So we are in a bind. The information that makes a file trustworthy is the same information that can put someone at risk. The practical compromise in many public archives is to keep a restricted internal copy with full metadata, and to issue a public copy that has been cleaned. That is extra work. It is also the difference between a historical record and a leak.",
		keyPoints: [
			"Photo files store hidden metadata such as time, GPS and device",
			"Useful for archives and for spotting manipulation",
			"Can expose people who wanted to stay anonymous",
			"Compromise: keep a restricted full copy and release a cleaned public copy"
		],
		modelAnswer: "Digital photographs store hidden metadata such as time, location and device, which helps archives and can reveal image manipulation, but can also identify people who posted anonymously. Many organisations therefore keep a restricted full copy for research and release a cleaned public version, balancing evidence with safety."
	},
	{
		...listen,
		id: "sst-2",
		type: "sst",
		skillsScored: ["listening", "writing"],
		title: "Summarize Spoken Text",
		instruction: "You will hear a short lecture. Write a summary for a fellow student who was not present at the lecture. You should write 50–70 words. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points presented in the lecture.",
		responseSeconds: 600,
		minWords: 50,
		maxWords: 70,
		audioVoice: "eve",
		audioText: "We tend to talk about deserts as empty. Ecologists do not. A desert is a set of organisms that have solved a water problem, often in ways that look wasteful until you see the constraint. Take the saguaro cactus. It stores water in expandable tissue, grows slowly, and flowers in a narrow window that matches the migration of bats. If the bats decline, pollination drops, and a plant that can live for a century fails to replace itself. Mining, off-road tracks, and groundwater pumping do not just 'use land'; they cut those couplings. Restoration is slow because soils form a crust of bacteria and lichens that may take decades to return after it is crushed. So when a proposal says a solar farm in the desert has no biodiversity cost, the right question is not 'are there trees?' It is 'which interactions are we breaking, and on what timescale can they recover?' Sometimes the answer is still to build, because climate change is also a desert problem. But it should not be an automatic yes.",
		keyPoints: [
			"Deserts are living systems adapted to water scarcity, not empty land",
			"Species like the saguaro depend on narrow ecological couplings such as bat pollination",
			"Soil crusts recover slowly after disturbance",
			"Development decisions should weigh broken interactions and recovery time, not just the absence of trees"
		]
	},
	{
		...listen,
		id: "lmcma-1",
		type: "lmcma",
		skillsScored: ["listening"],
		title: "Multiple Choice, Multiple Answers",
		instruction: "Listen to the recording and answer the question by selecting all the correct responses. You will need to select more than one response.",
		prompt: "According to the speaker, which of the following are features of community land trusts?",
		multiple: true,
		audioVoice: "luna",
		audioText: "A community land trust is a way to keep housing affordable after the first sale. The trust owns the land, and a household owns the building on a long lease. When they sell, the resale price is capped, so the next buyer is not bidding against investors. The model is not a silver bullet. It needs patient capital at the start, and boards can become insular if residents are not actually in the room. But it does two things a one-off subsidy cannot: it recycles the public investment, and it gives a neighbourhood a legal tool against speculation. Several cities now require a share of new developments to be offered to a trust rather than sold on the open market.",
		options: [
			"The trust owns the land while a household owns the home on a lease.",
			"Resale prices are capped to protect later buyers.",
			"The model requires no start-up capital.",
			"It can recycle public subsidy instead of spending it once.",
			"Boards automatically include every resident."
		],
		answers: [
			"The trust owns the land while a household owns the home on a lease.",
			"Resale prices are capped to protect later buyers.",
			"It can recycle public subsidy instead of spending it once."
		]
	},
	{
		...listen,
		id: "lmcma-2",
		type: "lmcma",
		skillsScored: ["listening"],
		title: "Multiple Choice, Multiple Answers",
		instruction: "Listen to the recording and answer the question by selecting all the correct responses. You will need to select more than one response.",
		prompt: "What does the lecturer say about laboratory notebooks?",
		multiple: true,
		audioVoice: "orion",
		audioText: "If you take one habit from this course, make it the lab notebook. Write the date, the aim, the materials, and what actually happened, including the failures. A tidy notebook that only records successful runs is a fiction, and it will betray you when you try to publish or when a colleague tries to repeat the work. Digital systems are fine, but they must be backed up and they must not let you silently edit yesterday. Some journals now ask for the notebook as part of a reproducibility check. That sounds severe until you remember that the notebook is for you first: six months from now you will not remember why you changed the temperature.",
		options: [
			"Failures should be recorded, not only successful runs.",
			"Silent editing of past entries should be prevented.",
			"Paper notebooks are forbidden in modern labs.",
			"Some journals request notebooks when checking reproducibility.",
			"The notebook exists mainly for laboratory inspectors."
		],
		answers: [
			"Failures should be recorded, not only successful runs.",
			"Silent editing of past entries should be prevented.",
			"Some journals request notebooks when checking reproducibility."
		]
	},
	{
		...listen,
		id: "lfib-1",
		type: "lfib",
		skillsScored: ["listening", "writing"],
		title: "Fill in the Blanks",
		instruction: "You will hear a recording. Type the missing words in each blank.",
		audioVoice: "eve",
		audioText: "The earliest printed newspapers were weekly pamphlets aimed at merchants who needed prices and shipping news. Political argument came later, once printers realised that controversy sold as reliably as cargo lists. Governments responded with taxes on paper and with licensing, which is why so many early editors were also litigants. A free press, in the modern sense, is not the natural starting point; it is a hard-won exception.",
		segments: [
			"The earliest printed newspapers were weekly pamphlets aimed at merchants who needed prices and ",
			" news. Political argument came later, once printers realised that controversy sold as reliably as cargo lists. Governments responded with taxes on paper and with ",
			", which is why so many early editors were also litigants. A free press, in the modern sense, is not the natural starting point; it is a hard-won ",
			"."
		],
		answers: [
			"shipping",
			"licensing",
			"exception"
		]
	},
	{
		...listen,
		id: "lfib-2",
		type: "lfib",
		skillsScored: ["listening", "writing"],
		title: "Fill in the Blanks",
		instruction: "You will hear a recording. Type the missing words in each blank.",
		audioVoice: "orion",
		audioText: "Bees do not only make honey. As they move between flowers they transfer pollen, which is essential for many fruit crops. When wild pollinators decline, farmers rent hives, but that market cannot replace a diverse insect population. Pesticides, habitat loss and disease all play a part, and the fix is rarely a single product. Hedgerows, delayed mowing and reduced spraying tend to work together.",
		segments: [
			"Bees do not only make honey. As they move between flowers they transfer pollen, which is essential for many fruit ",
			". When wild pollinators decline, farmers rent hives, but that market cannot replace a diverse insect population. Pesticides, habitat loss and ",
			" all play a part, and the fix is rarely a single product. Hedgerows, delayed mowing and reduced ",
			" tend to work together."
		],
		answers: [
			"crops",
			"disease",
			"spraying"
		]
	},
	{
		...listen,
		id: "hcs-1",
		type: "hcs",
		skillsScored: ["listening", "reading"],
		title: "Highlight Correct Summary",
		instruction: "You will hear a recording. Click on the paragraph that best relates to the recording.",
		prompt: "Select the paragraph that best summarises the recording.",
		multiple: false,
		audioVoice: "luna",
		audioText: "There is a popular story that the Great Fire of London in sixteen sixty-six was a blessing because it let the city rebuild in brick and widen the streets. The records are less tidy. Much of the old street plan returned because property lines were fought over, and many houses went up in a hurry with the same timber habits as before. What did change was regulation: thicker party walls, less overhang, and a stronger role for surveyors. The fire created a political moment for rules, not a blank map. If you walk those streets today, you are still tracing medieval plots with a seventeenth-century building code laid on top.",
		options: [
			"The Great Fire erased London's medieval street plan and replaced it with a completely new brick city designed from a blank map.",
			"The fire's lasting effect was a tighter building code and surveyor system, while many old property lines and hurried timber habits remained.",
			"Surveyors prevented any timber construction after sixteen sixty-six, which is why the modern city has no medieval traces.",
			"The Great Fire is mainly remembered because it destroyed the city's archives, not because it changed building practice."
		],
		answers: ["The fire's lasting effect was a tighter building code and surveyor system, while many old property lines and hurried timber habits remained."]
	},
	{
		...listen,
		id: "hcs-2",
		type: "hcs",
		skillsScored: ["listening", "reading"],
		title: "Highlight Correct Summary",
		instruction: "You will hear a recording. Click on the paragraph that best relates to the recording.",
		prompt: "Select the paragraph that best summarises the recording.",
		multiple: false,
		audioVoice: "eve",
		audioText: "People often ask whether a four-day week reduces output. The trials we have are still small, but they point in a consistent direction. When a firm cuts hours and keeps pay, measured output often holds, because meetings shrink and tired errors fall. The gains are not magic. They appear in knowledge work with clear deliverables, and they fade if managers simply cram five days of meetings into four. Care workers and factory lines cannot always follow the same pattern without hiring. So the honest claim is narrower than the headlines: some office teams can trade a day of hours for focus, if the work is redesigned, not just shortened.",
		options: [
			"Every industry can cut to four days without hiring, and output always rises.",
			"Four-day weeks fail in offices and only work on factory lines.",
			"In some knowledge-work trials, output holds when hours fall and work is redesigned, but the pattern does not automatically extend to care and manufacturing.",
			"Headlines about four-day weeks are based on large, conclusive national datasets."
		],
		answers: ["In some knowledge-work trials, output holds when hours fall and work is redesigned, but the pattern does not automatically extend to care and manufacturing."]
	},
	{
		...listen,
		id: "lmcsa-1",
		type: "lmcsa",
		skillsScored: ["listening"],
		title: "Multiple Choice, Single Answer",
		instruction: "Listen to the recording and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
		prompt: "What is the speaker's main purpose?",
		multiple: false,
		audioVoice: "orion",
		audioText: "I am not here to tell you to abandon plastic packaging overnight. I am here to show why a recycling logo on a film wrapper is often a wish, not a process. If your local plant cannot sort that film, the logo is marketing. Look for the number, then look up whether your council actually collects it. That single habit will do more than a general feeling of guilt.",
		options: [
			"To persuade listeners to ban all plastic immediately.",
			"To explain how to tell whether a recycling claim matches local collection.",
			"To advertise a new council sorting plant.",
			"To argue that recycling logos are always accurate."
		],
		answers: ["To explain how to tell whether a recycling claim matches local collection."]
	},
	{
		...listen,
		id: "lmcsa-2",
		type: "lmcsa",
		skillsScored: ["listening"],
		title: "Multiple Choice, Single Answer",
		instruction: "Listen to the recording and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
		prompt: "What does the speaker say about office plants?",
		multiple: false,
		audioVoice: "luna",
		audioText: "Office plants are pleasant, and they may slightly raise humidity, but they will not scrub a poorly ventilated room of carbon dioxide. If staff feel sleepy after lunch, check the air changes, not the fern. Use plants as a signal that someone cares about the room, then spend the real money on the HVAC.",
		options: [
			"Ferns are the most effective way to remove carbon dioxide.",
			"Plants can replace mechanical ventilation in most offices.",
			"Plants are a poor substitute for proper ventilation when people feel sleepy.",
			"Staff should stop complaining about air quality."
		],
		answers: ["Plants are a poor substitute for proper ventilation when people feel sleepy."]
	},
	{
		...listen,
		id: "smw-1",
		type: "smw",
		skillsScored: ["listening"],
		title: "Select Missing Word",
		instruction: "You will hear a recording about academic life. At the end of the recording the last word or group of words has been replaced by a beep. Select the correct option to complete the recording.",
		prompt: "The recording is incomplete. Choose the missing word or phrase.",
		multiple: false,
		audioVoice: "eve",
		audioText: "Office hours are not a sign that you are failing. They are part of the course design. If a concept is unclear after the lecture, bring a specific question and your notes. Tutors can work with that. What they cannot use is a general statement that you did not understand",
		options: [
			"anything.",
			"the campus.",
			"your timetable.",
			"the cafeteria."
		],
		answers: ["anything."]
	},
	{
		...listen,
		id: "smw-2",
		type: "smw",
		skillsScored: ["listening"],
		title: "Select Missing Word",
		instruction: "You will hear a recording. At the end of the recording the last word or group of words has been replaced by a beep. Select the correct option to complete the recording.",
		prompt: "The recording is incomplete. Choose the missing word or phrase.",
		multiple: false,
		audioVoice: "orion",
		audioText: "A literature review is not a list of summaries stapled together. It should show how studies agree, where they conflict, and what gap your project will",
		options: [
			"address.",
			"ignore.",
			"print.",
			"translate."
		],
		answers: ["address."]
	},
	{
		...listen,
		id: "hiw-1",
		type: "hiw",
		skillsScored: ["listening", "reading"],
		title: "Highlight Incorrect Words",
		instruction: "You will hear a recording. Below is a transcript of the recording. Some words in the transcription differ from what the speaker said. Please click on the words that are different.",
		audioVoice: "luna",
		audioText: "Public health campaigns work best when they tell people what to do next, not only what to fear. A message about heatwaves should name cooling centres, drinking water, and who to call. Fear without a path tends to make people freeze or switch off.",
		words: [
			{
				text: "Public",
				incorrect: false
			},
			{
				text: "health",
				incorrect: false
			},
			{
				text: "campaigns",
				incorrect: false
			},
			{
				text: "work",
				incorrect: false
			},
			{
				text: "best",
				incorrect: false
			},
			{
				text: "when",
				incorrect: false
			},
			{
				text: "they",
				incorrect: false
			},
			{
				text: "tell",
				incorrect: false
			},
			{
				text: "patients",
				incorrect: true
			},
			{
				text: "what",
				incorrect: false
			},
			{
				text: "to",
				incorrect: false
			},
			{
				text: "do",
				incorrect: false
			},
			{
				text: "next,",
				incorrect: false
			},
			{
				text: "not",
				incorrect: false
			},
			{
				text: "only",
				incorrect: false
			},
			{
				text: "what",
				incorrect: false
			},
			{
				text: "to",
				incorrect: false
			},
			{
				text: "fear.",
				incorrect: false
			},
			{
				text: "A",
				incorrect: false
			},
			{
				text: "message",
				incorrect: false
			},
			{
				text: "about",
				incorrect: false
			},
			{
				text: "heatwaves",
				incorrect: false
			},
			{
				text: "should",
				incorrect: false
			},
			{
				text: "name",
				incorrect: false
			},
			{
				text: "cooling",
				incorrect: false
			},
			{
				text: "centres,",
				incorrect: false
			},
			{
				text: "bottled",
				incorrect: true
			},
			{
				text: "water,",
				incorrect: false
			},
			{
				text: "and",
				incorrect: false
			},
			{
				text: "who",
				incorrect: false
			},
			{
				text: "to",
				incorrect: false
			},
			{
				text: "call.",
				incorrect: false
			},
			{
				text: "Fear",
				incorrect: false
			},
			{
				text: "without",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "path",
				incorrect: false
			},
			{
				text: "tends",
				incorrect: false
			},
			{
				text: "to",
				incorrect: false
			},
			{
				text: "make",
				incorrect: false
			},
			{
				text: "people",
				incorrect: false
			},
			{
				text: "leave",
				incorrect: true
			},
			{
				text: "or",
				incorrect: false
			},
			{
				text: "switch",
				incorrect: false
			},
			{
				text: "off.",
				incorrect: false
			}
		]
	},
	{
		...listen,
		id: "hiw-2",
		type: "hiw",
		skillsScored: ["listening", "reading"],
		title: "Highlight Incorrect Words",
		instruction: "You will hear a recording. Below is a transcript of the recording. Some words in the transcription differ from what the speaker said. Please click on the words that are different.",
		audioVoice: "orion",
		audioText: "A citation is a map, not a decoration. It lets a reader find the evidence and it shows you have not claimed someone else's result as your own. Inconsistent styles annoy examiners, but missing sources are a more serious problem because they break the chain of credit.",
		words: [
			{
				text: "A",
				incorrect: false
			},
			{
				text: "citation",
				incorrect: false
			},
			{
				text: "is",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "mark,",
				incorrect: true
			},
			{
				text: "not",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "decoration.",
				incorrect: false
			},
			{
				text: "It",
				incorrect: false
			},
			{
				text: "lets",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "reader",
				incorrect: false
			},
			{
				text: "find",
				incorrect: false
			},
			{
				text: "the",
				incorrect: false
			},
			{
				text: "essay",
				incorrect: true
			},
			{
				text: "and",
				incorrect: false
			},
			{
				text: "it",
				incorrect: false
			},
			{
				text: "shows",
				incorrect: false
			},
			{
				text: "you",
				incorrect: false
			},
			{
				text: "have",
				incorrect: false
			},
			{
				text: "not",
				incorrect: false
			},
			{
				text: "claimed",
				incorrect: false
			},
			{
				text: "someone",
				incorrect: false
			},
			{
				text: "else's",
				incorrect: false
			},
			{
				text: "result",
				incorrect: false
			},
			{
				text: "as",
				incorrect: false
			},
			{
				text: "your",
				incorrect: false
			},
			{
				text: "own.",
				incorrect: false
			},
			{
				text: "Inconsistent",
				incorrect: false
			},
			{
				text: "styles",
				incorrect: false
			},
			{
				text: "annoy",
				incorrect: false
			},
			{
				text: "examiners,",
				incorrect: false
			},
			{
				text: "but",
				incorrect: false
			},
			{
				text: "missing",
				incorrect: false
			},
			{
				text: "pages",
				incorrect: true
			},
			{
				text: "are",
				incorrect: false
			},
			{
				text: "a",
				incorrect: false
			},
			{
				text: "more",
				incorrect: false
			},
			{
				text: "serious",
				incorrect: false
			},
			{
				text: "problem",
				incorrect: false
			},
			{
				text: "because",
				incorrect: false
			},
			{
				text: "they",
				incorrect: false
			},
			{
				text: "break",
				incorrect: false
			},
			{
				text: "the",
				incorrect: false
			},
			{
				text: "chain",
				incorrect: false
			},
			{
				text: "of",
				incorrect: false
			},
			{
				text: "credit.",
				incorrect: false
			}
		]
	},
	{
		...listen,
		id: "wfd-1",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "eve",
		sentence: "The library closes at nine during the examination period.",
		audioText: "The library closes at nine during the examination period."
	},
	{
		...listen,
		id: "wfd-2",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "orion",
		sentence: "Please include page numbers in every assignment you submit.",
		audioText: "Please include page numbers in every assignment you submit."
	},
	{
		...listen,
		id: "wfd-3",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "luna",
		sentence: "Climate models are updated as new observational data become available.",
		audioText: "Climate models are updated as new observational data become available."
	},
	{
		...listen,
		id: "wfd-4",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "eve",
		sentence: "Students must register for tutorials by the end of the first week.",
		audioText: "Students must register for tutorials by the end of the first week."
	},
	{
		...listen,
		id: "wfd-5",
		type: "wfd",
		skillsScored: ["listening", "writing"],
		title: "Write from Dictation",
		instruction: "You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write as much of the sentence as you can. You will hear the sentence only once.",
		audioVoice: "orion",
		sentence: "The experiment failed because the sample size was too small.",
		audioText: "The experiment failed because the sample size was too small."
	}
];
var readingBase = {
	skill: "reading",
	prepSeconds: 0,
	recordSeconds: 0,
	responseSeconds: 0
};
var READING_BANK = [
	{
		...readingBase,
		id: "rwfib-1",
		type: "rwfib",
		skillsScored: ["reading", "writing"],
		title: "Reading & Writing: Fill in the Blanks",
		instruction: "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
		segments: [
			"Many coastal cities now treat wetlands as ",
			" infrastructure rather than unused land. Salt marshes absorb storm surge, filter runoff, and ",
			" carbon in plant matter and mud. When these areas are drained for development, insurance losses ",
			" and water treatment plants must work harder. Restoration is not cheap, but it is often cheaper than ",
			" seawalls after each new flood season."
		],
		blanks: [
			{
				options: [
					"critic",
					"criticality",
					"critical",
					"critically"
				],
				answer: "critical"
			},
			{
				options: [
					"sequence",
					"sequester",
					"secrete",
					"segregate"
				],
				answer: "sequester"
			},
			{
				options: [
					"raise",
					"arise",
					"rise",
					"raze"
				],
				answer: "rise"
			},
			{
				options: [
					"rebuking",
					"rebuilding",
					"rebinding",
					"rebranding"
				],
				answer: "rebuilding"
			}
		]
	},
	{
		...readingBase,
		id: "rwfib-2",
		type: "rwfib",
		skillsScored: ["reading", "writing"],
		title: "Reading & Writing: Fill in the Blanks",
		instruction: "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
		segments: [
			"A well-designed survey does more than collect opinions. It has to ",
			" a representative sample, ask questions that do not ",
			" the respondent, and record answers in a form that can be ",
			" later. Small wording changes can shift results by several percentage points, which is why professional pollsters ",
			" their items on a modest group before a full fielding."
		],
		blanks: [
			{
				options: [
					"teach",
					"reach",
					"breach",
					"preach"
				],
				answer: "reach"
			},
			{
				options: [
					"led",
					"leaders",
					"lead",
					"leading"
				],
				answer: "lead"
			},
			{
				options: [
					"apologised",
					"analysed",
					"agonised",
					"authorised"
				],
				answer: "analysed"
			},
			{
				options: [
					"pirate",
					"pilotage",
					"pivot",
					"pilot"
				],
				answer: "pilot"
			}
		]
	},
	{
		...readingBase,
		id: "rwfib-3",
		type: "rwfib",
		skillsScored: ["reading", "writing"],
		title: "Reading & Writing: Fill in the Blanks",
		instruction: "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
		segments: [
			"Childhood bilingualism does not confuse the brain. Children who hear two languages from infancy ",
			" the systems early and can switch between them with practice. The advantage is not a higher IQ so much as ",
			" control: the ability to ignore irrelevant cues. That benefit is ",
			", and it depends on regular use of both languages rather than token lessons once a week."
		],
		blanks: [
			{
				options: [
					"separate",
					"several",
					"severe",
					"secret"
				],
				answer: "separate"
			},
			{
				options: [
					"attentional",
					"intentional",
					"international",
					"unintentional"
				],
				answer: "attentional"
			},
			{
				options: [
					"modest",
					"modestly",
					"moderate",
					"modesty"
				],
				answer: "modest"
			}
		]
	},
	{
		...readingBase,
		id: "rmcma-1",
		type: "rmcma",
		skillsScored: ["reading"],
		title: "Multiple Choice, Multiple Answers",
		instruction: "Read the text and answer the question by selecting all the correct responses. More than one response is correct.",
		passage: "Night trains were once a normal way to cross Europe. Cheap flights and high-speed day services almost erased them, until a mix of climate policy and airport frustration brought a modest revival. Operators still face awkward economics: a sleeper carriage carries fewer passengers than a seated one, and paths on busy tracks are scarce at night because freight uses the same rails. Where night trains work, they usually combine a tourist route with a useful morning arrival in a city centre, something a flight plus airport transfer cannot match. Subsidies help, but so does a simple product — a bed, a washroom, and a ticket that does not collapse if a connection is late.",
		prompt: "Which of the following statements are true according to the text?",
		multiple: true,
		options: [
			"Night trains disappeared only because passengers disliked bunks.",
			"Sleeper carriages typically hold fewer people than seated carriages.",
			"The revival is driven solely by government subsidies.",
			"A city-centre morning arrival is part of the night train's appeal.",
			"Freight traffic competes with passenger trains for night-time track space."
		],
		answers: [
			"Sleeper carriages typically hold fewer people than seated carriages.",
			"A city-centre morning arrival is part of the night train's appeal.",
			"Freight traffic competes with passenger trains for night-time track space."
		]
	},
	{
		...readingBase,
		id: "rmcma-2",
		type: "rmcma",
		skillsScored: ["reading"],
		title: "Multiple Choice, Multiple Answers",
		instruction: "Read the text and answer the question by selecting all the correct responses. More than one response is correct.",
		passage: "Seed banks store duplicate samples of crop varieties so that a disease, a war, or a change in fashion among breeders does not erase genetic options. The Svalbard vault is the most famous backup, but it is not a working library: deposits are not meant to be opened for routine research. Everyday conservation happens in national collections that grow, test, and share seeds. Those collections are underfunded, and some have lost power during heatwaves, which is a reminder that a frozen vault is only as useful as the living networks that send material in and take it out. Diversity on farms still matters too. A variety that exists only in a packet cannot adapt to a new pest until someone plants it.",
		prompt: "According to the passage, which points are supported?",
		multiple: true,
		options: [
			"Svalbard is designed for routine laboratory withdrawals.",
			"National seed collections do the day-to-day conservation work.",
			"Farm-level diversity still plays a role in adaptation.",
			"Underfunding and power failures have affected some collections.",
			"Seed banks have made on-farm variety conservation unnecessary."
		],
		answers: [
			"National seed collections do the day-to-day conservation work.",
			"Farm-level diversity still plays a role in adaptation.",
			"Underfunding and power failures have affected some collections."
		]
	},
	{
		...readingBase,
		id: "rop-1",
		type: "rop",
		skillsScored: ["reading"],
		title: "Re-order Paragraphs",
		instruction: "The text boxes in the left panel have been placed in a random order. Restore the original order by moving the text boxes.",
		paragraphs: [
			{
				id: "a",
				text: "Paper was not invented for books. Early Chinese sheets were used for wrapping, clothing, and official records long before they became a literary medium."
			},
			{
				id: "b",
				text: "Once the technique moved along trade routes into the Islamic world, mills appeared near cities that already had a demand for contracts and correspondence."
			},
			{
				id: "c",
				text: "That commercial demand, rather than a sudden love of poetry, is what made paper cheaper than parchment and ready for later European printing."
			},
			{
				id: "d",
				text: "Printers in the fifteenth century therefore inherited a material that was already ordinary, which is why movable type could spread so quickly once it arrived."
			}
		],
		order: [
			"a",
			"b",
			"c",
			"d"
		]
	},
	{
		...readingBase,
		id: "rop-2",
		type: "rop",
		skillsScored: ["reading"],
		title: "Re-order Paragraphs",
		instruction: "The text boxes in the left panel have been placed in a random order. Restore the original order by moving the text boxes.",
		paragraphs: [
			{
				id: "a",
				text: "Antibiotic resistance is not a future risk; it is a present clinical fact in hospitals worldwide."
			},
			{
				id: "b",
				text: "Each unnecessary prescription applies selection pressure, allowing resistant strains to outcompete the bacteria the drug was meant to kill."
			},
			{
				id: "c",
				text: "Stewardship programmes therefore try to delay that pressure by matching the drug, the dose, and the duration to a confirmed infection."
			},
			{
				id: "d",
				text: "Without those controls, new drugs will have shorter useful lives, and routine surgery will become more dangerous again."
			}
		],
		order: [
			"a",
			"b",
			"c",
			"d"
		]
	},
	{
		...readingBase,
		id: "rfib-1",
		type: "rfib",
		skillsScored: ["reading"],
		title: "Reading: Fill in the Blanks",
		instruction: "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
		segments: [
			"Glaciers are not frozen statues. They ",
			" under their own weight, carrying rock that scratches the valley floor. When meltwater increases, the ice can ",
			" suddenly, which is why some outlets now reach the sea years earlier than models from the nineteen nineties ",
			". The missing piece is often the warm ocean water that undercuts the ice from ",
			"."
		],
		blanks: [
			{ answer: "flow" },
			{ answer: "thin" },
			{ answer: "predicted" },
			{ answer: "below" }
		],
		wordBank: [
			"flow",
			"thin",
			"predicted",
			"below",
			"evaporate",
			"above",
			"guessed",
			"float"
		]
	},
	{
		...readingBase,
		id: "rfib-2",
		type: "rfib",
		skillsScored: ["reading"],
		title: "Reading: Fill in the Blanks",
		instruction: "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
		segments: [
			"A good abstract is not a teaser. It should ",
			" the question, the method, the main result, and the implication, so a reader can ",
			" whether the paper is worth an hour. Vague claims that the findings are ",
			" without numbers waste that decision. Journals that enforce structured abstracts tend to get fewer ",
			" submissions of this kind."
		],
		blanks: [
			{ answer: "state" },
			{ answer: "decide" },
			{ answer: "significant" },
			{ answer: "speculative" }
		],
		wordBank: [
			"state",
			"decide",
			"significant",
			"speculative",
			"hide",
			"decorate",
			"random",
			"silent"
		]
	},
	{
		...readingBase,
		id: "rfib-3",
		type: "rfib",
		skillsScored: ["reading"],
		title: "Reading: Fill in the Blanks",
		instruction: "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
		segments: [
			"Public museums argue they hold objects in trust, not as private trophies. That claim is tested when communities of origin ",
			" items taken during colonial campaigns. Some institutions now ",
			" long-term loans or full returns, while others insist that a global collection ",
			" more visitors than a local one would. The legal position varies by country, but the ethical pressure is ",
			"."
		],
		blanks: [
			{ answer: "request" },
			{ answer: "negotiate" },
			{ answer: "serves" },
			{ answer: "rising" }
		],
		wordBank: [
			"request",
			"negotiate",
			"serves",
			"rising",
			"ignore",
			"falling",
			"hides",
			"borrow"
		]
	},
	{
		...readingBase,
		id: "rmcsa-1",
		type: "rmcsa",
		skillsScored: ["reading"],
		title: "Multiple Choice, Single Answer",
		instruction: "Read the text and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
		passage: "The first public electric streetlights were not installed because households demanded them. City governments wanted safer night streets and a visible symbol of modernity. Private gas companies fought the change, and for a decade the two systems overlapped, with electric arcs on main avenues and gas still flickering in side streets. What settled the contest was not a single invention but cheaper generation and a shift in municipal contracts.",
		prompt: "What is the main point of the paragraph?",
		multiple: false,
		options: [
			"Households forced cities to abandon gas lighting.",
			"Gas companies invented the electric arc as a defensive product.",
			"Electric street lighting spread mainly through municipal goals, cost, and contracts rather than home demand.",
			"Side streets received electric light before main avenues."
		],
		answers: ["Electric street lighting spread mainly through municipal goals, cost, and contracts rather than home demand."]
	},
	{
		...readingBase,
		id: "rmcsa-2",
		type: "rmcsa",
		skillsScored: ["reading"],
		title: "Multiple Choice, Single Answer",
		instruction: "Read the text and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
		passage: "Translation software has become fluent enough that a traveller can order food without a phrasebook. It is still a poor substitute for a human translator in a courtroom or a hospital, where a missed negation can change a life. The useful division of labour is therefore boring: machines for gist and travel, people for high-stakes meaning, with the machine as a draft that a professional then checks.",
		prompt: "Which statement best matches the writer's view?",
		multiple: false,
		options: [
			"Machine translation should replace court interpreters immediately.",
			"Phrasebooks remain more accurate than software for travellers.",
			"Software is adequate for everyday gist but not for high-stakes legal or medical meaning.",
			"Human translators should avoid using machine drafts."
		],
		answers: ["Software is adequate for everyday gist but not for high-stakes legal or medical meaning."]
	}
];
var speak = {
	prepSeconds: 0,
	recordSeconds: 0,
	responseSeconds: 0
};
var SPEAKING_BANK = [
	{
		...speak,
		id: "intro-1",
		type: "intro",
		skill: "speaking",
		skillsScored: [],
		title: "Personal Introduction",
		instruction: "Read the prompt below. In 25 seconds, you must reply. You have 30 seconds to record your response. This item is not scored.",
		prepSeconds: 25,
		recordSeconds: 30,
		prompt: "Please introduce yourself. For example, you could talk about your interests, your plans for studying, why you want to study abroad, or why you need to take the test."
	},
	{
		...speak,
		id: "ra-1",
		type: "ra",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		title: "Read Aloud",
		instruction: "Look at the text below. In 35 seconds, you must read this text aloud as naturally and clearly as possible. You have 35 seconds to read aloud.",
		prepSeconds: 35,
		recordSeconds: 35,
		text: "Urban planners increasingly treat public libraries as civic infrastructure rather than optional amenities. When a branch is placed near transit, housing, and schools, borrowing rates rise and digital access gaps narrow. The building itself becomes a quiet third place for people who cannot work from home."
	},
	{
		...speak,
		id: "ra-2",
		type: "ra",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		title: "Read Aloud",
		instruction: "Look at the text below. In 40 seconds, you must read this text aloud as naturally and clearly as possible. You have 40 seconds to read aloud.",
		prepSeconds: 40,
		recordSeconds: 40,
		text: "Coral reefs occupy less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. Rising sea temperatures trigger bleaching events in which corals expel the algae that feed them. Recovery is possible if heat stress is brief, but repeated spikes leave reefs structurally weaker and less diverse."
	},
	{
		...speak,
		id: "ra-3",
		type: "ra",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		title: "Read Aloud",
		instruction: "Look at the text below. In 35 seconds, you must read this text aloud as naturally and clearly as possible. You have 35 seconds to read aloud.",
		prepSeconds: 35,
		recordSeconds: 35,
		text: "The peer-review process is designed to catch errors before publication, but it is not infallible. Reviewers work unpaid and under time pressure, and they rarely reproduce the original analysis. Journals now encourage data sharing so that later readers can test whether the reported findings hold."
	},
	{
		...speak,
		id: "ra-4",
		type: "ra",
		skill: "speaking",
		skillsScored: ["speaking", "reading"],
		title: "Read Aloud",
		instruction: "Look at the text below. In 30 seconds, you must read this text aloud as naturally and clearly as possible. You have 30 seconds to read aloud.",
		prepSeconds: 30,
		recordSeconds: 30,
		text: "Sleep is not a passive shutdown of the brain. During deep sleep, the brain clears metabolic waste, consolidates memory, and recalibrates emotional responses. Chronic restriction therefore affects judgement as well as mood."
	},
	{
		...speak,
		id: "rs-1",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "The seminar on research methods has been moved to Thursday afternoon.",
		audioText: "The seminar on research methods has been moved to Thursday afternoon.",
		audioVoice: "orion"
	},
	{
		...speak,
		id: "rs-2",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "Please submit the draft of your literature review before the mid-semester break.",
		audioText: "Please submit the draft of your literature review before the mid-semester break.",
		audioVoice: "eve"
	},
	{
		...speak,
		id: "rs-3",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "Students are expected to cite primary sources rather than relying on lecture notes.",
		audioText: "Students are expected to cite primary sources rather than relying on lecture notes.",
		audioVoice: "luna"
	},
	{
		...speak,
		id: "rs-4",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "The laboratory will remain closed until the ventilation system has been inspected.",
		audioText: "The laboratory will remain closed until the ventilation system has been inspected.",
		audioVoice: "orion"
	},
	{
		...speak,
		id: "rs-5",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "Economic growth alone does not guarantee a reduction in income inequality.",
		audioText: "Economic growth alone does not guarantee a reduction in income inequality.",
		audioVoice: "eve"
	},
	{
		...speak,
		id: "rs-6",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "You should back up your files before upgrading the operating system.",
		audioText: "You should back up your files before upgrading the operating system.",
		audioVoice: "luna"
	},
	{
		...speak,
		id: "rs-7",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "The museum's new wing opens to the public at the end of this month.",
		audioText: "The museum's new wing opens to the public at the end of this month.",
		audioVoice: "orion"
	},
	{
		...speak,
		id: "rs-8",
		type: "rs",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Repeat Sentence",
		instruction: "You will hear a sentence. Please repeat the sentence exactly as you hear it. You will hear the sentence only once.",
		recordSeconds: 15,
		sentence: "Attendance at tutorials is compulsory for all first-year engineering students.",
		audioText: "Attendance at tutorials is compulsory for all first-year engineering students.",
		audioVoice: "eve"
	},
	{
		...speak,
		id: "di-1",
		type: "di",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Describe Image",
		instruction: "Look at the graph below. In 25 seconds, please speak into the microphone and describe in detail what the graph is showing. You will have 40 seconds to give your response.",
		prepSeconds: 25,
		recordSeconds: 40,
		chart: {
			kind: "bar",
			title: "International student enrolments (thousands)",
			xLabel: "Year",
			yLabel: "Students (000s)",
			categories: [
				"2019",
				"2020",
				"2021",
				"2022",
				"2023"
			],
			series: [
				{
					name: "Australia",
					values: [
						95,
						68,
						72,
						88,
						104
					]
				},
				{
					name: "Canada",
					values: [
						64,
						51,
						58,
						70,
						81
					]
				},
				{
					name: "UK",
					values: [
						52,
						44,
						49,
						61,
						73
					]
				}
			]
		},
		keyPoints: [
			"Compares Australia, Canada and the UK from 2019 to 2023",
			"All three dipped in 2020 then recovered",
			"Australia remained the highest throughout and reached 104,000 in 2023",
			"UK showed the steepest rise after 2021"
		]
	},
	{
		...speak,
		id: "di-2",
		type: "di",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Describe Image",
		instruction: "Look at the chart below. In 25 seconds, please speak into the microphone and describe in detail what the chart is showing. You will have 40 seconds to give your response.",
		prepSeconds: 25,
		recordSeconds: 40,
		chart: {
			kind: "line",
			title: "Average monthly temperature in two coastal cities",
			xLabel: "Month",
			yLabel: "°C",
			categories: [
				"Jan",
				"Mar",
				"May",
				"Jul",
				"Sep",
				"Nov"
			],
			series: [{
				name: "Lisbon",
				values: [
					12,
					14,
					18,
					23,
					21,
					15
				]
			}, {
				name: "Melbourne",
				values: [
					21,
					19,
					14,
					10,
					13,
					17
				]
			}]
		},
		keyPoints: [
			"Lisbon is coolest in January and warmest in July",
			"Melbourne is inverse: warmest in January, coolest in July",
			"The two lines cross around March and November",
			"Seasonal contrast is larger in Melbourne"
		]
	},
	{
		...speak,
		id: "di-3",
		type: "di",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Describe Image",
		instruction: "Look at the chart below. In 25 seconds, please speak into the microphone and describe in detail what the chart is showing. You will have 40 seconds to give your response.",
		prepSeconds: 25,
		recordSeconds: 40,
		chart: {
			kind: "pie",
			title: "Household electricity use by purpose",
			slices: [
				{
					name: "Heating & cooling",
					value: 38
				},
				{
					name: "Water heating",
					value: 22
				},
				{
					name: "Appliances",
					value: 18
				},
				{
					name: "Lighting",
					value: 12
				},
				{
					name: "Other",
					value: 10
				}
			]
		},
		keyPoints: [
			"Heating and cooling is the largest share at 38 percent",
			"Water heating is second at 22 percent",
			"Lighting is only 12 percent",
			"Together climate control and water heating exceed 60 percent"
		]
	},
	{
		...speak,
		id: "di-4",
		type: "di",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Describe Image",
		instruction: "Look at the diagram below. In 25 seconds, please speak into the microphone and describe in detail what the diagram is showing. You will have 40 seconds to give your response.",
		prepSeconds: 25,
		recordSeconds: 40,
		chart: {
			kind: "process",
			title: "How a municipal recycling plant sorts waste",
			steps: [
				"Collection",
				"Tipping & bag split",
				"Magnetic metals",
				"Optical plastics",
				"Baling",
				"Resale to mills"
			]
		},
		keyPoints: [
			"Linear process from collection to resale",
			"Bag splitting happens before sorting",
			"Metals are pulled magnetically, plastics optically",
			"Material is baled then sold to mills"
		]
	},
	{
		...speak,
		id: "rtl-1",
		type: "rtl",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Re-tell Lecture",
		instruction: "You will hear a lecture. After listening to the lecture, in 10 seconds, please speak into the microphone and retell what you have just heard from the lecture in your own words. You will have 40 seconds to give your response.",
		prepSeconds: 10,
		recordSeconds: 40,
		lectureTitle: "The invention of mechanical timekeeping",
		audioVoice: "orion",
		audioText: "Before the fourteenth century, most European towns kept time with bells and sundials. That was good enough for prayer hours, but it was useless on a cloudy day, and it could not divide an hour into reliable minutes. The first mechanical clocks, installed in church towers, used a verge and foliot escapement — a swinging bar that let a gear jump forward in even ticks. They were wildly inaccurate by modern standards, losing perhaps fifteen minutes a day, yet they changed how work was organised. Merchants could agree to meet at a numbered hour rather than at dawn. Universities scheduled lectures. The idea that time was a resource you could waste is, in a sense, a side-effect of those noisy iron machines. Later, the pendulum, described by Huygens in the sixteen fifties, cut the error to seconds, and navigation at sea became possible. So when we talk about the clock as a tool of science, we should remember it began as a civic instrument, hung high so a whole town could hear it.",
		keyPoints: [
			"Early timekeeping used bells and sundials",
			"Mechanical tower clocks used a verge and foliot escapement",
			"They were inaccurate but allowed numbered hours for work and lectures",
			"Huygens' pendulum later made clocks precise enough for navigation",
			"Clocks began as civic instruments, not laboratory tools"
		]
	},
	{
		...speak,
		id: "rtl-2",
		type: "rtl",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Re-tell Lecture",
		instruction: "You will hear a lecture. After listening to the lecture, in 10 seconds, please speak into the microphone and retell what you have just heard from the lecture in your own words. You will have 40 seconds to give your response.",
		prepSeconds: 10,
		recordSeconds: 40,
		lectureTitle: "Why cities keep urban trees",
		audioVoice: "eve",
		audioText: "City trees are often sold to the public as decoration, but the research case is really about physics and public health. A mature canopy intercepts rainfall, so less water hits sealed ground at once, which cuts flash flooding. Leaves also cool the air by evapotranspiration — they sweat, in effect — and shade drops surface temperatures on asphalt by ten degrees or more. That matters because heat islands raise night-time temperatures and hospital admissions. There is a catch. The wrong species under power lines, or trees planted in tiny pits with compacted soil, die young and become a maintenance cost. The cities that get this right treat the soil volume as infrastructure, the same way they treat pipes. They pick species for drought and for the insects that actually live there, not for a catalogue photograph. So an urban forest is not a beautification budget. It is a slow piece of stormwater and cooling kit, and it only works if you plant for forty years, not for a ribbon-cutting.",
		keyPoints: [
			"Urban trees reduce flooding by intercepting rain",
			"Shade and evapotranspiration cool streets and cut heat-island harm",
			"Poor pits and wrong species make trees a cost",
			"Soil volume should be treated as infrastructure",
			"Planting must be planned over decades"
		]
	},
	{
		...speak,
		id: "asq-1",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "What do we call a doctor who performs operations?",
		audioVoice: "luna",
		answers: ["surgeon", "a surgeon"]
	},
	{
		...speak,
		id: "asq-2",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "How many days are there in a leap year?",
		audioVoice: "orion",
		answers: [
			"366",
			"three hundred and sixty six",
			"three hundred sixty-six"
		]
	},
	{
		...speak,
		id: "asq-3",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "What is the opposite of artificial?",
		audioVoice: "eve",
		answers: [
			"natural",
			"genuine",
			"real"
		]
	},
	{
		...speak,
		id: "asq-4",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "In which season do leaves typically fall from deciduous trees?",
		audioVoice: "luna",
		answers: ["autumn", "fall"]
	},
	{
		...speak,
		id: "asq-5",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "What do you call the person in charge of a university department?",
		audioVoice: "orion",
		answers: [
			"head of department",
			"dean",
			"chair",
			"head",
			"department head"
		]
	},
	{
		...speak,
		id: "asq-6",
		type: "asq",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Answer Short Question",
		instruction: "You will hear a question. Please give a simple and short answer. Often just one or a few words is enough.",
		recordSeconds: 10,
		audioText: "Which organ pumps blood around the body?",
		audioVoice: "eve",
		answers: ["heart", "the heart"]
	},
	{
		...speak,
		id: "sgd-1",
		type: "sgd",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Summarize Group Discussion",
		instruction: "You will hear a discussion between three people. After listening, you will have 10 seconds to prepare and 2 minutes to summarize the discussion in your own words. Include the views of all speakers.",
		prepSeconds: 10,
		recordSeconds: 120,
		topic: "Should first-year university courses be graded pass or fail?",
		audioTurns: [
			{
				speaker: "Maya",
				voice: "eve",
				text: "I think a pass-fail first year would actually help. A lot of students arrive from very different school systems, and the first semester is really about learning how to write, how to use the library, how to live away from home. If every assignment is a high-stakes percentage, they freeze and they never take a difficult elective."
			},
			{
				speaker: "James",
				voice: "orion",
				text: "I see the stress point, Maya, but employers and graduate schools still read transcripts. If we hide the distinction between a student who barely scraped a pass and one who mastered the material, we just push the sorting into second year, and that year becomes brutal. Also, some students are motivated by grades. Take that away and attendance in large lectures collapses."
			},
			{
				speaker: "Priya",
				voice: "luna",
				text: "Could we split the difference? Keep letter grades for the core methods courses — statistics, academic writing — because those skills compound, but make the exploratory electives pass-fail. That way you still have a signal for later study, and you protect the curiosity Maya is talking about. We would need to tell students clearly which courses count toward honours entry."
			},
			{
				speaker: "Maya",
				voice: "eve",
				text: "I could live with that hybrid, as long as the pass-fail courses are not treated as second-class. If advisors quietly tell people to avoid them, the whole idea dies."
			},
			{
				speaker: "James",
				voice: "orion",
				text: "Fine — but then we should review it after two cohorts, with data on dropout and on who actually gets into competitive majors. I do not want a policy that sounds kind and then traps students who needed an early warning."
			}
		],
		keyPoints: [
			"Maya: pass-fail reduces freeze and lets students take hard electives while they adapt",
			"James: transcripts need distinction; grades motivate; sorting would just move to year two",
			"Priya: hybrid — grade core methods, pass-fail exploratory electives, with clear honours rules",
			"Maya accepts hybrid if pass-fail courses are not stigmatised",
			"James wants a two-cohort review of dropout and major entry"
		]
	},
	{
		...speak,
		id: "sgd-2",
		type: "sgd",
		skill: "speaking",
		skillsScored: ["speaking", "listening"],
		title: "Summarize Group Discussion",
		instruction: "You will hear a discussion between three people. After listening, you will have 10 seconds to prepare and 2 minutes to summarize the discussion in your own words. Include the views of all speakers.",
		prepSeconds: 10,
		recordSeconds: 120,
		topic: "Remote work after internships in engineering firms",
		audioTurns: [
			{
				speaker: "Owen",
				voice: "orion",
				text: "Our interns learned almost nothing last summer when they were fully remote. Engineering judgement is picked up by overhearing a senior argue with a drawing, not from a scheduled Zoom. I want at least three days on site for anyone in their first two years."
			},
			{
				speaker: "Lina",
				voice: "eve",
				text: "That will shrink the talent pool. We have excellent graduates who cannot move to the city because of rent or caring duties. If we force office days, we will hire the people who already live nearby, which is not the same as hiring the best. Pairing and recorded design reviews can replace a lot of that corridor learning."
			},
			{
				speaker: "Chen",
				voice: "luna",
				text: "I would make the first internship fully on site, paid with a housing stipend if needed, and then allow a hybrid contract once someone has a mentor who will actually pick up the phone. The stipend is cheaper than a bad hire. Owen is right about the first months; Lina is right about who we lock out later."
			},
			{
				speaker: "Owen",
				voice: "orion",
				text: "A stipend helps, but only if mentors are trained. Right now we dump juniors on the busiest engineers."
			},
			{
				speaker: "Lina",
				voice: "eve",
				text: "Then that is a management problem, not a location problem. Fix the mentoring roster and I will stop fighting the on-site first internship."
			}
		],
		keyPoints: [
			"Owen: remote internships failed; first two years need three office days for tacit learning",
			"Lina: mandatory office days exclude talent who cannot relocate; pairing can substitute",
			"Chen: on-site first internship with housing stipend, then hybrid with a real mentor",
			"Owen: stipend only works if mentors are trained",
			"Lina: agrees if mentoring is fixed — the issue is management, not location"
		]
	},
	{
		...speak,
		id: "rts-1",
		type: "rts",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Respond to a Situation",
		instruction: "Listen to and read a description of a situation. Then give a spoken response saying what you would say. You have 10 seconds to prepare and 40 seconds to respond.",
		prepSeconds: 10,
		recordSeconds: 40,
		situation: "You are a student in a group project. One teammate has not completed their section, and the assignment is due tomorrow. The rest of the group wants you to speak to that teammate. What would you say?",
		audioText: "You are a student in a group project. One teammate has not completed their section, and the assignment is due tomorrow. The rest of the group wants you to speak to that teammate. What would you say?",
		audioVoice: "luna",
		keyPoints: [
			"Acknowledge the person and stay calm, not accusatory",
			"State the deadline and what is still missing",
			"Offer a concrete way to finish tonight or split the remaining work",
			"Explain the impact on the group grade",
			"Propose a check-in time"
		],
		modelAnswer: "Hi, I wanted to talk about the project because it is due tomorrow and we still do not have your section. I know things may have been busy, but the rest of us cannot submit without it. Could you send a draft tonight, even if it is rough? If you are stuck, tell me which part is blocking you and I can help for an hour. We should check in at eight so we still have time to combine the files."
	},
	{
		...speak,
		id: "rts-2",
		type: "rts",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Respond to a Situation",
		instruction: "Listen to and read a description of a situation. Then give a spoken response saying what you would say. You have 10 seconds to prepare and 40 seconds to respond.",
		prepSeconds: 10,
		recordSeconds: 40,
		situation: "You booked a quiet room in the university library for a two-hour study session. When you arrive, another student is already using it and says they booked it too. You have an online exam in forty minutes. What would you say?",
		audioText: "You booked a quiet room in the university library for a two-hour study session. When you arrive, another student is already using it and says they booked it too. You have an online exam in forty minutes. What would you say?",
		audioVoice: "orion",
		keyPoints: [
			"Be polite and show the booking confirmation",
			"Explain the exam time pressure without blaming",
			"Suggest checking with library staff",
			"Offer a short compromise if needed",
			"Stay solution-focused"
		],
		modelAnswer: "Sorry to interrupt — I have this room booked from now, and I can show the confirmation on my phone. I have an online exam in forty minutes so I really need a quiet space. If your booking is also showing, shall we ask the desk to check the system? I am happy to wait two minutes for staff, but I cannot move to the open floor because of the exam."
	},
	{
		...speak,
		id: "rts-3",
		type: "rts",
		skill: "speaking",
		skillsScored: ["speaking"],
		title: "Respond to a Situation",
		instruction: "Listen to and read a description of a situation. Then give a spoken response saying what you would say. You have 10 seconds to prepare and 40 seconds to respond.",
		prepSeconds: 10,
		recordSeconds: 40,
		situation: "You work part-time in a café. A regular customer is upset because their usual order is unavailable and they have a meeting in ten minutes. Your supervisor is on a break. What would you say?",
		audioText: "You work part-time in a café. A regular customer is upset because their usual order is unavailable and they have a meeting in ten minutes. Your supervisor is on a break. What would you say?",
		audioVoice: "eve",
		keyPoints: [
			"Apologise and acknowledge the time pressure",
			"Explain the item is unavailable without over-explaining",
			"Offer the closest alternative and a discount or loyalty make-good",
			"Prepare the drink quickly",
			"Invite them to leave feedback for the supervisor"
		],
		modelAnswer: "I am sorry about that — I know that is your usual order and you are in a rush. We are out of it this morning. I can make the closest alternative right now, and I will take this one off your loyalty card so you are not paying extra for the change. It will be less than two minutes. I will also leave a note for my supervisor so we restock before tomorrow."
	}
];
var WRITING_BANK = [
	{
		id: "swt-1",
		type: "swt",
		skill: "writing",
		skillsScored: ["writing", "reading"],
		title: "Summarize Written Text",
		instruction: "Read the passage below and summarize it using one sentence. Type your response in the box at the bottom of the screen. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points in the passage.",
		prepSeconds: 0,
		recordSeconds: 0,
		responseSeconds: 600,
		minWords: 5,
		maxWords: 75,
		passage: "For most of the twentieth century, city transport planning treated the private car as the default. Roads were widened, parking was required in new buildings, and walking was framed as a residual activity for people who had failed to drive. That model is now colliding with two facts. First, vehicle kilometres in dense centres do not scale: extra lanes induce extra trips, so congestion returns. Second, public-health research has linked long commutes and low incidental exercise to higher rates of cardiovascular disease. A growing number of municipalities have therefore flipped the hierarchy. They reallocate kerb space to buses and bicycles, cut minimum parking rules, and measure success by access — how many jobs a resident can reach in thirty minutes — rather than by traffic speed. Critics argue that this punishes tradespeople and suburban families who still need vans and school runs. The more careful programmes keep freight windows and targeted parking, but they no longer design the whole street around the peak-hour car. The shift is less a war on drivers than a recognition that street space is finite and that health costs were never on the old balance sheet.",
		keyPoints: [
			"Car-first planning induced congestion and ignored health costs",
			"Cities now prioritise access over speed and reallocate space to buses and bikes",
			"Good programmes still accommodate freight and some parking rather than banning cars outright"
		],
		modelAnswer: "Twentieth-century car-centred planning produced induced congestion and hidden health costs, so many cities now reallocate finite street space toward buses, cycling and access to jobs while still providing targeted parking and freight access."
	},
	{
		id: "swt-2",
		type: "swt",
		skill: "writing",
		skillsScored: ["writing", "reading"],
		title: "Summarize Written Text",
		instruction: "Read the passage below and summarize it using one sentence. Type your response in the box at the bottom of the screen. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points in the passage.",
		prepSeconds: 0,
		recordSeconds: 0,
		responseSeconds: 600,
		minWords: 5,
		maxWords: 75,
		passage: "Open-access publishing was meant to remove the paywall between research and readers. In practice it has often shifted the fee from libraries to authors. Article processing charges can exceed several thousand dollars, which is trivial for a well-funded laboratory and prohibitive for a scholar in a low-income university. Some journals offer waivers, but the process is uneven and can feel like asking for charity. Meanwhile, subscription journals still exist, so libraries pay to read even as authors pay to appear. A second problem is quality control: when revenue depends on the volume of accepted papers, the incentive to reject weak work weakens, and a market of low-scrutiny outlets has grown. Supporters counter that preprints and open peer review can police quality without restoring paywalls, and that research funded by the public should not sit behind a login. The unresolved design question is who should pay, and at what point in the lifecycle of a paper, so that access is wide without quietly excluding the authors who most need to be heard.",
		keyPoints: [
			"Open access often moves costs from readers to authors via APCs",
			"This disadvantages researchers without grants",
			"Volume-based revenue can weaken quality control",
			"The core problem is who pays without excluding authors or readers"
		],
		modelAnswer: "Open-access publishing has widened readership but often replaced library subscriptions with author fees that exclude poorly funded scholars and can weaken quality control, leaving unresolved the question of who should pay for dissemination."
	},
	{
		id: "essay-1",
		type: "essay",
		skill: "writing",
		skillsScored: ["writing"],
		title: "Write Essay",
		instruction: "You will have 20 minutes to plan, write and revise an essay about the topic below. Your response will be judged on how well you develop a position, organize your ideas, present supporting details, and control the elements of standard written English. You should write 200–300 words.",
		prepSeconds: 0,
		recordSeconds: 0,
		responseSeconds: 1200,
		minWords: 200,
		maxWords: 300,
		prompt: "Some people believe universities should focus on preparing students for employment. Others argue that the main purpose of higher education is to develop critical thinking and a broad intellectual foundation. Discuss both views and give your own opinion.",
		keyPoints: [
			"Employment view: fees, skills shortages, accountability",
			"Intellectual view: adaptability, citizenship, knowledge that outlasts a job",
			"A balanced position can combine both without reducing degrees to training"
		],
		modelAnswer: "Universities are under pressure to show that degrees lead to jobs, yet their longer value is the ability to think. An essay should treat both claims and take a clear position, with 200 to 300 words, a short introduction, two body paragraphs and a conclusion."
	},
	{
		id: "essay-2",
		type: "essay",
		skill: "writing",
		skillsScored: ["writing"],
		title: "Write Essay",
		instruction: "You will have 20 minutes to plan, write and revise an essay about the topic below. Your response will be judged on how well you develop a position, organize your ideas, present supporting details, and control the elements of standard written English. You should write 200–300 words.",
		prepSeconds: 0,
		recordSeconds: 0,
		responseSeconds: 1200,
		minWords: 200,
		maxWords: 300,
		prompt: "Governments should spend more money on public transport than on roads for private cars. To what extent do you agree or disagree?",
		keyPoints: [
			"Public transport: congestion, emissions, equity for non-drivers",
			"Roads: freight, regional access, political resistance",
			"Agree largely, with targeted road maintenance rather than expansion"
		]
	}
];
var ALL_QUESTIONS = [
	...SPEAKING_BANK,
	...WRITING_BANK,
	...READING_BANK,
	...LISTENING_BANK
];
var QUESTION_BY_ID = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));
function questionsOfType(type) {
	return ALL_QUESTIONS.filter((q) => q.type === type);
}
function nextInType(qid) {
	const current = QUESTION_BY_ID[qid];
	if (!current) return void 0;
	const list = questionsOfType(current.type);
	return list[list.findIndex((q) => q.id === qid) + 1];
}
function buildMockQueue() {
	const used = /* @__PURE__ */ new Set();
	const queue = [];
	for (const step of MOCK_SEQUENCE) {
		const pool = questionsOfType(step.type);
		let n = 0;
		for (const q of pool) {
			if (n >= step.count) break;
			if (used.has(q.id)) continue;
			queue.push(q);
			used.add(q.id);
			n += 1;
		}
	}
	return queue;
}
//#endregion
export { questionsOfType as a, nextInType as i, QUESTION_BY_ID as n, buildMockQueue as r, ALL_QUESTIONS as t };
