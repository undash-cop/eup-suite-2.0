# Agent instructions

## Node.js

This project requires **Node.js 22 or later** (see `.nvmrc`, `.node-version`, and `package.json` `engines`).

Before running install, build, or dev commands, ensure Node 22+ is active:

```bash
nvm use   # or: fnm use / mise install
node -v   # should print v22.x
```

Do not downgrade `engines.node` to silence version warnings.

## Commands

| Task | Command |
|------|---------|
| Install | `yarn install` |
| Dev server | `yarn dev` |
| Production build | `yarn build` |
| Lint | `yarn eslint` |

## Cursor Cloud specific instructions

- Cloud agents use **Node 22** via [`.cursor/Dockerfile`](.cursor/Dockerfile) and [`.cursor/environment.json`](.cursor/environment.json). Cursor does not reliably read `.nvmrc` alone for Agent Runners.
- API backend runs separately at `https://fast-eup-server.undash-cop.com`.
- Runtime config is injected via `public/custom/main.js` (`window.API_BASE_URL`, `window.AUTH_URL`).
- Admin app lives at `/ui/*`; public product site is at `/`.
