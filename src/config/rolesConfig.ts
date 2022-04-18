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
	settings: { label: 'Settings', role: 'view-settings' },
	textToSpeech: { label: 'Text to Speech', role: 'view-text-to-speech' },
	speechToText: { label: 'Speech To Text', role: 'view-speech-to-text' },
};

export const SCREEN_ROLES_LIST = _.compact(_.flatMap(_.mapValues(SCREEN_ROLES_CONFIG, 'role')));

export const ACTION_ROLES_LIST = _.flatMap(ENTITY_ACTIONS, (action) => _.map(action, 'role'));

export const ROLES_TO_IGNORE = _.concat(SCREEN_ROLES_LIST, ACTION_ROLES_LIST, DEFAULT_REALM_ROLES, APP_ADMIN_ROLE);
