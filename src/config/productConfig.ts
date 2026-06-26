import { DEFAULT_APP_URL } from 'utils/constants';

export interface ProductFeature {
	key: string;
	title: string;
	description: string;
	icon: string;
}

export interface PricingTier {
	key: string;
	name: string;
	description: string;
	features: string[];
	highlighted?: boolean;
}

export interface FooterLinkGroup {
	title: string;
	links: { label: string; href: string; external?: boolean }[];
}

const productConfig = {
	productName: 'EUP Suite',
	tagline: 'Enterprise operations for growing teams',
	heroDescription:
		'Run tasks, CRM, projects, forms, and administration from one secure workspace — without switching between a dozen tools.',
	builderName: 'Undash-cop',
	builderUrl: 'https://undash-cop.com',
	appUrl: DEFAULT_APP_URL,
	salesEmail: 'info@undash-cop.com',
	salesSubject: 'EUP Suite inquiry',
	demoUrl: `${DEFAULT_APP_URL}/ui`,

	footerLinks: [
		{
			title: 'Product',
			links: [
				{ label: 'Features', href: '/features' },
				{ label: 'Pricing', href: '/pricing' },
				{ label: 'Admin login', href: '/ui' },
			],
		},
		{
			title: 'Contact',
			links: [
				{ label: 'Contact sales', href: '/pricing' },
				{ label: 'Book a demo', href: '/ui' },
			],
		},
		{
			title: 'Company',
			links: [{ label: 'Undash-cop', href: 'https://undash-cop.com', external: true }],
		},
	] as FooterLinkGroup[],

	features: [
		{
			key: 'tasks',
			title: 'Tasks & Events',
			description: 'Calendar-based task management with scheduling, tags, and activity tracking.',
			icon: 'schedule',
		},
		{
			key: 'crm',
			title: 'CRM Contacts',
			description: 'Manage contacts with detail views, activity history, and relationship context.',
			icon: 'team',
		},
		{
			key: 'projects',
			title: 'Project Development',
			description: 'Plan projects and run delivery on Kanban scrum boards with team assignments.',
			icon: 'project',
		},
		{
			key: 'forms',
			title: 'Forms & Responses',
			description: 'Publish forms and review submissions in one place.',
			icon: 'form',
		},
		{
			key: 'admin',
			title: 'Administration',
			description: 'Organization setup, teams and users, and customizable entity fields.',
			icon: 'setting',
		},
		{
			key: 'settings',
			title: 'Settings & Security',
			description: 'Account management and secure session control with enterprise-grade authentication.',
			icon: 'safety',
		},
	] as ProductFeature[],

	pricingTiers: [
		{
			key: 'starter',
			name: 'Starter',
			description: 'For small teams getting started with unified operations.',
			features: [
				'Tasks & Events',
				'CRM Contacts',
				'Up to 10 users',
				'Email support',
			],
		},
		{
			key: 'business',
			name: 'Business',
			description: 'For growing teams that need projects, forms, and admin controls.',
			features: [
				'Everything in Starter',
				'Projects & Scrum Boards',
				'Forms & Responses',
				'Teams, users & custom fields',
				'Priority support',
			],
			highlighted: true,
		},
		{
			key: 'enterprise',
			name: 'Enterprise',
			description: 'For organizations with advanced security and rollout requirements.',
			features: [
				'Everything in Business',
				'Custom onboarding',
				'Dedicated support',
				'Security & compliance review',
				'Custom integrations (scoped)',
			],
		},
	] as PricingTier[],
};

export const getSalesMailto = (tierName?: string): string => {
	const subject = tierName ? `${productConfig.salesSubject} — ${tierName}` : productConfig.salesSubject;
	return `mailto:${productConfig.salesEmail}?subject=${encodeURIComponent(subject)}`;
};

export default productConfig;
