declare interface IConfig {
	keycloak: {
		config: import('keycloak-js').KeycloakConfig;
		initOptions: import('keycloak-js').KeycloakInitOptions;
	};
	agent: import('axios').AxiosRequestConfig;
}

declare type IKeycloakEventListeners = Pick<
	import('keycloak-js').KeycloakInstance,
	| 'onReady'
	| 'onAuthSuccess'
	| 'onAuthError'
	| 'onAuthRefreshSuccess'
	| 'onAuthRefreshError'
	| 'onAuthLogout'
	| 'onTokenExpired'
	| 'onActionUpdate'
>;

declare interface IUser {
	id?: string;
	email?: string;
	name: string;
	realmRoles: string[];
}

declare interface IAxiosInterceptors {
	request: any;
	response: any;
	reject: any;
}

declare type IAxiosInstance = import('axios').AxiosInstance;
declare type IAxiosError = import('axios').AxiosError;
declare type IAxiosRequestConfig = import('axios').AxiosRequestConfig;
declare type IAxiosResponse = import('axios').AxiosResponse;
