import _ from 'lodash';
import { getTenantName } from 'app-ui/utils/AuthHelper';
import { DEFAULT_APP_NAME } from 'app-ui/utils/constants';

export const APP_ADMIN_ROLE = `_${_.toUpper(DEFAULT_APP_NAME)}ALL`;

export const DEFAULT_REALM_ROLES = [
	'offline_access',
	'uma_authorization',
	'full-access',
	`default-roles-${getTenantName()}`,
];

export const ENTITY_ACTIONS = {
	Document: {
		add: { title: 'Add', label: 'canAddDocument', role: 'add-content', assignable: false },
		edit: { title: 'Edit', label: 'canEditDocument', role: 'edit-content', assignable: true },
		delete: { title: 'Delete', label: 'canDeleteDocument', role: 'delete-content', assignable: true },
		// copy: { title: 'Copy', label: 'canCopyDocument', role: 'copy-content', assignable: true },
		publish: {
			title: 'Publish',
			label: 'canPublishUnpublishDocument',
			role: 'publish-unpublish-content',
			assignable: true,
		},
	},
};

export const SCREEN_ROLES_CONFIG = {
	search: { label: 'Search', role: undefined },
	manageDocuments: { label: 'Manage Documents', role: 'view-content' },
	addDocument: { label: 'Add Document', role: ENTITY_ACTIONS.Document.add.role },
	editDocument: { label: 'Edit Document', role: ENTITY_ACTIONS.Document.edit.role },
	reports: { label: 'Reports', role: 'view-reports' },
	textToSpeech: { label: 'Text to Speech', role: 'view-text-to-speech' },
	speechToText: { label: 'Speech To Text', role: 'view-speech-to-text' },

	home: { label: 'Home', role: undefined },
	dashboard: { label: 'Dashboard', role: undefined },
	taskAndEvents: { label: 'Task And Events', role: 'view-task-and-events' },
	crm: { label: 'CRM', role: 'view-crm' },
	crmCompanies: { label: 'Companies', role: 'view-crm-companies' },
	crmContacts: { label: 'Contacts', role: 'view-crm-contacts' },
	crmOpportunities: { label: 'Opportunities', role: 'view-crm-opportunities' },
	crmRecruitment: { label: 'Recruitment', role: 'view-crm-recruitment' },
	mailBox: { label: 'MailBox', role: 'view-mailbox' },
	mailBoxInbox: { label: 'Inbox', role: 'view-mailbox-inbox' },
	mailBoxSent: { label: 'Sent', role: 'view-mailbox-sent' },
	mailBoxDraft: { label: 'Draft', role: 'view-mailbox-draft' },
	mailBoxTrash: { label: 'Trash', role: 'view-mailbox-trash' },
	mailBoxTemplates: { label: 'Templates', role: 'view-mailbox-templates' },
	cloudDirectories: { label: 'Cloud Directories', role: 'view-cloud-directories' },
	accounts: { label: 'Accounts', role: 'view-accounts' },
	accountsClients: { label: 'Clients', role: 'view-accounts-clients' },
	accountsTransactions: { label: 'Transactions', role: 'view-accounts-transactions' },
	accountsAssets: { label: 'Assets', role: 'view-accounts-assets' },
	accountsEmployees: { label: 'Employees', role: 'view-accounts-employees' },
	accountsPayroll: { label: 'Payroll', role: 'view-accounts-payroll' },
	accountsPaymentGateway: { label: 'Payment Gateway', role: 'view-accounts-payment-gateways' },
	accountsInvoiceBuilder: { label: 'Invoice Builder', role: 'view-accounts-invoice-builder' },
	development: { label: 'Development', role: 'view-development' },
	developmentProjects: { label: 'Projects', role: 'view-development-projects' },
	developmentScrumBoards: { label: 'Scrum Boards', role: 'view-development-scrum-boards' },
	developmentTests: { label: 'Tests And Bugs', role: 'view-development-tests-and-bugs' },
	webHosting: { label: 'Web Hosting', role: 'view-web-hosting' },
	webHostingDNS: { label: 'DNS Records', role: 'view-web-hosting-dns' },
	webHostingSite: { label: 'Website', role: 'view-web-hosting-website' },
	webHostingForms: { label: 'Forms', role: 'view-web-hosting-forms' },
	webHostingGallery: { label: 'Forms', role: 'view-web-hosting-gallery' },
	eCommerce: { label: 'E-Commerce', role: 'view-e-commerce' },
	eCommerceProducts: { label: 'Products', role: 'view-e-commerce-products' },
	eCommerceCustomers: { label: 'Customers', role: 'view-e-commerce-customers' },
	eCommerceOrders: { label: 'Orders', role: 'view-e-commerce-orders' },
	eCommerceInventory: { label: 'Inventory', role: 'view-e-commerce-inventory' },
	eCommerceSellers: { label: 'Sellers', role: 'view-e-commerce-sellers' },
	helpCenter: { label: 'Help Center', role: 'view-help-center' },
	helpCenterFAQs: { label: 'FAQ Bots', role: 'view-help-center-faq-bots' },
	helpCenterCallCenter: { label: 'Call Center', role: 'view-help-center-call-center' },
	helpCenterQueries: { label: 'Mail Queries', role: 'view-help-center-mail-queries' },
	helpCenterSurveys: { label: 'Surveys', role: 'view-help-center-surveys' },
	admin: { label: 'Administration', role: 'view-admin' },
	adminOrganization: { label: 'Organization', role: 'view-admin-organization' },
	adminTeamAndUsers: { label: 'Teams And Users', role: 'view-admin-teams-and-users' },
	adminManageFields: { label: 'Manage Fields', role: 'view-admin-manage-fields' },
	adminSubscriptions: { label: 'Subscriptions', role: 'view-admin-subscriptions' },
	informationCenter: { label: 'Information Center', role: 'view-info-center' },
	settings: { label: 'Settings', role: 'view-settings' },
	profile: { label: 'Profile', role: 'view-profile' },
};

export const SCREEN_ROLES_LIST = _.compact(_.flatMap(_.mapValues(SCREEN_ROLES_CONFIG, 'role')));

export const ACTION_ROLES_LIST = _.flatMap(ENTITY_ACTIONS, (action) => _.map(action, 'role'));

export const ROLES_TO_IGNORE = _.concat(SCREEN_ROLES_LIST, ACTION_ROLES_LIST, DEFAULT_REALM_ROLES, APP_ADMIN_ROLE);
