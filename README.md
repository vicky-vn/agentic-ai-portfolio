# Vignesh Natarajan · Agentic AI portfolio

An independent React, TypeScript and Vite site. This repository has its own assets and Git history. No account, model key or backend is required.

## Local development

Use Node.js 22.12 or more recent LTS and npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5188
```

Open [the local portfolio](http://127.0.0.1:5188/). Run `npm run build` for type checking and a production bundle in `dist/`. Use `npm run preview` to serve that build.

## Editing

- Update your name, introduction, biography, years of experience, projects, work history, skills, education, credentials and links in [src/data/portfolio.ts](src/data/portfolio.ts).
- Replace `public/vignesh-natarajan.jpg` and `public/Vignesh_Natarajan_Resume.pdf` to change the photo and résumé here. If you rename them, edit the file fields in the data file. The résumé is a copy, so review its portfolio link before publication.
- Update search and tab metadata in `index.html` and the brand mark in `public/favicon.svg`.
- The API Triage Agent project uses the ID `agent-lab` to open the local workflow. Edit samples and decision rules in `src/AgentDemo.tsx`. Status codes 422, 429 and 503 demonstrate schema repair, simulated retry and human review. All responses and timings are illustrative. No requests are sent to a real API or model.
- `src/Orb.tsx` draws the interactive particle field. `src/styles.css` includes responsive layouts and reduced motion support.

## Saving changes

Check the desktop and phone layouts, test each sample and open the résumé. Run `npm run build`, review `git diff` and `git status`, then stage and commit the files you changed in this directory. This repo starts without a remote. If you publish later, use a separate remote and configure Vite’s base path to match the deployment.
