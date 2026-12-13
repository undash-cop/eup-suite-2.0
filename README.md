# EUP Suite (UI v3)

Company OS for Indian Pvt Ltd startups — Vite + React 19 rewrite.

See [`PRODUCT_SCOPE.md`](PRODUCT_SCOPE.md) for locked 2027 modules and platform must-haves.

## Prerequisites

- Node.js 22+
- Fast EUP Server with `/api/v2` (v1 can remain for compatibility)
- Keycloak realm `eup`

## Setup

```bash
npm install
```

Runtime URLs: edit [`public/custom/main.js`](public/custom/main.js).

## Develop

```bash
npm run dev
```

- Marketing: `http://localhost:3000/`
- App (Keycloak): `http://localhost:3000/app`

## Build

```bash
npm run build
npm run preview
```

## Backend

API repo: [`undash-cop/fast-eup-server`](https://github.com/undash-cop/fast-eup-server) — new schema and routes under `/api/v2`.
