import type { Fill, Link } from "./types";

export const site = {
  title: "The Alcove",
  owner: "Jason Dinh",
  /** The cover is on first-name terms. Every other page uses the full name. */
  firstName: "Jason",
  /** Shown on the pages. */
  role: "Full Stack / Product",
  /** For browser tabs and search results: short, and what recruiters search for. */
  jobTitle: "Software Developer",
  email: "dinhjason17@gmail.com",
  github: "https://github.com/noriiko1",
  resume: { href: "/jason-dinh-resume.pdf" } as Fill<Link>,
  issue: "01",
  date: "December 2026",
};
