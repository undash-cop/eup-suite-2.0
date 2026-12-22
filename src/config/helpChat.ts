export type HelpLink = { title: string; href: string };

export type HelpChatReply = {
	reply: string;
	source: 'model' | 'guide';
	links: HelpLink[];
	resolved: boolean;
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
		keys: ['gstr', 'e-invoice pack', 'einvoice pack', 'ca pack'],
		reply: 'On GST Invoices, choose the month and download the e-invoice pack or the GSTR pack. To generate an IRN, save the NIC API username and password in Settings, Connect, then open the invoice and choose Generate IRN. GSTR-1 filing stays with the CA.',
		links: [
			{ title: 'Open invoices', href: '/app/invoices' },
			{ title: 'GST notes', href: '/gst' },
		],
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
	if (match) return { reply: match.reply, source: 'guide', links: match.links, resolved: true };
	return {
		reply: 'I am Mira. I could not answer that from the product guide. You can email this chat export to support.',
		source: 'guide',
		links: [
			{ title: 'Knowledge base', href: '/knowledge' },
			{ title: 'FAQ', href: '/faq' },
		],
		resolved: false,
	};
}

export function chatExportText(
	messages: { role: 'user' | 'assistant'; content: string }[],
	details: { page: string; signedIn: boolean; email?: string },
) {
	return [
		'EUP Suite chat export',
		`Page: ${details.page}`,
		`Signed in: ${details.signedIn ? 'yes' : 'no'}`,
		details.email ? `Account: ${details.email}` : '',
		'',
		...messages.map((message) => `${message.role === 'user' ? 'Customer' : 'Mira'}: ${message.content}`),
	]
		.filter((line, index, lines) => line !== '' || lines[index - 1] !== '')
		.join('\n');
}

export const helpSuggestions = [
	'What does EUP cost?',
	'How do GST invoices work?',
	'How do I connect WhatsApp?',
	'How do clients pay an invoice?',
];
