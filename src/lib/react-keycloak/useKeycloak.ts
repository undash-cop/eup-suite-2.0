/**
 * @author Murali <palle.murali@undash-cop.com>
 * @description Keycloak authentication hook
 */

import { useContext } from 'react';
import { KeycloakInitOptions, KeycloakInstance } from 'keycloak-js';

import { IKeycloakContext, KeycloakContext } from './index';

interface UseKeycloakResults {
	keycloak: KeycloakInstance;
	isAuthenticated: KeycloakInstance['authenticated'];
	initOptions: KeycloakInitOptions;
}

const useKeycloak = (): UseKeycloakResults => {
	const { keycloak, initOptions } = useContext<IKeycloakContext>(KeycloakContext);
	return { keycloak, isAuthenticated: keycloak.authenticated, initOptions };
};

export default useKeycloak;
