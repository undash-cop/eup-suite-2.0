import _ from 'lodash';
import axios from 'axios';

// import isLaunchedFromEpic from 'utils/isLaunchedFromEpic';
import { DEFAULT_APP_NAME, DEFAULT_TENANT_NAME } from './constants';
import { KeycloakClient } from 'app-ui/lib/react-keycloak';

type KeycloakConfig = import('keycloak-js').KeycloakConfig;

interface Config extends KeycloakConfig {
	issuer?: string;
}

interface IConfig {
	keycloak: {
		config: Config;
		initOptions: import('keycloak-js').KeycloakInitOptions;
	};
	agent: IAxiosRequestConfig;
	matomo: {
		siteId: number;
		baseUrl: string;
		tokenAuth: string;
	};
	redashEmbedUrl: string;
	adobeSdkClientId: string;
}

interface ITokenReponse {
	access_token: string;
	expires_in: number;
	id_token: string;
	location: string;
	scope: string;
	smart_style_url: string;
	state: string;
	token_type: string;
	userId: string;
	user: string;
	mrn: string;
}

/**
 * function to get the app environment
 * returns tech if running on localhost else returns tech or com based on hostname
 *
 * @returns 'tech' or 'com'
 */
export const getEnivironment = () => {
	const hostname = window.location.hostname;
	const domain = _.includes(hostname, 'azure.314ecorp')
		? 'azure.314ecorp'
		: `${_.toLower(DEFAULT_APP_NAME)}.314ecorp`;

	if (hostname === 'localhost' || hostname.endsWith('tech')) {
		return {
			env: 'tech',
			domain,
		};
	}
	return {
		env: 'com',
		domain,
	};
};

/**
 * function to get tenant name
 * returns DEFAULT_TENANT_NAME if running on localhost else name of the tenant
 *
 * @returns tenant name
 */
export const getTenantName = () => {
	const hostname = _.get(window, 'location.hostname');
	const isDev = _.includes(hostname, 'localhost');
	const tenant = _.first(_.split(hostname, '.'));
	return isDev ? DEFAULT_TENANT_NAME : tenant ?? '';
};

const dashboardUrl: { [key: string]: { tech: string; com: string } } = {
	hss: {
		tech: 'https://visualize.314ecorp.tech/public/dashboards/rKN5IJaczNMVA2TSuYiRvqvKOK4SssWKEgdg0NIC?org_slug=default&refresh=60',
		com: 'https://visualize.314ecorp.com/public/dashboards/gly8mGBEaY065T6pccokuagLVCUnUyJzmLQEYBCC?org_slug=default&refresh=60',
	},
	demo1: {
		tech: 'https://visualize.314ecorp.tech/public/dashboards/Wy0mEufUdo8dOE8ktkWcYPJ7Qmgz2QX9GOFd0tir?org_slug=default&refresh=60',
		com: 'https://visualize.314ecorp.com/public/dashboards/jGDAW0EjB5hWR3XVK7731ZiQe8z1Y8WvMa9IqMjY?org_slug=default&refresh=60',
	},
};

const adobeClientIds = {
	'azure.314ecorp': {
		com: '95fd2d18d70341f9a04f2344d7804de8',
		tech: '',
	},
	'speki.314ecorp': {
		com: '0c8bd25ce97540f28e103f7a8d293d52',
		tech: 'a60983a0b58f4f2a82d47c6cab518bb3',
	},
	'sidekick.314ecorp': {
		com: '8368a5cb0f9842a3a7a81e63fe3d1c98',
		tech: '5fd2d88fbac34e5880dce77476013ddb',
	},
	'jeeves.314ecorp': {
		com: '6352ce418c8d4c7885f272657730fcae',
		tech: 'bb6a9b0b19c04c31842eb6e4cff80d07',
	},
	'jeevesadmin.314ecorp': {
		com: 'a2bbcc2df4cc4b7c9d5cc5c88ead5da1',
		tech: '272d874017bf44bca0ea3b169946aa46',
	},
};

/**
 * method to get tenant configuration
 */
