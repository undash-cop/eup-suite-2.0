export const SITE_ORIGIN = 'https://eup.undash-cop.com';

export type SeoEntry = {
	title: string;
	description: string;
	index?: boolean;
};

const fallback: SeoEntry = {
	title: 'EUP Suite 3.0 — company OS for Indian Pvt Ltd teams',
	description:
		'Run tasks, projects, CRM, GST invoices, and hiring for a 2–3 person Indian Private Limited company, with AI follow-ups.',
};

export const seoByPath: Record<string, SeoEntry> = {
	'/': {
		title: 'EUP Suite — GST company OS for Indian Pvt Ltd startups',
		description:
			'EUP Suite helps 2–3 person Indian Private Limited teams run tasks, leads, GST invoices, and hiring in one workspace.',
	},
	'/features': {
		title: 'Product features — EUP Suite',
		description: 'Work, grow, money, and hiring modules for a micro Indian Pvt Ltd, with GST invoices and AI assists.',
	},
	'/solutions': {
		title: 'Solutions for micro Pvt Ltd teams — EUP Suite',
		description: 'See how a founder-run Indian company uses EUP Suite from the first lead to the GST invoice.',
	},
	'/customers': {
		title: 'Customers — EUP Suite',
		description: 'How small Indian Private Limited teams use EUP Suite for daily company work.',
	},
	'/compare': {
		title: 'Compare EUP Suite with spreadsheets and point tools',
		description: 'Compare EUP Suite with a stack of task, CRM, and GST tools for a 2–3 person Indian company.',
	},
	'/demo': {
		title: 'Interactive demo — EUP Suite',
		description: 'Walk the EUP Suite workspace: tasks, leads, GST invoices, and hiring.',
	},
	'/start': {
		title: 'Get started — EUP Suite',
		description: 'Set the company GSTIN, add the first lead, and issue the first GST invoice in EUP Suite.',
	},
	'/ai': {
		title: 'AI layer — EUP Suite',
		description: 'Daily briefs and WhatsApp follow-up drafts for Indian Pvt Ltd founders.',
	},
	'/whatsapp': {
		title: 'WhatsApp follow-ups — EUP Suite',
		description: 'Send lead, invoice, and hiring follow-ups on WhatsApp from EUP Suite.',
	},
	'/integrations': {
		title: 'Integrations — EUP Suite',
		description: 'Payment links, WhatsApp, and calendar feeds for an Indian Pvt Ltd workspace.',
	},
	'/pricing': {
		title: 'Pricing — EUP Suite',
		description: 'Solo, Team, Studio, and Custom plans in INR for Indian Private Limited teams.',
	},
	'/gst': {
		title: 'GST invoices and GSTR handoff — EUP Suite',
		description: 'GST tax invoices, credit notes, purchase bills, GSTR-1 JSON, and a GSTR-3B summary for the CA.',
	},
	'/security': {
		title: 'Security — EUP Suite',
		description: 'How EUP Suite protects company books, sign-in, and tenant data.',
	},
	'/faq': {
		title: 'FAQ — EUP Suite',
		description: 'Answers about GST invoices, seats, WhatsApp, and getting started with EUP Suite.',
	},
	'/knowledge': {
		title: 'Knowledge base — EUP Suite',
		description: 'Short videos for signup, tasks, leads, GST invoices, and company settings.',
	},
	'/changelog': {
		title: 'Changelog — EUP Suite',
		description: 'Recent EUP Suite product changes.',
	},
	'/about': {
		title: 'About Undash-cop and EUP Suite',
		description: 'EUP Suite is built by Undash-cop for Indian Private Limited micro teams.',
	},
	'/contact': {
		title: 'Contact — EUP Suite',
		description: 'Contact Undash-cop about EUP Suite for an Indian Pvt Ltd team.',
	},
	'/privacy': {
		title: 'Privacy — EUP Suite',
		description: 'Privacy practices for EUP Suite.',
	},
	'/terms': {
		title: 'Terms — EUP Suite',
		description: 'Terms of use for EUP Suite.',
	},
};

export function seoForPath(pathname: string): SeoEntry {
	if (pathname === '/app' || pathname.startsWith('/app/')) {
		return {
			title: 'Workspace — EUP Suite',
			description: 'Signed-in EUP Suite workspace.',
			index: false,
		};
	}
	return seoByPath[pathname] ?? fallback;
}
