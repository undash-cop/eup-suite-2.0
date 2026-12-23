import { runtime } from '@/config/runtime';
import { trackApiSuccess } from '@/lib/analytics';

export class ApiError extends Error {
	status: number;
	body: unknown;

	constructor(status: number, message: string, body: unknown) {
		super(message);
		this.status = status;
		this.body = body;
	}
}

export function apiErrorMessage(err: unknown, fallback: string) {
	const body = err && typeof err === 'object' && 'body' in err ? (err as { body?: unknown }).body : null;
	if (typeof body === 'string' && body.trim()) return body;
	if (body && typeof body === 'object') {
		const detail = (body as { detail?: unknown; error?: unknown }).detail ?? (body as { error?: unknown }).error;
		if (typeof detail === 'string' && detail.trim()) return detail;
	}
	if (err instanceof Error && err.message && !err.message.startsWith('API ')) return err.message;
	return fallback;
}

type TokenProvider = () => string | undefined;
let getToken: TokenProvider = () => undefined;

export function setApiTokenProvider(provider: TokenProvider) {
	getToken = provider;
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
	const headers = new Headers(init.headers);
	headers.set('Accept', 'application/json');
	if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
		headers.set('Content-Type', 'application/json');
	}
	const token = getToken();
	if (token) headers.set('Authorization', `Bearer ${token}`);

	const isPublic = path.startsWith('/public/');
	const res = await fetch(`${runtime.apiRoot()}${path}`, {
		...init,
		headers,
		// Public capture/booking must omit cookies: API returns ACAO * which browsers
		// reject when credentials mode is include.
		credentials: isPublic ? 'omit' : 'include',
	});

	if (!res.ok) {
		let body: unknown = null;
		try {
			body = await res.json();
		} catch {
			body = await res.text();
		}
		throw new ApiError(res.status, `API ${res.status} on ${path}`, body);
	}

	const method = (init.method || 'GET').toUpperCase();
	if (res.status === 204) {
		trackApiSuccess(path, method);
		return undefined as T;
	}

	const json = await res.json();
	if (json && typeof json === 'object' && 'status' in json && ('data' in json || 'error' in json)) {
		const envelope = json as { status: string; data?: T; error?: unknown };
		if (envelope.status === 'Failed') {
			throw new ApiError(res.status, `API failed on ${path}`, envelope.error);
		}
		trackApiSuccess(path, method);
		return envelope.data as T;
	}
	trackApiSuccess(path, method);
	return json as T;
}

function jsonBody(data: unknown): RequestInit {
	return { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) };
}

