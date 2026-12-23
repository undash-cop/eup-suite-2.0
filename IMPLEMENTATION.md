# EUP Suite 2.0 — Implementation notes

Frontend (this repo) talks to **Fast EUP Server** at `/api/v2`. Product boundaries live in [`PRODUCT_SCOPE.md`](PRODUCT_SCOPE.md). API surface: Fast EUP Server `V2_API.md`.

## Modules (app routes)

| Nav | Surface | Primary API |
|-----|---------|-------------|
| Home | Today strip + AI brief | `GET /home`, `GET /ai/brief` |
| Work → Tasks & Events | CRUD, owners, tags, due filters, month calendar | `/tasks`, `/users` |
| Work → Projects / Board / Timesheets | Delivery + hours | `/projects`, board routes, `/timesheets` |
| Grow → Leads & Contacts | CRM lite | `/leads`, activity |
| Grow → Forms & Capture | Public `/f/{id}` | `/forms`, `/public/forms/{id}` |
| Grow → Schedule | Calendly-lite `/b/{id}` → lead/ATS + task | `/booking-pages`, `/public/booking-pages/{id}` |
| Grow → Marketing lite | Lists + members | `/marketing/lists`, `/members` |
| Money → Clients | Bill-to + GSTIN | `/clients` |
| Money → Estimates | Quotation lines → convert | `/estimates`, `POST /estimates/{id}/convert` |
| Money → GST Invoices | Lines, tax, CA print fields, pay links, GST credit notes, extra series, e-invoice JSON, line export | `/invoices`, `/invoice-series`, `/invoices/{id}/einvoice`, `/exports/invoice-lines.csv` |
| People → ATS | Jobs, candidates, hire, careers page, private resumes | `/jobs`, `/candidates`, `/public/careers/{org}` |
| Settings | Company, Payments, Users, Billing, Privacy, Invoice series, Connect sync | `/organization`, payment-integrations, `/users`, `/billing/*`, `/privacy/*`, `/integrations/sync` |
| Onboarding | Org → GSTIN → UPI → first lead | `PATCH /organization`, `POST /leads` |

Out of scope (do not add nav for): MailBox, helpdesk, payroll, e-commerce, marketplace, native apps — see PRODUCT_SCOPE.

## Phase 1 expansion (frontend)

Aligned with [`PRODUCT_SCOPE.md`](PRODUCT_SCOPE.md) “Expansion roadmap (approved)”. Depth inside locked modules — not new nav.

| Surface | UI | API (`src/lib/api.ts`) |
|---------|----|------------------------|
| GST Invoices | Multi-line create modal (qty×rate, due date, notes, live GST totals) | existing `POST /invoices` lines array |
| Leads & Contacts | kind/tags/company, All\|Leads\|Contacts chips, timeline note, CSV import | `POST /imports/leads`, `POST /leads/{id}/notes`; Lead `kind` / `tags` / `company_name` |
| Clients | CSV import; address `line1` on edit | `POST /imports/clients`; Client `address` |
| Forms & Capture | Visual field builder; edit fields; Responses → lead name/email; response counts; **Copy website plugin** | `GET /forms/{id}/submissions` (+ lead_name/email); Form `submission_count`; FormField `options` |
| Public `/f/{id}` | textarea + select; honor `required`; `?embed=1` for plugin iframe | public submit validates required + honeypot |
| Website plugin | `/embed/form.js` mounts iframe on customer sites | CORS open on `/api/v2/public/*` |

### Schedule (Calendly-lite)

| Surface | UI | API |
|---------|----|-----|
| Booking pages | Grow → Schedule: duration, buffer, weekly hours, pipeline lead\|candidate (+ job) | `GET/POST /booking-pages`, `PATCH/DELETE` |
| Public book | `/b/{id}` slot picker + guest form | `GET .../slots`, `POST .../book` → Booking + Lead/Candidate + Task |
| Pipeline | Leads / ATS banners with copy-link for published pages | same |

Phase 2 (not built): estimates/recurring, email sync, Google Calendar two-way. Still out: MailBox, helpdesk, payroll.

## Payment rails (never mix)

