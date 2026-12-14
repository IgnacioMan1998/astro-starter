# Getting Started — Starter (astro-starter)

## Requirements
- Node.js **22.12+** or **24+**
- pnpm **12+** (pinned in `package.json`)

## Installation & Commands
```bash
pnpm install      # Install standalone dependencies
pnpm sync         # Generate .astro/types.d.ts for editor & TypeScript IntelliSense
pnpm dev          # Start local development server
pnpm format:check # Verify Prettier formatting (zero violations)
pnpm lint         # Run ESLint with --max-warnings=0
pnpm typecheck    # Run astro sync + tsc --noEmit
pnpm check        # Run Astro Check + strict TypeScript diagnostics
pnpm test         # Run standalone smoke tests
pnpm build        # Build static production site to dist/
pnpm preview      # Preview the production build locally
```

## Editor Setup (VS Code & Astro TypeScript)
This project includes `.vscode/extensions.json` and `.vscode/settings.json` preconfigured for the official Astro extension (`astro-build.astro-vscode`), ESLint, Prettier, and Tailwind CSS.
If VS Code reports missing JSX or Astro types after first opening the project:
1. Run `pnpm install` and `pnpm sync` so `.astro/types.d.ts` is generated.
2. Open the Command Palette and run **TypeScript: Select TypeScript Version -> Use Workspace Version**.
3. Run **Astro: Restart Language Server**.

## Excluding Documentation or Examples from Production
Local developer documentation lives under `docs/` outside `src/pages/`, so it is **never** bundled into your production `dist/` output.
