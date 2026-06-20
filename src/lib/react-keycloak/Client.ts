/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description KeycloakClient
 */

import Keycloak, {
	KeycloakConfig,
	KeycloakInitOptions,
	KeycloakLoginOptions,
} from 'keycloak-js';

import { getKeycloakRedirectUri } from 'utils/keycloakRedirect';

interface Config {
	keycloak?: string | KeycloakConfig | undefined;
	initOptions: KeycloakInitOptions;
}

class KeycloakClient {
	keycloak: Keycloak;
	initOptions: KeycloakInitOptions;
	constructor({ keycloak, initOptions }: Config) {
		this.initOptions = initOptions;
		if (!keycloak) {
			throw new Error('Keycloak configuration is required');
		}
		this.keycloak = new Keycloak(keycloak);

		// https://issues.redhat.com/browse/KEYCLOAK-14911
		const login = this.keycloak.login.bind(this.keycloak);
		this.keycloak.login = (options?: KeycloakLoginOptions) => {
			const loginOptions: KeycloakLoginOptions = {
				...options,
				redirectUri: options?.redirectUri ?? getKeycloakRedirectUri(),
				prompt: options?.prompt ?? 'login',
			};
			return login(loginOptions);
		};
	}

	getKeycloak = (): Keycloak => {
		return this.keycloak;
	};

	isAuthenticated = (): boolean => {
		return this.keycloak.authenticated || false;
	};
}

export default KeycloakClient;
