# Boilerplate React + Vite

Ready-to-use starter for a front-end app with React 19, Vite, and TypeScript, including vanilla-extract for styling, Zustand for state, and a full quality stack (Vitest, Oxlint, Knip, Dependabot).

## Prerequisites
- Node LTS (Corepack enabled: `corepack enable`)
- Yarn 4 (node-modules linker)

## Installation & commands
- Install: `yarn install`
- Dev: `yarn dev`
- Build: `yarn build` then `yarn preview`
- Tests: `yarn test` / `yarn test:coverage`
- TypeScript: `yarn typecheck`
- Lint (Oxlint): `yarn lint` / `yarn lint:fix`
- Dead code analysis: `yarn knip`
- Full check: `yarn check`

## Structure
```
.
├── .github/dependabot.yml
├── index.html
├── knip.json
├── oxlint.config.json
├── src
│   ├── App.test.tsx
│   ├── App.tsx
│   ├── main.tsx
│   ├── state/counterStore.ts
│   ├── styles/
│   │   ├── app.css.ts
│   │   └── theme.css.ts
│   └── test/setup.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Stack notes
- **vanilla-extract**: design tokens in `src/styles/theme.css.ts`, global + component styles in `src/styles/app.css.ts`.
- **Zustand**: counter store in `src/state/counterStore.ts`, consumed by `src/App.tsx`.
- **Tests**: Vitest + Testing Library (`src/App.test.tsx`), shared setup `src/test/setup.ts`.
- **Quality**: Oxlint (`oxlint.config.json`), Knip (`knip.json`), weekly Dependabot for npm and GitHub Actions.
