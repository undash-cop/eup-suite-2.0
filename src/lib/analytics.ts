const OPT_OUT_KEY = 'eup-analytics-opt-out';
const LOGIN_KEY = 'eup-analytics-login';

type AnalyticsParams = Record<string, string | number | boolean>;

declare global {
	interface Window {
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
		GA_MEASUREMENT_ID?: string;
		GTM_CONTAINER_ID?: string;
	}
}

let started = false;
let lastPage = '';
let tagManagerSentFirstPage = false;

export function measurementId(): string {
	const id = (window.GA_MEASUREMENT_ID || '').trim();
	return /^G-[A-Z0-9]+$/.test(id) ? id : '';
}

export function containerId(): string {
	const id = (window.GTM_CONTAINER_ID || '').trim();
	return /^GTM-[A-Z0-9]+$/.test(id) ? id : '';
}

export function analyticsAllowed(): boolean {
	if (!measurementId() && !containerId()) return false;
	try {
		return window.localStorage.getItem(OPT_OUT_KEY) !== '1';
	} catch {
		return true;
	}
}

export function setAnalyticsOptOut(optOut: boolean) {
	try {
		if (optOut) window.localStorage.setItem(OPT_OUT_KEY, '1');
		else window.localStorage.removeItem(OPT_OUT_KEY);
	} catch {
		/* private mode still follows the in-memory choice for this visit */
	}
	if (optOut) {
		window.gtag?.('consent', 'update', {
			analytics_storage: 'denied',
			ad_storage: 'denied',
			ad_user_data: 'denied',
			ad_personalization: 'denied',
		});
		return;
	}
	started = false;
	lastPage = '';
	tagManagerSentFirstPage = false;
	startAnalytics();
}

function gtag(...args: unknown[]) {
	window.dataLayer = window.dataLayer || [];
	window.gtag =
		window.gtag ||
		function gtagShim() {
			// gtag requires the Arguments object, not a rest array.
			// eslint-disable-next-line prefer-rest-params
			window.dataLayer?.push(arguments);
		};
	window.gtag(...args);
}

function loadTagManager(id: string) {
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
	if (!document.querySelector(`script[data-eup-gtm="${id}"]`)) {
		const script = document.createElement('script');
		script.async = true;
		script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
		script.dataset.eupGtm = id;
		document.head.appendChild(script);
	}
	if (document.body && !document.querySelector(`iframe[data-eup-gtm="${id}"]`)) {
		const frame = document.createElement('iframe');
		frame.src = `https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(id)}`;
		frame.height = '0';
		frame.width = '0';
		frame.title = 'Google Tag Manager';
		frame.style.display = 'none';
		frame.style.visibility = 'hidden';
		frame.dataset.eupGtm = id;
		document.body.appendChild(frame);
	}
}

export function startAnalytics() {
	const id = measurementId();
	const gtm = containerId();
	if ((!id && !gtm) || started || !analyticsAllowed()) return;
	started = true;
	window.dataLayer = window.dataLayer || [];
	gtag('js', new Date());
	gtag('consent', 'default', {
		analytics_storage: 'granted',
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied',
	});
	if (id) {
		gtag('config', id, {
			send_page_view: false,
			anonymize_ip: true,
			allow_google_signals: false,
			allow_ad_personalization_signals: false,
		});
		if (!document.querySelector(`script[data-eup-ga="${id}"]`)) {
			const script = document.createElement('script');
			script.async = true;
			script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
			script.dataset.eupGa = id;
			document.head.appendChild(script);
		}
	}
	if (gtm) loadTagManager(gtm);
}

export function contentGroup(pathname: string): 'marketing' | 'workspace' | 'public' {
	if (
		pathname === '/f' ||
		pathname.startsWith('/f/') ||
		pathname === '/b' ||
		pathname.startsWith('/b/') ||
		pathname === '/blog' ||
		pathname.startsWith('/blog/') ||
		pathname === '/careers' ||
		pathname.startsWith('/careers/')
	) {
		return 'public';
	}
	if (pathname === '/app' || pathname.startsWith('/app/')) return 'workspace';
	return 'marketing';
}

export function analyticsPath(pathname: string): string {
	const parts = (pathname || '/').split('/').filter(Boolean);
	if (parts[0] === 'f' && parts[1]) return '/f/:form';
	if (parts[0] === 'b' && parts[1]) return '/b/:page';
	if (parts[0] === 'blog' && parts[1] && parts[2]) return '/blog/:org/:post';
	if (parts[0] === 'blog' && parts[1]) return '/blog/:org';
	if (parts[0] === 'careers' && parts[1] && parts[2]) return '/careers/:org/:job';
	if (parts[0] === 'careers' && parts[1]) return '/careers/:org';
	if (parts[0] === 'app' && parts[1] === 'projects' && parts[2] && parts[3] === 'board') {
		return '/app/projects/:project/board';
	}
	return pathname || '/';
}

