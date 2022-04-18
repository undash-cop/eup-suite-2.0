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
	search: '/search-docuemnt',
	document: '/search-document/:id/:searchTerm',
	manageDocuments: '/manage-documents',
	addDocument: '/add-document',
	editDocument: '/edit-document',
	settings: '/settings',
};

/**
 * the visible key in MENU_CONFIG is used to filter the screen in side navigation menu ,
 * Also to hide the screen while assigning in user management *
 */
export const MENU_CONFIG: MenuItem[] = [
	{
		title: 'Search',
		icon: { type: 'search', theme: 'filled' },
		component: 'SearchDocuments',
		key: URL_CONFIG.search,
		url: URL_CONFIG.search,
		visible: true,
		role: SCREEN_ROLES_CONFIG.search.role,
	},
	{
		title: 'Add Document',
		icon: { type: 'plus', theme: 'outlined' },
		component: 'AddDocument',
		key: URL_CONFIG.addDocument,
		url: URL_CONFIG.addDocument,
		visible: true,
		role: SCREEN_ROLES_CONFIG.addDocument.role,
	},
	{
		title: 'Edit Document',
		icon: { type: 'edit', theme: 'outlined' },
		component: 'EditDocument',
		key: URL_CONFIG.editDocument,
		url: URL_CONFIG.editDocument,
		visible: false,
		role: SCREEN_ROLES_CONFIG.editDocument.role,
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
];

export const DEFAULT_LANDING_PAGE = MENU_CONFIG[0];

export default MENU_CONFIG;
