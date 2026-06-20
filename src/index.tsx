/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Entry point to EUP Suite
 */

import { installKeycloakTokenDiagnostics } from 'app-ui/utils/keycloakTokenDiagnostics';
import { redirectOAuthCallbackToSecureApp } from 'app-ui/utils/keycloakRedirect';

installKeycloakTokenDiagnostics();

if (!redirectOAuthCallbackToSecureApp()) {
	// eslint-disable-next-line @typescript-eslint/no-require-imports
	require('./bootstrap');
}