export function trackPageView(pathname: string) {
	const group = contentGroup(pathname);
	if (!analyticsAllowed()) return;
	startAnalytics();
	if (!started) return;
	const page = analyticsPath(pathname);
	if (page === lastPage) return;
	lastPage = page;
	const params = {
		page_title: document.title,
		page_location: `${window.location.origin}${page}`,
		page_path: page,
		content_group: group,
	};
	// The published Tag Manager container already sends the first page view.
	if (containerId() && !tagManagerSentFirstPage) {
		tagManagerSentFirstPage = true;
		return;
	}
	gtag('event', 'page_view', params);
}

export function trackEvent(name: string, params: AnalyticsParams = {}) {
	if (!analyticsAllowed()) return;
	startAnalytics();
	if (!started) return;
	gtag('event', name, params);
	window.dataLayer?.push({ event: name, ...params });
}

export function trackLogin() {
	try {
		if (window.sessionStorage.getItem(LOGIN_KEY) === '1') return;
		window.sessionStorage.setItem(LOGIN_KEY, '1');
	} catch {
		/* still record the login for this page load */
	}
	trackEvent('login', { method: 'keycloak' });
}

const MUTATIONS: Array<{ method: string; pattern: RegExp; event: string; params?: AnalyticsParams }> = [
	{ method: 'POST', pattern: /^\/tasks$/, event: 'task_created' },
	{ method: 'POST', pattern: /^\/projects$/, event: 'project_created' },
	{ method: 'POST', pattern: /^\/timesheets$/, event: 'timesheet_created' },
	{ method: 'POST', pattern: /^\/leads$/, event: 'generate_lead', params: { lead_source: 'workspace' } },
	{ method: 'POST', pattern: /^\/imports\/leads$/, event: 'leads_imported' },
	{ method: 'POST', pattern: /^\/deals$/, event: 'deal_created' },
	{ method: 'POST', pattern: /^\/forms$/, event: 'form_created' },
	{ method: 'POST', pattern: /^\/public\/forms\/[^/]+\/submit$/, event: 'generate_lead', params: { lead_source: 'public_form' } },
	{ method: 'POST', pattern: /^\/public\/booking-pages\/[^/]+\/book$/, event: 'booking_created' },
	{ method: 'POST', pattern: /^\/public\/careers\/[^/]+\/jobs\/[^/]+\/apply$/, event: 'career_applied' },
	{ method: 'POST', pattern: /^\/clients$/, event: 'client_created' },
	{ method: 'POST', pattern: /^\/estimates$/, event: 'estimate_created' },
	{ method: 'POST', pattern: /^\/estimates\/[^/]+\/convert$/, event: 'estimate_converted' },
	{ method: 'POST', pattern: /^\/invoices$/, event: 'invoice_created' },
	{ method: 'POST', pattern: /^\/timesheets\/invoice$/, event: 'invoice_created', params: { invoice_source: 'timesheets' } },
	{ method: 'POST', pattern: /^\/invoices\/[^/]+\/payments$/, event: 'payment_recorded' },
	{ method: 'POST', pattern: /^\/invoices\/[^/]+\/credit-notes$/, event: 'credit_note_issued' },
	{ method: 'POST', pattern: /^\/invoices\/[^/]+\/debit-notes$/, event: 'debit_note_issued' },
	{ method: 'POST', pattern: /^\/invoices\/[^/]+\/payment-link$/, event: 'payment_link_created' },
	{ method: 'POST', pattern: /^\/invoices\/[^/]+\/irn$/, event: 'irn_recorded' },
	{ method: 'POST', pattern: /^\/invoices\/[^/]+\/einvoice\/generate$/, event: 'irn_generated' },
	{ method: 'POST', pattern: /^\/purchases$/, event: 'purchase_created' },
	{ method: 'PATCH', pattern: /^\/purchases\/[^/]+$/, event: 'purchase_updated' },
	{ method: 'POST', pattern: /^\/billing\/checkout$/, event: 'begin_checkout' },
	{ method: 'PATCH', pattern: /^\/organization$/, event: 'company_profile_saved' },
	{ method: 'POST', pattern: /^\/blog-posts$/, event: 'blog_post_created' },
	{ method: 'POST', pattern: /^\/booking-pages$/, event: 'booking_page_created' },
];

export function eventForApi(path: string, method: string): { event: string; params: AnalyticsParams } | null {
	const verb = method.toUpperCase();
	const clean = path.split('?')[0] || path;
	for (const rule of MUTATIONS) {
		if (rule.method === verb && rule.pattern.test(clean)) {
			return { event: rule.event, params: rule.params ?? {} };
		}
	}
	return null;
}

export function trackApiSuccess(path: string, method: string) {
	const match = eventForApi(path, method);
	if (!match) return;
	trackEvent(match.event, match.params);
}

export function ctaName(href: string): string | null {
	let url: URL;
	try {
		url = new URL(href, window.location.origin);
	} catch {
		return null;
	}
	if (url.origin !== window.location.origin) return null;
	if (url.pathname === '/app' || url.pathname.startsWith('/app/')) return 'open_app';
	if (url.pathname === '/pricing') return 'pricing';
	if (url.pathname === '/start') return 'start';
	if (url.pathname === '/demo') return 'demo';
	if (url.pathname === '/contact') return 'contact';
	return null;
}
