# Neil Patel — Portfolio

A minimalist personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion. Compatible with Vercel Hobby; no backend or paid services.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000. Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

## Updating content

Edit `src/content/portfolio.ts` for verified personal details, project descriptions, and contact, social, résumé, demo, repository, and case-study URLs. Empty URLs render honest availability messages instead of broken links. Put a résumé PDF in `public/` and set `resumeUrl` to its path when ready. Experience, research interests, and the expandable project library are driven by the content file. Add dates and responsibilities only when confirmed. Research cards describe interests, not completed research results.

Reusable components live in `src/components/portfolio.tsx`. Theme tokens and responsive styles live in `src/app/globals.css`. SEO metadata is in `src/app/layout.tsx`; configure canonical and social image URLs when a production domain is approved. Theme defaults to dark and saves explicit selections locally. Motion respects reduced-motion preferences.

HomeOpt is a coming-soon project developed in a separate repository. Its illustration is conceptual, not empirical. No HomeOpt functionality is implemented here.

No deployment has been performed. The existing Git remote is preserved.
