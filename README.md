# Vin · Workflow portfolio

[Open the live portfolio](https://vicky-vn.github.io/agentic-ai-portfolio/)

This React and TypeScript portfolio presents Vignesh Natarajan’s background as a node graph. No model, external workflow service, or credentials are required. All portfolio data lives in [src/data/portfolio.ts](src/data/portfolio.ts).

## Local development

Use Node.js 22.12 or a newer LTS release and npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5188
```

Open [the local site](http://127.0.0.1:5188/). Run `npm run build` for type checking and a production bundle in `dist/`. Use `npm run preview` to serve that build.

## Navigation

- Tap the Vin logo to light up the dotted i and send a pulse through the current view. The effect keeps your place in the tour or list.
- Select any node or list row to open its details. Copy the URL for a direct link like [Experience](http://127.0.0.1:5188/#experience). Escape closes the panel.
- **Run workflow** opens each section in full, beside the graph on desktop and below it on phones. Select a node or a progress segment to jump to a stop. Scrolling through a section or expanding an entry pauses the tour.
- Tap the speed dial in the header to cycle through 1×, 1.25×, 1.5× and 2× without losing your place. Use the playback controls to pause, resume, step through the tour or replay at the same speed. Press Escape or select **End tour** to return to the workflow.
- Experience, Projects and Technical Skills open with their entries collapsed. Select a heading to expand it. The system setting for reduced motion disables tap sparkles and animation.
- Drag the desktop canvas to pan and use the lower left controls to zoom or fit it. On phones the branches reflow vertically.

## Editing

- Edit the profile and contact links in the data file. Replace `public/vignesh-natarajan.jpg` and `public/Vignesh_Natarajan_Resume.pdf` here to change the portrait and résumé independently of the UserOps site.
- Update search and tab metadata in `index.html` and the brand mark in `src/favicon.svg`.
- Edit the tour order and summaries in `src/sections.ts`, timing and playback speeds in `src/TourBar.tsx`, canvas layout in `src/Workflow.tsx`, section content and tour highlights in `src/Details.tsx`, and the artwork in `src/Icons.tsx`.

## Saving changes

Test the desktop and phone views, check project links and the résumé, and run `npm run build`. Review `git diff` and `git status` before staging and committing your changes. Push to `main` to publish. The [GitHub Pages workflow](.github/workflows/pages.yml) builds with the base path `/agentic-ai-portfolio/` and deploys the contents of `dist/`. Check [Actions](https://github.com/vicky-vn/agentic-ai-portfolio/actions/workflows/pages.yml) for the result.
