# Scholar Swarm

Website for an independent nursing education and NCLEX-RN / NCLEX-PN preparation brand.

**Stack:** React 18, TypeScript, Vite, React Router, plain CSS.

## Structure
- `src/pages/` one file per page
- `src/components/` `common/`, `layout/`, `sections/`
- `src/data/` products and page lists (edit content here; some copy lives in pages)
- `src/styles/global.css` colours and layout
- `src/hooks/`, `src/types/`

## Run it (Node 22 or later)
    npm install
    npm run dev       # development server
    npm run build     # type-check and build into dist/
    npm run preview   # serve the build

## Environment variables
None yet. See `.env.example`. Anything prefixed `VITE_` is visible to visitors.

## Deployment
Host `dist/` on any static host. On Netlify, Vercel or Cloudflare Pages, import the repository with build command `npm run build` and output folder `dist`. Routes use `#/`, so no rewrite rules are needed.

## GitHub workflow
`main` is the live branch. In the GitHub website, edit on a new branch, open a pull request, review, then merge.

## Not yet connected
Checkout, downloads and study plan delivery. Prices are samples.
