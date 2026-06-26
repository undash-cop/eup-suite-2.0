/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description reusable constants for app usage
 */

import _ from 'lodash';

import { createPath } from 'app-ui/utils/url';
// import {
// 	Candidate,
// 	Company,
// 	Person,
// 	Lead,
// 	Submission,
// 	StaticListIcon,
// 	Placement,
// 	Opportunity,
// 	JobOrder,
// } from 'components/icons';
/**
 * TIMEZONE
 *
 * @type {string}
 * @exports
 */
const TIMEZONE = 'America/Los_Angeles';

/**
 * EUP_PRIMARY_COLOR
 *
 * @type {string}
 * @exports
 */
const EUP_PRIMARY_COLOR = '#1d7bb9';

/**
 * ANTD_ICON_BTN_CLASS
 *
 * @type {string}
 * @exports
 */
const ANTD_ICON_BTN_CLASS = 'ant-btn-icon';

/**
 * basic media types
 */
const MEDIA_TYPES = ['PDF', 'Video', 'Audio'];

const INTEGRATION_VISIT_DIMENSIONS = {
	tenant: 3,
	userName: 4,
	patientId: 5,
	patientName: 6,
	launchSource: 13,
};

const INTEGRATION_ACTION_DIMENSIONS = {
	duration: 2,
	resolution: 7,
	bitRate: 8,
	fileName: 9,
	fileType: 10,
	courseName: 11,
};

const PRODUCTION_VISIT_DIMENSIONS = {
	tenant: 2,
	userName: 3,
	patientId: 4,
	patientName: 5,
	launchSource: 13,
};

const PRODUCTION_ACTION_DIMENSIONS = {
	duration: 6,
	resolution: 7,
	bitRate: 8,
	fileName: 9,
	fileType: 10,
	courseName: 11,
};

/**
 * voiceNameOptions
 */
const voiceNameOptions = _.map(
	[
		'en-US-Wavenet-G',
		'en-US-Wavenet-H',
		'en-US-Wavenet-I',
		'en-US-Wavenet-J',
		'en-US-Wavenet-A',
		'en-US-Wavenet-B',
		'en-US-Wavenet-C',
		'en-US-Wavenet-D',
		'en-US-Wavenet-E',
		'en-US-Wavenet-F',
	],
	(value: string) => ({ label: value, value }),
);

/**
 * audioDeviceOptions
 */
const audioDeviceOptions = [
	{
		label: 'Default',
		value: '',
	},
	{
		label: 'Smart watch or wearable',
		value: 'wearable-class-device',
	},
	{
		label: 'Smartphone',
		value: 'handset-class-device',
	},
	{
		label: 'Headphones or earbuds',
		value: 'headphone-class-device',
	},
	{
		label: 'Small home speaker',
		value: 'small-bluetooth-speaker-class-device',
	},
	{
		label: 'Smart home speaker',
		value: 'medium-bluetooth-speaker-class-device',
	},
	{
		label: 'Home entertainment system or smart TV',
		value: 'large-home-entertainment-class-device',
	},
	{
		label: 'Car speaker',
		value: 'large-automotive-class-device',
	},
	{
		label: 'Interactive Voice Response (IVR) system',
		value: 'telephony-class-application',
	},
];

/**
 * Display Date
 */
const DISPLAY_DATE = 'DD/MM/YYYY HH:mm';

const YEAR_DATE_WITH_AM = 'YYYY-MM-DD hh:mm A';

const DATE_TIME = 'MM/DD/YYYY HH:mm:ss';

/**
 * ISO Date
 */
const ISO_DATE_FORMAT = 'YYYY-MM-DD';
const DATE_TIME_FORMAT = 'YYYY-MM-DDThh:mm';

const DEFAULT_DATE_FORMAT = 'MM/DD/YYYY';
const DEFAULT_TIME_FORMAT = 'hh:mm A';
const DEFAULT_TIMEZONE = 'America/Los_Angeles';

const DEFAULT_PAGE_SIZE = 50;

export { DEFAULT_DATE_FORMAT, DEFAULT_TIME_FORMAT, DEFAULT_TIMEZONE, DEFAULT_PAGE_SIZE };

enum StatusEnum {
	Unpublished = 'unpublished',
	Published = 'published',
	InProgress = 'in_progress',
}

const GRID_FILTER_ICONS = {
	menu: '<i class="material-icons header-icon">filter_alt</i>',
	filter: '<i class="material-icons header-icon">filter_alt</i>',
};

