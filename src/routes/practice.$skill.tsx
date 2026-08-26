import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/practice/$skill")({
  component: PracticeSkillLayout,
});

function PracticeSkillLayout() {
  return <Outlet />;
}

