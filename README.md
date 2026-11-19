# Atherva Automations website

A React and TypeScript website built with Vite. The site uses hash-based routing so it can run on static hosting without server-side route rewrites.

## Local development

Use Node.js 20.19+ or 22.12+ and npm:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production build and type check:

```sh
npm run build
npx tsc --noEmit
npm run preview
```

The build is written to `dist/`. Vite's single-file plugin embeds the JavaScript and CSS in the generated HTML; images in `public/` are also needed when deploying the build.

## Updating content

- Project presentation titles and MediaFire links: `src/lib/projectDemos.ts`. These are PowerPoint downloads, not interactive applications.
- Services, FAQs and company content: `src/lib/site.ts` and `src/lib/content.ts`.
- Privacy and engagement details: `src/lib/policy.ts` and `src/lib/organization.ts`. Verify claims against actual business practices before publishing.
- Homepage layout and visual treatment: `src/pages/Home.tsx` and `src/refresh.css`.

## Deployment

Changes in a local working branch do not automatically update the production website. Deploy `dist/` using the project's configured Vercel workflow, and check the published site after deployment. The repository does not contain Vercel project configuration; confirm the connected project and production branch in Vercel before publishing.
