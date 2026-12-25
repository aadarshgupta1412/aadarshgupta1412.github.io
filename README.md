# aadarshgupta1412.github.io

Aadarsh Gupta's site. Next.js 14, exported as static files to GitHub Pages.

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm build       # typechecks, then writes ./out
```

Pushing to `main` deploys.

## Where things are

| To change | Edit |
| --- | --- |
| Projects, jobs, photos, links | `content/` |
| Notes | one file each in `content/notes/`, listed in its `index.ts` |
| Titles, descriptions, structured data | `lib/seo.ts` and each page's `metadata` |
| Colours and shared styles | `app/globals.css` |
| The bird | `components/bird/` and `app/bird.css` |
| CV | `public/resume.pdf` |
| What Google Analytics records | `components/Analytics.tsx` and `lib/analytics.ts` |

**Adding a photo:** put a JPG in `public/images/photography/`, run `pnpm images`, then add it to `content/photos.ts`. Keep the original in `assets/`.

Design decisions are in [docs/design.md](docs/design.md).