const FILLER_WORDS = [
	'a',
	'an',
	'and',
	'are',
	'as',
	'at',
	'be',
	'but',
	'by',
	'for',
	'if',
	'in',
	'into',
	'is',
	'it',
	'no',
	'not',
	'of',
	'on',
	'or',
	'such',
	'that',
	'the',
	'their',
	'then',
	'there',
	'these',
	'they',
	'this',
	'to',
	'was',
	'will',
	'with',
];

const PAGE_SIZE = 100;
const DEFAULT_APP_NAME = 'eup';

const singleSelection = 'Single selection dropdown';
const multiSelection = 'Multiple selection dropdown';
const textbox = 'Textbox';
const datePicker = 'Date picker';

const CUSTOM_FIELD_INPUT_TYPES = [singleSelection, multiSelection, textbox, datePicker];

export {
	EUP_PRIMARY_COLOR,
	ANTD_ICON_BTN_CLASS,
	TIMEZONE,
	MEDIA_TYPES,
	INTEGRATION_VISIT_DIMENSIONS as VISIT_DIMENSIONS,
	INTEGRATION_ACTION_DIMENSIONS as ACTION_DIMENSIONS,
	PRODUCTION_VISIT_DIMENSIONS,
	PRODUCTION_ACTION_DIMENSIONS,
	audioDeviceOptions,
	voiceNameOptions,
	DISPLAY_DATE,
	YEAR_DATE_WITH_AM,
	ISO_DATE_FORMAT,
	DATE_TIME_FORMAT,
	DATE_TIME,
	StatusEnum,
	GRID_FILTER_ICONS,
	FILLER_WORDS,
	PAGE_SIZE,
	DEFAULT_APP_NAME,
	CUSTOM_FIELD_INPUT_TYPES,
	singleSelection,
	multiSelection,
};

const DATE_FORMATS = ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY/MM/DD'];

const TIME_FORMATS = {
	'12 hours (ex. 04:30 PM)': 'hh:mm A',
	'24 hours (ex. 16:30)': 'HH:mm',
};

const NO_OF_EMPLOYEES = [
	'Self-employed',
	'1-10 employees',
	'11-50 employees',
	'51-200 employees',
	'201-500 employees',
	'501-1,000 employees',
	'1,000-5,000 employees',
	'5,001-10,000 employees',
	'10,000+ employees',
];

export const ORG_STATUS = ['Active', 'Archive', 'Closed', 'Pre-registration'];

export { DATE_FORMATS, TIME_FORMATS, NO_OF_EMPLOYEES };

export const DEFAULT_APP_URL = 'https://eup.undash-cop.com';
export const DEFAULT_SERVER_URL = 'https://fast-eup-server.undash-cop.com';
export const DEFAULT_APP_LOGO = './svg/logo-light.png';
export const DEFAULT_ADMIN_LOGO = './svg/logo.png';

export const getApiBaseUrl = (): string => {
	if (typeof window !== 'undefined' && window.API_BASE_URL) {
		return window.API_BASE_URL;
	}
	return DEFAULT_SERVER_URL;
};

export const isProductionHost = (hostname: string): boolean =>
	hostname === 'eup.undash-cop.com' || hostname.endsWith('.undash-cop.com');

export const ROLES = {};

export const SETTINGS_PATH = {
	root: {
		url: createPath('/ui/crm/settings/*'),
		routeUrl: undefined,
		key: '*',
	},
	entity: {
		url: createPath('/ui/crm/settings/entity'),
		routeUrl: 'entity',
		key: 'entity',
	},
	manageField: {
		url: createPath('/ui/crm/settings/manage-field'),
		routeUrl: 'manage-field',
		key: 'manage-field',
	},
	manageActivity: {
		url: createPath('/ui/crm/settings/manage-activity'),
		routeUrl: 'manage-activity',
		key: 'manage-activity',
	},
	meetings: {
		url: createPath('/ui/crm/settings/meetings'),
		routeUrl: 'meetings',
		key: 'meetings',
	},
	edit_team: {
		key: 'teams-&-users',
		url: createPath('/ui/crm/settings/teams-&-users/:teamName'),
		routeUrl: 'teams-&-users/:teamName',
	},
	profile: {
		url: createPath('/ui/crm/settings/profile'),
		routeUrl: 'profile',
		key: 'profile',
	},
	managePipeline: {
		url: createPath('/ui/crm/settings/manage-pipeline'),
		routeUrl: 'manage-pipeline',
		key: 'manage-pipeline',
	},
	accountDetails: {
		url: createPath('/ui/crm/settings/account-details'),
		routeUrl: 'account-details',
		key: 'account-details',
	},
	teamsAndUsers: {
		url: createPath('/ui/crm/settings/teams-&-users'),
		routeUrl: 'teams-&-users',
		key: 'teams-&-users',
	},
};

