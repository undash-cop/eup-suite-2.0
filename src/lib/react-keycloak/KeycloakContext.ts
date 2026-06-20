/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Keycloak Context
 */

import React from 'react';
import Keycloak, { KeycloakInitOptions } from 'keycloak-js';

export interface IKeycloakContext {
	isAuthenticated: boolean;
	keycloak: Keycloak;
	initOptions: KeycloakInitOptions;
}

export default React.createContext<IKeycloakContext>({
	isAuthenticated: false,
	keycloak: {} as Keycloak,
	initOptions: {},
});
