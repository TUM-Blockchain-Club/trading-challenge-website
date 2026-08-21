# TBC Trading Challenge website

Monorepo for the TUM Blockchain Club Trading Challenge landing website.

## Quick start

```bash
pnpm install
pnpm dev
```

The web app runs at [http://localhost:3000](http://localhost:3000).

## Workspace

- `apps/web`: Next.js, TypeScript, Tailwind CSS, and Motion landing site.
- `context-files`: original project, visual, and sponsor reference documents.
- `AGENTS.md`: living repository map, product guardrails, and agent workflow.

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Vercel

Import the GitHub repository into Vercel and set **Root Directory** to
`apps/web`. Vercel will detect Next.js and the root pnpm workspace lockfile.
