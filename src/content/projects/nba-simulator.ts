import type { Feature } from "../types";

export default {
  kind: "cover-story",
  layout: "versus",
  title: "NBA Simulator",
  page: 4,
  coverLine: "Two teams, thousands of simulated games, one set of matchup odds.",
  headline: { todo: "feature headline" },
  summary: "A React app that simulates matchups between two teams, with a Matchup Odds section.",
  // TODO(Jason): add more detail on individual frontend pieces when ready.
  credit:
    "Frontend: Jason set up the React project, built its tabs, and implemented shaders to modernize the design.",
  problem: { todo: "the problem, in Jason's words" },
  decision: { title: { todo: "decision title" }, body: { todo: "one hard technical decision" } },
  result: { todo: "the result" },
  pullQuote: { todo: "pull quote from Jason" },
  screenshots: { todo: "screenshot" },
  specs: [{ label: "Stack", value: { todo: "confirm tech stack" } }],
  skills: ["React", "Shaders"],
  links: { demo: { unavailable: "Not deployed yet" }, code: { unavailable: "Private repo" } },
} satisfies Feature;