export const getConfig = () => {
	const { env, domain } = getEnivironment(); // tech or com
	const tenant = getTenantName(); // name of the tenant
	// const baseURL = window.API_BASE_URL ? window.API_BASE_URL : `https://${tenant}.${domain}.${env}`;
	const baseURL = `http://localhost:8000`; //`https://${tenant}.${domain}.${env}`;
	const matomoTokenAuth = env === 'tech' ? '6b8009ff34dacee3420cc5bbff3c3858' : '8e4fb7809d7e81fa81e53df110c5481e';
	let siteId = env === 'tech' ? 1 : 2;

	if (window.MATOMO_SITE_ID) {
		siteId = window.MATOMO_SITE_ID;
	}
	let authClientId = 'app'; // TODO will be changing this to APP_NAME_CLIENT_ID
	try {
		authClientId = sessionStorage.getItem('AUTH_CLIENT') || 'app';
	} catch (e) {
		console.log(e);
	}

	const config: IConfig = {
		keycloak: {
			config: {
				realm: `${_.toLower(DEFAULT_APP_NAME)}_${tenant}`,
				url: window.AUTH_URL ? window.AUTH_URL : `https://auth.314ecorp.${env}/auth`,
				clientId: authClientId,
			},
			initOptions: {
				onLoad: 'login-required',
				checkLoginIframe: false,
				token: '',
			},
		},
		agent: {
			baseURL,
			headers: { 'Content-Type': 'application/json' },
			withCredentials: true,
		},
		matomo: {
			siteId,
			baseUrl: window.MATOMO_API_URL ? window.MATOMO_API_URL : `https://analytics.314ecorp.${env}/`,
			tokenAuth: window.MATOMO_TOKEN_AUTH ? window.MATOMO_TOKEN_AUTH : matomoTokenAuth,
		},
		redashEmbedUrl: _.get(dashboardUrl, [tenant, env]),
		adobeSdkClientId: _.get(adobeClientIds, [domain, env]),
	};
	return config;
};

interface IUser {
	userId: string;
	userName: string;
	patientId: string | undefined;
	patientName: string | undefined;
	email: string;
	roles: string[];
}

const keycloakConfig = getConfig()?.keycloak;
const client = new KeycloakClient({
	keycloak: keycloakConfig.config,
	initOptions: keycloakConfig.initOptions,
});

class AuthHelper {
	authType: 'keycloak' | 'epic';
	userId = '';
	user: IUser = {
		userId: '',
		userName: '',
		patientId: undefined,
		patientName: undefined,
		email: '',
		roles: [],
	};

	constructor() {
		this.authType = 'keycloak';
	}

	refreshToken = async (tokenReponse: any, tokenUri: string) => {
		try {
			const { data } = await axios.post(
				tokenUri,
				{ grant_type: 'refresh_token', refresh_token: tokenReponse.refresh_token },
				{
					headers: {
						Authorization: `Bearer ${tokenReponse.access_token}`,
						'Content-Type': 'application/x-www-form-urlencoded',
					},
				},
			);
			return data;
		} catch (e) {
			console.error('error while refresh ', e);

			return {};
		}
	};

	getUserId = () => {
		return this.userId;
	};

	getEpicTokenResponse = () => {
		try {
			const smartKey: string = JSON.parse(sessionStorage.getItem('SMART_KEY') as string);
			if (smartKey) {
				const { tokenResponse } = JSON.parse(sessionStorage.getItem(smartKey) as string);
				return tokenResponse;
			}
			return {};
		} catch (e) {
			return {};
		}
	};

	getToken = async (): Promise<string> => {
		if (this.authType === 'keycloak') {
			await client.keycloak.updateToken(10);
			const token = client.keycloak.token;
			try {
				const subToken = _.get(_.split(token, '.'), [1]);
				const parsed = subToken ? JSON.parse(atob(subToken)) : { sub: '' };
				this.user = {
					userId: parsed.sub,
					userName: parsed.name,
					patientId: undefined,
					patientName: undefined,
					email: parsed.email,
					roles: _.get(parsed, 'realm_access.roles', []),
				};
				this.userId = parsed.sub;
			} catch (e) {
				console.log('error while parsing token');
			}
			return token as string;
		} else {
			try {
				const tokenResponse = this.getEpicTokenResponse();
				this.user = {
					userId: _.get(tokenResponse, 'userId'),
					userName: _.get(tokenResponse, 'user'),
					patientId: _.get(tokenResponse, 'mrn'),
					patientName: _.get(tokenResponse, 'patientName'),
					email: '',
					roles: [],
				};
				this.userId = _.get(tokenResponse, 'userId');
				return _.get(tokenResponse, 'id_token');
			} catch (err) {
				console.error(err);
				return '';
			}
		}
	};

	getTokenResponse = (): ITokenReponse | undefined => {
		try {
			const { tokenResponse } = JSON.parse(
				sessionStorage.getItem(JSON.parse(sessionStorage.getItem('SMART_KEY') ?? '')) ?? '',
			);
			this.user = {
				userId: _.get(tokenResponse, 'userId'),
				userName: _.get(tokenResponse, 'user'),
				patientId: _.get(tokenResponse, 'mrn'),
				patientName: _.get(tokenResponse, 'patientName'),
				email: '',
				roles: [],
			};
			this.userId = _.get(tokenResponse, 'userId');
			return tokenResponse;
		} catch (err) {
			return {
				access_token: '',
				expires_in: 0,
				id_token: '',
				location: '',
				scope: '',
				smart_style_url: '',
				state: '',
				token_type: '',
				userId: '',
				user: '',
				mrn: '',
			};
		}
	};
}

const authHelper = new AuthHelper();

export default authHelper;
export { client };
