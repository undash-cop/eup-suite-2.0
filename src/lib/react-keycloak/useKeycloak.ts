/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Keycloak authentication hook
 */

import { useContext } from 'react';
import Keycloak, { KeycloakInitOptions } from 'keycloak-js';

import { IKeycloakContext, KeycloakContext } from './index';

interface UseKeycloakResults {
	keycloak: Keycloak;
	isAuthenticated: Keycloak['authenticated'];
	initOptions: KeycloakInitOptions;
}

const useKeycloak = (): UseKeycloakResults => {
	const { keycloak, initOptions } = useContext<IKeycloakContext>(KeycloakContext);
	return { keycloak, isAuthenticated: keycloak.authenticated, initOptions };
};

export default useKeycloak;
