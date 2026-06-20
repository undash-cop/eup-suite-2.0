import _ from 'lodash';
import axios from 'axios';

// import isLaunchedFromEpic from 'utils/isLaunchedFromEpic';
import { DEFAULT_APP_NAME, DEFAULT_SERVER_URL } from './constants';
import { KeycloakClient } from 'app-ui/lib/react-keycloak';

export { getKeycloakRedirectUri } from './keycloakRedirect';

type KeycloakServerConfig = import('keycloak-js').KeycloakServerConfig;

interface Config extends KeycloakServerConfig {
	issuer?: string;
}

interface IConfig {
	keycloak: {
		config: Config;
		initOptions: import('keycloak-js').KeycloakInitOptions;
	};
	agent: IAxiosRequestConfig;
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
	const domain = `${_.toLower(DEFAULT_APP_NAME)}.undash-cop`;

	if (hostname === 'localhost' || hostname.endsWith('tech')) {
		return {
			env: 'com',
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
 * returns DEFAULT_APP_NAME if running on localhost else name of the tenant
 *
 * @returns tenant name
 */
export const getTenantName = () => {
	const hostname = _.get(window, 'location.hostname');
	const isDev = _.includes(hostname, 'localhost');
	const tenant = _.first(_.split(hostname, '.'));
	return isDev ? DEFAULT_APP_NAME : tenant ?? '';
};

/**
 * method to get tenant configuration
 */
export const getConfig = () => {
	// const { env, domain } = getEnivironment(); // tech or com
	// const baseURL = window.API_BASE_URL ? window.API_BASE_URL : `https://${tenant}.${domain}.${env}`;
	const baseURL = DEFAULT_SERVER_URL;

	let authClientId = 'app'; // TODO will be changing this to APP_NAME_CLIENT_ID
	try {
		authClientId = sessionStorage.getItem('AUTH_CLIENT') || 'app';
	} catch (e) {
		// eslint-disable-next-line no-console
		console.error(e);
	}

	const config: IConfig = {
		keycloak: {
			config: {
				realm: 'eup',
				url: window.AUTH_URL ? window.AUTH_URL : 'https://secure.undash-cop.com',
				clientId: authClientId,
			},
			initOptions: {
				onLoad: 'login-required',
				checkLoginIframe: false,
				pkceMethod: 'S256',
				enableLogging: window.location.hostname === 'localhost',
			},
		},
		agent: {
			baseURL,
			headers: { 'Content-Type': 'application/json' },
			withCredentials: true,
		},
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
				// eslint-disable-next-line no-console
				console.error('error while parsing token');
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
