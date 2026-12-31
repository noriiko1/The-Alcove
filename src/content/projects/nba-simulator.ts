import games from "../../assets/screenshots/nba-games.webp";
import odds from "../../assets/screenshots/nba-odds.webp";
import score from "../../assets/screenshots/nba-score.webp";
import stats from "../../assets/screenshots/nba-stats.webp";
import upsets from "../../assets/screenshots/nba-upsets.webp";
import why from "../../assets/screenshots/nba-why.webp";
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
  // TODO(Jason): this is a draft based on the project's code. Rewrite it in your own words.
  decision: {
    title: "thirty lights, no mud",
    body: [
      "The Upsets and Real Stats tabs sit on a glow of moving lights, one for each team playing that day. On a full night that is up to 30 overlapping colors. Averaging them turns red and green into a muddy gray, and the first method tried, a screen blend, washed everything out to white.",
      "So the shader compares the lights instead of blending them. At every pixel, it takes the strongest red, the strongest green and the strongest blue from any light. However many lights overlap, their brightness doesn't pile up, so team colors stay recognizable.",
      "It also had to be cheap to run. The glow is drawn small, at most 480 pixels on its longer side, and a CSS blur hides the low resolution. It pauses off screen, holds still for people who prefer reduced motion, and gives way to a plain CSS glow when WebGL2 is missing.",
    ],
  },
  result: { todo: "the result" },
  pullQuote: { todo: "pull quote from Jason" },
  screenshots: [
    {
      src: score,
      alt: "A finished simulated game on a wooden court: Spurs 109, Hornets 100, with quarter scores and a bar for each type of points.",
      caption: "A simulated game at the final buzzer, with quarter scores and where the points came from.",
      width: 1600,
      height: 903,
    },
    {
      src: games,
      alt: "The Game tab: a December 2026 calendar beside nine matchups, each with a Click To Play label, and a Simulate All Games button.",
      caption: "The Game tab: pick a day, then play one matchup or simulate them all.",
      width: 1600,
      height: 755,
    },
    {
      src: why,
      alt: "A page titled Why the Spurs win. They win 76.1% of simulations; bullet points give the reasons and bars show the margin by type of scoring.",
      caption: "After each prediction, the reasons behind it.",
      width: 1600,
      height: 989,
    },
    {
      src: odds,
      alt: "The Matchup Odds tab: Celtics against Lakers, switches for neutral court and playoff rotations, and a checklist of players for each team.",
      caption: "Matchup Odds: choose two teams, then decide who plays.",
      width: 1600,
      height: 765,
    },
    {
      src: upsets,
      alt: "The Upsets tab: Heat over Thunder is the best upset chance, at 68.5% in the simulator against 47% on Polymarket.",
      caption: "Upsets: the simulator's odds next to Polymarket's. The glow behind is a shader that takes the day's team colors.",
      width: 1600,
      height: 747,
    },
    {
      src: stats,
      alt: "The Real Stats tab: final scores of twelve games played on Sunday, December 27.",
      caption: "Real Stats: actual scores, with a box score for each game.",
      width: 1600,
      height: 754,
    },
  ],
  specs: [
    { label: "Frontend", value: "React, JavaScript, Vite, CSS" },
    { label: "Graphics", value: "WebGL2, GLSL" },
    { label: "Simulator", value: "Python, JavaScript" },
  ],
  skills: ["React", "Shaders"],
  links: { demo: { unavailable: "Not deployed yet" }, code: { unavailable: "Private repo" } },
} satisfies Feature;
