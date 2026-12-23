# EUP Suite — 2027 Product Scope

> Locked product definition for **Indian Pvt Ltd startups (2–3 employees)** running the whole company on one OS.
>
> Audience: founder-operated micro teams that need **work → grow → money → hire**, with GST reality and AI assistance — not an enterprise suite shell.

This document is the source of truth for what we build. Anything not listed here is out of scope until this file is updated.

---

## Persona

| Attribute | Target |
|-----------|--------|
| Team size | 2–3 people |
| Entity | Indian **Private Limited** company |
| Jobs | Sell, deliver, invoice, hire — themselves |
| Constraint | No empty modules, minutes to first value, phone-usable |

---

## Locked-in modules

These are the product surfaces that ship in the nav.

### Home

- Today’s tasks, open leads, unpaid invoices, project blockers, open roles (Home lists)
- AI summary of what needs attention

### Work

| Module | Includes | Notes |
|--------|----------|-------|
| **Tasks & Events** | Calendar, owners, due dates, tags | Core execution |
| **Projects** | Project CRUD | Client / internal containers |
| **Board** | Kanban / scrum board | Delivery tracking |
| **Timesheets** | Hours on project (optional task link), billable flag, weekly view, project totals | Feeds invoicing later |

### Grow (CRM lite)

| Module | Includes | Notes |
|--------|----------|-------|
| **Leads & Contacts** | Lead/contact basics, tags, activity timeline | Not full HubSpot CRM |
| **Forms & Capture** | Public forms → lead/candidate | Inbound capture |
| **Schedule** | Calendly-lite booking pages → CRM / ATS pipeline + meeting task | Named connectors only; no Google Calendar sync yet |
| **Marketing lite** | Lists/tags, simple nurture notes, follow-up prompts | No ad manager / full email blast suite |

**CRM lite boundary — in:** form → lead, contact/company basics, tags/lists, light follow-up  
**CRM lite boundary — out:** attribution suites, ad platforms, call center, complex multi-pipeline ERP

### Money (GST Finance)

| Module | Includes | Notes |
|--------|----------|-------|
| **Clients** | Bill-to parties, GSTIN, address | Shared with delivery context |
| **Estimates** | Multi-line GST quotations → convert to tax invoice | Zoho Books–lite |
| **GST Invoices** | Invoice series, HSN/SAC, CGST/SGST/IGST, PDF, payment status, credit notes (basic), vendor bills for input tax credit, monthly GSTR-1 JSON and GSTR-3B summary | India-first. Filing stays with the company or CA. |

### People

| Module | Includes | Notes |
|--------|----------|-------|
| **ATS** | Hiring summary, openings, candidates, stages (Applied → Screening → Interview → Offer → Hired/Rejected), structured job descriptions, notes | Lean hiring only |
| Hired handoff | Optional: hired candidate → team user | Keep simple |

**ATS out of scope for now:** job-board marketplaces, assessments, video interview tools, e-sign offer workflows

### Settings

| Area | Includes |
|------|----------|
| **Company profile** | Legal name, CIN, GSTIN, address/state, logo, bank/UPI, signatory (shipping) |
| **Users** | Owner / Member seats follow the plan: Solo 1, Team 3, Studio 10, Custom the saved seat count. Thin roles. Owners change company, payments, seats, billing, privacy, series, and connectors. |
| **Billing** | EUP subscription (INR + GST invoice to the customer): Solo ₹49, Team ₹99, Studio ₹249 per month, pre-GST, plus Custom |
| **Custom fields** | Advanced; available but not a heavy top-level “admin suite” |

### AI layer (not a nav module)

Embedded across Home, Tasks, CRM lite, Projects/Timesheets, Invoices, ATS:

- Next-best action / daily brief
- Draft WhatsApp/email follow-ups
- Lead / candidate summaries
- Unpaid invoice reminders
- Timesheet → invoice line suggestions
- Project risk / overdue signals
- Help chat on the public site and in the signed-in app, for product questions

