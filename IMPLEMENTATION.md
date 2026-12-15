# EUP Suite 2.0 — Implementation notes

Frontend (this repo) talks to **Fast EUP Server** at `/api/v2`. Product boundaries live in [`PRODUCT_SCOPE.md`](PRODUCT_SCOPE.md). API surface: Fast EUP Server `V2_API.md`.

## Modules (app routes)

| Nav | Surface | Primary API |
|-----|---------|-------------|
| Home | Today strip + AI brief | `GET /home`, `GET /ai/brief` |
| Work → Tasks & Events | CRUD, tags, due filters | `/tasks` |
| Work → Projects / Board / Timesheets | Delivery + hours | `/projects`, board routes, `/timesheets` |
| Grow → Leads & Contacts | CRM lite | `/leads`, activity |
| Grow → Forms & Capture | Public `/f/{id}` | `/forms`, `/public/forms/{id}` |
| Grow → Marketing lite | Lists + members | `/marketing/lists`, `/members` |
| Money → Clients | Bill-to + GSTIN | `/clients` |
| Money → GST Invoices | Lines, tax, PDF, pay links, credit notes | `/invoices`, `/invoice-series` |
| People → ATS | Jobs, candidates, hire | `/jobs`, `/candidates` |
| Settings | Company, Payments, Users, Billing, Privacy, Invoice series | `/organization`, payment-integrations, `/users`, `/billing/*`, `/privacy/*` |
| Onboarding | Org → GSTIN → UPI → first lead | `PATCH /organization`, `POST /leads` |

Out of scope (do not add nav for): MailBox, helpdesk, payroll, e-commerce, marketplace, native apps — see PRODUCT_SCOPE.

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

## Backend env vars (reference)

There is no checked-in `.env.example` in the API repo snapshot used with this suite; source of truth is Fast EUP Server `app/core/settings.py` and `V2_API.md`. Typical variables:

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
