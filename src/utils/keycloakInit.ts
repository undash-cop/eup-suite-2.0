import Keycloak, { KeycloakInitOptions } from 'keycloak-js';

let initPromise: Promise<boolean> | null = null;
let initFailed = false;

export const initKeycloakOnce = (
	keycloak: Keycloak,
	options: KeycloakInitOptions,
): Promise<boolean> => {
	if (keycloak.authenticated) {
		return Promise.resolve(true);
	}

	if (initFailed) {
		return Promise.reject(new Error('Keycloak authentication failed'));
	}

	if (!initPromise) {
		initPromise = keycloak.init(options).catch((error: unknown) => {
			initFailed = true;
			throw error;
		});
	}

	return initPromise;
};

export const hasKeycloakInitFailed = (): boolean => initFailed;

export const resetKeycloakInitState = (): void => {
	initPromise = null;
	initFailed = false;
};
