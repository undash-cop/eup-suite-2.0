import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type IconName =
	| 'home'
	| 'tasks'
	| 'projects'
	| 'timesheets'
	| 'leads'
	| 'deals'
	| 'forms'
	| 'blog'
	| 'schedule'
	| 'marketing'
	| 'clients'
	| 'estimates'
	| 'invoices'
	| 'ats'
	| 'onboarding'
	| 'settings'
	| 'work'
	| 'grow'
	| 'money'
	| 'people'
	| 'ai'
	| 'india';

const paths: Record<IconName, ReactNode> = {
	home: <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />,
	tasks: (
		<>
			<path d="M9 6h11M9 12h11M9 18h11" />
			<path d="m4 6 1.2 1.2L7.5 5M4 12l1.2 1.2L7.5 11M4 18l1.2 1.2L7.5 17" />
		</>
	),
	projects: (
		<>
			<path d="M4 7h16v12H4z" />
			<path d="M8 7V5h8v2" />
		</>
	),
	timesheets: (
		<>
			<circle cx="12" cy="12" r="8" />
			<path d="M12 8v4.5l3 1.5" />
		</>
	),
	leads: (
		<>
			<circle cx="9" cy="9" r="3" />
			<path d="M4 19c.6-3 2.6-4.5 5-4.5S13.4 16 14 19" />
			<path d="M16 8h4M18 6v4" />
		</>
	),
	deals: (
		<>
			<path d="M4 16V8l8-4 8 4v8l-8 4-8-4Z" />
			<path d="M12 12v8M4 8l8 4 8-4" />
		</>
	),
	forms: (
		<>
			<path d="M7 4h10v16H7z" />
			<path d="M10 8h4M10 12h4M10 16h2" />
		</>
	),
	blog: (
		<>
			<path d="M5 5h14v14H5z" />
			<path d="M8 9h8M8 12h8M8 15h5" />
		</>
	),
	schedule: (
		<>
			<path d="M5 6h14v14H5z" />
			<path d="M5 10h14M9 4v4M15 4v4" />
		</>
	),
	marketing: (
		<>
			<path d="M4 10v4h3l6 4V6L7 10H4Z" />
			<path d="M16 9.5a3.5 3.5 0 0 1 0 5" />
		</>
	),
	clients: (
		<>
			<circle cx="12" cy="8" r="3" />
			<path d="M5 19c.8-3.2 3.2-5 7-5s6.2 1.8 7 5" />
		</>
	),
	estimates: (
		<>
			<path d="M7 3h7l5 5v13H7z" />
			<path d="M14 3v5h5M10 13h6M10 16h4" />
		</>
	),
	invoices: (
		<>
			<path d="M6 3h12v18l-2-1.2L14 21l-2-1.2L10 21l-2-1.2L6 21V3Z" />
			<path d="M9 8h6M9 12h6M9 16h3" />
		</>
	),
	ats: (
		<>
			<circle cx="9" cy="8" r="2.5" />
			<circle cx="16" cy="9" r="2" />
			<path d="M4 18c.5-2.6 2.4-4 5-4s4.4 1.4 5 4" />
			<path d="M14.5 14.2c1.6.3 2.8 1.4 3.3 3.3" />
		</>
	),
	onboarding: (
		<>
			<path d="M12 3v4M12 17v4M4.9 6.5l2.8 2.8M16.3 14.7l2.8 2.8M3 12h4M17 12h4M4.9 17.5l2.8-2.8M16.3 9.3l2.8-2.8" />
		</>
	),
	settings: (
		<>
			<circle cx="12" cy="12" r="3" />
			<path d="M12 3.5v2.2M12 18.3v2.2M4.8 7.2l1.9 1.1M17.3 15.7l1.9 1.1M4.8 16.8l1.9-1.1M17.3 8.3l1.9-1.1" />
		</>
	),
	work: (
		<>
			<path d="M4 8h16v11H4z" />
			<path d="M9 8V6h6v2" />
		</>
	),
	grow: (
		<>
			<path d="M5 16c4-1 6-4 7-9 4 3 6 6 7 9" />
			<path d="M12 7v13" />
		</>
	),
	money: (
		<>
			<rect x="3" y="6" width="18" height="12" rx="2" />
			<circle cx="12" cy="12" r="2.4" />
		</>
	),
	people: (
		<>
			<circle cx="12" cy="8" r="3" />
			<path d="M5 19c.8-3.2 3.2-5 7-5s6.2 1.8 7 5" />
		</>
	),
	ai: (
		<>
			<path d="M12 3v3M12 18v3M4.5 12H7.5M16.5 12H19.5" />
			<circle cx="12" cy="12" r="4" />
		</>
	),
	india: (
		<>
			<path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
			<circle cx="12" cy="11" r="2" />
		</>
	),
};

export const navIconByPath: Record<string, IconName> = {
	'/app': 'home',
	'/app/tasks': 'tasks',
	'/app/projects': 'projects',
	'/app/timesheets': 'timesheets',
	'/app/leads': 'leads',
	'/app/deals': 'deals',
	'/app/forms': 'forms',
	'/app/blog': 'blog',
	'/app/schedule': 'schedule',
	'/app/marketing': 'marketing',
	'/app/clients': 'clients',
	'/app/estimates': 'estimates',
	'/app/invoices': 'invoices',
	'/app/ats': 'ats',
	'/app/onboarding': 'onboarding',
	'/app/settings': 'settings',
};

export function AppIcon({ name, className }: { name: IconName; className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
			className={cn('h-4 w-4 shrink-0', className)}
		>
			{paths[name]}
		</svg>
	);
}