export const v2 = {
	home: () => apiFetch<HomeSummary>('/home'),
	aiBrief: () => apiFetch<AiBrief>('/ai/brief'),
	helpChat: (messages: { role: 'user' | 'assistant'; content: string }[], signedIn: boolean) =>
		apiFetch<{
			reply: string;
			source: 'model' | 'guide';
			links: { title: string; href: string }[];
			resolved?: boolean;
		}>(signedIn ? '/ai/help-chat' : '/public/help-chat', { method: 'POST', ...jsonBody({ messages }) }),

	tasks: () => apiFetch<Task[]>('/tasks'),
	createTask: (data: Partial<Task> & { title: string }) =>
		apiFetch<Task>('/tasks', { method: 'POST', ...jsonBody(data) }),
	updateTask: (id: string, data: Partial<Task>) =>
		apiFetch<Task>(`/tasks/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteTask: (id: string) => apiFetch<void>(`/tasks/${id}`, { method: 'DELETE' }),

	projects: () => apiFetch<Project[]>('/projects'),
	createProject: (data: Partial<Project> & { name: string }) =>
		apiFetch<Project>('/projects', { method: 'POST', ...jsonBody(data) }),
	updateProject: (id: string, data: Partial<Project>) =>
		apiFetch<Project>(`/projects/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteProject: (id: string) => apiFetch<void>(`/projects/${id}`, { method: 'DELETE' }),
	board: (projectId: string) => apiFetch<Board>(`/projects/${projectId}/board`),
	addBoardColumn: (projectId: string, data: { title: string; position?: number }) =>
		apiFetch<BoardColumn>(`/projects/${projectId}/board/columns`, { method: 'POST', ...jsonBody(data) }),
	updateBoardColumn: (columnId: string, data: { title?: string; position?: number }) =>
		apiFetch<BoardColumn>(`/board/columns/${columnId}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteBoardColumn: (columnId: string) =>
		apiFetch<void>(`/board/columns/${columnId}`, { method: 'DELETE' }),
	addBoardCard: (projectId: string, data: { column_id: string; title: string; description?: string }) =>
		apiFetch<BoardCard>(`/projects/${projectId}/board/cards`, { method: 'POST', ...jsonBody(data) }),
	moveBoardCard: (cardId: string, data: { column_id: string; position?: number }) =>
		apiFetch<BoardCard>(`/board/cards/${cardId}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteBoardCard: (cardId: string) => apiFetch<void>(`/board/cards/${cardId}`, { method: 'DELETE' }),

	timesheets: () => apiFetch<TimesheetEntry[]>('/timesheets'),
	createTimesheet: (data: {
		project_id: string;
		work_date: string;
		hours: number;
		billable?: boolean;
		note?: string;
	}) => apiFetch<TimesheetEntry>('/timesheets', { method: 'POST', ...jsonBody(data) }),
	updateTimesheet: (id: string, data: Partial<TimesheetEntry>) =>
		apiFetch<TimesheetEntry>(`/timesheets/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteTimesheet: (id: string) => apiFetch<void>(`/timesheets/${id}`, { method: 'DELETE' }),

	deals: () => apiFetch<Deal[]>('/deals'),
	createDeal: (data: {
		title: string;
		lead_id?: string;
		stage?: string;
		amount?: number;
		expected_close?: string;
		notes?: string;
	}) => apiFetch<Deal>('/deals', { method: 'POST', ...jsonBody(data) }),
	updateDeal: (id: string, data: Partial<Deal>) =>
		apiFetch<Deal>(`/deals/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteDeal: (id: string) => apiFetch<void>(`/deals/${id}`, { method: 'DELETE' }),

	leads: () => apiFetch<Lead[]>('/leads'),
	createLead: (data: Partial<Lead> & { name: string }) =>
		apiFetch<Lead>('/leads', { method: 'POST', ...jsonBody(data) }),
	updateLead: (id: string, data: Partial<Lead>) =>
		apiFetch<Lead>(`/leads/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteLead: (id: string) => apiFetch<void>(`/leads/${id}`, { method: 'DELETE' }),
	leadActivity: (id: string) => apiFetch<ActivityEvent[]>(`/leads/${id}/activity`),
	addLeadNote: (id: string, note: string) =>
		apiFetch<ActivityEvent>(`/leads/${id}/notes`, { method: 'POST', ...jsonBody({ note }) }),
	logLeadEmail: (id: string, data: { direction: 'in' | 'out'; subject: string; body?: string }) =>
		apiFetch<{ id: string }>(`/leads/${id}/emails`, { method: 'POST', ...jsonBody(data) }),
	recurringInvoices: () => apiFetch<RecurringInvoice[]>('/recurring-invoices'),
	repeatInvoice: (invoice_id: string, cadence = 'monthly') =>
		apiFetch<RecurringInvoice>('/recurring-invoices', {
			method: 'POST',
			...jsonBody({ invoice_id, cadence, due_days: 15 }),
		}),
	runRecurringInvoices: () =>
		apiFetch<{ created: number; numbers: string[] }>('/recurring-invoices/run', { method: 'POST' }),
	setRecurringActive: (id: string, active: boolean) =>
		apiFetch<RecurringInvoice>(`/recurring-invoices/${id}`, { method: 'PATCH', ...jsonBody({ active }) }),
	calendarFeed: () => apiFetch<{ url: string }>('/calendar-feed'),
	rotateCalendarFeed: () => apiFetch<{ url: string }>('/calendar-feed/rotate', { method: 'POST' }),
	syncRuns: () => apiFetch<SyncRuns>('/integrations/sync'),
	runSync: (connector: SyncConnector) =>
		apiFetch<{ results: SyncRun[] }>('/integrations/sync', { method: 'POST', ...jsonBody({ connector }) }),
	webhooks: () => apiFetch<OutboundWebhook[]>('/webhooks'),
	createWebhook: (url: string) =>
		apiFetch<OutboundWebhook>('/webhooks', { method: 'POST', ...jsonBody({ url }) }),
	deleteWebhook: (id: string) => apiFetch<void>(`/webhooks/${id}`, { method: 'DELETE' }),
	importLeads: (rows: Array<Partial<Lead> & { name: string }>) =>
		apiFetch<{ created: number; ids: string[] }>('/imports/leads', {
			method: 'POST',
			...jsonBody({ rows }),
		}),

	forms: () => apiFetch<FormDef[]>('/forms'),
	createForm: (data: { title: string; is_published?: boolean; fields?: FormField[] }) =>
		apiFetch<FormDef>('/forms', { method: 'POST', ...jsonBody(data) }),
	updateForm: (id: string, data: Partial<FormDef> & { fields?: FormField[] }) =>
		apiFetch<FormDef>(`/forms/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteForm: (id: string) => apiFetch<void>(`/forms/${id}`, { method: 'DELETE' }),
	formSubmissions: (formId: string) =>
		apiFetch<FormSubmission[]>(`/forms/${formId}/submissions`),
	submitForm: (id: string, payload: Record<string, string>) =>
		apiFetch<{ id: string; lead_id?: string }>(`/forms/${id}/submit`, {
			method: 'POST',
			...jsonBody({ payload }),
		}),
	publicForm: (id: string) => apiFetch<FormDef>(`/public/forms/${id}`),
	trackPixel: (data: {
		site_key: string;
		kind: 'page_view' | 'form_view' | 'form_impression';
		path?: string;
		form_id?: string;
		referrer?: string;
	}) => apiFetch<void>('/public/pixel', { method: 'POST', ...jsonBody(data) }),
	analytics: (days = 14) => apiFetch<SiteAnalytics>(`/analytics?days=${days}`),
	blogPosts: () => apiFetch<BlogPost[]>('/blog-posts'),
	createBlogPost: (data: {
		title: string;
		slug?: string;
		excerpt?: string;
		body?: string;
		status?: string;
	}) => apiFetch<BlogPost>('/blog-posts', { method: 'POST', ...jsonBody(data) }),
	updateBlogPost: (
		id: string,
		data: Partial<Pick<BlogPost, 'title' | 'slug' | 'excerpt' | 'body' | 'status'>>,
	) => apiFetch<BlogPost>(`/blog-posts/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteBlogPost: (id: string) => apiFetch<void>(`/blog-posts/${id}`, { method: 'DELETE' }),
	publicSite: (orgId: string) => apiFetch<PublicSite>(`/public/sites/${orgId}`),
	publicBlogPost: (orgId: string, slug: string) =>
		apiFetch<PublicBlogPost>(`/public/sites/${orgId}/posts/${encodeURIComponent(slug)}`),
	submitPublicForm: (id: string, payload: Record<string, string>) =>
		apiFetch<{ id: string; lead_id?: string }>(`/public/forms/${id}/submit`, {
			method: 'POST',
			...jsonBody({ payload }),
		}),

	bookingPages: () => apiFetch<BookingPage[]>('/booking-pages'),
	createBookingPage: (data: Partial<BookingPage> & { title: string }) =>
		apiFetch<BookingPage>('/booking-pages', { method: 'POST', ...jsonBody(data) }),
	updateBookingPage: (id: string, data: Partial<BookingPage>) =>
		apiFetch<BookingPage>(`/booking-pages/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteBookingPage: (id: string) => apiFetch<void>(`/booking-pages/${id}`, { method: 'DELETE' }),
	pageBookings: (pageId: string) => apiFetch<Booking[]>(`/booking-pages/${pageId}/bookings`),
	bookings: () => apiFetch<Booking[]>('/bookings'),
	cancelBooking: (id: string) =>
		apiFetch<Booking>(`/bookings/${id}`, { method: 'PATCH', ...jsonBody({ status: 'cancelled' }) }),
	publicBookingPage: (id: string) => apiFetch<BookingPage>(`/public/booking-pages/${id}`),
	publicBookingSlots: (id: string, days = 14) =>
		apiFetch<BookingSlots>(`/public/booking-pages/${id}/slots?days=${days}`),
	bookPublicSlot: (
		id: string,
		data: {
			starts_at: string;
			guest_name: string;
			guest_email?: string;
			guest_phone?: string;
			notes?: string;
		},
	) =>
		apiFetch<Booking>(`/public/booking-pages/${id}/book`, {
			method: 'POST',
			...jsonBody(data),
		}),

	marketingLists: () => apiFetch<MarketingList[]>('/marketing/lists'),
	createMarketingList: (data: { name: string }) =>
		apiFetch<MarketingList>('/marketing/lists', { method: 'POST', ...jsonBody(data) }),
	updateMarketingList: (
		id: string,
		data: { name?: string; tags?: string[]; nurture_note?: string; follow_up_prompt?: string },
	) => apiFetch<MarketingList>(`/marketing/lists/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	marketingFollowUp: (listId: string, memberId: string) =>
		apiFetch<MarketingFollowUp>(`/marketing/lists/${listId}/members/${memberId}/follow-up`, {
			method: 'POST',
		}),
	marketingMembers: (listId: string) =>
		apiFetch<MarketingMember[]>(`/marketing/lists/${listId}/members`),
	addMarketingMember: (listId: string, lead_id: string) =>
		apiFetch<MarketingMember>(`/marketing/lists/${listId}/members`, {
			method: 'POST',
			...jsonBody({ lead_id }),
		}),
	removeMarketingMember: (listId: string, memberId: string) =>
		apiFetch<void>(`/marketing/lists/${listId}/members/${memberId}`, { method: 'DELETE' }),

	clients: () => apiFetch<Client[]>('/clients'),
	createClient: (data: Partial<Client> & { name: string }) =>
		apiFetch<Client>('/clients', { method: 'POST', ...jsonBody(data) }),
	updateClient: (id: string, data: Partial<Client>) =>
		apiFetch<Client>(`/clients/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteClient: (id: string) => apiFetch<void>(`/clients/${id}`, { method: 'DELETE' }),
	importClients: (rows: Array<Partial<Client> & { name: string }>) =>
		apiFetch<{ created: number; ids: string[] }>('/imports/clients', {
			method: 'POST',
			...jsonBody({ rows }),
		}),

	estimates: () => apiFetch<Estimate[]>('/estimates'),
	estimate: (id: string) => apiFetch<Estimate>(`/estimates/${id}`),
	createEstimate: (data: {
		client_id: string;
		number?: string;
		issue_date: string;
		valid_until?: string;
		place_of_supply?: string;
		notes?: string;
		status?: string;
		lines: Array<{
			description: string;
			hsn_sac?: string;
			quantity: number;
			rate: number;
			taxable_value: number;
			cgst_rate?: number;
			sgst_rate?: number;
			igst_rate?: number;
			cgst_amount: number;
			sgst_amount: number;
			igst_amount: number;
		}>;
	}) => apiFetch<Estimate>('/estimates', { method: 'POST', ...jsonBody(data) }),
	updateEstimate: (id: string, data: Partial<Estimate>) =>
		apiFetch<Estimate>(`/estimates/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteEstimate: (id: string) => apiFetch<void>(`/estimates/${id}`, { method: 'DELETE' }),
	convertEstimate: (id: string) =>
		apiFetch<{ estimate: Estimate; invoice: Invoice }>(`/estimates/${id}/convert`, {
			method: 'POST',
		}),

	invoices: () => apiFetch<Invoice[]>('/invoices'),
	invoice: (id: string) => apiFetch<InvoiceDetail>(`/invoices/${id}`),
	invoiceActivity: (id: string) => apiFetch<ActivityEvent[]>(`/invoices/${id}/activity`),
	purchaseActivity: (id: string) => apiFetch<ActivityEvent[]>(`/purchases/${id}/activity`),
	invoicePdfUrl: (id: string) => `${runtime.apiRoot()}/invoices/${id}/pdf`,
	createInvoice: (data: {
		client_id: string;
		number?: string;
		series_id?: string;
		issue_date: string;
		due_date?: string;
		place_of_supply?: string;
		notes?: string;
		lines: Array<{
			description: string;
			hsn_sac?: string;
			quantity: number;
			rate: number;
			taxable_value: number;
			cgst_rate?: number;
			sgst_rate?: number;
			igst_rate?: number;
			cgst_amount?: number;
			sgst_amount?: number;
			igst_amount?: number;
		}>;
	}) => apiFetch<Invoice>('/invoices', { method: 'POST', ...jsonBody(data) }),
	payInvoice: (id: string, data: { amount: number; paid_on: string; method?: string }) =>
		apiFetch<Invoice>(`/invoices/${id}/payments`, { method: 'POST', ...jsonBody(data) }),
	creditNote: (id: string, data: { amount: number; reason?: string; issue_date?: string; series_id?: string }) =>
		apiFetch<Invoice>(`/invoices/${id}/credit-notes`, { method: 'POST', ...jsonBody(data) }),
	debitNote: (id: string, data: { amount: number; reason?: string; issue_date?: string; series_id?: string }) =>
		apiFetch<Invoice>(`/invoices/${id}/debit-notes`, { method: 'POST', ...jsonBody(data) }),
	einvoice: (id: string) => apiFetch<EinvoiceExport>(`/invoices/${id}/einvoice`),
	einvoicePack: (month: string) =>
		apiFetch<{
			month: string;
			count: number;
			ready: number;
			not_ready: number;
			documents: { number: string; ready: boolean; warnings: string[]; payload: Record<string, unknown> }[];
		}>(`/exports/einvoice-pack?month=${encodeURIComponent(month)}`),
	gstrPack: (month: string) =>
		apiFetch<{
			month: string;
			counts: { documents: number; b2b: number; b2cl: number; b2cs: number; cdnr: number; cdnur: number };
			totals: { net: { taxable_value: string; total: string } };
			warnings: string[];
			purchases: { bill_number: string }[];
			gstr3b: { cash_payable?: { igst: string; cgst: string; sgst: string } };
		}>(`/exports/gstr-pack?month=${encodeURIComponent(month)}`),
	gstr1Json: (month: string) =>
		apiFetch<{
			filename: string;
			warnings: string[];
			document: { gstin: string; fp: string; b2b?: unknown[]; b2cl?: unknown[]; b2cs?: unknown[] };
		}>(`/exports/gstr1-json?month=${encodeURIComponent(month)}`),
	gstr3bOutward: (month: string) =>
		apiFetch<{
			month: string;
			note: string;
			table_3_1_a: { taxable_value: string; igst: string; cgst: string; sgst: string };
			table_3_2: { pos: string; taxable_value: string; igst: string }[];
			table_4_a: { igst: string; cgst: string; sgst: string };
			net_tax: { igst: string; cgst: string; sgst: string };
			cash_payable: { igst: string; cgst: string; sgst: string };
			credit_carried: { igst: string; cgst: string; sgst: string };
		}>(`/exports/gstr3b-outward?month=${encodeURIComponent(month)}`),
	purchases: (month: string) =>
		apiFetch<PurchaseBill[]>(`/purchases?month=${encodeURIComponent(month)}`),
	createPurchase: (data: {
		vendor_name: string;
		vendor_gstin?: string;
		vendor_state: string;
		bill_number: string;
		bill_date: string;
		taxable_value: number;
		gst_rate: number;
		itc_eligible: boolean;
		notes?: string;
	}) => apiFetch<PurchaseBill>('/purchases', { method: 'POST', ...jsonBody(data) }),
	updatePurchase: (
		id: string,
		data: {
			vendor_name: string;
			vendor_gstin?: string;
			vendor_state: string;
			bill_number: string;
			bill_date: string;
			taxable_value: number;
			gst_rate: number;
			itc_eligible: boolean;
			notes?: string;
		},
	) => apiFetch<PurchaseBill>(`/purchases/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deletePurchase: (id: string) => apiFetch<void>(`/purchases/${id}`, { method: 'DELETE' }),
	recordIrn: (id: string, data: { irn: string; ack_no?: string; ack_date?: string }) =>
		apiFetch<Invoice>(`/invoices/${id}/irn`, { method: 'POST', ...jsonBody(data) }),
	generateIrn: (id: string) =>
		apiFetch<InvoiceDetail>(`/invoices/${id}/einvoice/generate`, { method: 'POST' }),
	cancelIrn: (id: string, data: { reason: string; remark?: string }) =>
		apiFetch<InvoiceDetail>(`/invoices/${id}/einvoice/cancel`, { method: 'POST', ...jsonBody(data) }),
	einvoiceApi: () =>
		apiFetch<{
			platform_ready: boolean;
			environment: string;
			enabled: boolean;
			connected: boolean;
			username: string;
			password_set: boolean;
		}>('/organization/einvoice-api'),
	saveEinvoiceApi: (data: { username?: string; password?: string; enabled?: boolean }) =>
		apiFetch<{
			platform_ready: boolean;
			environment: string;
			enabled: boolean;
			connected: boolean;
			username: string;
			password_set: boolean;
		}>('/organization/einvoice-api', { method: 'PUT', ...jsonBody(data) }),
	testEinvoiceApi: () =>
		apiFetch<{ ok: boolean; environment: string; gstin: string }>('/organization/einvoice-api/test', {
			method: 'POST',
		}),
	paymentLink: (id: string) => apiFetch<PaymentLink>(`/invoices/${id}/payment-link`, { method: 'POST' }),

	paymentIntegrations: () => apiFetch<PaymentIntegrations>('/organization/payment-integrations'),
	upsertPaymentIntegration: (provider: string, data: PaymentIntegrationUpsert) =>
		apiFetch<PaymentIntegrations>(`/organization/payment-integrations/${provider}`, {
			method: 'PUT',
			...jsonBody(data),
		}),
	disconnectPaymentIntegration: (provider: string) =>
		apiFetch<PaymentIntegrations>(`/organization/payment-integrations/${provider}`, {
			method: 'DELETE',
		}),
	setPaymentDefault: (provider: string) =>
		apiFetch<PaymentIntegrations>('/organization/payment-integrations/default', {
			method: 'PATCH',
			...jsonBody({ default: provider }),
		}),

	invoiceSeries: () => apiFetch<InvoiceSeries[]>('/invoice-series'),
	createInvoiceSeries: (data: {
		document_type: string;
		prefix: string;
		pad_width?: number;
		fy_aware?: boolean;
		is_default?: boolean;
	}) => apiFetch<InvoiceSeries>('/invoice-series', { method: 'POST', ...jsonBody(data) }),
	updateInvoiceSeries: (id: string, data: Partial<InvoiceSeries>) =>
		apiFetch<InvoiceSeries>(`/invoice-series/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	nextInvoiceNumber: (seriesId?: string) =>
		apiFetch<{ number: string; series_id: string }>(
			seriesId ? `/invoice-series/next-number?series_id=${encodeURIComponent(seriesId)}` : '/invoice-series/next-number',
		),
	suggestTimesheetInvoice: (data: TimesheetInvoicePayload) =>
		apiFetch<TimesheetInvoiceSuggest>('/timesheets/invoice-suggest', {
			method: 'POST',
			...jsonBody(data),
		}),
	createInvoiceFromTimesheets: (data: TimesheetInvoicePayload) =>
		apiFetch<Invoice>('/timesheets/invoice', { method: 'POST', ...jsonBody(data) }),

	reminders: () => apiFetch<Reminder[]>('/reminders'),
	scanReminders: () => apiFetch<ReminderScan>('/reminders/scan', { method: 'POST' }),
	sendReminder: (id: string) =>
		apiFetch<Reminder>(`/reminders/${id}/send`, { method: 'POST' }),
	sendDueReminders: () =>
		apiFetch<{ sent: number; failed: { id: string; detail: string }[] }>('/reminders/send-due', {
			method: 'POST',
		}),

	aiFollowUp: (data: { entity: string; entity_id?: string; tone?: string }) =>
		apiFetch<AiFollowUp>('/ai/follow-up', { method: 'POST', ...jsonBody(data) }),
	aiSummarize: (data: { entity: string; entity_id: string }) =>
		apiFetch<AiSummarize>('/ai/summarize', { method: 'POST', ...jsonBody(data) }),
	projectRisk: (projectId: string) => apiFetch<ProjectRisk>(`/ai/project-risk/${projectId}`),

	jobs: () => apiFetch<Job[]>('/jobs'),
	createJob: (data: Partial<Job> & { title: string }) =>
		apiFetch<Job>('/jobs', { method: 'POST', ...jsonBody(data) }),
	updateJob: (id: string, data: Partial<Job>) =>
		apiFetch<Job>(`/jobs/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteJob: (id: string) => apiFetch<void>(`/jobs/${id}`, { method: 'DELETE' }),

	candidates: () => apiFetch<Candidate[]>('/candidates'),
	candidateHistory: (id: string) => apiFetch<CandidateStageEvent[]>(`/candidates/${id}/history`),
	createCandidate: (data: Partial<Candidate> & { name: string; job_id: string }) =>
		apiFetch<Candidate>('/candidates', { method: 'POST', ...jsonBody(data) }),
	updateCandidate: (id: string, data: Partial<Candidate>) =>
		apiFetch<Candidate>(`/candidates/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteCandidate: (id: string) => apiFetch<void>(`/candidates/${id}`, { method: 'DELETE' }),
	hireCandidate: (id: string, data?: { role?: string; email?: string; name?: string }) =>
		apiFetch<HireCandidateResult>(`/candidates/${id}/hire`, {
			method: 'POST',
			...jsonBody(data ?? {}),
		}),
	publicCareers: (orgId: string) => apiFetch<PublicCareers>(`/public/careers/${orgId}`),
	publicCareerJob: (orgId: string, jobId: string) =>
		apiFetch<PublicCareerJob>(`/public/careers/${orgId}/jobs/${jobId}`),
	evaluateCandidate: (id: string) =>
		apiFetch<Candidate>(`/candidates/${id}/evaluate`, { method: 'POST' }),
	applyPublicCareer: (orgId: string, jobId: string, data: FormData) =>
		apiFetch<{ id: string; job_id: string; stage: string }>(
			`/public/careers/${orgId}/jobs/${jobId}/apply`,
			{ method: 'POST', body: data },
		),

	me: () => apiFetch<OrgUser>('/me'),
	organization: () => apiFetch<Organization>('/organization'),
	updateOrganization: (data: Partial<Organization>) =>
		apiFetch<Organization>('/organization', { method: 'PATCH', ...jsonBody(data) }),

	users: () => apiFetch<OrgUser[]>('/users'),
	createUser: (data: { email: string; name: string; role?: string }) =>
		apiFetch<OrgUser>('/users', { method: 'POST', ...jsonBody(data) }),
	updateUser: (id: string, data: Partial<OrgUser>) =>
		apiFetch<OrgUser>(`/users/${id}`, { method: 'PATCH', ...jsonBody(data) }),
	deleteUser: (id: string) => apiFetch<void>(`/users/${id}`, { method: 'DELETE' }),

	privacyConsent: (data: {
		subject_type: string;
		subject_id: string;
		purpose?: string;
		granted?: boolean;
		channel?: string;
		notes?: string;
	}) => apiFetch<ConsentRecord>('/privacy/consent', { method: 'POST', ...jsonBody(data) }),
	privacyConsents: () => apiFetch<ConsentRecord[]>('/privacy/consents'),
	privacyExport: (data: { subject_type: string; subject_id: string }) =>
		apiFetch<PrivacyExportResult>('/privacy/export', { method: 'POST', ...jsonBody(data) }),
	privacyDelete: (data: { subject_type: string; subject_id: string }) =>
		apiFetch<{ request_id: string; status: string }>('/privacy/delete', {
			method: 'POST',
			...jsonBody(data),
		}),

	billingSubscription: () => apiFetch<Subscription>('/billing/subscription'),
	updateBillingSubscription: (data: {
		plan?: string;
		seats?: number;
		billing_email?: string;
		billing_interval?: string;
		amount_inr?: number;
	}) => apiFetch<Subscription>('/billing/subscription', { method: 'PATCH', ...jsonBody(data) }),
	whatsappApi: () =>
		apiFetch<{
			enabled: boolean;
			connected: boolean;
			phone_number_id: string;
			token_set: boolean;
			template_language?: string;
			invoice_template?: string;
			task_template?: string;
			interview_template?: string;
			followup_template?: string;
			auto_send_reminders?: boolean;
		}>('/organization/whatsapp-api'),
	saveWhatsappApi: (data: {
		phone_number_id?: string;
		access_token?: string;
		enabled?: boolean;
		template_language?: string;
		invoice_template?: string;
		task_template?: string;
		interview_template?: string;
		followup_template?: string;
		auto_send_reminders?: boolean;
	}) =>
		apiFetch<{
			enabled: boolean;
			connected: boolean;
			phone_number_id: string;
			token_set: boolean;
			template_language?: string;
			invoice_template?: string;
			task_template?: string;
			interview_template?: string;
			followup_template?: string;
			auto_send_reminders?: boolean;
		}>('/organization/whatsapp-api', { method: 'PUT', ...jsonBody(data) }),
	sendWhatsapp: (data: { phone: string; message: string }) =>
		apiFetch<{ status: string; to: string; channel?: string }>('/whatsapp/send', {
			method: 'POST',
			...jsonBody(data),
		}),
	billingCheckout: () => apiFetch<Subscription>('/billing/checkout', { method: 'POST' }),
};

export type HomeAttentionItem = {
	id: string;
	title: string;
	detail: string;
	href: string;
};

export type HomeSummary = {
	open_tasks: number;
	open_leads: number;
	unpaid_invoices: number;
	hours_this_week: number;
	open_roles: number;
	ai_blurb?: string;
	today_tasks?: HomeAttentionItem[];
	attention_leads?: HomeAttentionItem[];
	attention_invoices?: HomeAttentionItem[];
	project_blockers?: HomeAttentionItem[];
	attention_roles?: HomeAttentionItem[];
};

export type Task = {
	id: string;
	title: string;
	status: string;
	due_at?: string | null;
	description?: string | null;
	tags?: string[];
	owner_user_id?: string | null;
};

export type Project = {
	id: string;
	name: string;
	status: string;
	short_name?: string | null;
	description?: string | null;
	client_id?: string | null;
	default_hourly_rate?: number | null;
};

export type BoardColumn = { id: string; title: string; position: number };
export type BoardCard = {
	id: string;
	column_id: string;
	title: string;
	description?: string | null;
	position: number;
};
export type Board = { project_id: string; columns: BoardColumn[]; cards: BoardCard[] };

export type TimesheetEntry = {
	id: string;
	project_id: string;
	work_date: string;
	hours: number;
	billable: boolean;
	note?: string | null;
};

export type Deal = {
	id: string;
	lead_id?: string | null;
	lead_name?: string | null;
	title: string;
	stage: string;
	amount?: number | null;
	expected_close?: string | null;
	notes?: string | null;
};
export type Lead = {
	id: string;
	name: string;
	email?: string | null;
	phone?: string | null;
	stage: string;
	source?: string | null;
	company_name?: string | null;
	kind?: 'lead' | 'contact' | string;
	tags?: string[];
};

export type FormField = {
	key: string;
	label: string;
	type: string;
	required?: boolean;
	options?: string[];
};
export type FormDef = {
	id: string;
	title: string;
	is_published: boolean;
	fields?: FormField[];
	submission_count?: number;
	org_id?: string | null;
	org_name?: string | null;
	org_logo_url?: string | null;
};
export type SiteAnalytics = {
	days: number;
	page_views: number;
	form_views: number;
	form_submits: number;
	conversion: number;
	series: Array<{ date: string; page_views: number; form_views: number; form_submits: number }>;
	forms: Array<{
		form_id: string;
		title: string;
		source: string;
		views: number;
		submits: number;
		conversion: number;
	}>;
};
export type BlogPost = {
	id: string;
	slug: string;
	title: string;
	excerpt?: string | null;
	body: string;
	status: string;
	published_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};
export type PublicBlogPost = {
	slug: string;
	title: string;
	excerpt?: string | null;
	body: string;
	published_at?: string | null;
	org_id: string;
	org_name?: string | null;
	org_logo_url?: string | null;
};
export type PublicSite = {
	org_id: string;
	org_name?: string | null;
	org_logo_url?: string | null;
	posts: PublicBlogPost[];
};
export type FormSubmission = {
	id: string;
	form_id: string;
	lead_id?: string | null;
	lead_name?: string | null;
	lead_email?: string | null;
	payload: Record<string, unknown>;
	created_at?: string;
};

export type AvailabilityWindow = { weekday: number; start: string; end: string };
export type BookingPage = {
	id: string;
	title: string;
	description?: string | null;
	duration_minutes: number;
	buffer_minutes: number;
	timezone: string;
	availability: AvailabilityWindow[];
	location?: string | null;
	pipeline_target: 'lead' | 'candidate' | string;
	job_id?: string | null;
	is_published: boolean;
	created_at?: string;
};
export type Booking = {
	id: string;
	booking_page_id: string;
	starts_at: string;
	ends_at: string;
	status: string;
	guest_name: string;
	guest_email?: string | null;
	guest_phone?: string | null;
	notes?: string | null;
	lead_id?: string | null;
	candidate_id?: string | null;
	task_id?: string | null;
	created_at?: string;
};
export type BookingSlots = {
	booking_page_id: string;
	timezone: string;
	duration_minutes: number;
	slots: string[];
};

export type MarketingList = {
	id: string;
	name: string;
	member_count: number;
	tags?: string[];
	nurture_note?: string | null;
	follow_up_prompt?: string | null;
};
export type MarketingFollowUp = {
	lead_id: string;
	lead_name: string;
	message: string;
	whatsapp_url?: string | null;
};
export type MarketingMember = {
	id: string;
	list_id: string;
	lead_id: string;
	lead_name: string;
	lead_email?: string | null;
	lead_phone?: string | null;
};
export type Client = {
	id: string;
	name: string;
	gstin?: string | null;
	email?: string | null;
	phone?: string | null;
	state_code?: string | null;
	address?: { line1?: string; [key: string]: unknown };
};
export type Estimate = {
	id: string;
	number: string;
	client_id: string;
	client_name: string;
	total: number;
	status: string;
	issue_date: string;
	valid_until?: string | null;
	place_of_supply?: string | null;
	taxable_value?: number;
	cgst_amount?: number;
	sgst_amount?: number;
	igst_amount?: number;
	notes?: string | null;
	invoice_id?: string | null;
	lines?: Array<{
		id: string;
		description: string;
		hsn_sac?: string | null;
		quantity: number;
		rate: number;
		taxable_value: number;
		cgst_amount: number;
		sgst_amount: number;
		igst_amount: number;
	}>;
};

export type PurchaseBill = {
	id: string;
	vendor_name: string;
	vendor_gstin?: string | null;
	vendor_state: string;
	bill_number: string;
	bill_date: string;
	taxable_value: number;
	gst_rate: number;
	cgst_amount: number;
	sgst_amount: number;
	igst_amount: number;
	total: number;
	itc_eligible: boolean;
	notes?: string | null;
};
export type Invoice = {
	id: string;
	number: string;
	client_name: string;
	client_id?: string;
	total: number;
	payment_status: string;
	issue_date: string;
	amount_paid?: number;
	document_type?: string;
	credit_of_invoice_id?: string | null;
	amount_credited?: number;
	amount_debited?: number;
	credit_remaining?: number;
	series_id?: string | null;
	irn?: string | null;
	irn_status?: string;
};
export type InvoiceDetail = Invoice & {
	client_id: string;
	client_gstin?: string | null;
	due_date?: string | null;
	place_of_supply?: string | null;
	taxable_value: number;
	cgst_amount: number;
	sgst_amount: number;
	igst_amount: number;
	credit_of_invoice_number?: string | null;
	irn_ack_no?: string | null;
	irn_ack_date?: string | null;
	irn_signed_qr?: string | null;
	notes?: string | null;
	credits?: Array<{ id: string; number: string; total: number; issue_date: string }>;
	debits?: Array<{ id: string; number: string; total: number; issue_date: string }>;
	lines: Array<{
		id: string;
		description: string;
		hsn_sac?: string | null;
		quantity: number;
		rate: number;
		taxable_value: number;
		cgst_amount?: number;
		sgst_amount?: number;
		igst_amount?: number;
	}>;
};
export type EinvoiceExport = {
	ready: boolean;
	warnings: string[];
	irn?: string | null;
	irn_status: string;
	payload: Record<string, unknown>;
};
export type PaymentLink = {
	invoice_id: string;
	amount: number;
	upi_intent?: string | null;
	whatsapp_nudge?: string | null;
	checkout_url?: string | null;
	razorpay_url?: string | null;
	razorpay_stub_url?: string | null;
	payment_link_id?: string | null;
	provider?: string;
	form_params?: Record<string, string> | null;
	message: string;
};

export type PaymentProviderName = 'razorpay' | 'payu' | 'phonepe' | 'paypal' | 'cashfree';
export type PaymentProviderPublic = {
	enabled: boolean;
	connected: boolean;
	mode: string;
	label: string;
	key_id?: string;
	key_secret_masked?: string | null;
	webhook_secret_masked?: string | null;
	merchant_key?: string;
	merchant_salt_masked?: string | null;
	merchant_id?: string;
	salt_index?: string;
	salt_key_masked?: string | null;
	client_id?: string;
	client_secret_masked?: string | null;
	app_id?: string;
	secret_key_masked?: string | null;
};
export type PaymentIntegrations = {
	default: string;
	providers: Record<string, PaymentProviderPublic>;
};
export type PaymentIntegrationUpsert = {
	enabled?: boolean;
	mode?: string;
	set_default?: boolean;
	key_id?: string;
	key_secret?: string;
	webhook_secret?: string;
	merchant_key?: string;
	merchant_salt?: string;
	merchant_id?: string;
	salt_key?: string;
	salt_index?: string;
	client_id?: string;
	client_secret?: string;
	app_id?: string;
	secret_key?: string;
};
export type RecurringInvoice = {
	id: string;
	client_id: string;
	client_name: string;
	source_invoice_id?: string | null;
	cadence: string;
	next_issue_date: string;
	due_days: number;
	active: boolean;
	last_invoice_id?: string | null;
};
export type SyncConnector = 'payments' | 'whatsapp' | 'google_calendar' | 'all';
export type SyncRun = {
	id: string;
	connector: string;
	status: string;
	summary: {
		checked?: number;
		settled?: number;
		skipped?: number;
		invoices?: string[];
		errors?: string[];
		created?: number;
		pending?: number;
		whatsapp_ready?: boolean;
		events?: number;
		tasks?: number;
		bookings?: number;
		url?: string;
		note?: string;
	};
	created_at?: string | null;
};
export type SyncRuns = {
	connectors: string[];
	latest: Partial<Record<string, SyncRun>>;
	runs: SyncRun[];
};

export type OutboundWebhook = {
	id: string;
	url: string;
	events: string[];
	active: boolean;
	last_status?: number | null;
	last_error?: string | null;
	secret?: string | null;
};
export type ActivityEvent = {
	id: string;
	entity: string;
	entity_id?: string | null;
	action: string;
	payload: Record<string, unknown>;
	actor_email?: string | null;
	created_at: string;
};
export type AiFollowUp = {
	summary: string;
	message: string;
	channel: string;
	actions: Array<{ title: string; href: string }>;
};
export type Job = {
	id: string;
	title: string;
	status: string;
	description?: string | null;
	department?: string | null;
	location?: string | null;
	workplace_type?: string | null;
	employment_type?: string | null;
	experience?: string | null;
	salary_min?: number | null;
	salary_max?: number | null;
	salary_period?: string | null;
	salary_visible?: boolean;
	responsibilities?: string | null;
	requirements?: string | null;
	nice_to_have?: string | null;
	benefits?: string | null;
	is_published?: boolean;
	created_at?: string | null;
};
export type Candidate = {
	id: string;
	name: string;
	job_id: string;
	stage: string;
	email?: string | null;
	phone?: string | null;
	notes?: string | null;
	linked_user_id?: string | null;
	has_resume?: boolean;
	resume_filename?: string | null;
	portfolio_url?: string | null;
	source?: string | null;
	match_score?: number | null;
	ai_summary?: string | null;
	ai_eval_status?: string | null;
	ai_evaluated_at?: string | null;
	created_at?: string | null;
};
export type CandidateStageEvent = {
	id: string;
	from_stage?: string | null;
	to_stage: string;
	note?: string | null;
	created_at?: string | null;
};
export type PublicCareerRole = {
	id: string;
	title: string;
	description?: string | null;
	department?: string | null;
	location?: string | null;
	workplace_type?: string | null;
	employment_type?: string | null;
	experience?: string | null;
	salary_min?: number | null;
	salary_max?: number | null;
	salary_period?: string | null;
	responsibilities?: string | null;
	requirements?: string | null;
	nice_to_have?: string | null;
	benefits?: string | null;
};
export type PublicCareers = {
	org_id: string;
	org_name: string;
	org_logo_url?: string | null;
	jobs: PublicCareerRole[];
};
export type PublicCareerJob = PublicCareerRole & {
	org_id: string;
	org_name: string;
	org_logo_url?: string | null;
};
export type Organization = {
	id?: string;
	legal_name: string;
	gstin?: string | null;
	cin?: string | null;
	trade_name?: string | null;
	state_code?: string | null;
	timezone?: string | null;
	address?: { line1?: string; line2?: string; city?: string; state?: string; pincode?: string };
	bank_upi?: { upi?: string; whatsapp?: string; bank_account?: string; ifsc?: string };
	logo_url?: string | null;
	contact_email?: string | null;
	contact_phone?: string | null;
	signatory_name?: string | null;
	signatory_title?: string | null;
	payment_integrations?: PaymentIntegrations;
};
export type OrgUser = {
	id: string;
	email: string;
	name: string;
	role: string;
	status: string;
};
export type AiBrief = { summary: string; actions: Array<{ title: string; href: string }> };

export type InvoiceSeries = {
	id: string;
	document_type: string;
	prefix: string;
	next_seq: number;
	pad_width: number;
	fy_aware: boolean;
	is_default?: boolean;
	next_number?: string | null;
};

export type TimesheetInvoicePayload = {
	project_id: string;
	entry_ids?: string[];
	work_date_from?: string;
	work_date_to?: string;
	hourly_rate?: number;
	hsn_sac?: string;
	cgst_rate?: number;
	sgst_rate?: number;
	igst_rate?: number;
	issue_date?: string;
	due_date?: string;
	place_of_supply?: string;
	notes?: string;
};

export type TimesheetInvoiceSuggest = {
	project_id: string;
	client_id?: string | null;
	client_name?: string | null;
	hours: number;
	rate: number;
	taxable_value: number;
	lines: Array<{
		description: string;
		hsn_sac?: string;
		quantity: number;
		rate: number;
		taxable_value: number;
	}>;
	entry_ids: string[];
};

export type Reminder = {
	id: string;
	entity: string;
	entity_id: string;
	channel: string;
	due_at: string;
	status: string;
	message?: string | null;
	sent_at?: string | null;
	title?: string | null;
	whatsapp_url?: string | null;
};

export type ReminderScan = { reminders: Reminder[]; created: number };

export type ConsentRecord = {
	id: string;
	subject_type: string;
	subject_id: string;
	purpose: string;
	granted: boolean;
	channel?: string | null;
	created_at: string;
};

export type PrivacyExportResult = {
	request_id: string;
	subject_type: string;
	data: Record<string, unknown>;
};

export type AiSummarize = { summary: string; highlights: string[] };

export type ProjectRisk = {
	project_id: string;
	risk_level: string;
	summary: string;
	signals: string[];
};

export type Subscription = {
	plan: string;
	status: string;
	seats: number;
	amount_inr: number;
	gst_rate: number;
	gst_amount: number;
	total_inr: number;
	billing_email?: string | null;
	billing_interval?: string;
	current_period_end?: string | null;
	checkout_url?: string | null;
	plans?: Array<{
		id: string;
		label: string;
		amount_inr: number;
		amount_annual_inr?: number;
		seats: number;
	}>;
};

export type HireCandidateResult = { candidate: Candidate; user: OrgUser };

/** Open authenticated HTML (invoice print/PDF view) in a new tab. */
export async function openCandidateResume(candidateId: string) {
	const headers = new Headers({ Accept: '*/*' });
	const token = getToken();
	if (token) headers.set('Authorization', `Bearer ${token}`);
	const res = await fetch(`${runtime.apiRoot()}/candidates/${candidateId}/resume`, {
		headers,
		credentials: 'include',
	});
	if (!res.ok) throw new ApiError(res.status, `Resume ${res.status}`, null);
	const blob = await res.blob();
	const url = URL.createObjectURL(blob);
	window.open(url, '_blank', 'noopener,noreferrer');
}

export async function openAuthenticatedDocument(path: string) {
	const headers = new Headers({ Accept: 'text/html' });
	const token = getToken();
	if (token) headers.set('Authorization', `Bearer ${token}`);
	const res = await fetch(`${runtime.apiRoot()}${path}`, { headers, credentials: 'include' });
	if (!res.ok) throw new ApiError(res.status, `Document ${res.status}`, null);
	const blob = await res.blob();
	const url = URL.createObjectURL(blob);
	window.open(url, '_blank', 'noopener,noreferrer');
}

/** Download a JSON file built in the browser. */
export function downloadJsonFile(filename: string, data: unknown) {
	const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
	const url = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	URL.revokeObjectURL(url);
}

/** Download authenticated CSV export. */
export async function downloadAuthenticatedCsv(path: string, filename: string) {
	const headers = new Headers({ Accept: 'text/csv' });
	const token = getToken();
	if (token) headers.set('Authorization', `Bearer ${token}`);
	const res = await fetch(`${runtime.apiRoot()}${path}`, { headers, credentials: 'include' });
	if (!res.ok) throw new ApiError(res.status, `Export ${res.status}`, null);
	const blob = await res.blob();
	const url = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	URL.revokeObjectURL(url);
}
