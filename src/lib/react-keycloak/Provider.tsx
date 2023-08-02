/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Keycloak Provider
 */
import React, { useEffect, useState } from 'react';
import log from 'loglevel';
import { KeycloakInstance } from 'keycloak-js';

import Client from './Client';
import KeycloakContext from './KeycloakContext';

interface KeycloakProps {
	client: Client;
	autoInit?: boolean;
	onReady?: KeycloakInstance['onReady'];
	onSuccess?: (keycloak: KeycloakInstance) => void;
	onError?: KeycloakInstance['onAuthError'];
	onTokenExpired?: KeycloakInstance['onTokenExpired'];
}

const Provider: React.FC<React.PropsWithChildren<KeycloakProps>> = (props) => {
	const { children, client, autoInit, onReady, onTokenExpired, onSuccess, onError } = props;
	const keycloak = client.keycloak;
	const [value, setValue] = useState({ isAuthenticated: false, keycloak, initOptions: client.initOptions });

	useEffect(() => {
		keycloak.onReady = (authenticated?: boolean | undefined) => {
			onReady?.(authenticated);
		};

		keycloak.onAuthSuccess = () => {
			onSuccess?.(keycloak);
			setValue({ ...value, isAuthenticated: true });
		};

		keycloak.onAuthError = (errorData: Keycloak.KeycloakError) => {
			onError?.(errorData);
		};

		keycloak.onTokenExpired = async () => {
			try {
				await keycloak.updateToken(5);
				onTokenExpired?.();
			} catch (ex) {
				keycloak.clearToken();
				log.error(ex);
			}
		};

		if (autoInit) {
			void keycloak.init(client.initOptions);
		}
	}, []);

	const content = autoInit ? value.isAuthenticated ? children : <span>Authenticating...</span> : children;
	return <KeycloakContext.Provider value={value}>{content}</KeycloakContext.Provider>;
};

export default Provider;
