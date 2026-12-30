# Web application

The public Trading Challenge landing site is a Next.js App Router application.

Run commands from the repository root:

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

For Vercel, import the repository and set the project root directory to
`apps/web`. The Next.js framework, install command, build command, and `.next`
output are then detected automatically.

Vercel can skip empty commits when it detects no changes in this workspace.
To rebuild the same revision, select Redeploy on the current production
deployment in the TUM Blockchain Vercel project.
