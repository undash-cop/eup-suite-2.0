declare namespace AppNS {
	interface IActions {
		syncAppData: (
			userDetails: IUser,
			launchedFromEpic: boolean,
			basePath: string,
		) => { userDetails; launchedFromEpic; basePath };
		setError: () => void;
		setStatus: (status: Status) => {
			status: Status;
		};
		fetchSettings: () => void;
		setBrandName: (brandName: string) => { brandName };
		setPrimaryColor: (primaryColor: string) => { primaryColor };
		setSettings: (
			settings: AppLogicType.Value['settings'],
			definitions: Record<string, IEntityDefinition[]>,
		) => {
			settings: AppLogicType.Value['settings'];
			definitions: Record<string, IEntityDefinition[]>;
		};
		setOrganization: (organization: Organization) => { organization };
		setFormats: (
			dateFormat: string,
			timeFormat: string,
			timezone: string,
		) => {
			dateFormat: string;
			timeFormat: string;
			timezone: string;
		};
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
		definitions: any;
		status: any;
		dateFormat: any;
		timeFormat: any;
		timezone: any;
		organization: any;
	}

	interface IAccessRoles {
		canAddDocument: boolean;
		canEditDocument: boolean;
		canDeleteDocument: boolean;
		canPublishUnpublishDocument: boolean;
	}
}


declare interface IEntity {
	color: string;
	linkage?: string;
	icon: import('react').FC<any>;
	name: string;
	title: string;
	url: string;
	pipeline?: IManagePipeline;
}

declare interface IEntityDefinition {
	id: string;
	entityname: string;
	fieldtype: 'system' | 'reference';
	field: string;
	displayname: string;
	datatype: string;
	enabled: boolean;
	isrequired: boolean;
	widgettype: string;
	relation?: IEntityDefinition;
	relationfield: string | null;
	'widget-props'?: {
		selflink?: boolean;
		readonly?: boolean;
		options?: any[];
		defaultValue?: any;
		api?: string;
		apiparams?: record<string, any>;
		'x-reactions'?: import('@formily/react').SchemaReaction;
	};
}
