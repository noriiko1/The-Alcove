import type { Feature } from "../types";

export default {
  kind: "feature",
  layout: "panorama",
  title: "Customizable Whiteboard",
  page: 8,
  coverLine: "A sketchpad in the browser, later refitted for phones.",
  headline: { todo: "feature headline" },
  summary: "A lightweight whiteboard for sketching in the browser, later adapted for phones.",
  credit: { todo: "Jason's role" },
  problem: { todo: "the problem, in Jason's words" },
  decision: { title: { todo: "decision title" }, body: { todo: "one hard technical decision" } },
  result: { todo: "the result" },
  pullQuote: { todo: "pull quote from Jason" },
  screenshots: { todo: "screenshot" },
  specs: [{ label: "Stack", value: "React, TypeScript, Vite" }],
  skills: ["React", "TypeScript", "Vite"],
  links: {
    demo: { href: "https://noriiko1.github.io/Customizable-Whiteboard/" },
    code: { href: "https://github.com/noriiko1/Customizable-Whiteboard" },
  },
} satisfies Feature;
