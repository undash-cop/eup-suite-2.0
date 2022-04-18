declare namespace AppNS {
	interface IActions {
		syncAppData: (
			userDetails: IUser,
			launchedFromEpic: boolean,
			basePath: string,
		) => { userDetails; launchedFromEpic; basePath };
		setError: () => void;
		fetchSettings: () => void;
		setBrandName: (brandName: string) => { brandName };
		setPrimaryColor: (primaryColor: string) => { primaryColor };
		setSettings: (settings: ISettings) => { settings };
		setShouldEnableMatomo: (shouldEnable: boolean) => { shouldEnable };
	}

	interface IUser {
		id: string;
		email: string;
		name: string;
		realmRoles: string[];
	}

	interface IRoles {
		isAppAdmin: boolean;
	}
	interface IProps extends IRoles {
		brandName: string;
		loading: boolean;
		error: boolean;
		launchedFromEpic: boolean;
		hasManageAccess: boolean;
		actions: IActions;
		keycloak: import('keycloak-js').KeycloakInstance;
		realmRoles: string[];
		shouldEnableMatomo: boolean;
	}

	interface ISettings {
		apply_role_filter: boolean;
		closed_captions_on_by_default: boolean;
		comments_enabled: boolean;

		rating_enabled: boolean;
		client_brand_name: string;
		primary_color: string;
		custom_css: string | any;
		client_logo: { uid: string; name: string };
		main_js: string | any;
		ignored_emails_for_reporting: string | string[];
		ignored_domains_for_reporting: string | string[];
		feedback_enabled: boolean;
		default_category_for_unmapped: 'all' | 'null';
	}

	interface IValues extends IAccessRoles {
		loading: boolean;
		error: boolean;
		menuConfig: IMenuItem[];
		accessableFeatures: any[];
		landingPage: any;
		basePath: string;
		userDetails: IUser;
		launchedFromEpic: boolean;
		hasManageAccess: boolean;
		brandName: string;
		primaryColor: string;
		realmRoles: string[];
		isAppAdmin: boolean;
		screenRoles: any;
		settings: ISettings;
		shouldEnableMatomo: boolean;
	}

	interface IAccessRoles {
		canAddDocument: boolean;
		canEditDocument: boolean;
		canDeleteDocument: boolean;
		canPublishUnpublishDocument: boolean;
	}
}
