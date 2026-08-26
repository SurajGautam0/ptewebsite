import type { Question } from "./types";

export const WRITING_BANK: Question[] = [
  {
    id: "swt-1",
    type: "swt",
    skill: "writing",
    skillsScored: ["writing", "reading"],
    title: "Summarize Written Text",
    instruction:
      "Read the passage below and summarize it using one sentence. Type your response in the box at the bottom of the screen. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points in the passage.",
    prepSeconds: 0,
    recordSeconds: 0,
    responseSeconds: 600,
    minWords: 5,
    maxWords: 75,
    passage:
      "For most of the twentieth century, city transport planning treated the private car as the default. Roads were widened, parking was required in new buildings, and walking was framed as a residual activity for people who had failed to drive. That model is now colliding with two facts. First, vehicle kilometres in dense centres do not scale: extra lanes induce extra trips, so congestion returns. Second, public-health research has linked long commutes and low incidental exercise to higher rates of cardiovascular disease. A growing number of municipalities have therefore flipped the hierarchy. They reallocate kerb space to buses and bicycles, cut minimum parking rules, and measure success by access — how many jobs a resident can reach in thirty minutes — rather than by traffic speed. Critics argue that this punishes tradespeople and suburban families who still need vans and school runs. The more careful programmes keep freight windows and targeted parking, but they no longer design the whole street around the peak-hour car. The shift is less a war on drivers than a recognition that street space is finite and that health costs were never on the old balance sheet.",
    keyPoints: [
      "Car-first planning induced congestion and ignored health costs",
      "Cities now prioritise access over speed and reallocate space to buses and bikes",
      "Good programmes still accommodate freight and some parking rather than banning cars outright",
    ],
    modelAnswer:
      "Twentieth-century car-centred planning produced induced congestion and hidden health costs, so many cities now reallocate finite street space toward buses, cycling and access to jobs while still providing targeted parking and freight access.",
  },
  {
    id: "swt-2",
    type: "swt",
    skill: "writing",
    skillsScored: ["writing", "reading"],
    title: "Summarize Written Text",
    instruction:
      "Read the passage below and summarize it using one sentence. Type your response in the box at the bottom of the screen. You have 10 minutes to finish this task. Your response will be judged on the quality of your writing and on how well your response presents the key points in the passage.",
    prepSeconds: 0,
    recordSeconds: 0,
    responseSeconds: 600,
    minWords: 5,
    maxWords: 75,
    passage:
      "Open-access publishing was meant to remove the paywall between research and readers. In practice it has often shifted the fee from libraries to authors. Article processing charges can exceed several thousand dollars, which is trivial for a well-funded laboratory and prohibitive for a scholar in a low-income university. Some journals offer waivers, but the process is uneven and can feel like asking for charity. Meanwhile, subscription journals still exist, so libraries pay to read even as authors pay to appear. A second problem is quality control: when revenue depends on the volume of accepted papers, the incentive to reject weak work weakens, and a market of low-scrutiny outlets has grown. Supporters counter that preprints and open peer review can police quality without restoring paywalls, and that research funded by the public should not sit behind a login. The unresolved design question is who should pay, and at what point in the lifecycle of a paper, so that access is wide without quietly excluding the authors who most need to be heard.",
    keyPoints: [
      "Open access often moves costs from readers to authors via APCs",
      "This disadvantages researchers without grants",
      "Volume-based revenue can weaken quality control",
      "The core problem is who pays without excluding authors or readers",
    ],
    modelAnswer:
      "Open-access publishing has widened readership but often replaced library subscriptions with author fees that exclude poorly funded scholars and can weaken quality control, leaving unresolved the question of who should pay for dissemination.",
  },
  {
    id: "essay-1",
    type: "essay",
    skill: "writing",
    skillsScored: ["writing"],
    title: "Write Essay",
    instruction:
      "You will have 20 minutes to plan, write and revise an essay about the topic below. Your response will be judged on how well you develop a position, organize your ideas, present supporting details, and control the elements of standard written English. You should write 200–300 words.",
    prepSeconds: 0,
    recordSeconds: 0,
    responseSeconds: 1200,
    minWords: 200,
    maxWords: 300,
    prompt:
      "Some people believe universities should focus on preparing students for employment. Others argue that the main purpose of higher education is to develop critical thinking and a broad intellectual foundation. Discuss both views and give your own opinion.",
    keyPoints: [
      "Employment view: fees, skills shortages, accountability",
      "Intellectual view: adaptability, citizenship, knowledge that outlasts a job",
      "A balanced position can combine both without reducing degrees to training",
    ],
    modelAnswer:
      "Universities are under pressure to show that degrees lead to jobs, yet their longer value is the ability to think. An essay should treat both claims and take a clear position, with 200 to 300 words, a short introduction, two body paragraphs and a conclusion.",
  },
  {
    id: "essay-2",
    type: "essay",
    skill: "writing",
    skillsScored: ["writing"],
    title: "Write Essay",
    instruction:
      "You will have 20 minutes to plan, write and revise an essay about the topic below. Your response will be judged on how well you develop a position, organize your ideas, present supporting details, and control the elements of standard written English. You should write 200–300 words.",
    prepSeconds: 0,
    recordSeconds: 0,
    responseSeconds: 1200,
    minWords: 200,
    maxWords: 300,
    prompt:
      "Governments should spend more money on public transport than on roads for private cars. To what extent do you agree or disagree?",
    keyPoints: [
      "Public transport: congestion, emissions, equity for non-drivers",
      "Roads: freight, regional access, political resistance",
      "Agree largely, with targeted road maintenance rather than expansion",
    ],
  },
];
