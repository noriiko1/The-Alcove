import type { Fill } from "./types";

/** The interview. Answers are Jason's to write, so all but the role are open. */
export const interview: { question: string; answer: Fill<string[]> }[] = [
  { question: "What role are you looking for?", answer: ["Full stack or product developer."] },
  { question: "How did you start programming?", answer: { todo: "Jason's answer" } },
  { question: "What do you most enjoy building?", answer: { todo: "Jason's answer" } },
  { question: "How do you approach a hard problem?", answer: { todo: "Jason's answer" } },
  { question: "What do you do away from the keyboard?", answer: { todo: "Jason's answer" } },
];