| Rail | Who is paid | Where configured | How invoices collect |
|------|-------------|------------------|----------------------|
| **Tenant UPI** | Customer Pvt Ltd | Settings → Payments · onboarding UPI VPA → `bank_upi.upi` | Direct VPA / intent; fallback if gateway fails |
| **Tenant gateways** | Customer Pvt Ltd | Settings → Payments · org `payment_integrations` | `POST /invoices/{id}/payment-link` |
| **EUP Suite subscription** | Undash | Settings → Billing · platform Razorpay env | `POST /billing/checkout` — **not** shown as a merchant card under Payments |

### Tenant providers (frontend)

| Provider | Credential fields | Default rail id |
|----------|-------------------|-----------------|
| Razorpay | `key_id`, `key_secret`, `webhook_secret` | `razorpay` |
| PayU | `merchant_key`, `merchant_salt` | `payu` |
| PhonePe | `merchant_id`, `salt_key`, `salt_index` | `phonepe` |
| PayPal | `client_id`, `client_secret` | `paypal` |
| Cashfree | `app_id`, `secret_key` | `cashfree` |
| UPI | `bank_upi.upi` | `upi` |

Mode: `live` | `test`. Secrets are write-only; API returns masked values.

## Webhook URLs

| Purpose | Method / path | Notes |
|---------|---------------|--------|
| **Tenant Razorpay** (invoice collect) | `POST {API_BASE}{API_PREFIX}/webhooks/tenant/razorpay` | Shown in Settings → Payments when Razorpay is expanded. Pair with tenant `webhook_secret`. |
| **Undash Razorpay** (EUP billing) | `POST {API_BASE}{API_PREFIX}/webhooks/razorpay` | Platform subscription activation. Uses `RAZORPAY_WEBHOOK_SECRET`. |

Defaults: `API_BASE` = `https://fast-eup-server.undash-cop.com`, `API_PREFIX` = `/api/v2` (overridable via `public/custom/main.js`).

Example tenant webhook:

`https://fast-eup-server.undash-cop.com/api/v2/webhooks/tenant/razorpay`

## Frontend runtime config

Set on `window` in `public/custom/main.js` (see `src/config/runtime.ts`):

| Variable | Role |
|----------|------|
| `API_BASE_URL` | Fast EUP Server origin |
| `API_PREFIX` | Usually `/api/v2` |
| `APP_URL` | Suite origin |
| `AUTH_URL` | Keycloak / secure host |
| `KEYCLOAK_REALM` | Keycloak realm (default `eup-suite`; see backend `keycloak/README.md`) |
| `KEYCLOAK_CLIENT_ID` | Keycloak client (default `app`) |

Signed-in profile comes from ID/access token claims (`email`, `name`). Do not call Keycloak `loadUserProfile()` / `/realms/.../account` from the SPA — that Account API returns 401 without CORS when the `app` token audience is `app`.

## Backend env vars (reference)

Copy Fast EUP Server `.env.example` → `.env`. Source of truth: `app/core/settings.py`, `V2_API.md`, and `.env.example`. Typical variables:

| Variable | Purpose |
|----------|---------|
| `DEPLOYMENT` | `integration` / `production` settings class |
| `OPENROUTER_API_KEY` | AI brief / follow-up / summarize (free models) |
| `OPENROUTER_BASE_URL` | Default `https://openrouter.ai/api/v1` |
| `OPENROUTER_MODEL` | Default `openrouter/free` |
| `OPENROUTER_ENABLED` | Toggle AI upstream |
| `RAZORPAY_KEY_ID` | **Undash** merchant — EUP subscription only |
| `RAZORPAY_KEY_SECRET` | Undash merchant secret |
| `RAZORPAY_WEBHOOK_SECRET` | Verify `POST /webhooks/razorpay` |
| `RAZORPAY_CALLBACK_BASE` | Public app origin for billing return (`/app/settings`) |
| `SMTP_*` / `NOTIFY_*` | Mail / Undash notify |
| `CF_*` | Cloudflare R2 (uploads) |

Tenant merchant keys (Razorpay / PayU / PhonePe / PayPal / Cashfree) are **not** platform env vars — they live per-org in `organizations.payment_integrations`.

## Auth

- Keycloak JWT (realm `eup`, client `app`) via Keycloak JS
- Same token for `/api/v2`; first authenticated call bootstraps v2 org from JWT `organization` claim

## Local commands

```bash
nvm use   # Node 22+
npm install
npm run dev
npm run build
npm run lint
```
