# Agent instructions

## Node.js

This project requires **Node.js 22 or later** (see `.nvmrc`, `.node-version`, and `package.json` `engines`).

```bash
nvm use
node -v # should print v22.x
```

## Stack (2027 rewrite)

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion
- React Router
- TanStack Query
- Keycloak JS
- API: Fast EUP Server **`/api/v2`** (v1 remains on the server for legacy)

Product scope: [`PRODUCT_SCOPE.md`](PRODUCT_SCOPE.md)

## Commands

| Task | Command |
|------|---------|
| Install | `npm install` |
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Lint | `npm run lint` |
| Preview build | `npm run preview` |

## Cursor Cloud specific instructions

- Cloud agents use **Node 22** via [`.cursor/Dockerfile`](.cursor/Dockerfile) and [`.cursor/environment.json`](.cursor/environment.json).
- API backend: `https://fast-eup-server.undash-cop.com` — prefer **`/api/v2`**.
- Runtime config: `public/custom/main.js` (`window.API_BASE_URL`, `window.AUTH_URL`, `window.APP_URL`, `window.API_PREFIX`).
- App routes live under `/app/*`; public marketing site is `/`, `/features`, `/pricing`.
- Legacy Webpack/Ant Design tree is archived under `_legacy/` for reference only — do not extend it.
