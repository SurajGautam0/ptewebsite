import type { Question } from "./types";

const readingBase = {
  skill: "reading" as const,
  prepSeconds: 0,
  recordSeconds: 0,
  responseSeconds: 0,
};

export const READING_BANK: Question[] = [
  {
    ...readingBase,
    id: "rwfib-1",
    type: "rwfib",
    skillsScored: ["reading", "writing"],
    title: "Reading & Writing: Fill in the Blanks",
    instruction:
      "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
    segments: [
      "Many coastal cities now treat wetlands as ",
      " infrastructure rather than unused land. Salt marshes absorb storm surge, filter runoff, and ",
      " carbon in plant matter and mud. When these areas are drained for development, insurance losses ",
      " and water treatment plants must work harder. Restoration is not cheap, but it is often cheaper than ",
      " seawalls after each new flood season.",
    ],
    blanks: [
      { options: ["critic", "criticality", "critical", "critically"], answer: "critical" },
      { options: ["sequence", "sequester", "secrete", "segregate"], answer: "sequester" },
      { options: ["raise", "arise", "rise", "raze"], answer: "rise" },
      { options: ["rebuking", "rebuilding", "rebinding", "rebranding"], answer: "rebuilding" },
    ],
  },
  {
    ...readingBase,
    id: "rwfib-2",
    type: "rwfib",
    skillsScored: ["reading", "writing"],
    title: "Reading & Writing: Fill in the Blanks",
    instruction:
      "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
    segments: [
      "A well-designed survey does more than collect opinions. It has to ",
      " a representative sample, ask questions that do not ",
      " the respondent, and record answers in a form that can be ",
      " later. Small wording changes can shift results by several percentage points, which is why professional pollsters ",
      " their items on a modest group before a full fielding.",
    ],
    blanks: [
      { options: ["teach", "reach", "breach", "preach"], answer: "reach" },
      { options: ["led", "leaders", "lead", "leading"], answer: "lead" },
      { options: ["apologised", "analysed", "agonised", "authorised"], answer: "analysed" },
      { options: ["pirate", "pilotage", "pivot", "pilot"], answer: "pilot" },
    ],
  },
  {
    ...readingBase,
    id: "rwfib-3",
    type: "rwfib",
    skillsScored: ["reading", "writing"],
    title: "Reading & Writing: Fill in the Blanks",
    instruction:
      "Below is a text with blanks. Click on each blank, a list of choices will appear. Select the appropriate answer choice for each blank.",
    segments: [
      "Childhood bilingualism does not confuse the brain. Children who hear two languages from infancy ",
      " the systems early and can switch between them with practice. The advantage is not a higher IQ so much as ",
      " control: the ability to ignore irrelevant cues. That benefit is ",
      ", and it depends on regular use of both languages rather than token lessons once a week.",
    ],
    blanks: [
      { options: ["separate", "several", "severe", "secret"], answer: "separate" },
      { options: ["attentional", "intentional", "international", "unintentional"], answer: "attentional" },
      { options: ["modest", "modestly", "moderate", "modesty"], answer: "modest" },
    ],
  },
  {
    ...readingBase,
    id: "rmcma-1",
    type: "rmcma",
    skillsScored: ["reading"],
    title: "Multiple Choice, Multiple Answers",
    instruction:
      "Read the text and answer the question by selecting all the correct responses. More than one response is correct.",
    passage:
      "Night trains were once a normal way to cross Europe. Cheap flights and high-speed day services almost erased them, until a mix of climate policy and airport frustration brought a modest revival. Operators still face awkward economics: a sleeper carriage carries fewer passengers than a seated one, and paths on busy tracks are scarce at night because freight uses the same rails. Where night trains work, they usually combine a tourist route with a useful morning arrival in a city centre, something a flight plus airport transfer cannot match. Subsidies help, but so does a simple product — a bed, a washroom, and a ticket that does not collapse if a connection is late.",
    prompt: "Which of the following statements are true according to the text?",
    multiple: true,
    options: [
      "Night trains disappeared only because passengers disliked bunks.",
      "Sleeper carriages typically hold fewer people than seated carriages.",
      "The revival is driven solely by government subsidies.",
      "A city-centre morning arrival is part of the night train's appeal.",
      "Freight traffic competes with passenger trains for night-time track space.",
    ],
    answers: [
      "Sleeper carriages typically hold fewer people than seated carriages.",
      "A city-centre morning arrival is part of the night train's appeal.",
      "Freight traffic competes with passenger trains for night-time track space.",
    ],
  },
  {
    ...readingBase,
    id: "rmcma-2",
    type: "rmcma",
    skillsScored: ["reading"],
    title: "Multiple Choice, Multiple Answers",
    instruction:
      "Read the text and answer the question by selecting all the correct responses. More than one response is correct.",
    passage:
      "Seed banks store duplicate samples of crop varieties so that a disease, a war, or a change in fashion among breeders does not erase genetic options. The Svalbard vault is the most famous backup, but it is not a working library: deposits are not meant to be opened for routine research. Everyday conservation happens in national collections that grow, test, and share seeds. Those collections are underfunded, and some have lost power during heatwaves, which is a reminder that a frozen vault is only as useful as the living networks that send material in and take it out. Diversity on farms still matters too. A variety that exists only in a packet cannot adapt to a new pest until someone plants it.",
    prompt: "According to the passage, which points are supported?",
    multiple: true,
    options: [
      "Svalbard is designed for routine laboratory withdrawals.",
      "National seed collections do the day-to-day conservation work.",
      "Farm-level diversity still plays a role in adaptation.",
      "Underfunding and power failures have affected some collections.",
      "Seed banks have made on-farm variety conservation unnecessary.",
    ],
    answers: [
      "National seed collections do the day-to-day conservation work.",
      "Farm-level diversity still plays a role in adaptation.",
      "Underfunding and power failures have affected some collections.",
    ],
  },
  {
    ...readingBase,
    id: "rop-1",
    type: "rop",
    skillsScored: ["reading"],
    title: "Re-order Paragraphs",
    instruction:
      "The text boxes in the left panel have been placed in a random order. Restore the original order by moving the text boxes.",
    paragraphs: [
      {
        id: "a",
        text: "Paper was not invented for books. Early Chinese sheets were used for wrapping, clothing, and official records long before they became a literary medium.",
      },
      {
        id: "b",
        text: "Once the technique moved along trade routes into the Islamic world, mills appeared near cities that already had a demand for contracts and correspondence.",
      },
      {
        id: "c",
        text: "That commercial demand, rather than a sudden love of poetry, is what made paper cheaper than parchment and ready for later European printing.",
      },
      {
        id: "d",
        text: "Printers in the fifteenth century therefore inherited a material that was already ordinary, which is why movable type could spread so quickly once it arrived.",
      },
    ],
    order: ["a", "b", "c", "d"],
  },
  {
    ...readingBase,
    id: "rop-2",
    type: "rop",
    skillsScored: ["reading"],
    title: "Re-order Paragraphs",
    instruction:
      "The text boxes in the left panel have been placed in a random order. Restore the original order by moving the text boxes.",
    paragraphs: [
      {
        id: "a",
        text: "Antibiotic resistance is not a future risk; it is a present clinical fact in hospitals worldwide.",
      },
      {
        id: "b",
        text: "Each unnecessary prescription applies selection pressure, allowing resistant strains to outcompete the bacteria the drug was meant to kill.",
      },
      {
        id: "c",
        text: "Stewardship programmes therefore try to delay that pressure by matching the drug, the dose, and the duration to a confirmed infection.",
      },
      {
        id: "d",
        text: "Without those controls, new drugs will have shorter useful lives, and routine surgery will become more dangerous again.",
      },
    ],
    order: ["a", "b", "c", "d"],
  },
  {
    ...readingBase,
    id: "rfib-1",
    type: "rfib",
    skillsScored: ["reading"],
    title: "Reading: Fill in the Blanks",
    instruction:
      "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
    segments: [
      "Glaciers are not frozen statues. They ",
      " under their own weight, carrying rock that scratches the valley floor. When meltwater increases, the ice can ",
      " suddenly, which is why some outlets now reach the sea years earlier than models from the nineteen nineties ",
      ". The missing piece is often the warm ocean water that undercuts the ice from ",
      ".",
    ],
    blanks: [{ answer: "flow" }, { answer: "thin" }, { answer: "predicted" }, { answer: "below" }],
    wordBank: ["flow", "thin", "predicted", "below", "evaporate", "above", "guessed", "float"],
  },
  {
    ...readingBase,
    id: "rfib-2",
    type: "rfib",
    skillsScored: ["reading"],
    title: "Reading: Fill in the Blanks",
    instruction:
      "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
    segments: [
      "A good abstract is not a teaser. It should ",
      " the question, the method, the main result, and the implication, so a reader can ",
      " whether the paper is worth an hour. Vague claims that the findings are ",
      " without numbers waste that decision. Journals that enforce structured abstracts tend to get fewer ",
      " submissions of this kind.",
    ],
    blanks: [{ answer: "state" }, { answer: "decide" }, { answer: "significant" }, { answer: "speculative" }],
    wordBank: ["state", "decide", "significant", "speculative", "hide", "decorate", "random", "silent"],
  },
  {
    ...readingBase,
    id: "rfib-3",
    type: "rfib",
    skillsScored: ["reading"],
    title: "Reading: Fill in the Blanks",
    instruction:
      "In the text below some words are missing. Drag words from the box below to the appropriate place in the text. To undo an answer choice, drag the word back to the box below the text.",
    segments: [
      "Public museums argue they hold objects in trust, not as private trophies. That claim is tested when communities of origin ",
      " items taken during colonial campaigns. Some institutions now ",
      " long-term loans or full returns, while others insist that a global collection ",
      " more visitors than a local one would. The legal position varies by country, but the ethical pressure is ",
      ".",
    ],
    blanks: [{ answer: "request" }, { answer: "negotiate" }, { answer: "serves" }, { answer: "rising" }],
    wordBank: ["request", "negotiate", "serves", "rising", "ignore", "falling", "hides", "borrow"],
  },
  {
    ...readingBase,
    id: "rmcsa-1",
    type: "rmcsa",
    skillsScored: ["reading"],
    title: "Multiple Choice, Single Answer",
    instruction: "Read the text and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
    passage:
      "The first public electric streetlights were not installed because households demanded them. City governments wanted safer night streets and a visible symbol of modernity. Private gas companies fought the change, and for a decade the two systems overlapped, with electric arcs on main avenues and gas still flickering in side streets. What settled the contest was not a single invention but cheaper generation and a shift in municipal contracts.",
    prompt: "What is the main point of the paragraph?",
    multiple: false,
    options: [
      "Households forced cities to abandon gas lighting.",
      "Gas companies invented the electric arc as a defensive product.",
      "Electric street lighting spread mainly through municipal goals, cost, and contracts rather than home demand.",
      "Side streets received electric light before main avenues.",
    ],
    answers: [
      "Electric street lighting spread mainly through municipal goals, cost, and contracts rather than home demand.",
    ],
  },
  {
    ...readingBase,
    id: "rmcsa-2",
    type: "rmcsa",
    skillsScored: ["reading"],
    title: "Multiple Choice, Single Answer",
    instruction: "Read the text and answer the multiple-choice question by selecting the correct response. Only one response is correct.",
    passage:
      "Translation software has become fluent enough that a traveller can order food without a phrasebook. It is still a poor substitute for a human translator in a courtroom or a hospital, where a missed negation can change a life. The useful division of labour is therefore boring: machines for gist and travel, people for high-stakes meaning, with the machine as a draft that a professional then checks.",
    prompt: "Which statement best matches the writer's view?",
    multiple: false,
    options: [
      "Machine translation should replace court interpreters immediately.",
      "Phrasebooks remain more accurate than software for travellers.",
      "Software is adequate for everyday gist but not for high-stakes legal or medical meaning.",
      "Human translators should avoid using machine drafts.",
    ],
    answers: [
      "Software is adequate for everyday gist but not for high-stakes legal or medical meaning.",
    ],
  },
];
