// Makes the pictures shown when a link to the site is shared: `npm run social`.
// Run it after adding a project or changing a title. It opens the development-only
// page /dev/social/<card> in the Chrome already on this Mac and photographs it, so
// the site needs no image library.
import { execFile } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { createServer } from "vite";

const run = promisify(execFile);
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

process.env.NODE_ENV = "development"; // the /dev pages only exist in development
const server = await createServer({ server: { port: 5199 }, logLevel: "error" });
await server.listen();
const base = server.resolvedUrls.local[0];
const temp = await mkdtemp(join(tmpdir(), "alcove-social-"));

async function photograph(card) {
  const png = join(temp, `${card}.png`);
  await run(chrome, [
    "--headless",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=5000", // lets fonts and pictures arrive first
    `--user-data-dir=${join(temp, card)}`,
    `--screenshot=${png}`,
    `${base}dev/social/${card}`,
  ], { timeout: 45_000 });
  // sips ships with macOS. JPEG keeps each picture small enough for every chat app.
  await run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "82", png, "--out", `src/assets/social/${card}.jpg`]);
  console.log(`src/assets/social/${card}.jpg`);
}

try {
  // The contents page lists every article, so new projects are picked up by themselves.
  const contents = await (await fetch(`${base}contents`)).text();
  const articles = [...contents.matchAll(/href="\/features\/([^"]+)"/g)].map(([, slug]) => slug);
  const cards = [...new Set(["cover", "contents", ...articles, "profile", "contact"])];
  await photograph(cards[0]); // the first one also warms the server up
  await Promise.all(cards.slice(1).map(photograph));
} finally {
  await server.close();
  await rm(temp, { recursive: true, force: true });
}
