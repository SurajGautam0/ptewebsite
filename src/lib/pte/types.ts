export type Skill = "speaking" | "writing" | "reading" | "listening";

export type QuestionTypeId =
  | "intro"
  | "ra"
  | "rs"
  | "di"
  | "rtl"
  | "asq"
  | "sgd"
  | "rts"
  | "swt"
  | "essay"
  | "rwfib"
  | "rmcma"
  | "rop"
  | "rfib"
  | "rmcsa"
  | "sst"
  | "lmcma"
  | "lfib"
  | "hcs"
  | "lmcsa"
  | "smw"
  | "hiw"
  | "wfd";

export type ChartKind = "bar" | "line" | "pie" | "process" | "table";

export type ChartSeries = { name: string; values: number[] };

export type ChartData = {
  kind: ChartKind;
  title: string;
  xLabel?: string;
  yLabel?: string;
  categories?: string[];
  series?: ChartSeries[];
  slices?: { name: string; value: number }[];
  steps?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type AudioTurn = {
  speaker: string;
  voice: string;
  text: string;
};

export type BlankSpec = {
  options: string[];
  answer: string;
};

export type BaseQuestion = {
  id: string;
  type: QuestionTypeId;
  skill: Skill;
  skillsScored: Skill[];
  title: string;
  instruction: string;
  prepSeconds: number;
  recordSeconds: number;
  responseSeconds: number;
  audioText?: string;
  audioVoice?: string;
  audioTurns?: AudioTurn[];
  keyPoints?: string[];
  modelAnswer?: string;
};

export type IntroQuestion = BaseQuestion & {
  type: "intro";
  prompt: string;
};

export type ReadAloudQuestion = BaseQuestion & {
  type: "ra";
  text: string;
};

export type RepeatSentenceQuestion = BaseQuestion & {
  type: "rs";
  sentence: string;
};

export type DescribeImageQuestion = BaseQuestion & {
  type: "di";
  chart: ChartData;
};

export type RetellLectureQuestion = BaseQuestion & {
  type: "rtl";
  lectureTitle: string;
};

export type ShortQuestion = BaseQuestion & {
  type: "asq";
  answers: string[];
};

export type SituationQuestion = BaseQuestion & {
  type: "rts";
  situation: string;
};

export type GroupDiscussionQuestion = BaseQuestion & {
  type: "sgd";
  topic: string;
};

export type SummarizeWrittenQuestion = BaseQuestion & {
  type: "swt";
  passage: string;
  minWords: number;
  maxWords: number;
};

export type EssayQuestion = BaseQuestion & {
  type: "essay";
  prompt: string;
  minWords: number;
  maxWords: number;
};

export type DropdownFibQuestion = BaseQuestion & {
  type: "rwfib";
  segments: string[];
  blanks: BlankSpec[];
};

export type DragFibQuestion = BaseQuestion & {
  type: "rfib";
  segments: string[];
  blanks: { answer: string }[];
  wordBank: string[];
};

export type McqQuestion = BaseQuestion & {
  type: "rmcma" | "rmcsa" | "lmcma" | "lmcsa" | "hcs" | "smw";
  passage?: string;
  prompt: string;
  options: string[];
  answers: string[];
  multiple: boolean;
};

export type ReorderQuestion = BaseQuestion & {
  type: "rop";
  paragraphs: { id: string; text: string }[];
  order: string[];
};

export type SpokenSummaryQuestion = BaseQuestion & {
  type: "sst";
  minWords: number;
  maxWords: number;
};

export type ListeningFibQuestion = BaseQuestion & {
  type: "lfib";
  segments: string[];
  answers: string[];
};

export type HighlightIncorrectQuestion = BaseQuestion & {
  type: "hiw";
  words: { text: string; incorrect: boolean }[];
};

export type DictationQuestion = BaseQuestion & {
  type: "wfd";
  sentence: string;
};

export type Question =
  | IntroQuestion
  | ReadAloudQuestion
  | RepeatSentenceQuestion
  | DescribeImageQuestion
  | RetellLectureQuestion
  | ShortQuestion
  | SituationQuestion
  | GroupDiscussionQuestion
  | SummarizeWrittenQuestion
  | EssayQuestion
  | DropdownFibQuestion
  | DragFibQuestion
  | McqQuestion
  | ReorderQuestion
  | SpokenSummaryQuestion
  | ListeningFibQuestion
  | HighlightIncorrectQuestion
  | DictationQuestion;

export type TraitScore = {
  name: string;
  score: number;
  max: number;
  note: string;
};

export type WordMark = {
  word: string;
  status: "ok" | "miss" | "extra" | "wrong";
};

export type ScoreResult = {
  overall: number;
  traits: TraitScore[];
  skills: Partial<Record<Skill, number>>;
  feedback: string;
  transcript?: string;
  highlights?: WordMark[];
  modelAnswer?: string;
  correctCount?: number;
  totalCount?: number;
  ai?: boolean;
};

export type Attempt = {
  id: string;
  qid: string;
  type: QuestionTypeId;
  skill: Skill;
  overall: number;
  traits: TraitScore[];
  skills: Partial<Record<Skill, number>>;
  at: number;
  mode: "practice" | "mock";
};

export type MockRun = {
  id: string;
  startedAt: number;
  finishedAt: number;
  overall: number;
  skills: Record<Skill, number>;
  attempts: Attempt[];
};

export type QuestionTypeMeta = {
  id: QuestionTypeId;
  name: string;
  shortName: string;
  skill: Skill;
  skillsScored: Skill[];
  part: 1 | 2 | 3;
  itemsInTest: string;
  durationLabel: string;
  scored: boolean;
  scoring: string;
  newIn2026?: boolean;
  blurb: string;
};
