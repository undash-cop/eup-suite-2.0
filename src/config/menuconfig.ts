import { SCREEN_ROLES_CONFIG } from './rolesConfig';

export interface MenuItem {
	key: string;
	title: string;
	url?: string;
	icon: {
		type: string;
		theme?: 'filled' | 'outlined' | 'twoTone';
	};
	component?: string;
	visible?: boolean;
	role?: string | undefined;
	assignable?: boolean;
	children?: MenuItem[];
}

export const URL_CONFIG = {
	home: '/home',
	taskAndEvents: '/task_and_events',
	crm: '/crm',
	crmContacts: '/crm/contacts',
	development: '/development',
	developmentProjects: '/development/projects',
	developmentScrumBoards: '/development/scrum_boards',
	webHosting: '/web_hosting',
	webHostingForms: '/web_hosting/forms_and_responses',
	admin: '/admin',
	adminOrganization: '/admin/organization',
	adminTeamAndUsers: '/admin/teams_and_users',
	adminManageFields: '/admin/manage_fields',
	settings: '/settings',
	profile: '/profile',
};

export const MENU_CONFIG: MenuItem[] = [
	{
		title: 'Home',
		icon: { type: 'home', theme: 'outlined' },
		component: 'Home',
		key: URL_CONFIG.home,
		url: URL_CONFIG.home,
		visible: true,
		role: SCREEN_ROLES_CONFIG.home.role,
	},
	{
		title: 'Tasks & Events',
		icon: { type: 'schedule', theme: 'outlined' },
		component: 'TaskAndEvents',
		key: URL_CONFIG.taskAndEvents,
		url: URL_CONFIG.taskAndEvents,
		visible: true,
		role: SCREEN_ROLES_CONFIG.taskAndEvents.role,
	},
	{
		title: 'CRM',
		icon: { type: 'aim', theme: 'outlined' },
		component: 'CRMContacts',
		key: URL_CONFIG.crm,
		url: URL_CONFIG.crm,
		visible: true,
		role: SCREEN_ROLES_CONFIG.crm.role,
		children: [
			{
				title: 'Contacts',
				icon: { type: 'user', theme: 'outlined' },
				component: 'CRMContacts',
				key: URL_CONFIG.crmContacts,
				url: URL_CONFIG.crmContacts,
				visible: true,
				role: SCREEN_ROLES_CONFIG.crmContacts.role,
			},
		],
	},
	{
		title: 'Project Development',
		icon: { type: 'Cluster', theme: 'outlined' },
		component: 'DevelopmentProjects',
		key: URL_CONFIG.development,
		url: URL_CONFIG.development,
		visible: true,
		role: SCREEN_ROLES_CONFIG.development.role,
		children: [
			{
				title: 'Projects',
				icon: { type: 'Block', theme: 'outlined' },
				component: 'DevelopmentProjects',
				key: URL_CONFIG.developmentProjects,
				url: URL_CONFIG.developmentProjects,
				visible: true,
				role: SCREEN_ROLES_CONFIG.developmentProjects.role,
			},
			{
				title: 'Scrum Board',
				icon: { type: 'CarryOut', theme: 'outlined' },
				component: 'DevelopmentScrumBoard',
				key: URL_CONFIG.developmentScrumBoards,
				url: URL_CONFIG.developmentScrumBoards,
				visible: true,
				role: SCREEN_ROLES_CONFIG.developmentScrumBoards.role,
			},
		],
	},
	{
		title: 'Web Hosting',
		icon: { type: 'code', theme: 'outlined' },
		component: 'WebHostingForms',
		key: URL_CONFIG.webHosting,
		url: URL_CONFIG.webHosting,
		visible: true,
		role: SCREEN_ROLES_CONFIG.webHosting.role,
		children: [
			{
				title: 'Forms & Responses',
				icon: { type: 'snippets', theme: 'outlined' },
				component: 'WebHostingForms',
				key: URL_CONFIG.webHostingForms,
				url: URL_CONFIG.webHostingForms,
				visible: true,
				role: SCREEN_ROLES_CONFIG.webHostingForms.role,
			},
		],
	},
	{
		title: 'Administration',
		icon: { type: 'SafetyCertificate', theme: 'outlined' },
		component: 'AdminOrganization',
		key: URL_CONFIG.admin,
		url: URL_CONFIG.admin,
		visible: true,
		role: SCREEN_ROLES_CONFIG.admin.role,
		children: [
			{
				title: 'Organization Setup',
				icon: { type: 'bank', theme: 'outlined' },
				component: 'AdminOrganization',
				key: URL_CONFIG.adminOrganization,
				url: URL_CONFIG.adminOrganization,
				visible: true,
				role: SCREEN_ROLES_CONFIG.adminOrganization.role,
			},
			{
				title: 'Teams And Users',
				icon: { type: 'team', theme: 'outlined' },
				component: 'AdminTeamsAndUsers',
				key: URL_CONFIG.adminTeamAndUsers,
				url: URL_CONFIG.adminTeamAndUsers,
				visible: true,
				role: SCREEN_ROLES_CONFIG.adminTeamAndUsers.role,
			},
			{
				title: 'Manage Fields',
				icon: { type: 'partition', theme: 'outlined' },
				component: 'AdminManageFields',
				key: URL_CONFIG.adminManageFields,
				url: URL_CONFIG.adminManageFields,
				visible: true,
				role: SCREEN_ROLES_CONFIG.adminManageFields.role,
			},
		],
	},
	{
		title: 'Settings',
		icon: { type: 'setting', theme: 'outlined' },
		component: 'Settings',
		key: URL_CONFIG.settings,
		url: URL_CONFIG.settings,
		visible: true,
		role: SCREEN_ROLES_CONFIG.settings.role,
	},
	{
		title: 'Profile',
		icon: { type: 'User', theme: 'outlined' },
		component: 'UserProfile',
		key: URL_CONFIG.profile,
		url: URL_CONFIG.profile,
		visible: false,
		role: SCREEN_ROLES_CONFIG.profile.role,
	},
];

export const EXTRA_PATHS: any[] = [
	{
		key: 'contact',
		title: 'Contact',
		url: '/crm/contacts/:id',
		visible: true,
		component: 'Contact',
		icon: { type: 'user', theme: 'outlined' },
	},
];

export const DEFAULT_LANDING_PAGE = MENU_CONFIG[0];

export default MENU_CONFIG;
