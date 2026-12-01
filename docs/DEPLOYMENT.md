# Baithak deployment guide

Baithak is prepared for a standalone personal GitHub repository and a Vercel Vite project. No external deployment has been performed from this workspace, and no repository or Vercel account was selected.

## Local release checks

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm run preview
npm run test:e2e
npm audit --omit=dev
```

The project is pinned to Node `24.x` in `.nvmrc` and `package.json`. The local machine used for the last checks reported Node 26, so switch to Node 24 before a Vercel deployment. Vercel’s current supported Node versions are documented at [Supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions); Node 20 is not a suitable new-deployment target after its 2026 deprecation.

## Vercel project settings

- Framework preset: Vite
- Root directory: the standalone `baithak` repository root
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Node.js version: `24.x`
- Environment variables: none required
- Serverless/API functions: none

The root [`vercel.json`](../vercel.json) contains the SPA fallback rewrite so direct visits and refreshes on React Router routes resolve to `index.html`. Static assets remain in `public/` and are copied into the Vite build output.

## Safe repository preparation

The Baithak directory currently has no Git repository or configured remote. Create a new personal repository named `baithak` from this directory only. Do not initialize or push the parent `YAP-dev` workspace, and inspect the staged file list before the first push. `.gitignore` excludes dependencies, builds, environment files, Vercel local state, browser traces and temporary test output.

```bash
cd /Users/hadianajeeb/Documents/YAP-dev/baithak
git init
git add .
git status --short
git commit -m "Prepare Baithak for Vercel"
git branch -M main
git remote add origin <your-personal-baithak-repository>
git push -u origin main
```

Only run the Git commands after confirming the personal repository and account. Never place an access token in source files or shell history.

## Vercel workflow

1. Import the personal `baithak` repository into the user’s Vercel account.
2. Confirm the Vite preset, root directory, `npm ci`, `npm run build`, `dist`, and Node 24 settings.
3. Deploy a preview first.
4. Smoke-test the preview at `/`, every room, a post detail route, `/settings`, `/wallet`, `/notifications`, `/search`, and an invalid route.
5. Confirm fonts, SVGs, deep-link refreshes, Local Storage, mobile layout and social metadata.
6. Approve production only after the user confirms the destination account, repository and domain.

No public URL is claimed until an actual deployment succeeds and its URL is verified. Local Storage is origin-specific, so data from localhost will not appear automatically on the Vercel origin.

## Social and canonical metadata

`public/social-preview.svg` is the original 1200×630 branded preview and `public/favicon.svg` is the matching chai mark. `index.html` contains title, description, theme colour, Open Graph and Twitter metadata. No canonical or absolute `og:url` is hardcoded because the final deployment domain has not been assigned; add the approved domain after the user chooses it.

## Known limits

This remains a frontend-only portfolio demonstration. Local posts, comments, wallet records, achievements, notifications and reports are browser-local; there is no authentication, backend moderation, push delivery, server-side access control, cross-device synchronization or financial value. Reports and contact feedback do not reach a real team.
