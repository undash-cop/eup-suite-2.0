# EUP Suite 2.0 - UI
### Enterprise Unified Process Dashboard for handling the startups face lite managements software

## Prerequisites

- **Node.js 22+** (see [`.nvmrc`](.nvmrc) / [`.node-version`](.node-version))
- **Yarn** (classic)
- **Fast EUP Server** running — update the API URL in [`public/custom/main.js`](public/custom/main.js) if needed

```bash
nvm install 22    # first time only
nvm use           # or: fnm use / mise install
node -v           # v22.x
yarn install
```

If Cursor shows **“Your project uses Node.js 20”**, your shell default is still on 20 — run `nvm use` in the project root (or set Node 22 as your global default with `nvm alias default 22`).

>Note: Before running the project, the Fast EUP Server should be running and the API URL should be set in [`public/custom/main.js`](public/custom/main.js).

<br />

## EUP Running
Always make to use run this command after cloning project

```
yarn install
```

Commands to run

```
yarn run dev
```

Command to build

```
yarn workspace run build
```

