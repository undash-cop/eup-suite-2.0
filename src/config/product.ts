export const product = {
	name: 'EUP Suite 3.0',
	shortName: 'EUP Suite',
	version: '3.0',
	tagline: '2027 ready AI platform',
	hero:
		'Run tasks, projects with timesheets, CRM lite, GST invoicing, and hiring — with AI that cuts founder busywork.',
	builderName: 'Undash-cop',
	builderUrl: 'https://undash-cop.com',
	salesEmail: 'info@undash-cop.com',
	logo: {
		light: '/svg/logo-wordmark.svg',
		dark: '/svg/logo-wordmark-light.svg',
		mark: '/svg/logo-mark.png',
		legacyLight: '/svg/logo-light.png',
		legacyDark: '/svg/logo.png',
	},
};

export type NavItem = {
	label: string;
	to: string;
	group?: string;
};

export type NavItemExtra = NavItem & {
	/** Hide from primary nav once org has GSTIN */
	hideWhenGstin?: boolean;
	/** Render with quieter styling (secondary) */
	secondary?: boolean;
};

/** Locked 2027 navigation — see PRODUCT_SCOPE.md */
export const appNav: NavItemExtra[] = [
	{ label: 'Home', to: '/app' },
	{ label: 'Tasks', to: '/app/tasks', group: 'Work' },
	{ label: 'Projects', to: '/app/projects', group: 'Work' },
	{ label: 'Timesheets', to: '/app/timesheets', group: 'Work' },
	{ label: 'Leads', to: '/app/leads', group: 'Grow' },
	{ label: 'Deals', to: '/app/deals', group: 'Grow' },
	{ label: 'Forms', to: '/app/forms', group: 'Grow' },
	{ label: 'Blog', to: '/app/blog', group: 'Grow' },
	{ label: 'Schedule', to: '/app/schedule', group: 'Grow' },
	{ label: 'Marketing', to: '/app/marketing', group: 'Grow' },
	{ label: 'Clients', to: '/app/clients', group: 'Money' },
	{ label: 'Estimates', to: '/app/estimates', group: 'Money' },
	{ label: 'GST Invoices', to: '/app/invoices', group: 'Money' },
	{ label: 'ATS', to: '/app/ats', group: 'People' },
	{ label: 'Onboarding', to: '/app/onboarding', hideWhenGstin: true, secondary: true },
	{ label: 'Settings', to: '/app/settings' },
];

export const marketingFeatures = [
	{
		key: 'work',
		title: 'Work',
		body: 'Tasks, project boards, and timesheets that feed billing.',
	},
	{
		key: 'grow',
		title: 'Grow',
		body: 'Forms → leads, Calendly-lite schedule links, light CRM, and marketing lists.',
	},
	{
		key: 'money',
		title: 'Money',
		body: 'Clients and GST invoices with HSN/SAC and tax breakup.',
	},
	{
		key: 'people',
		title: 'People',
		body: 'Lean ATS from applied to hired — built for 2–3 person teams.',
	},
	{
		key: 'ai',
		title: 'AI layer',
		body: 'Daily brief and WhatsApp follow-ups via OpenRouter free models — unpaid nudges included.',
	},
	{
		key: 'india',
		title: 'India-ready',
		body: 'GSTIN company profile, INR defaults, WhatsApp-friendly workflows.',
	},
];
