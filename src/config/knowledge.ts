export type KnowledgeVideo = {
	id: string;
	group: string;
	title: string;
	summary: string;
	file: string;
	/** Paste the YouTube embed URL here after upload, for example https://www.youtube.com/embed/VIDEO_ID */
	youtubeUrl: string;
};

export const knowledgeVideos: KnowledgeVideo[] = [
	{
		id: 'signup',
		group: 'Start',
		title: 'Sign up and open the workspace',
		summary: 'Start from the public site, review pricing, and sign in to the company workspace.',
		file: '/knowledge/signup.mp4',
		youtubeUrl: '',
	},
	{
		id: 'home',
		group: 'Start',
		title: 'Home for the day',
		summary: 'See open tasks, leads, unpaid invoices, hours, and roles in one place.',
		file: '/knowledge/home.mp4',
		youtubeUrl: '',
	},
	{
		id: 'tasks',
		group: 'Work',
		title: 'Tasks and due dates',
		summary: 'Review the task list, due times, and the month calendar.',
		file: '/knowledge/tasks.mp4',
		youtubeUrl: '',
	},
	{
		id: 'projects',
		group: 'Work',
		title: 'Projects and the board',
		summary: 'Open a project and see cards on the delivery board.',
		file: '/knowledge/projects.mp4',
		youtubeUrl: '',
	},
	{
		id: 'timesheets',
		group: 'Work',
		title: 'Timesheets',
		summary: 'Check the India week and the hours logged against a project.',
		file: '/knowledge/timesheets.mp4',
		youtubeUrl: '',
	},
	{
		id: 'leads',
		group: 'Grow',
		title: 'Leads and follow-up',
		summary: 'Find a lead, read the timeline, and draft a WhatsApp follow-up.',
		file: '/knowledge/leads.mp4',
		youtubeUrl: '',
	},
	{
		id: 'deals',
		group: 'Grow',
		title: 'Deals pipeline',
		summary: 'Move a deal through qualified, proposal, negotiation, won, and lost.',
		file: '/knowledge/deals.mp4',
		youtubeUrl: '',
	},
	{
		id: 'forms',
		group: 'Grow',
		title: 'Forms and capture',
		summary: 'See published forms, responses, and the public form link.',
		file: '/knowledge/forms.mp4',
		youtubeUrl: '',
	},
	{
		id: 'schedule',
		group: 'Grow',
		title: 'Schedule a booking',
		summary: 'Review booking pages and the booking inbox.',
		file: '/knowledge/schedule.mp4',
		youtubeUrl: '',
	},
	{
		id: 'marketing',
		group: 'Grow',
		title: 'Marketing lists',
		summary: 'Open a list and the follow-up prompt for members.',
		file: '/knowledge/marketing.mp4',
		youtubeUrl: '',
	},
	{
		id: 'clients',
		group: 'Money',
		title: 'Clients',
		summary: 'Keep bill-to parties, GSTIN, and state ready for invoices.',
		file: '/knowledge/clients.mp4',
		youtubeUrl: '',
	},
	{
		id: 'estimates',
		group: 'Money',
		title: 'Estimates',
		summary: 'Review GST estimates before they become tax invoices.',
		file: '/knowledge/estimates.mp4',
		youtubeUrl: '',
	},
	{
		id: 'invoices',
		group: 'Money',
		title: 'GST invoices',
		summary: 'Open an invoice, check tax, amount due, and payment status.',
		file: '/knowledge/invoices.mp4',
		youtubeUrl: '',
	},
	{
		id: 'ats',
		group: 'People',
		title: 'Hiring pipeline',
		summary: 'Follow a candidate from applied through hired.',
		file: '/knowledge/ats.mp4',
		youtubeUrl: '',
	},
	{
		id: 'settings',
		group: 'Settings',
		title: 'Company, billing, and WhatsApp',
		summary: 'Check company GSTIN, billing, and the WhatsApp API token guide.',
		file: '/knowledge/settings.mp4',
		youtubeUrl: '',
	},
];
