# ViN · Workflow portfolio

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

- Select any node or list row to open its details. Copy the URL for a direct link like [Experience](http://127.0.0.1:5188/#experience). Escape closes the panel.
- **Run portfolio** steps through the sections automatically. Use pause, previous, next, or the section title to inspect a stop.
- Drag the desktop canvas to pan and use the lower left controls to zoom or fit it. On phones the branches reflow vertically.

## Editing

- Edit the profile and contact links in the data file. Replace `public/vignesh-natarajan.jpg` and `public/Vignesh_Natarajan_Resume.pdf` here to change the portrait and résumé independently of the UserOps site.
- Update search and tab metadata in `index.html` and the brand mark in `public/favicon.svg`.
- Edit the tour order and summaries in `src/sections.ts`, canvas layout in `src/Workflow.tsx`, section content in `src/Details.tsx`, and the artwork in `src/Icons.tsx`.

## Saving changes

Test the desktop and phone views, check project links and the résumé, and run `npm run build`. Review `git diff` and `git status` before staging and committing your changes. Push to `main` to publish. The [GitHub Pages workflow](.github/workflows/pages.yml) builds with the base path `/agentic-ai-portfolio/` and deploys the contents of `dist/`. Check [Actions](https://github.com/vicky-vn/agentic-ai-portfolio/actions/workflows/pages.yml) for the result.
