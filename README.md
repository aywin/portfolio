# Portfolio of Aymar Ouedraogo

Next.js, TypeScript, Tailwind CSS and MDX. Every page is static.

```bash
npm install
npm run dev
```

## Where to change things

| What | Where |
| --- | --- |
| Case studies | `content/work/*.mdx` |
| Project titles, summaries, order of smaller projects | `lib/projects.ts` |
| Opening text and project order for `/`, `/ai`, `/finance`, `/supply-chain` | `lib/lenses.ts` |
| Experience, education, tools | `components/home.tsx` |
| Contact links | `lib/site.ts` |
| CVs | `public/cv/` (keep the file names) |

Red (`--color-error`) is reserved for error in the figures. Do not use it for links or buttons.

## Deploy

Import the repository in Vercel; no setting is needed. Turn on Web Analytics in the project to count CV downloads and contact clicks.

## Fonts

TeX Gyre Pagella (GUST Font License) and Instrument Sans (SIL Open Font License).
