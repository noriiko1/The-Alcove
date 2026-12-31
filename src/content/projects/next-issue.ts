import type { Teaser } from "../types";

// An open slot for the "Next issue" teaser on the cover and contents page.
export default {
  kind: "teaser",
  title: "To be announced",
  page: 99,
  coverLine: { todo: "next project" },
  detail: { todo: "what it does and what it uses" },
} satisfies Teaser;
