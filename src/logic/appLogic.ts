import { kea, MakeLogicType } from 'kea';
import _ from 'lodash';
import { guessTimezone } from 'utils/dayjs';
import env from 'utils/Environment';
import api from 'client/index';
import { findAccess, get } from 'utils/logicUtils';
import { DEFAULT_LANDING_PAGE, MENU_CONFIG, EXTRA_PATHS } from 'config/menuconfig';
import AppEvents, { Events } from 'utils/AppEvents';
import { DEFAULT_REALM_ROLES, ENTITY_ACTIONS, SCREEN_ROLES_LIST, APP_ADMIN_ROLE } from 'app-ui/config/rolesConfig';
import { DEFAULT_APP_NAME, EUP_PRIMARY_COLOR, DEFAULT_DATE_FORMAT, DEFAULT_TIME_FORMAT, DEFAULT_TIMEZONE } from 'app-ui/utils/constants';
import { getEntityDefinition, getEntityGraphDefinition } from 'app-ui/utils/definition';

const { Document } = ENTITY_ACTIONS;

type AppLogicType = MakeLogicType<AppNS.IValues, AppNS.IActions>;


const appLogic = kea<AppLogicType>({
	path: () => ['app'],

	defaults: {
		loading: true,
		error: false,
		menuConfig: [],
		accessableFeatures: [],
		status: {
			isLoading: true,
			isError: false,
			status: 200,
			message: 'Initializing ... ',
		},
		landingPage: {},
		basePath: '',
		userDetails: {},
		hasManageAccess: false,
		launchedFromEpic: false,
		brandName: '',
		logo: '',
		primaryColor: EUP_PRIMARY_COLOR,
		definitions: {},
		settings: null,
		dateFormat: DEFAULT_DATE_FORMAT,
		timeFormat: DEFAULT_TIME_FORMAT,
		timezone: guessTimezone(),
		organization: {}
	},
	actions: {
		setError: true,
		syncAppData: (userDetails, launchedFromEpic, basePath) => ({
			userDetails,
			launchedFromEpic,
			basePath,
		}),
		setBrandName: (brandName: string) => ({ brandName }),
		fetchSettings: () => ({}),
		setStatus: (status: any) => ({
			status,
		}),
		setPrimaryColor: (primaryColor: string) => ({ primaryColor }),
		setSettings: (settings, definitions) => ({
			settings,
			definitions,
		}),
		setFormats: (dateFormat, timeFormat, timezone) => ({
			dateFormat,
			timeFormat,
			timezone,
		}),
		setOrganization: (organization) => ({organization})
	},

	listeners: ({ actions, sharedListeners }: any) => ({
		syncAppData: sharedListeners.fetchBrandName,
		fetchSettings: async () => {
			try {
				const [{ data: settings }, { data: definitions }, { data: graphDefinition }, { data: formats }] =
					await Promise.all([
						api.SettingsApi.getSettings(env.getEnvironment()),
						api.EntityDefinitionApi.getEntityDefinition(undefined, undefined, true),
						api.EntityGraphDefinitionApi.getEntityGraphDefinition(),
						api.OrganizationApi.getOrganization(),
					]);

				// if (settings) {
				// 	void i18n.use(initReactI18next).init({
				// 		fallbackLng: 'en',
				// 		debug: true,
				// 		detection: {
				// 			order: ['queryString', 'cookie'],
				// 			cache: ['cookie'],
				// 		},
				// 		resources,
				// 	});
				// }
				const entityDef = getEntityDefinition(definitions, graphDefinition);
				const entityGraphDef = getEntityGraphDefinition(definitions, graphDefinition);

				const allDefinitions = _.chain({
					...entityDef,
					JobSubmission: entityGraphDef,
				})
					.mapValues((def) => _.orderBy(def, 'sortindex'))
					.value();
				const frozenDefinitions = Object.freeze(allDefinitions);
				actions.setSettings(settings, frozenDefinitions);

				const organizationRecord = _.first(formats as any) as Organization;
				const dateformat = _.get(organizationRecord, 'dateformat', DEFAULT_DATE_FORMAT);
				const timeformat = _.get(organizationRecord, 'timeformat', DEFAULT_TIME_FORMAT);
				const timezone = _.get(organizationRecord, 'timezone', DEFAULT_TIMEZONE);
				actions.setFormats(dateformat, timeformat, timezone);
				actions.setOrganization(formats);
			} catch (e) {
				// TODO - enhance errors
				actions.setStatus({
					isLoading: false,
					isError: true,
					status: 503,
					message: e instanceof Error ? e.message : 'OOPS! Something went wrong',
				});
			}
		},
	}),

	sharedListeners: ({ actions }) => ({
		fetchBrandName: () => {
			try {
				const response = {}; // todo
				const brandName = `${
					_.upperFirst(_.get(response, 'client_brand_name', DEFAULT_APP_NAME)) || DEFAULT_APP_NAME
				} Dashboard`;
				const primaryColor = _.get(response, 'primary_color', EUP_PRIMARY_COLOR);
				actions.setPrimaryColor(primaryColor);
				actions.setBrandName(brandName);
				actions.fetchSettings();
			} catch (er) {
				actions.setError();
				AppEvents.publish(Events.Error, 'Failed to fetch data');
			}
		},

	}),
	reducers: {
		basePath: {
			syncAppData: get<string>('basePath'),
		},
		userDetails: {
			syncAppData: get<AppNS.IUser>('userDetails'),
		},
		launchedFromEpic: {
			syncAppData: get<boolean>('launchedFromEpic'),
		},
		status: {
			setStatus: (__, { status }) => status,
			init: (status) => ({
				...status,
				message: 'Initializing ... ',
			}),
			fetchSettings: (status) => ({
				...status,
				message: 'Loading settings ... ',
			}),
			setSettings: (status) => ({
				...status,
				isLoading: false,
				message: 'Success! Welcome back to EUP Suite 2.0',
			}),
		},
		settings: {
			setSettings: (__, { settings }) => settings,
		},
		definitions: {
			setSettings: (__, { definitions }) => definitions,
		},
		dateFormat: {
			setFormats: (__, { dateFormat }) => dateFormat,
		},
		timeFormat: {
			setFormats: (__, { timeFormat }) => timeFormat,
		},
		timezone: {
			setFormats: (__, { timezone }) => timezone,
		},
		organization: {
			setOrganization: (__, { organization }) => organization,
		},
		brandName: {
			setBrandName: get<string>('brandName'),
		},
		primaryColor: {
			setPrimaryColor: get<string>('primaryColor'),
		},
		loading: {
			syncAppData: _.stubFalse,
		},
		error: {
			syncAppData: _.stubFalse,
			setError: _.stubTrue,
		},
		// speki admin role
		isAppAdmin: [false, { syncAppData: findAccess(APP_ADMIN_ROLE) }],
		// document
		[Document.add.label]: [false, { syncAppData: findAccess(Document.add.role) }],
		[Document.edit.label]: [false, { syncAppData: findAccess(Document.edit.role) }],
		[Document.delete.label]: [false, { syncAppData: findAccess(Document.delete.role) }],
		// [Document.copy.label]: [false, { syncAppData: findAccess(Document.copy.role) }],
		[Document.publish.label]: [false, { syncAppData: findAccess(Document.publish.role) }],
	},

	selectors: {
		realmRoles: [
			(selectors) => [selectors.userDetails],
			(userDetails: IUser): string[] => _.get(userDetails, 'realmRoles', []),
		],

		screenRoles: [
			(selectors) => [selectors.realmRoles],
			(realmRoles: string[]): string[] => {
				return _.filter(
					realmRoles,
					(role: string) => !_.includes([...DEFAULT_REALM_ROLES, APP_ADMIN_ROLE], role),
				);
			},
		],

		hasManageAccess: [
			(selectors) => [selectors.screenRoles, selectors.isAppAdmin],
			(screenRoles: string[], isAppAdmin: boolean): boolean => {
				const hasScreenRoles = !_.isEmpty(_.intersection(screenRoles, SCREEN_ROLES_LIST));
				return isAppAdmin || hasScreenRoles;
			},
		],

		menuConfig: [
			(selectors) => [selectors.screenRoles, selectors.isAppAdmin],
			(assignedScreenRoles: string[], isAppAdmin: boolean) => {
				return _.filter(MENU_CONFIG, (menu) => {
					const isScreenRoleAssigned = !_.isEmpty(menu.role) && _.includes(assignedScreenRoles, menu.role);
					const isPublicRoute = _.isUndefined(menu.role);
					if (isAppAdmin || isScreenRoleAssigned || isPublicRoute) {
						return true;
					}
					return false;
				});
			},
		],

		accessableFeatures: [
			(selectors) => [selectors.menuConfig],
			(menuConfig: NavigationNS.IMenuItem[]): NavigationNS.IMenuItem[] => {
				const generateFlattenMap = (result: any[], config: any[], hierarchy: string[] = []): void => {
					_.forEach(config, (value: Record<string, any>) => {
						const { children, key } = value as any;
						if (!_.isEmpty(children)) {
							generateFlattenMap(result, children, _.concat(hierarchy, [key]));
						} else {
							result.push({ ...value, hierarchy });
						}
					});
				};

				const result: NavigationNS.IMenuItem[] = [];
				generateFlattenMap(result, _.union(menuConfig, EXTRA_PATHS));
				return result;
			},
		],
		landingPage: [
			(selectors) => [selectors.accessableFeatures],
			(accessableFeatures) => {
				const landingPageData = _.find(accessableFeatures, { key: DEFAULT_LANDING_PAGE.key });
				return {
					key: 'landingPage',
					url: '/',
					component: _.get(landingPageData, 'component'),
					openKeys: _.get(landingPageData, 'hierarchy'),
					selectedKeys: _.get(landingPageData, 'key'),
				};
			},
		],
	},
});

export default appLogic;
