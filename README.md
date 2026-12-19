# Neil Patel — Data Science Portfolio

[GitHub profile](https://github.com/nisargp123) · [LinkedIn](https://linkedin.com/in/neilpa) · [Résumé (PDF)](public/Neil_Patel_Resume.pdf)

Personal portfolio showcasing my work in financial modeling, data science, machine learning, business analytics, and research. I am pursuing a B.S. in Data Science at UNC–Chapel Hill (expected May 2027).

## Featured project

### HomeOpt — Mortgage Financing Optimizer

[Live demo](https://homeopt.vercel.app/) · [Source code](https://github.com/nisargp123/homeopt)

A financial modeling application that uses constrained grid search and interactive visualizations to compare feasible mortgage allocations. Includes tested amortization calculations, lender quote handling, and advanced cost/liquidity trade-offs.

## Technical implementation

- Next.js App Router, React, and TypeScript
- Tailwind CSS and responsive layout
- Framer Motion with reduced-motion support
- Centralized portfolio content and verified project links
- No backend or paid services required

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000. Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

## Updating content

Edit `src/content/portfolio.ts` for verified personal details, project descriptions, and contact, social, résumé, demo, repository, and case-study URLs. Empty URLs render honest availability messages instead of broken links. Put a résumé PDF in `public/` and set `resumeUrl` to its path when ready. Experience, research interests, and the expandable project library are driven by the content file. Add dates and responsibilities only when confirmed. Research cards describe interests, not completed research results.

Reusable components live in `src/components/portfolio.tsx`. Theme tokens and responsive styles live in `src/app/globals.css`. SEO metadata is in `src/app/layout.tsx`; configure canonical and social image URLs when a production domain is approved. Theme defaults to dark and saves explicit selections locally. Motion respects reduced-motion preferences.

HomeOpt is implemented in its own repository; this site links to the live application and source code.
