import type { AdminBreadcrumbItem } from 'components/common/AdminBreadcrumb';

import { URL_CONFIG } from './menuconfig';

const ui = (path: string) => `/ui${path}`;

export const ADMIN_HOME: AdminBreadcrumbItem = { label: 'Home', to: '/ui' };

export const MODULE_BREADCRUMBS = {
	tasks: [ADMIN_HOME, { label: 'Tasks & Events' }],
	crmContacts: [ADMIN_HOME, { label: 'CRM', to: ui(URL_CONFIG.crmContacts) }, { label: 'Contacts' }],
	projects: [
		ADMIN_HOME,
		{ label: 'Project Development', to: ui(URL_CONFIG.developmentProjects) },
		{ label: 'Projects' },
	],
	scrumBoard: [
		ADMIN_HOME,
		{ label: 'Project Development', to: ui(URL_CONFIG.developmentProjects) },
		{ label: 'Scrum Board' },
	],
	forms: [
		ADMIN_HOME,
		{ label: 'Web Hosting', to: ui(URL_CONFIG.webHostingForms) },
		{ label: 'Forms & Responses' },
	],
	adminOrganization: [
		ADMIN_HOME,
		{ label: 'Administration', to: ui(URL_CONFIG.adminOrganization) },
		{ label: 'Organization Profile' },
	],
	adminTeams: [
		ADMIN_HOME,
		{ label: 'Administration', to: ui(URL_CONFIG.adminOrganization) },
		{ label: 'Teams & Users' },
	],
	adminFields: [
		ADMIN_HOME,
		{ label: 'Administration', to: ui(URL_CONFIG.adminOrganization) },
		{ label: 'Manage Fields' },
	],
	settings: [ADMIN_HOME, { label: 'Settings' }],
	profile: [ADMIN_HOME, { label: 'Profile' }],
};

export const contactDetailBreadcrumb = (name: string): AdminBreadcrumbItem[] => [
	ADMIN_HOME,
	{ label: 'Contacts', to: ui(URL_CONFIG.crmContacts) },
	{ label: name },
];
