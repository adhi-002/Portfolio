@AGENTS.md

# Adhithyan's portfolio

Personal portfolio site. It should feel bold, visual and UI-heavy, with smooth
scrolling and scroll-driven animation. No 3D: Adhithyan tried it and dropped it.
The design came from Figma Make: light paper background, cobalt accent, technical-drawing details.
It has to work for three audiences: master's admissions readers, recruiters (AI and
software roles) and Buildify clients.

## Commands
Use pnpm, not npm.

- `pnpm install`
- `pnpm dev`: http://localhost:3000
- `pnpm build`: static export to `out/`. Run it before calling a change done.

If `package-lock.json` is still here, the move from npm isn't finished: delete it and
`node_modules/`, run `pnpm install`, then commit `pnpm-lock.yaml`. Keep one lockfile.

There is no test or lint setup yet.

## Stack
- Next.js (App Router), React, plain JavaScript (no TypeScript)
- Lenis for smooth scrolling, GSAP (ScrollTrigger) for scroll animation, CSS for the rest
- Plain CSS in `app/globals.css` (no Tailwind)
- Fonts are self-hosted through Fontsource: Space Grotesk for headings, DM Sans for text,
  IBM Plex Mono for small labels
- `output: 'export'` makes the site fully static, so features that need a server
  (such as a contact form API) won't work unless that setting changes
- Hosting: Vercel (not deployed yet)

## Files
- `app/page.js`: all page text (steps, roles, projects and contacts are lists at the top)
- `app/globals.css`: colour tokens and layout
- `components/Motion.js`: smooth scrolling and all scroll-driven animation
- `components/Network.js`: the federated learning diagram (SVG)
- `components/Art.js`: decorative line drawings and arrows. Project cards use small icons;
  Adhithyan tried large drawings and preferred these.
- `components/ExperienceArt.js`: one drawing per job in Experience (first drafts made in Figma,
  file "Portfolio experience artwork")

Each job in Experience is its own themed panel: `.startup`, `.cyber` and `.network-job` in
`globals.css`. They should stay easy to tell apart.
- `components/ThemeToggle.js`: light and dark mode. It follows the device until the visitor picks.
  Colours are `light-dark()` pairs at the top of `globals.css`. Use `--link` for blue text and
  `--cobalt` for blue areas; check both modes after any colour change.

The title bar is sticky. Its stuck height is `--bar` in `globals.css`, which also sets where
section links land and where the research diagram rests.

## The diagram
It illustrates federated learning, from the FederatedMedSec research. Keep the meaning intact:
- Blue dots inside each hospital are its data and must never leave it.
- Orange lines are model updates travelling to the central server.
- Green lines are the shared model travelling back.
- The same three colours mark the research steps. They are set once, in `globals.css`
  (`--local`, `--up`, `--down`).

The diagram stays in view while the three steps scroll past. `Motion.js` sets `data-step`
(1 to 3) on the section and CSS does the rest. Without `data-step`, both routes show at once.

The three bar charts below it (`methods` in `page.js`) show how much each hospital shapes the model
for one attack type: standard averaging (all equal), masking (none from hospitals without data) and
weighting (in proportion to data). They are illustrations; never fill them with made-up results.

## Rules for motion
- All content stays in HTML. The diagram is decoration (`aria-hidden`), and the page must read
  fine with no JavaScript. Never hide content in CSS and rely on JS to show it.
- Support `prefers-reduced-motion`: no smooth scrolling, no animation, everything visible.
- Create scroll effects inside `gsap.matchMedia()` in `Motion.js` so they clean up.
- Don't set React state while scrolling.
- Don't add CSS `scroll-behavior: smooth`; it fights Lenis.
- Check about 1440px and 390px wide. Screens under 640px tall skip the sticky diagram.

## Content
All sections are built. Still needed from Adhithyan:
- **Cakey POS and DelightsStudio**: confirm both clients are happy to be shown before going live.
- **Buildify AIOSK**: Adhithyan's own part in it, and a link if there is a public one.
- **Secure Data Hiding**: the language and libraries it was built with, a screenshot, and a link to the code.

The text comes from his resumes (December 2026). The older ones say Hexaware is ongoing and call
Buildify freelance work; the facts below win. Leave his phone number off the site.

Priorities, set by Adhithyan:
- Buildify is his company, not a case study or a project. It comes first. Experience also has a
  short Buildify entry that links up to the full section.
- FederatedMedSec is not the main topic. It sits after Work and Experience, and stays out of the opening.

Facts to keep straight:
- On the site his name is "Adhithyan LS"; he removed the full name (Loganathan) from the page text. People at college call him LS. The opening
  plays on this: a command line right under the name runs `ls` and lists the page's sections as links.
- His degree is B.Tech CSE (Cyber Security). Always include the specialisation, not just "Computer Science".
- Buildify's site is https://buildify-web.com/. It also builds its own products.
- Buildify was co-founded in May 2025. Its real logo is drawn in `components/Art.js`.
- Buildify AIOSK is Buildify's own product, not a client build: QR table ordering for dine-in cafés, with an AI waiter
  called Coco. It is a prototype on mock data (December 2026): no POS is connected and payments aren't real yet.
  Don't claim customers, live payments or that it works with any POS. Cakey POS is separate, built for one bakery.
- DAMMI did not use LangChain.
- FederatedMedSec: Adhithyan found the research gap. The team tested class-presence masking against
  FedAvg and FedProx, and is now developing per-class weighting. The paper is planned, not written.
- FederatedMedSec accuracy figures are on the resume but deliberately not on the site.
- Secure Data Hiding (full title: Scale-Driven Secure Data Hiding, Interpolation-Based Reversible Steganography)
  was the project for his Image and Video Processing course, in a team of four. He worked on the algorithm,
  backend and interface. The slides report no measurements, so don't call it undetectable or claim perfect recovery.
- DelightsStudio: Adhithyan removed the link to the live store. Don't add it back.
- The Hexaware internship was May to July 2026.
- The NetworkGeek internship was July to August 2025.

## Content rules
- Never invent results, metrics, testimonials or links. Ask, or leave the item out.
- FederatedMedSec is an ongoing team project (guide: Dr. Dhivya S., dataset: CICIoMT2024).
  Call it research in progress and don't present it as finished or high-performing.
- Lead with AI and software development. Cybersecurity supports the story; it isn't the headline.
- Don't publish client names, client data, revenue, or screenshots showing client details.
  Confirm the bakery client is happy to be described before Cakey POS goes live.
- Write in plain first person, with short sentences.