---

## Must-have platform (not extra nav modules)

Required to compete and operate in the **2027 India** market. Ship as platform capabilities under the locked modules / Settings.

| Must-have | Why | Where it lives |
|-----------|-----|----------------|
| **Pvt Ltd company master** | GSTIN, legal identity, bank/UPI once | Settings |
| **GST invoicing plumbing** | Tax breakup, series, PDF CA can use | Money → GST Invoices |
| **UPI / Razorpay-class collections** | Payment links + paid/unpaid | On invoices |
| **WhatsApp channel** | Default India business messaging for leads, ATS, payment nudges | Grow / People / Money |
| **Simple roles** | Owner / Member; no RBAC theater | Settings → Users |
| **Audit + DPDP basics** | Change history; consent/export/delete path | Platform |
| **Mobile-usable web** | Founders on phone | Responsive UI |
| **Self-serve onboarding** | Org → GSTIN → first lead/invoice in &lt;15 min | Onboarding |
| **INR + GST billing for EUP** | Customers are Pvt Ltds | Settings → Billing |
| **Exports** | Excel/PDF for CA / GSTR handoff | Invoices, leads, timesheets |
| **Reminders** | Overdue invoice, interview, task due | WhatsApp/email hooks |
| **Reliability & trust** | Uptime, backups, India-friendly latency | Ops / hosting |

### Strongly useful add-ons (still not new modules)

- Bank / UPI QR on invoice PDF  
- E-invoice / IRP readiness path (export-compatible first, NIC later)  
- Google Calendar sync for tasks  
- Single Home KPI strip (tasks, leads, unpaid, hours, open roles)

---

## Explicitly out of scope (until scope file changes)

- Full MailBox (Inbox/Draft/Trash product)
- Helpdesk / call center suite. A product help chat for EUP customers is in scope; a tenant support desk for their own customers is not.
- E-commerce / inventory / sellers
- Payroll / PF / ESI / assets register
- DNS / website builder / gallery hosting (form **embed plugin** under Grow → Forms is in scope; full site builder is not)
- Deep multi-pipeline CRM / revenue intelligence suites
- Document DMS / Elasticsearch knowledge base
- Native iOS/Android apps (responsive web first)
- Integration marketplace (only named lite connectors)

---

## Expansion roadmap (approved)

Phased depth inside the locked modules above — not new nav products. MailBox, helpdesk, and payroll stay out.

### Phase 1 (shipping now)

| Area | Expansion |
|------|-----------|
| **GST Invoices** | Zoho Books–style lite multi-line builder: description, HSN/SAC, qty, rate; due date + notes; intra/inter tax per line; live taxable / CGST·SGST·IGST / grand total |
| **CRM (Leads & Contacts)** | `kind` (lead\|contact), company name, tags, timeline notes, filter chips, CSV import (+ existing export) |
| **Clients** | CSV import; optional address line1 on edit |
| **Forms & Capture** | Visual field builder (text/email/tel/textarea/select, required, select options); edit fields; responses table (payload, lead link, created time); public form honors textarea/select/required; **website embed plugin** (`/embed/form.js` iframe snippet for customer sites) |

### Phase 1b (shipping with Schedule)

| Area | Expansion |
|------|-----------|
| **Schedule (Calendly-lite)** | Booking pages with weekly availability + duration/buffer; public `/b/{id}` slot picker; book → lead (`contacted`) or ATS candidate (`interview`) + Task; cancel frees slot |

### Phase 2a (shipping — Estimates)

| Area | Expansion |
|------|-----------|
| **Estimates** | Multi-line GST estimate (EST series); status draft/sent/accepted/declined; convert → tax invoice |

### Phase 2 (shipping)

- Recurring invoices: repeat a tax invoice monthly, quarterly, or yearly; issue due schedules
- Email logging on the lead timeline (sent/received subject and note; not a MailBox)
- Calendar subscribe feed (ICS) for due tasks and confirmed bookings, addable in Google Calendar
- Outbound HTTPS webhooks for form submit, invoice paid, lead stage, and booking confirmed

