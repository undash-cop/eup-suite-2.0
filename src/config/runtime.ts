const fallbackApp = 'https://eup.undash-cop.com';
const fallbackAuth = 'https://secure.undash-cop.com';
const fallbackApi = 'https://fast-eup-server.undash-cop.com';

export const runtime = {
	appUrl: () => window.APP_URL || fallbackApp,
	authUrl: () => window.AUTH_URL || fallbackAuth,
	apiBaseUrl: () => window.API_BASE_URL || fallbackApi,
	apiPrefix: () => window.API_PREFIX || '/api/v2',
	apiRoot: () => `${runtime.apiBaseUrl()}${runtime.apiPrefix()}`,
	keycloakRealm: window.KEYCLOAK_REALM || 'eup-suite',
	keycloakClientId: window.KEYCLOAK_CLIENT_ID || 'app',
};
