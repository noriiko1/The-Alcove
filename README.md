# The Alcove

The developer portfolio of Jason Dinh, designed as one issue of a tech magazine from around 2001. The cover introduces Jason, and each project is a feature article.

**Status:** all five phases are built. The remaining work is content: see [Content still needed](#content-still-needed).

| Phase | What it covers | Status |
|---|---|---|
| 0. Plan | Content questions, file structure, data types, 3D approach | Done |
| 1. Look | Project setup, cover, first article spread, chrome prototypes | Done |
| 2. Article system | Full article layout from reusable components | Done |
| 3. Remaining pages | Other two articles, contents, profile, contact, 404, chrome crown | Done |
| 4. 3D polish | Halftone image effect, crown finishing, fallback tests | Done |
| 5. Finish | Page turns, accessibility, performance, link previews, Vercel setup | Built, in review |

## Run it

Requires Node 22.22 or newer. The version used here is in `.nvmrc`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # type check, lint and production build
npm run social   # remake the link preview pictures (needs macOS and Chrome)
```

## Built with

React, TypeScript (strict), React Router, Vite, Three.js, React Three Fiber, custom GLSL shaders and CSS Modules.

## Phase 0: Plan

No code was written in this phase.

- Read the existing project repos to separate known facts from missing content.
- Agreed on the file structure, the content data types and how the 3D would load and fail safely.
- Chose React Router's prerendering mode, so every page is real HTML before any JavaScript runs.
- Set a rule for missing content: it appears as a visible `[TODO: ...]` and is never made up.

## Phase 1: Look

**Pages**
- The cover: chrome masthead, name and role, cover lines, and a Code 39 barcode that scans as `ALCOVE01`.
- The opening spread of the first article (a LoL Build Calculator, since removed).
- Separate layouts for phone, tablet and desktop. On phones, Resume, GitHub and Contact sit in a bar at the bottom of the screen.

**Design system**
- Colors, chrome gradients, brushed metal and spacing are CSS variables in `src/styles/tokens.css`.
- Michroma, Archivo and Silkscreen are self-hosted.
- The alcove, a lit niche cut into the page, frames the cover art and screenshots.

**3D cover**
- Two chrome forms were prototyped: Halo, a twisted ring, and Spur, a four-pointed star. Spur was chosen, then replaced by the crown in Phase 3.
- The vertex shader moves the surface with noise, then recalculates which way each point faces so reflections stay correct.
- The fragment shader paints an imaginary photo studio and looks up what each point of the chrome would reflect. There are no image or model downloads for the reflections.
- A still image shows first. The 3D code (about 245 KB compressed) loads only once the page is idle.
- The still image stays if WebGL is missing, the graphics context is lost, or the visitor prefers reduced motion.
- Rendering pauses when the cover is offscreen or the tab is hidden.

## Phase 2: Article system

- Finished the first article layout as two spreads. The writing itself is still placeholder text.
- Added reusable parts: `Prose`, `PullQuote`, `SpecSidebar` and `ScreenshotFigure`, plus page colors for `Spread`.
- Each article is filled from one data file. The NBA Simulator and Customizable Whiteboard pages used this shared layout until Phase 3.
- Tested the layout with full-length dummy text, which led to two fixes:
  - Extra screenshots now fill the space beside long articles. Without any, the quote and specs follow the reader down the page on desktop.
  - Frames match each screenshot's proportions, so nothing is cropped.

**Checks at the end of Phase 2**

| Check | Result |
|---|---|
| Type check, lint, build | Pass |
| Widths of 375, 768, 1280 and 1536px | No horizontal overflow |
| Lighthouse mobile, cover with 3D on | Performance 99, accessibility 100 |
| Lighthouse mobile, article | Performance 100, accessibility 100 |

Lighthouse ran against a local production build, and scores vary between runs. The 3D cover has not been tested on a physical phone yet.

## Phase 3: Remaining pages

**Pages**
- **NBA Simulator** is the cover story. The LoL Build Calculator was dropped, and an empty "Project to come" article holds the third slot. The planned Spotify app was dropped too, so the "Next issue" teaser is also an open slot.
- **NBA Simulator** and **Customizable Whiteboard** now have their own layouts. All three layouts share the same parts, in `src/layouts/`, and each project file names the one it uses.
- **Contents** has large page numbers and a torn receipt announcing the next issue.
- **Profile** is a short Q&A, with skills listed under the projects that used them.
- **Contact** is a back-cover advert for a handheld device whose buttons are the real links.
- **404** is a page torn out of the magazine. Unknown article addresses show it too.

**Chrome crown**
- A spiked crown replaced the star on the cover. It is an original model, built in code from blades, stars, wires and chains, so there is no model file to download.
- Visitors can turn it by dragging, by swiping sideways, or with the arrow keys. Home resets it. Vertical swipes and the mouse wheel still scroll the page.
- The spikes are slightly hollow, because curved metal sweeps through reflections while flat metal looks grey.
- The chains swing on a simulated spring when the crown turns.

**Checks at the end of Phase 3**

| Check | Result |
|---|---|
| Type check, lint, build | Pass |
| All 8 pages at 375, 768, 1280 and 1536px | No horizontal overflow |
| All three article layouts with full-length dummy text | No horizontal overflow |
| Lighthouse mobile, cover with 3D on | Performance 97, accessibility 100 |
| Lighthouse accessibility, other pages except the LoL article | 100 |
| Reduced motion, no WebGL, lost graphics context | The still image stays |
| Frame rate at 1536px on the development Mac | 60fps |

## Phase 4: 3D polish

**Halftone effect**
- An article's main screenshot starts as a blood-red halftone print and develops into the sharp image once, in 0.7 seconds, when it scrolls into view.
- It is plain WebGL in a file of about 2 KB, so articles never load Three.js.
- One rule covers the awkward cases: a picture someone has already seen never turns back into dots. If the effect is late or unavailable, the normal image shows.
- No article has a screenshot yet, so `npm run dev` includes a preview at `/dev/halftone`. It is not part of the built site.

**Crown**
- Each spike tip has a glint that flashes as it turns toward the light.
- If the first two seconds run slower than about 35 frames a second, the crown is drawn with fewer pixels.
- Fixed: turning reduced motion on and off again used to remove the crown until the page was reloaded.

**Fallback tests**

| Situation | Crown | Article image |
|---|---|---|
| Reduced motion | Still image, no 3D code downloaded | Normal image, no effect code downloaded |
| No WebGL | Still image, no 3D code downloaded | Normal image |
| Graphics context lost | Still image | Normal image |
| Effect code fails to download | Still image | Normal image |
| No JavaScript | Still image | Normal image |
| Hidden tab, or scrolled out of view | Stops drawing | Waits for the scroll |
| Leaving the page mid-effect, or 20 visits in a row | No errors or leftovers | No errors or leftovers |

Lighthouse mobile scored the cover 94 for performance and 100 for accessibility.

**Color:** after this phase the palette changed. Blood red replaced blue as the main color, blue became the accent, and the original lime was dropped.

## Phase 5: Finish

**Page turns**
- Going to a later page slides it in over the old one, and going back lifts it away again. It takes 0.32 seconds, and the header stays still.
- This uses the browser's View Transitions API and CSS (`src/styles/turn.css`), so no animation library is needed. Browsers without it switch pages instantly, as does the reduced motion setting.
- Keyboard focus moves to the new page, so screen readers announce it.

**Hover shine:** light passes once over the main buttons and the project headlines.

**Link previews**
- Each page has its own title, description and 1200 x 630 picture in the served HTML.
- `npm run social` makes the pictures by photographing a development-only page in Chrome. Run it after adding a project or changing a title. A project without a picture uses the cover's.
- The site's address comes from Vercel at build time, so it also follows a custom domain.

**Fixed along the way**
- Unknown article addresses showed an error message instead of the missing page.
- `robots.txt` was missing.

**Checks at the end of Phase 5**

| Check | Result |
|---|---|
| Type check, lint, build | Pass |
| 8 pages at 375, 768, 1280 and 1536px | No horizontal overflow |
| Lighthouse mobile performance | Cover 95 with 3D on, contents 97, NBA article 100, profile 100 |
| Lighthouse accessibility, best practices and SEO, 7 pages | 100 |
| Keyboard | Every link can be reached and shows its focus |
| Crown and halftone fallback tests from Phase 4 | Pass |

Not tested yet: a physical phone, Safari, Firefox, and a real Vercel deployment.

## Deploy to Vercel

1. Push the repository to GitHub and import it at vercel.com. `vercel.json` holds the settings, so nothing needs choosing.
2. In the project's environment variable settings, check that access to System Environment Variables is on. Link previews need it to know the site's address.
3. Deploy, then paste a page's address into a chat to check its preview.

## Content still needed

- Resume PDF
- Article text, pull quotes and screenshots for all three projects. Use compressed WebP for screenshots.
- Four profile answers
- Once real screenshots exist, delete the halftone preview: `src/dev/halftone.tsx` and its line in `src/routes.ts`.

## Where things live

```
src/
  routes/       one file per page
  components/   reusable magazine parts
  layouts/      the three article designs and the parts they share
  content/      site details, data types and one file per project
  three/        everything WebGL, including the .glsl shaders
  styles/       design tokens, fonts, base styles, page turns and hover shine
  assets/       fonts, the cover's still image and link preview pictures
  dev/          pages that exist only in `npm run dev`
  seo.ts        titles, descriptions and link previews
```

### Add a project

Create one file in `src/content/projects/`. Its filename becomes the URL, so `my-app.ts` appears at `/features/my-app`. The data types in `src/content/types.ts` show which fields are required.

## Font licenses

All three fonts use the SIL Open Font License. The license files are in `src/assets/fonts/`.
