/**
 * @author Karthik <karthik.x@314ecorp.com>
 * @description Keycloak Context
 */

import React from 'react';
import { KeycloakInitOptions, KeycloakInstance } from 'keycloak-js';

export interface IKeycloakContext {
	isAuthenticated: boolean;
	keycloak: KeycloakInstance;
	initOptions: KeycloakInitOptions;
}

export default React.createContext<IKeycloakContext>({
	isAuthenticated: false,
	keycloak: {} as KeycloakInstance,
	initOptions: {},
});