### Client websites (shipping)

Not a website builder. Lite capture + measurement for sites the founder already hosts.

| Slice | What ships | What stays out |
|-------|------------|----------------|
| **Forms plugin** | Iframe + inline JS plugin, public schema/submit API, org name/logo on the form, EUP Suite footer watermark | Custom CSS marketplace |
| **Org identity** | Logo URL, address, contact email/phone on settings, invoices, public forms | Full brand kit / DAM |
| **Lead analytics** | Form views vs submits, source=`form:{title}`, conversion on Home / Forms | Ad-platform attribution |
| **SEO + blog lite** | Public posts at `/blog/{org}/{slug}` with title, excerpt, canonical, OG tags; sitemap of published posts + forms | Full CMS, comments, multi-author newsroom |
| **Site pixel** | One snippet: page views + form impressions, stored per org, shown as simple charts | Session replay, heatmaps |

### Phase 3

- Deals pipeline (shipping): one board on top of leads with stages qualified, proposal, negotiation, won, lost
- Deeper GST (shipping): extra invoice series with a default, credit notes that keep the GST split and cannot exceed the remaining total, IRP-shaped e-invoice JSON, and recording an IRN after the CA or GSP files it. NIC filing stays out.
- Integration sync jobs (shipping): on-demand refresh for payment merchants, WhatsApp reminder scan, and the Google Calendar subscribe feed. No Zapier marketplace or Google OAuth.
- WhatsApp Cloud API (shipping): each company can save its own phone number id and access token, then send a follow-up from the draft. Without those credentials, follow-ups still open a WhatsApp draft.
- Billing plans: Solo, Team, Studio, and Custom. Custom uses the seat count and monthly price saved on the subscription.

Still deferred: MailBox UI, helpdesk suite, payroll / PF / ESI, attribution / ad platforms.

---

## Target navigation

```text
Home
Work
  Tasks & Events
  Projects
    Board
    Timesheets
Grow
  Leads & Contacts
  Deals
  Forms & Capture
  Blog
  Schedule
  Marketing lite
Money
  Clients
  Estimates
  GST Invoices
People
  ATS
Settings
```

---

## Implementation status (repo today)

| Scope item | Status in current UI |
|------------|----------------------|
| Tasks & Events | Implemented (owners, due filters, tags, month calendar) |
| Projects + Board | Implemented (project risk blurb) |
| Timesheets | Implemented (weekly view + bill → invoice) |
| Leads & Contacts (CRM lite) | Phase 1: kind/tags/company, notes, CSV import, filters |
| Forms & Capture | Phase 1: field builder, responses, textarea/select public; website plugin, pixel, lead analytics |
| Blog & SEO | Lite public posts, canonical/OG tags, sitemap of posts and forms |
| Schedule | Phase 1b: Calendly-lite booking → CRM/ATS pipeline |
| Marketing lite | Lists, tags, nurture notes, and per-lead follow-up prompts |
| Clients + Estimates + GST Invoices | Multi-line invoices, estimates, credit notes, vendor bills, monthly GSTR-1 JSON, GSTR-3B cash payable, and CA packs. Filing stays with the company or CA. |
| ATS | Implemented (hiring summary, structured openings, pipeline + hire → team user) |
| AI layer | Implemented (home brief, follow-ups, summarize, project risk, reminders) |
| Platform must-haves (WhatsApp, Razorpay, DPDP, onboarding, INR billing) | Implemented in Settings + invoice flows |
| Legacy modules (Mail, Ecom, Helpdesk, etc.) | Removed from product nav |

---

## Success bar

A 2–3 person Indian Pvt Ltd can, on day one:

1. Set company GSTIN and bank/UPI  
2. Capture a lead from a form  
3. Run a project with timesheets  
4. Send a GST invoice and mark payment  
5. Track a hire in ATS  
6. Get AI nudges on what to do next  

Without opening a second “system of record.”
