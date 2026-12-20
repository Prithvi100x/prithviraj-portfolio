<p align="center">
  <a href="https://prithviraj-portfolio-flame.vercel.app/">
    <img src="./docs/portfolio.png" width="540" alt="Proof of Work — Prithviraj, AI Software Engineer" />
  </a>
</p>

<p align="center">
  <strong><a href="https://prithviraj-portfolio-flame.vercel.app/">Visit my portfolio ↗</a></strong>
  &nbsp; · &nbsp;
  <a href="https://prithviraj-portfolio-flame.vercel.app/#lab">Explore the Lab</a>
  &nbsp; · &nbsp;
  <a href="https://prithviraj-portfolio-flame.vercel.app/Prithviraj_B_Resume.pdf">Resume (PDF)</a>
  &nbsp; · &nbsp;
  <a href="https://prithviraj-portfolio-flame.vercel.app/#contact">Contact</a>
</p>

# Prithviraj’s engineering portfolio

I’m an AI software engineer in Chennai. I build tools that check their own work, from a coding agent that tests its patches to a system that catches agent failures and evaluates proposed fixes.

This repository contains the portfolio site. Each project in the Lab has an interactive preview, a technical case study and a link to its own source code.

## Inside the Lab

| Case study | What to explore | Source |
| --- | --- | --- |
| [Pablo](https://prithviraj-portfolio-flame.vercel.app/work/pablo/) | Compare a local 4B model’s results on 16 coding tasks. It solved 13 on its own and all 16 with Pablo testing changes and retrying failures. | [Repository](https://github.com/Prithvi100x/pablo) |
| [Agent’s Doc](https://prithviraj-portfolio-flame.vercel.app/work/agents-doc/) | Step through a simulated incident, from a failed tool call to a regression test, human approval and a staged rollout. | [Repository](https://github.com/Prithvi100x/Agent-s-Doc) |
| [ChemAxis](https://prithviraj-portfolio-flame.vercel.app/work/chemaxis/) | Follow a buyer’s workflow from chemical prices and supply risks to a procurement report in one of five languages. | [Repository](https://github.com/Prithvi100x/Chemaxis) |

<details>
<summary>View project screenshots</summary>

### Pablo

[![Pablo terminal session showing two approval prompts](./public/work/pablo.png)](https://prithviraj-portfolio-flame.vercel.app/work/pablo/)

### ChemAxis

[![ChemAxis landing page for multilingual chemical market reports](./public/work/chemaxis.jpg)](https://prithviraj-portfolio-flame.vercel.app/work/chemaxis/)

[Read the simulated incident report for Agent’s Doc](https://github.com/Prithvi100x/Agent-s-Doc/blob/main/docs/results/phase3-e2e.md)

</details>

## How the site works

- **Static pages.** Next.js 16, React 19 and TypeScript generate the homepage and individual project pages. Each case study has a shareable URL that works on a direct visit.
- **Motion and 3D.** GSAP and ScrollTrigger coordinate the scroll effects. Three.js and React Three Fiber share a canvas for the particle field and gyroscope. The renderer slows down when idle and pauses behind dialogs.
- **Mobile and accessibility.** The site supports touch, keyboard navigation and reduced motion. CSS rings take over when WebGL is unavailable. The portrait mesh uses an SVG overlay and never accesses the camera.
- **Design.** SCSS, locally hosted Instrument Serif and Geist fonts, and a light and dark palette give the site its visual identity. The theme switch preserves the reader’s place.

I built the site with Codex. The [design decisions](./DECISIONS.md) explain the tradeoffs. The in-site build log preserves a snapshot of the original development history from before this repository was published.

## Run locally

Use **Node.js 24** and **npm 11**. The site runs locally without API keys.

```bash
git clone https://github.com/Prithvi100x/prithviraj-portfolio.git
cd prithviraj-portfolio
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) or the local address printed in the terminal. Press `Ctrl+C` to stop. Keep the [GSAP React adapter](./vendor/gsap-react/) in place because npm installs it from the repository.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `⌘ K` or `Ctrl K` | Search projects, sections and commands |
| `R` | Toggle the 30-second recruiter summary |
| `B` | Open or close the build log |
| `G` | Toggle the layout grid |
| `Esc` | Close a dialog |

On a phone, open **Commands** from the menu. Tap the portrait to reveal the mesh or tap a project screenshot to zoom.

## Build and verify

Stop the development server before running a production build.

| Command | Result |
| --- | --- |
| `npm run build` | Generate the static site in `out/`. |
| `npm run verify` | Run TypeScript, ESLint, the production build, route and asset checks, and color contrast checks. |
| `npm run release` | Run verification and bundle a standalone HTML preview with embedded assets. |
| `npm run browser-check` | After a release, generate `reports/responsive.html`. Open it in a desktop browser and keep the tab visible until it says **Done**. |

The standalone preview passed **972 checks with zero errors** in Brave on macOS. The run covered both themes at 14 viewport widths from 320 to 1920 CSS pixels, project navigation, zoom, touch interactions and the WebGL fallback. The phone layouts were simulated.

## Project structure

| Path | Purpose |
| --- | --- |
| [`src/content/site.ts`](./src/content/site.ts) | Portfolio copy, project data, timeline and tool links |
| [`src/app/`](./src/app/) | Next.js routes, metadata, sitemap and social preview |
| [`src/components/`](./src/components/) | Page sections, navigation, controls and dialogs |
| [`src/gl/`](./src/gl/) | WebGL scene, shaders, gyroscope and rendering controls |
| [`src/styles/`](./src/styles/) | SCSS, design tokens and responsive styles |
| [`public/`](./public/) | Portraits, screenshots, icons and Resume |
| [`scripts/`](./scripts/) | Development server, build tools and browser checks |

After editing SCSS during development, run `node scripts/styles.mjs` to refresh the generated stylesheets.

## Deploy on Vercel

[Production site](https://prithviraj-portfolio-flame.vercel.app/) · [Vercel configuration](./vercel.json) · [Next.js configuration](./next.config.mjs)

Import the repository root as a Next.js project. The configuration uses `npm ci` and `npm run build`. Leave the output directory override off so the Next.js integration handles the static export.

The build uses `VERCEL_PROJECT_PRODUCTION_URL` for canonical links, social previews and the sitemap. To use a custom domain, set `SITE_URL` to its HTTPS origin and rebuild. Local builds without either variable omit domain-specific metadata and the sitemap.
