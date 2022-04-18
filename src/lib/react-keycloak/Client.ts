/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description KeycloakClient
 */

import KeycloakJS, { KeycloakInstance, KeycloakInitOptions } from 'keycloak-js';
import { set } from 'lodash';

interface Config {
	keycloak?: string | KeycloakJS.KeycloakConfig | undefined;
	initOptions: KeycloakInitOptions;
}

class KeycloakClient {
	keycloak: KeycloakInstance;
	initOptions: KeycloakInitOptions;
	constructor({ keycloak, initOptions }: Config) {
		this.initOptions = initOptions;
		this.keycloak = KeycloakJS(keycloak);

		// https://issues.redhat.com/browse/KEYCLOAK-14911
		const login = this.keycloak.login;
		set(this.keycloak, 'login', (options = {}) => {
			set(options, 'prompt', 'select_account');
			return login(options);
		});
	}

	getKeycloak = (): KeycloakInstance => {
		return this.keycloak;
	};

	isAuthenticated = (): boolean => {
		return this.keycloak.authenticated || false;
	};
}

export default KeycloakClient;
