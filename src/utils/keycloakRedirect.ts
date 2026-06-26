const SECURE_APP_PATH = '/ui';

export const getKeycloakRedirectUri = (): string => {
	if (typeof window === 'undefined') {
		return '';
	}

	const { origin, hostname } = window.location;

	if (hostname === 'localhost' || hostname.endsWith('.undash-cop.com')) {
		return `${origin}${SECURE_APP_PATH}`;
	}

	const path = window.location.pathname.replace(/\/$/, '');
	return path ? `${origin}${path}` : origin;
};

export const hasOAuthCallback = (): boolean =>
	/[?#&](code|error|state)=/.test(`${window.location.search}${window.location.hash}`);

export const clearOAuthCallbackFromUrl = (): void => {
	window.history.replaceState(window.history.state, '', getKeycloakRedirectUri());
};

export const redirectOAuthCallbackToSecureApp = (): boolean => {
	const { hash, search, pathname, origin, hostname } = window.location;
	if (!hasOAuthCallback()) {
		return false;
	}

	if (pathname === SECURE_APP_PATH || pathname.startsWith(`${SECURE_APP_PATH}/`)) {
		return false;
	}

	if (hostname === 'localhost' || hostname.endsWith('.undash-cop.com')) {
		window.location.replace(`${origin}${SECURE_APP_PATH}${search}${hash}`);
		return true;
	}

	return false;
};

export const clearKeycloakCallbackStorage = (): void => {
	try {
		const keysToRemove: string[] = [];
		for (let i = 0; i < localStorage.length; i += 1) {
			const key = localStorage.key(i);
			if (key?.startsWith('kc-callback-')) {
				keysToRemove.push(key);
			}
		}
		keysToRemove.forEach((key) => localStorage.removeItem(key));
	} catch {
		// ignore
	}
};
