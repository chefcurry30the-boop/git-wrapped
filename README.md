This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Development Tools

This project uses [gstack](https://github.com/garrytan/gstack) for advanced AI-assisted development workflows.

### Install gstack

```bash
git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack
cd ~/.claude/skills/gstack && ./setup
```

### Available gstack skills

- `/browse` — Web browsing via headless browser (use this instead of MCP chrome tools)
- `/review` — Code review
- `/ship` — Ship code
- `/land-and-deploy` — Deploy workflows
- `/canary` — Canary deployments
- `/qa`, `/qa-only` — QA testing
- `/design-consultation`, `/design-shotgun`, `/design-html`, `/design-review` — Design workflows
- `/plan-ceo-review`, `/plan-eng-review`, `/plan-design-review`, `/plan-devex-review` — Planning reviews
- `/office-hours` — Office hours
- `/retro` — Retrospectives
- `/investigate` — Debugging
- `/benchmark` — Benchmarking
- `/careful`, `/freeze`, `/guard`, `/unfreeze` — Safety modes
- `/setup-browser-cookies`, `/setup-deploy`, `/setup-gbrain` — Setup helpers
- `/autoplan`, `/codex`, `/cso` — Advanced planning
- `/document-release` — Release docs
- `/learn` — Learning mode
- `/gstack-upgrade` — Upgrade gstack

See [CLAUDE.md](./CLAUDE.md) for project-specific instructions.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
