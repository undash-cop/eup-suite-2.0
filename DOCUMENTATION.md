# EUP Suite — Project Documentation

> **Enterprise Unified Process** — company OS for Indian Pvt Ltd startups, built by [Undash-cop](https://undash-cop.com).

**Canonical 2027 product scope:** [`PRODUCT_SCOPE.md`](PRODUCT_SCOPE.md)  
**UI rewrite (Vite / React 19 / Tailwind):** targets Fast EUP Server **`/api/v2`**. This document still describes much of the legacy v1-era architecture; treat scope + README as source of truth for the rewrite.

For setup and run instructions, see [README.md](README.md).

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Architecture](#2-architecture)
3. [Feature Catalog](#3-feature-catalog)
4. [Platform Capabilities](#4-platform-capabilities)
5. [Implementation Status](#5-implementation-status)
6. [API Reference Summary](#6-api-reference-summary)
7. [Development & Deployment](#7-development--deployment)
8. [2026 Market Analysis](#8-2026-market-analysis)
9. [Roadmap Suggestions](#9-roadmap-suggestions)

---

## 1. Executive Summary

### What is EUP?

**EUP** stands for **Enterprise Unified Process**. EUP Suite 2.0 is a focused B2B operations product for startups and SMBs — tasks, CRM contacts, project delivery, forms, and administration in a single Keycloak-authenticated workspace. It is marketed as **a B2B SaaS solution by Undash-cop**.

This repository contains the **React frontend** only. The backend is the separate **Fast EUP Server 2.0** (OpenAPI v0.2.0), hosted at `https://fast-eup-server.undash-cop.com`.

### Target Audience

- Startups and SMBs seeking a lightweight alternative to multi-tool stacks
- Teams that need customizable data models without rigid SaaS schemas
- Organizations using Undash-cop's integrated platform (auth, API, hosting)

### Maturity Snapshot

| Dimension | Assessment |
|-----------|------------|
| **Overall maturity** | Focused beta — scoped to shipped modules only |
| **Infrastructure** | Production-capable (Webpack 5, TypeScript, Keycloak, OpenAPI codegen, Netlify) |
| **Core workflows** | Tasks, CRM Contacts, Projects, Scrum, Forms, Admin, Settings work end-to-end |
| **Suite breadth** | Focused — 6 active admin areas; legacy stub modules removed from navigation |
| **Quality engineering** | Pre-MVP — no automated tests, no CI pipeline |

**Bottom line:** EUP is positioned as a focused B2B product with a public marketing site (home, features, pricing) and an admin panel limited to implemented modules.

---

## 2. Architecture

### System Overview

The application has two surfaces:

- **Public product site** at `/` — EUP Suite home, features, and pricing (Contact Sales CTAs)
- **Authenticated admin app** at `/ui/*` — scoped business operations dashboard

```mermaid
flowchart LR
  subgraph frontend [eup-suite-2.0 UI]
    PublicSite["Product Site /"]
    AdminApp[Admin App /ui/*]
  end
  subgraph services [External Services]
    Keycloak[Keycloak realm eup]
    FastAPI[Fast EUP Server 2.0]
  end
  PublicSite --> AdminApp
  AdminApp -->|Bearer token| Keycloak
  AdminApp -->|OpenAPI REST| FastAPI
```

### Tech Stack

| Layer | Technology | Key Paths |
|-------|------------|-----------|
| UI | React 18, TypeScript 5.9 | `src/` |
| Routing | React Router v6 | `src/bootstrap.tsx`, `src/components/ContentArea/` |
| UI kit | Ant Design 6 | `src/lib/antd/`, `src/styles/antd.less` |
| State | Kea + Redux, React Query v3 | `src/logics/`, `src/store/`, `src/hooks/` |
| Auth | Keycloak JS (realm `eup`) | `src/lib/react-keycloak/`, `src/utils/AuthHelper.ts` |
| API | Axios + OpenAPI-generated client | `src/client/AxiosClient.ts`, `src/client/api/` |
| Build | Webpack 5, Babel, Less | `webpack.config.js`, `buildUtils/` |
| Runtime | Node ≥ 22 | `.nvmrc`, `package.json` |

### External Dependencies

| Service | Default URL | Purpose |
|---------|-------------|---------|
| EUP Admin UI | `https://eup.undash-cop.com` | Production frontend (Netlify) |
| Fast EUP Server | `https://fast-eup-server.undash-cop.com` | REST API backend |
| Keycloak | `https://secure.undash-cop.com` (realm `eup`) | OIDC authentication |
| OpenAPI spec | `{server}/api/v1/openapi.json` | Client code generation (dev/build only) |

### Entry Points

| File | Role |
|------|------|
| `src/index.tsx` | Application bootstrap, OAuth redirect guard |
| `src/bootstrap.tsx` | Routes public site vs admin app |
| `src/components/App/SecureApp.tsx` | Keycloak provider wrapper |
| `src/config/menuconfig.ts` | Active admin routes and navigation (scoped modules) |
| `src/config/productConfig.ts` | Public product site copy, features, and pricing tiers |
| `src/config/rolesConfig.ts` | Screen-level RBAC definitions |

---

## 3. Feature Catalog

All admin modules are defined in [`src/config/menuconfig.ts`](src/config/menuconfig.ts). Pages are lazy-loaded from `src/pages/` and render components from `src/components/`.

**Status legend:**

| Badge | Meaning |
|-------|---------|
| **Implemented** | API-integrated UI with working CRUD or read flows |
| **Partial** | Some functionality exists; incomplete or legacy |
| **Stub** | Route and nav exist; component renders `<Empty />` only |
| **Mock** | UI exists with hardcoded or fake data |
| **Broken** | Route exists but page/component is missing or non-functional |

### Active Admin Modules

| Module | Route(s) | Status | Notes |
|--------|----------|--------|-------|
| **Tasks & Events** | `/ui/task_and_events` | **Implemented** | Default landing page; calendar + task CRUD |
| **CRM — Contacts** | `/ui/crm/contacts`, `/ui/crm/contacts/:id` | **Implemented** | List + detail; activities and audit history |
| **Development — Projects** | `/ui/development/projects` | **Implemented** | Project CRUD |
| **Development — Scrum Board** | `/ui/development/scrum_boards` | **Implemented** | Kanban scrum boards |
| **Web Hosting — Forms** | `/ui/web_hosting/forms_and_responses` | **Implemented** | Forms and submissions |
| **Admin — Organization** | `/ui/admin/organization` | **Implemented** | Org profile, logo, timezone |
| **Admin — Teams & Users** | `/ui/admin/teams_and_users` | **Implemented** | User and group management |
| **Admin — Manage Fields** | `/ui/admin/manage_fields` | **Implemented** | Dynamic entity/field definitions |
| **Settings** | `/ui/settings` | **Implemented** | Account info, profile link, logout |
| **User Profile** | `/ui/profile` | **Implemented** | Hidden nav; linked from header dropdown |

### Removed from Navigation

The following modules remain in the codebase as legacy files but are **not exposed** in the sidebar or public marketing:

Dashboard, MailBox, Cloud Directories, Accounts & Finance, E-Commerce, Help Center, Information Center, CRM Companies/Opportunities/Recruitment, Web Hosting DNS/Website/Gallery, Admin Subscriptions, Documents.

### Public Product Site

| Route | Component | Content |
|-------|-----------|---------|
| `/` | `ProductHome` | Hero, feature highlights, CTAs |
| `/features` | `ProductFeatures` | Shipped module descriptions |
| `/pricing` | `ProductPricing` | Tier cards with **Contact Sales Team** mailto CTAs |

Content is driven by [`src/config/productConfig.ts`](src/config/productConfig.ts). Branding: **EUP Suite** — *a B2B SaaS solution by Undash-cop*.

### Detail Routes (EXTRA_PATHS)

| Route | Component | Status |
|-------|-----------|--------|
| `/crm/contacts/:id` | `Contact` | **Active** |

### Implementation Summary

| Category | Count |
|----------|-------|
| Active admin modules | 10 screens |
| Public product pages | 3 routes |
| Legacy code (not in nav) | Retained in repo, not marketed |

---

## 4. Platform Capabilities

These cross-cutting systems are architectural strengths regardless of per-module maturity.

### Authentication (Keycloak OIDC)

- **Flow:** `index.tsx` → OAuth redirect guard → `bootstrap.tsx` → `SecureApp.tsx` → `KeycloakProvider`
- **Config:** [`src/utils/AuthHelper.ts`](src/utils/AuthHelper.ts)
  - Realm: `eup`
  - Auth URL: `window.AUTH_URL` or `https://secure.undash-cop.com`
  - Client ID: `sessionStorage.AUTH_CLIENT` or `'app'`
  - Init: `login-required`, PKCE S256
- **On success:** Token parsed → user synced to `appLogic` → `api.init(keycloak)` called

### Role-Based Access Control (RBAC)

- **Screen roles:** [`src/config/rolesConfig.ts`](src/config/rolesConfig.ts) — per-menu visibility (e.g. `view-crm-contacts`)
- **App admin role:** `_EUPALL` (from default app name `eup`)
- **Menu filtering:** [`src/logics/appLogic.ts`](src/logics/appLogic.ts) selectors filter nav by Keycloak realm roles
- **Layout modes:** Users without screen roles get `searchOnly` layout (no sidebar)
- **Document actions:** Separate entity action roles for add/edit/delete/publish

### OpenAPI Client Code Generation

- **Generator:** `@openapitools/openapi-generator-cli` (typescript-axios)
- **Config:** [`openapi.config.json`](openapi.config.json), [`openapitools.json`](openapitools.json)
- **Output:** `src/client/api/` (regenerated on `yarn dev` / `yarn local`)
- **Spec source:** Remote or local Fast EUP Server `/api/v1/openapi.json`

### React Query Data Layer

33 hooks in [`src/hooks/`](src/hooks/) provide consistent server-state management:

| Domain | Hooks |
|--------|-------|
| Projects | `useProjects`, `useCreateProject`, `useUpdateProject` |
| Scrum Board | `useScrumBoard`, `useAddScrumCard`, `useUpdateScrumCard`, `useDeleteScrumCard` |
| Tasks | `useTasks`, `useAddTask`, `useUpdateTask` |
| CRM | `useContacts`, `useContact`, `useContactSummary`, `useAccountsByContact` |
| Admin | `useOrganization`, `useUpdateOrganization`, `useUsers`, `useGroups`, `useTeams`, `useUpdateUserInfo`, `useAddNewUserToGroups`, `useUpdateUserGroups`, `useCreateGroup`, `useDeleteGroup` |
| Fields | `useUpdateEntityDefinition` |
| Web | `useForms`, `useWebConfig`, `useUpdateSettings`, `useSettingsByKey` |
| Audit | `useAuditHistory`, `useActivitiesByEntity`, `useActivitiesById` |
| User | `useCurrentUser` |

### Dynamic Widget Engine

[`src/components/Widget/`](src/components/Widget/) renders entity fields by datatype (text, reference, address, tags, entity links, etc.). This is the foundation for the customizable entity model configured in Admin → Manage Fields.

### Personalization

[`src/lib/personalization/`](src/lib/personalization/) stores column and layout preferences per user.

### Query Boundary

[`src/components/QueryBoundary/`](src/components/QueryBoundary/) wraps data-fetching components with consistent loading and error states.

### Dual-Surface Architecture

[`src/bootstrap.tsx`](src/bootstrap.tsx) routes between the public marketing site (`AppSite` → `WebApp`) and the authenticated admin app (`App` → `SecureApp` → `AppLayout`).

---

## 5. Implementation Status

### Maturity Matrix

| Dimension | Status | Rating |
|-----------|--------|--------|
| **Infrastructure** | Production-capable | Strong |
| **Core workflows** | Early beta | Moderate |
| **Suite breadth** | Aspirational shell | Low |
| **API coverage** | Backend ahead of UI | Moderate |
| **Quality engineering** | Pre-MVP | Low |
| **Documentation** | This document + minimal README | Moderate (after this doc) |

### Known Gaps

**Missing or broken UI:**

- Settings page tab content is entirely commented out; no `components/Settings/` directory
- 13 of 14 EXTRA_PATHS routes reference page files that do not exist
- Opportunity API generated but not instantiated in `AxiosClient`
- Elasticsearch / document search API commented out in `AxiosClient`

**Roles defined for unbuilt features:**

`rolesConfig.ts` includes roles for `view-reports`, `view-text-to-speech`, `view-speech-to-text`, and document search/manage — with no corresponding UI.

### Technical Debt

| Item | Location | Impact |
|------|----------|--------|
| Server URL hardcoded | `src/utils/constants.ts`, `src/config/client.config.ts` | `window.API_BASE_URL` in `public/custom/main.js` is ignored by axios |
| No build-time env vars | Entire project | No `process.env` / `REACT_APP_*` usage |
| Mixed date libraries | Various components | Both `moment` and `dayjs` in use |
| Legacy penknife APIs | `src/client/AxiosClient.ts` | JobOrder, Lead, Placement, ElasticSearch, etc. commented out |
| Matomo analytics | `package.json` dependency | Installed but never used in source |
| i18n | `src/logics/appLogic.ts` | Internationalization commented out |
| No automated tests | — | Jest + Testing Library in devDeps; zero test files; no test script |
| No CI pipeline | — | No `.github/workflows/` or equivalent |
| README build command | `README.md` | Says `yarn workspace run build`; actual command is `yarn build` |
| Brand name fetch stubbed | `src/logics/appLogic.ts:128` | `const response = {}; // todo` |
| Feature flags | — | None implemented |

### Explicit TODOs in Code

| File | Note |
|------|------|
| `logic/appLogic.ts:114` | Enhance error handling |
| `logic/appLogic.ts:128` | Brand name fetch stubbed |
| `utils/AuthHelper.ts:81` | Client ID should use `APP_NAME_CLIENT_ID` |
| `hooks/useSettingsByKey.ts:9` | Return type still `any` |
| `hooks/useContactSummary.ts:13` | Waiting on API model |
| `lib/antd/Table.tsx:130` | Ant Design table flash effect |
| `utils/EventBus.ts`, `AppEvents.ts` | Execution context check |
| `components/Widget/Link.tsx:18` | URL pattern support incomplete |

---

## 6. API Reference Summary

### OpenAPI Spec

The API contract lives on the backend server, not in this repo:

| Environment | Spec URL |
|-------------|----------|
| Integration / production | `https://fast-eup-server.undash-cop.com/api/v1/openapi.json` |
| Local development | `http://localhost:7000/api/v1/openapi.json` |

Regenerate the client:

```bash
yarn dev          # remote spec + dev server
yarn local        # localhost:7000 spec + dev server
yarn run generate-integration-open-api-local   # client only, local spec
```

### Generated API Modules (19 total)

| API Module | Base Path | Wired in AxiosClient | UI Hooks |
|------------|-----------|---------------------|----------|
| `organization-api` | `/api/v1/Organization/` | Yes | `useOrganization`, `useUpdateOrganization` |
| `settings-api` | `/api/v1/Settings/` | Yes | `useSettingsByKey`, `useUpdateSettings`, `useWebConfig` |
| `users-api` | `/api/v1/Users/` | Yes | `useUsers`, `useCurrentUser`, `useUpdateUserInfo` |
| `entity-definition-api` | `/api/v1/EntityDefinition/` | Yes | `useUpdateEntityDefinition` |
| `entity-graph-definition-api` | `/api/v1/EntityGraphDefinition/` | Yes | Via `manageFieldLogic` |
| `project-api` | `/api/v1/Project/` | Yes | `useProjects`, `useCreateProject`, `useUpdateProject` |
| `scrum-board-api` | `/api/v1/ScrumBoard/` | Yes | `useScrumBoard`, card CRUD hooks |
| `task-api` | `/api/v1/Task/` | Yes | `useTasks`, `useAddTask`, `useUpdateTask` |
| `contact-api` | `/api/v1/Contact/` | Yes | `useContacts`, `useContact`, `useContactSummary` |
| `company-api` | `/api/v1/Company/` | Yes | None (UI stub) |
| `company-contact-api` | `/api/v1/CompanyContact/` | Yes | `useAccountsByContact` |
| `audit-history-api` | `/api/v1/AuditHistory/` | Yes | `useAuditHistory` |
| `forms-api` | `/api/v1/Forms/` | Yes | `useForms` |
| `form-submission-api` | `/api/v1/FormSubmission/` | Yes | Via Forms component |
| `web-api` | `/api/v1/Web/` | Yes | Gallery upload |
| `opportunity-api` | `/api/v1/Opportunity/` | **No** | None |
| `send-notifications-api` | `/api/v1/SendNotifications/` | **No** | None |
| `server-health-api` | `/health` | **No** | None |
| `default-api` | `/logout` | **No** | None |

### HTTP Client Behavior

[`src/client/AxiosClient.ts`](src/client/AxiosClient.ts):

- **Request interceptor:** Attaches Bearer token via `keycloak.updateToken(5)`
- **Response interceptor:** Unwraps `{ status: 'Success', data }` envelope
- **401 handling:** Triggers Keycloak logout

---

## 7. Development & Deployment

### Prerequisites

- Node.js ≥ 22 (see `.nvmrc`)
- Fast EUP Server running (for API and OpenAPI codegen)
- Keycloak realm `eup` configured

### Commands

See [README.md](README.md) for the quick start. Full script reference:

| Command | Description |
|---------|-------------|
| `yarn install` | Install dependencies |
| `yarn dev` | Regenerate API client from remote spec + start dev server (port 3000) |
| `yarn local` | Regenerate API client from `localhost:7000` + start dev server |
| `yarn build` | Production webpack build → `dist/` |
| `yarn serve` | Serve `dist/` on port 3000 |
| `yarn eslint` | Lint `src/` |

### Runtime Configuration

Configuration is injected at runtime via **window globals**, not build-time environment variables.

[`public/custom/main.js`](public/custom/main.js):

```javascript
window.APP_URL = window.APP_URL || 'https://eup.undash-cop.com';
window.AUTH_URL = window.AUTH_URL || 'https://secure.undash-cop.com';
window.API_BASE_URL = window.API_BASE_URL || 'https://fast-eup-server.undash-cop.com';
```

The axios client reads `window.API_BASE_URL` when set, otherwise falls back to `DEFAULT_SERVER_URL` in `src/utils/constants.ts`.

[`public/index.html`](public/index.html) also sets:

- `window.basePath` — `/` in production; `/{branch}/` for integration deploys
- `window.LOGO` — admin app logo (`./svg/logo.png`, dark background)
- `window.APP_LOGO` — public site header logo (`./svg/logo-light.png`, transparent)
- OAuth callback redirect to `/ui` when `code|error|state` present in URL

### Deployment (Netlify)

Production custom domain: **`https://eup.undash-cop.com`**

[`netlify.toml`](netlify.toml):

```toml
[build.environment]
  NODE_VERSION = "22"

[[redirects]]
  from = "/*"
  to = "/"
  status = 200
```

SPA fallback routes all paths to `index.html`. Build command and publish directory are typically configured in the Netlify UI (`yarn build` → `dist/`).

### Environment Detection

[`src/utils/Environment.ts`](src/utils/Environment.ts) distinguishes:

- **Integration** — localhost or `.tech` domains
- **Production** — all other hosts

Passed to `SettingsApi.getSettings()` for environment-specific configuration.

---

## 8. 2026 Market Analysis

### Market Context

The SMB software market in 2026 is characterized by:

1. **Platform consolidation** — 61% of SMBs prefer integrated platforms over best-of-breed point solutions; businesses average 8.7 core tools (down from 11.2 in 2023)
2. **AI as table stakes** — 86% of SMBs expect AI features (predictive analytics, smart reporting, automated suggestions) within existing platforms, not as standalone tools
3. **Native integration over glue** — Buyers prioritize platforms where CRM, projects, and invoicing share a single database; Zapier-style connectors are seen as a symptom of fragmentation
4. **CRM intelligence** — Revenue intelligence, deal risk scoring, and pipeline automation are baseline expectations, not premium add-ons
5. **All-in-one convergence** — Platforms like ClickUp, HubSpot, Zoho One, and GoHighLevel are absorbing adjacent workflows into unified AI workspaces

### Where EUP Aligns

| Market demand | EUP strength |
|---------------|--------------|
| Integrated platform vision | 12-module nav in a single authenticated shell |
| Customizable data model | Entity/field engine + Widget system (Attio-style flexibility) |
| Top-adopted modules (CRM 68%, PM 61%) | Working CRM Contacts, Projects, Scrum, Tasks |
| Multi-tenant / white-label | Keycloak realm-based auth supports agency use cases |
| Forms and web presence | Working forms module + gallery upload |

### Critical Market Gaps

| Gap | Market Expectation (2026) | EUP Current State | Priority |
|-----|---------------------------|-------------------|----------|
| **AI / agentic workflows** | AI embedded in CRM, PM, finance; autonomous task assignment and insights | No AI features, no LLM integration, no predictive analytics | Critical |
| **Native data unification** | Single database, cross-module dashboards, unified search | Backend is shared but most UI modules are empty; no cross-module KPIs | Critical |
| **CRM completeness** | Pipeline views, deal scoring, revenue intelligence | Contacts only; companies and opportunities stubbed | High |
| **Finance & invoicing** | 65% adoption rate in all-in-one platforms | All 7 accounts screens are empty | High |
| **Communication hub** | In-platform email, chat, call center | MailBox (5 screens) and Help Center (4 screens) are empty | High |
| **Analytics & reporting** | AI-powered dashboards, predictive reporting | Dashboard is a document search shell; reporting roles exist but no UI | High |
| **Automation / workflows** | No-code trigger-action flows | No workflow builder; settings tabs unimplemented | High |
| **Pricing / GTM** | Freemium tiers, self-serve onboarding | Subscriptions stub; Pricing page unrouted | High |
| **E-commerce** | Integrated storefront + inventory | All 5 e-commerce screens empty | Medium |
| **Mobile / field access** | Mobile-first for operators in the field | Desktop-only React SPA | Medium |
| **Document intelligence** | AI search, version control across docs | Upload exists; Elasticsearch commented out; search stub | Medium |
| **Integrations marketplace** | Slack, Google, Stripe, accounting exports | No integration layer in UI | Medium |
| **Compliance & trust** | SOC2, GDPR tooling, surfaced audit trails | Audit API exists; audit history page missing | Medium |

### Competitive Positioning

| Competitor | Their 2026 Strength | EUP Opportunity |
|------------|----------------------|-----------------|
| **HubSpot / Zoho One** | Full GTM + ops breadth, AI baked in | Compete on customization + cost for startups; avoid marketing automation until CRM is complete |
| **ClickUp / Monday** | AI workspace with 20+ converged apps | Entity model is a differentiator; must ship finance + comms to be credible |
| **GoHighLevel** | Agency white-label, SMS, funnels | Keycloak multi-tenant + forms/gallery is a seed; needs mailbox + CRM pipeline |
| **Attio / Pipedrive** | Modern CRM with AI pipeline | Need companies + opportunities + activity timeline parity first |
| **Odoo / ERPNext** | Deep ERP (inventory, accounting) | E-commerce + accounts stubs mean no ERP credibility yet |

### Defensible Wedge

EUP's unique position in 2026 is as a **configurable operating system for startups** — where the entity/field engine lets each business model its own data structures, rather than forcing rigid CRM schemas. This is differentiated from both all-in-one suites (which are broad but inflexible) and point solutions (which are deep but fragmented).

---

## 9. Roadmap Suggestions

> These are recommendations derived from the gap analysis. They are not commitments.

### Phase 1 — CRM Core (High impact, partial backend exists)

- Wire `CompanyApi` and `OpportunityApi` in `AxiosClient`
- Build Companies list/detail and Opportunities pipeline views
- Create missing EXTRA_PATHS pages (create/update forms for contacts, companies, opportunities)
- Surface audit history UI (`AuditHistory` page)

### Phase 2 — Finance Foundation

- Implement Accounts module starting with Invoice Builder and Clients
- Connect to backend APIs as they become available
- Add basic transaction ledger view

### Phase 3 — AI Layer

- Embed an AI assistant over unified data (tasks, contacts, projects)
- Add predictive task prioritization and contact insights
- Implement smart search across entities

### Phase 4 — Dashboard & Reporting

- Replace document-search shell with cross-module KPI dashboard
- Implement reporting settings tab
- Add export and scheduled report capabilities

### Phase 5 — Communication

- Build MailBox module (inbox, sent, templates) or integrate email provider
- Implement Help Center FAQs and mail queries
- Close the customer communication loop with CRM

### Phase 6 — Platform Hardening

- Add Jest test suite and GitHub Actions CI
- Switch to build-time or runtime env-based API URL configuration
- Resolve `window.API_BASE_URL` vs hardcoded URL inconsistency
- Add CHANGELOG and contribution guidelines
- Route public Pricing page; implement subscription management UI

---

## Appendix

### Domain Entities

Defined in [`src/utils/constants.ts`](src/utils/constants.ts):

| Entity | Key |
|--------|-----|
| Contact | `contact` |
| Company (Account) | `company` |
| Opportunity | `opportunity` |
| Recruitment | `recruitment` |
| Project | `project` |
| Task | `task` |
| Scrum Board | `scrum-board` |
| Organization | `organization` |
| Users | `users` |
| Entity Definition | `entity-definition` |
| Entity Graph Definition | `entity-graph-definition` |
| Forms | `forms` |
| Form Submission | `form-submission` |
| Audit History | `audit-history` |
| Settings | `settings` |

### Repository

- **GitHub:** `https://github.com/undash-cop/eup-suite-2.0.git`
- **License:** MIT
- **Author:** Suman KN (sumankn@undash-cop.com)

### Related Projects

| Project | Role |
|---------|------|
| Fast EUP Server 2.0 | Backend API (separate repository) |
| Keycloak (`eup` realm) | Identity and access management |

---

*Last updated: June 2026 — based on codebase review of `eup-admin-ui` v2.0.0.*
