import { kea, MakeLogicType } from 'kea';
import _ from 'lodash';
import { findAccess, get } from 'utils/logicUtils';
import { DEFAULT_LANDING_PAGE, MENU_CONFIG } from 'config/menuconfig';
// import SearchLogic from './SearchLogic';
import AppEvents, { Events } from 'utils/AppEvents';
import authHelper from 'utils/AuthHelper';
import { DEFAULT_REALM_ROLES, ENTITY_ACTIONS, SCREEN_ROLES_LIST, APP_ADMIN_ROLE } from 'app-ui/config/rolesConfig';
import { DEFAULT_APP_NAME, eup_PRIMARY_COLOR } from 'app-ui/utils/constants';

const { Document } = ENTITY_ACTIONS;

type AppLogicType = MakeLogicType<AppNS.IValues, AppNS.IActions>;

const appLogic = kea<AppLogicType>({
	path: () => ['app'],

	defaults: {
		loading: true,
		error: false,
		menuConfig: [],
		accessableFeatures: [],
		landingPage: {},
		basePath: '',
		userDetails: {},
		hasManageAccess: false,
		launchedFromEpic: false,
		brandName: '',
		logo: '',
		primaryColor: eup_PRIMARY_COLOR,
		settings: {},
		shouldEnableMatomo: false,
	},
	actions: {
		setError: true,
		syncAppData: (userDetails, launchedFromEpic, basePath) => ({
			userDetails,
			launchedFromEpic,
			basePath,
		}),
		setBrandName: (brandName: string) => ({ brandName }),
		fetchSettings: true,
		setPrimaryColor: (primaryColor: string) => ({ primaryColor }),
		setSettings: (settings: AppNS.ISettings) => ({ settings }),
		setShouldEnableMatomo: (shouldEnable: boolean) => ({ shouldEnable }),
	},

	listeners: ({ sharedListeners }: any) => ({
		syncAppData: sharedListeners.fetchBrandName,
		fetchSettings: sharedListeners.fetchBrandName,
	}),

	sharedListeners: ({ actions }) => ({
		fetchBrandName: () => {
			try {
				const response = {}; // todo
				const brandName = `${
					_.upperFirst(_.get(response, 'client_brand_name', DEFAULT_APP_NAME)) || DEFAULT_APP_NAME
				} Dashboard`;
				const primaryColor = _.get(response, 'primary_color', eup_PRIMARY_COLOR);
				actions.setPrimaryColor(primaryColor);
				actions.setBrandName(brandName);
				const ignoreabeleDomains = _.get(response, ['ignored_domains_for_reporting'], []);
				const ignoreUsersEmail = _.get(response, ['ignored_emails_for_reporting'], []);
				const shouldEnable =
					_.isEmpty(
						_.filter(
							ignoreabeleDomains,
							(domain) => _.endsWith(authHelper.user.email, domain) || authHelper.user.email === domain,
						),
					) && !_.includes(ignoreUsersEmail, authHelper.user.email);

				actions.setShouldEnableMatomo(shouldEnable);
				actions.setSettings(response as any);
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
		settings: {
			setSettings: get<any>('settings'),
		},
		shouldEnableMatomo: {
			setShouldEnableMatomo: get<boolean>('shouldEnable'),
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
				generateFlattenMap(result, menuConfig);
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