const ENTITY = {
	contact: {
		name: 'contact',
		title: 'CRM Contact',
		plural: 'Contacts',
		url: createPath('/ui/crm/contacts/:id'),
		// icon: Person,
		color: '#fa4',
		events: {
			add: 'add-contact',
			update: 'update-contact',
			email: 'compose-email',
			activity: 'add-activity',
			reminder: 'add-reminder',
		},
	},
	account: {
		name: 'company',
		title: 'CRM Company',
		plural: 'Companies',
		url: createPath('/ui/crm/companies/:id'),
		// icon: Company,
		color: '#39d',
		events: { add: 'add-company', update: 'update-company' },
	},
	recruitment: {
		name: 'recruitment',
		title: 'CRM Recruitment',
		plural: 'Recruitment',
		url: createPath('/ui/crm/recruitment/:id'),
		// icon: JobOrder,
		color: '#b56',
		events: { add: 'add-recruitment', update: 'update-recruitment', activity: 'add-activity' },
	},
	opportunity: {
		name: 'opportunity',
		title: 'CRM Opportunity',
		plural: 'Opportunities',
		url: createPath('/ui/crm/opportunities/:id'),
		// icon: Opportunity,
		color: '#625',
		events: { add: 'add-opportunity', update: 'update-opportunity', activity: 'add-activity' },
		pipeline: {
			path: 'pipeline.opportunity',
			title: 'sales',
		},
	},
};

const META = {
	header: 'header',
	widget: 'widget',
	smallWidget: 'small-widget',
};

const CORE_ENTITY = {
	document: {
		name: 'document',
		event: { add: 'add-document', preview: 'document-preview' },
	},
	activities: {
		name: 'activities',
		events: { add: 'add-activities', update: 'update-activities' },
	},
	auditHistory: {
		name: 'audithistory',
	},
	savedSearch: {
		name: 'savedsearch',
	},
	listOfValues: {
		name: 'listOfValues',
		events: { add: 'add-list-of-value', edit: 'edit-list-of-value' },
	},
};

const WEB_PATH = {
	candidate: {
		url: createPath('/ui/crm/candidates'),
		key: 'candidates',
		title: 'Candidates',
		routeUrl: 'candidates',
	},
	job: {
		url: createPath('/ui/crm/jobs'),
		key: 'jobs',
		title: 'Jobs',
		routeUrl: 'jobs',
	},
	submission: {
		url: createPath('/ui/crm/job-submissions'),
		key: 'job-submissions',
		title: 'Job-submissions',
		routeUrl: 'job-submissions',
	},
	contact: {
		url: createPath('/ui/crm/contacts'),
		key: 'contacts',
		title: 'Contacts',
		routeUrl: 'contacts',
	},
	opportunity: {
		url: createPath('/ui/crm/opportunities'),
		key: 'opportunities',
		title: 'Opportunities',
		routeUrl: 'opportunities',
	},
	staticlist: {
		url: createPath('/ui/crm/staticlists'),
		key: 'staticlists',
		title: 'Staticlists',
		routeUrl: 'staticlists',
	},
	account: {
		url: createPath('/ui/crm/accounts'),
		key: 'accounts',
		title: 'Accounts',
		routeUrl: 'accounts',
	},
};

export { ENTITY, WEB_PATH, META, CORE_ENTITY };

export const GENDER_OPTIONS = ['Male', 'Female', 'Preferred Not To Say'];

export const SCRUM_BOARD_COLUMNS = {
	'1': {
		name: 'Features',
		items: [],
	},
	'2': {
		name: 'TODO',
		items: [],
	},
	'3': {
		name: 'In Progress',
		items: [],
	},
	'4': {
		name: 'Done',
		items: [],
	},
};

export const SCRUM_TAGS = [
	{ color: 'gold', name: 'Features' },
	{ color: 'red', name: 'High' },
	{ color: 'lime', name: 'Low' },
	{ color: 'green', name: 'Enhancement' },
	{ color: 'cyan', name: 'Design' },
	{ color: 'orange', name: 'Bugs' },
	{ color: 'lightgrey', name: 'Security Issues' },
	{ color: 'lightblue', name: 'Implementation' },
];

export const TAGS_DATA = [
	{ title: 'Holidays List', color: '#87d068', type: 'holiday' },
	{ title: 'Upcoming Events', color: '#2db7f5', type: 'event' },
	{ title: 'My Tasks', color: '#f50', type: 'task' },
	{ title: 'Meetings', color: '#108ee9', type: 'meeting' },
];

export const TASKS_STATUS = [
	{ label: 'Pending', value: 'pending' },
	{ label: 'Done', value: 'done' },
];
