export type HelpLink = { title: string; href: string };

export type HelpChatReply = {
	reply: string;
	source: 'model' | 'guide';
	links: HelpLink[];
};

const answers: { keys: string[]; reply: string; links: HelpLink[] }[] = [
	{
		keys: ['price', 'pricing', 'cost', 'plan', 'solo', 'studio', 'seat', 'annual', 'trial'],
		reply: 'Solo is ₹49 a month for 1 seat, Team is ₹99 for 3 seats, and Studio is ₹249 for 10 seats, plus 18% GST. Annual prices are ₹490, ₹990, and ₹2,490. Custom seats and price are set in Settings, Billing. Every plan includes the full product, with a 14-day trial.',
		links: [{ title: 'See pricing', href: '/pricing' }],
	},
	{
		keys: ['upi', 'razorpay', 'payment', 'collect', 'payu', 'phonepe', 'pay an invoice', 'clients pay'],
		reply: 'Client payments go to the company. Save the company UPI ID or gateway keys in Settings, Payments, then create a pay link on the GST invoice. EUP subscription payment is separate, in Settings, Billing.',
		links: [{ title: 'Open settings', href: '/app/settings' }],
	},
	{
		keys: ['gst', 'invoice', 'gstin', 'cgst', 'igst', 'hsn'],
		reply: 'Add the company GSTIN and state in Settings or onboarding. GST invoices then split CGST and SGST for the same state, or IGST for another state. Open Invoices to check tax, amount due, and payment status.',
		links: [
			{ title: 'Open invoices', href: '/app/invoices' },
			{ title: 'GST notes', href: '/gst' },
		],
	},
	{
		keys: ['whatsapp', 'phone number id', 'system user', 'cloud api'],
		reply: 'Create a Meta app with WhatsApp, copy the Phone number ID, and create a system user token. Save both in Settings, Connect. A text can be sent only within 24 hours after the customer last messaged the business number.',
		links: [{ title: 'WhatsApp setup', href: '/whatsapp#setup' }],
	},
	{
		keys: ['sign up', 'signup', 'onboarding', 'get started', 'login', 'sign in'],
		reply: 'Use Get started on the site and sign in. Onboarding asks for the legal name, GSTIN, state code, and UPI, then the first lead. The knowledge base walks through signup and each module.',
		links: [
			{ title: 'Start', href: '/start' },
			{ title: 'Knowledge base', href: '/knowledge' },
		],
	},
	{
		keys: ['lead', 'form', 'deal', 'crm'],
		reply: 'A published form creates a lead. Open Leads to read the timeline and draft a WhatsApp follow-up. Deals move through qualified, proposal, negotiation, won, and lost.',
		links: [{ title: 'Knowledge base', href: '/knowledge' }],
	},
	{
		keys: ['hire', 'candidate', 'ats', 'job'],
		reply: 'ATS tracks a candidate from applied through screening, interview, offer, and hired. Hiring a candidate uses a seat on the current plan.',
		links: [{ title: 'Open hiring', href: '/app/ats' }],
	},
	{
		keys: ['privacy', 'dpdp', 'export', 'delete'],
		reply: 'Settings, Privacy has the consent, export, and delete paths. The public Privacy and Security pages explain the overview.',
		links: [{ title: 'Privacy', href: '/privacy' }],
	},
];

export function localHelpAnswer(question: string): HelpChatReply {
	const text = question.toLowerCase();
	const match = answers.find((item) => item.keys.some((key) => text.includes(key)));
	if (match) return { reply: match.reply, source: 'guide', links: match.links };
	return {
		reply: 'I am Mira. I can help with signup, GST invoices, pricing, WhatsApp setup, payments, and where each module lives. Ask one of those, or open the knowledge base and FAQ.',
		source: 'guide',
		links: [
			{ title: 'Knowledge base', href: '/knowledge' },
			{ title: 'FAQ', href: '/faq' },
		],
	};
}

export const helpSuggestions = [
	'What does EUP cost?',
	'How do GST invoices work?',
	'How do I connect WhatsApp?',
	'How do clients pay an invoice?',
];
