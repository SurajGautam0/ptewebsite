import type { Question, QuestionTypeId, Skill } from "./types";
import { MOCK_SEQUENCE } from "./catalog";
import { LISTENING_BANK } from "./bank-listening";
import { READING_BANK } from "./bank-reading";
import { SPEAKING_BANK } from "./bank-speaking";
import { WRITING_BANK } from "./bank-writing";

export const ALL_QUESTIONS: Question[] = [
  ...SPEAKING_BANK,
  ...WRITING_BANK,
  ...READING_BANK,
  ...LISTENING_BANK,
];

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q]),
);

export function questionsOfType(type: QuestionTypeId) {
  return ALL_QUESTIONS.filter((q) => q.type === type);
}

export function questionsOfSkill(skill: Skill) {
  return ALL_QUESTIONS.filter((q) => q.skill === skill);
}

export function nextInType(qid: string) {
  const current = QUESTION_BY_ID[qid];
  if (!current) return undefined;
  const list = questionsOfType(current.type);
  const i = list.findIndex((q) => q.id === qid);
  return list[i + 1];
}

export function prevInType(qid: string) {
  const current = QUESTION_BY_ID[qid];
  if (!current) return undefined;
  const list = questionsOfType(current.type);
  const i = list.findIndex((q) => q.id === qid);
  return i > 0 ? list[i - 1] : undefined;
}

export function buildMockQueue() {
  const used = new Set<string>();
  const queue: Question[] = [];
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
