import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Attempt, MockRun, QuestionTypeId, Skill } from "./types";

type State = {
  attempts: Attempt[];
  mocks: MockRun[];
  logAttempt: (a: Attempt) => void;
  logMock: (m: MockRun) => void;
  clear: () => void;
};

export const usePteStore = create<State>()(
  persist(
    (set) => ({
      attempts: [],
      mocks: [],
      logAttempt: (a) => set((s) => ({ attempts: [a, ...s.attempts].slice(0, 400) })),
      logMock: (m) => set((s) => ({ mocks: [m, ...s.mocks].slice(0, 40) })),
      clear: () => set({ attempts: [], mocks: [] }),
    }),
    { name: "meridian-pte-v1" },
  ),
);

export function attemptsForType(attempts: Attempt[], type: QuestionTypeId) {
  return attempts.filter((a) => a.type === type && a.mode === "practice");
}

export function attemptsForQuestion(attempts: Attempt[], qid: string) {
  return attempts.filter((a) => a.qid === qid);
}

export function averageForSkill(attempts: Attempt[], skill: Skill) {
  const xs = attempts.filter((a) => a.skills[skill] != null).map((a) => a.skills[skill] as number);
  if (!xs.length) return 0;
  return Math.round(xs.reduce((s, n) => s + n, 0) / xs.length);
}
