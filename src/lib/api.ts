import { runtime } from '@/config/runtime';

export class ApiError extends Error {
	status: number;
	body: unknown;

	constructor(status: number, message: string, body: unknown) {
		super(message);
		this.status = status;
		this.body = body;
	}
}

type TokenProvider = () => string | undefined;

let getToken: TokenProvider = () => undefined;

export function setApiTokenProvider(provider: TokenProvider) {
	getToken = provider;
}

export async function apiFetch<T>(
	path: string,
	init: RequestInit = {},
): Promise<T> {
	const headers = new Headers(init.headers);
	headers.set('Accept', 'application/json');
	if (init.body && !headers.has('Content-Type')) {
		headers.set('Content-Type', 'application/json');
	}
	const token = getToken();
	if (token) {
		headers.set('Authorization', `Bearer ${token}`);
	}

	const res = await fetch(`${runtime.apiRoot()}${path}`, {
		...init,
		headers,
		credentials: 'include',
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

	if (res.status === 204) {
		return undefined as T;
	}

	const json = await res.json();
	// Fast EUP Server FormattedORJSONResponse wraps payloads as { status, data }
	if (
		json &&
		typeof json === 'object' &&
		'status' in json &&
		('data' in json || 'error' in json)
	) {
		const envelope = json as { status: string; data?: T; error?: unknown };
		if (envelope.status === 'Failed') {
			throw new ApiError(res.status, `API failed on ${path}`, envelope.error);
		}
		return envelope.data as T;
	}
	return json as T;
}

export const v2 = {
	home: () => apiFetch<HomeSummary>('/home'),
	tasks: () => apiFetch<Task[]>('/tasks'),
	projects: () => apiFetch<Project[]>('/projects'),
	timesheets: () => apiFetch<TimesheetEntry[]>('/timesheets'),
	leads: () => apiFetch<Lead[]>('/leads'),
	forms: () => apiFetch<FormDef[]>('/forms'),
	marketingLists: () => apiFetch<MarketingList[]>('/marketing/lists'),
	clients: () => apiFetch<Client[]>('/clients'),
	invoices: () => apiFetch<Invoice[]>('/invoices'),
	jobs: () => apiFetch<Job[]>('/jobs'),
	candidates: () => apiFetch<Candidate[]>('/candidates'),
	organization: () => apiFetch<Organization>('/organization'),
	aiBrief: () => apiFetch<AiBrief>('/ai/brief'),
};

export type HomeSummary = {
	open_tasks: number;
	open_leads: number;
	unpaid_invoices: number;
	hours_this_week: number;
	open_roles: number;
	ai_blurb?: string;
};

export type Task = {
	id: string;
	title: string;
	status: string;
	due_at?: string | null;
	owner_name?: string | null;
};

export type Project = {
	id: string;
	name: string;
	status: string;
	short_name?: string | null;
};

export type TimesheetEntry = {
	id: string;
	project_id: string;
	work_date: string;
	hours: number;
	billable: boolean;
	note?: string | null;
};

export type Lead = {
	id: string;
	name: string;
	email?: string | null;
	phone?: string | null;
	stage: string;
	source?: string | null;
};

export type FormDef = {
	id: string;
	title: string;
	is_published: boolean;
};

export type MarketingList = {
	id: string;
	name: string;
	member_count: number;
};

export type Client = {
	id: string;
	name: string;
	gstin?: string | null;
};

export type Invoice = {
	id: string;
	number: string;
	client_name: string;
	total: number;
	payment_status: string;
	issue_date: string;
};

export type Job = {
	id: string;
	title: string;
	status: string;
};

export type Candidate = {
	id: string;
	name: string;
	job_id: string;
	stage: string;
};

export type Organization = {
	legal_name: string;
	gstin?: string | null;
	cin?: string | null;
};

export type AiBrief = {
	summary: string;
	actions: Array<{ title: string; href: string }>;
};
