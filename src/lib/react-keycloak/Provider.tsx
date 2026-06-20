/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Keycloak Provider
 */
import React, { useEffect, useRef, useState } from 'react';
import log from 'loglevel';
import Keycloak, { KeycloakError, KeycloakInitOptions } from 'keycloak-js';

import Client from './Client';
import KeycloakContext from './KeycloakContext';
import {
	clearKeycloakCallbackStorage,
	clearOAuthCallbackFromUrl,
	getKeycloakRedirectUri,
	hasOAuthCallback,
} from 'utils/keycloakRedirect';
import { getLastKeycloakTokenError } from 'utils/keycloakTokenDiagnostics';
import { hasKeycloakInitFailed, initKeycloakOnce, resetKeycloakInitState } from 'utils/keycloakInit';

interface KeycloakProps {
	client: Client;
	autoInit?: boolean;
	onReady?: Keycloak['onReady'];
	onSuccess?: (keycloak: Keycloak) => void;
	onError?: Keycloak['onAuthError'];
	onTokenExpired?: Keycloak['onTokenExpired'];
}

const buildInitOptions = (options: KeycloakInitOptions): KeycloakInitOptions => ({
	...options,
	pkceMethod: 'S256',
	redirectUri: getKeycloakRedirectUri(),
});

const formatAuthError = (redirectUri: string, tokenError: string | null): string => {
	if (tokenError?.includes('unauthorized_client')) {
		return (
			`Keycloak client "app" must be a public client (Client authentication OFF). ` +
			`Redirect URI: ${redirectUri}`
		);
	}
	if (tokenError?.includes('redirect_uri')) {
		return `Add redirect URI "${redirectUri}" to Keycloak client "app" (realm eup).`;
	}
	if (!tokenError) {
		return (
			`Sign-in failed (invalid nonce / adapter mismatch). Upgrade keycloak-js to v24+ or add the ` +
			`"Nonce backwards compatible" mapper on Keycloak client "app" (realm eup). Redirect URI: ${redirectUri}`
		);
	}
	return `Sign-in failed. Add redirect URI "${redirectUri}" to Keycloak client "app" (realm eup). Server response: ${tokenError}`;
};

const Provider: React.FC<React.PropsWithChildren<KeycloakProps>> = (props) => {
	const { children, client, autoInit, onReady, onTokenExpired, onSuccess, onError } = props;
	const keycloak = client.keycloak;
	const [value, setValue] = useState({ isAuthenticated: false, keycloak, initOptions: client.initOptions });
	const [authError, setAuthError] = useState<string | null>(() =>
		hasKeycloakInitFailed() ? formatAuthError(getKeycloakRedirectUri(), getLastKeycloakTokenError()) : null,
	);
	const started = useRef(false);

	useEffect(() => {
		if (!autoInit || started.current) {
			return;
		}
		started.current = true;

		keycloak.onReady = (authenticated?: boolean | undefined) => {
			onReady?.(authenticated);
		};

		keycloak.onAuthSuccess = () => {
			clearOAuthCallbackFromUrl();
			onSuccess?.(keycloak);
			setValue((prev) => ({ ...prev, isAuthenticated: true }));
			setAuthError(null);
		};

		keycloak.onAuthError = (errorData?: KeycloakError) => {
			log.error('Keycloak authentication error', errorData);
			if (errorData) {
				onError?.(errorData);
			}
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

		if (keycloak.authenticated) {
			onSuccess?.(keycloak);
			setValue((prev) => ({ ...prev, isAuthenticated: true }));
			return;
		}

		if (hasKeycloakInitFailed()) {
			return;
		}

		if (!hasOAuthCallback()) {
			clearKeycloakCallbackStorage();
		}

		void initKeycloakOnce(keycloak, buildInitOptions(client.initOptions))
			.then((authenticated) => {
				if (authenticated) {
					clearOAuthCallbackFromUrl();
					onSuccess?.(keycloak);
					setValue((prev) => ({ ...prev, isAuthenticated: true }));
				}
			})
			.catch((error) => {
				const redirectUri = getKeycloakRedirectUri();
				const tokenError = getLastKeycloakTokenError();
				log.error('Keycloak initialization failed', {
					error,
					tokenError,
					redirectUri,
					url: window.location.href,
				});
				setAuthError(formatAuthError(redirectUri, tokenError));
				onError?.(error as KeycloakError);
			});
	}, []);

	const handleTryAgain = (): void => {
		clearKeycloakCallbackStorage();
		resetKeycloakInitState();
		window.location.assign(getKeycloakRedirectUri());
	};

	if (authError) {
		return (
			<div style={{ padding: 24, maxWidth: 560, margin: '40px auto', fontFamily: 'sans-serif' }}>
				<h2>Authentication error</h2>
				<p>{authError}</p>
				<button type="button" onClick={handleTryAgain}>
					Try again
				</button>
			</div>
		);
	}

	const content = autoInit ? value.isAuthenticated ? children : <span>Authenticating...</span> : children;
	return <KeycloakContext.Provider value={value}>{content}</KeycloakContext.Provider>;
};

export default Provider;
