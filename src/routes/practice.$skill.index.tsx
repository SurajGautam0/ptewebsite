import { createFileRoute, redirect } from "@tanstack/react-router";
import { DEFAULT_TYPE, SKILLS } from "@/lib/pte/catalog";
import type { Skill } from "@/lib/pte/types";

export const Route = createFileRoute("/practice/$skill/")({
  beforeLoad: ({ params }) => {
    const skill = params.skill as Skill;
    if (!SKILLS.some((s) => s.id === skill)) throw redirect({ to: "/" });
    throw redirect({
      to: "/practice/$skill/$type",
      params: { skill, type: DEFAULT_TYPE[skill] },
    });
  },
  component: () => null,
});
