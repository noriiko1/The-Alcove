import type { Feature } from "../types";

// An open slot for a third project. To use it, rename this file (the filename is the
// page's address) and fill in the values.
export default {
  kind: "feature",
  layout: "portrait",
  title: "Project to come",
  page: 12,
  coverLine: { todo: "third project" },
  headline: { todo: "feature headline" },
  summary: { todo: "one-sentence summary" },
  credit: { todo: "Jason's role" },
  problem: { todo: "the problem, in Jason's words" },
  decision: { title: { todo: "decision title" }, body: { todo: "one hard technical decision" } },
  result: { todo: "the result" },
  pullQuote: { todo: "pull quote from Jason" },
  screenshots: { todo: "screenshot" },
  specs: [{ label: "Stack", value: { todo: "tech stack" } }],
  skills: { todo: "skills Jason used here" },
  links: { demo: { todo: "demo link" }, code: { todo: "code link" } },
} satisfies Feature;
