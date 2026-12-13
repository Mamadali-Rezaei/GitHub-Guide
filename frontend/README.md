# GitHub Guide Frontend

A standalone React single-page application that provides the frontend foundation for this repository. It intentionally contains no authentication flow, Git lessons, mock API, or other product features.

## Technology stack

- React 19.3
- TypeScript 7
- Vite 8
- pnpm 12.15.0
- Vazirmatn from Google Fonts

Use Node.js 22.12 or newer and pnpm 12.15.0.

## Project structure

```text
frontend/
├── public/                 Static files served as-is
├── src/
│   ├── assets/             Images, icons, and other imported assets
│   ├── components/         Reusable UI components
│   ├── pages/              Page-level components
│   ├── services/           API/service integrations when introduced
│   ├── styles/             Global CSS and design tokens
│   ├── App.tsx             Application composition
│   └── main.tsx            React entry point
├── index.html              Persian RTL document shell
├── package.json
└── pnpm-lock.yaml
```

## Install

From this directory:

```sh
pnpm install --frozen-lockfile
```

## Development

```sh
pnpm dev
```

Vite serves the app at `http://127.0.0.1:5173` by default.

## Checks and production build

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

The production bundle is written to `dist/`.

## Persian RTL and Vazirmatn

The document declares `lang="fa"` and `dir="rtl"` in `index.html`. The global stylesheet reinforces RTL direction and applies Vazirmatn with Persian-capable system fallbacks. Shared colors and access-level labels are CSS custom properties in `src/styles/tokens.css`; access colors are presentation tokens only and do not enforce permissions. Layout styles prefer CSS logical properties for spacing and direction-sensitive behavior.
