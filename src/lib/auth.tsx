import Keycloak from 'keycloak-js';
import {
	createContext,
	useContext,
	useEffect,
	useMemo,
	useState,
	type ReactNode,
} from 'react';
import { runtime } from '@/config/runtime';
import { trackLogin } from '@/lib/analytics';
import { setApiTokenProvider } from '@/lib/api';

type AuthState = {
	ready: boolean;
	authenticated: boolean;
	token?: string;
	profile?: {
		name?: string;
		email?: string;
	};
	login: () => void;
	logout: () => void;
	keycloak?: Keycloak;
};

const AuthContext = createContext<AuthState | null>(null);

/** Profile from ID/access token claims — avoids Keycloak /account, which 401s without CORS when the SPA token lacks the account audience. */
function profileFromToken(kc: Keycloak): AuthState['profile'] {
	const claims = (kc.idTokenParsed || kc.tokenParsed || {}) as Record<string, unknown>;
	const given = typeof claims.given_name === 'string' ? claims.given_name : '';
	const family = typeof claims.family_name === 'string' ? claims.family_name : '';
	const full = [given, family].filter(Boolean).join(' ');
	const name =
		full ||
		(typeof claims.name === 'string' ? claims.name : undefined) ||
		(typeof claims.preferred_username === 'string' ? claims.preferred_username : undefined);
	const email = typeof claims.email === 'string' ? claims.email : undefined;
	return { name, email };
}

export function AuthProvider({
	children,
	requireAuth,
}: {
	children: ReactNode;
	requireAuth: boolean;
}) {
	const [ready, setReady] = useState(!requireAuth);
	const [authenticated, setAuthenticated] = useState(false);
	const [token, setToken] = useState<string>();
	const [profile, setProfile] = useState<AuthState['profile']>();
	const [keycloak, setKeycloak] = useState<Keycloak>();

	useEffect(() => {
		if (!requireAuth) {
			return;
		}

		const kc = new Keycloak({
			url: runtime.authUrl(),
			realm: runtime.keycloakRealm,
			clientId: runtime.keycloakClientId,
		});

		let refreshTimer: number | undefined;

		kc.init({
			onLoad: 'login-required',
			pkceMethod: 'S256',
			checkLoginIframe: false,
			// Keycloak rejects a redirect URI that still carries ?error= from a failed return.
			redirectUri: `${window.location.origin}${window.location.pathname}`,
		})
			.then((ok) => {
				setKeycloak(kc);
				setAuthenticated(ok);
				setToken(kc.token);
				setApiTokenProvider(() => kc.token);
				if (ok) {
					setProfile(profileFromToken(kc));
					trackLogin();
				}
				setReady(true);

				refreshTimer = window.setInterval(() => {
					kc.updateToken(30)
						.then((refreshed) => {
							if (refreshed) {
								setToken(kc.token);
								setProfile(profileFromToken(kc));
							}
						})
						.catch(() => kc.login());
				}, 20_000);
			})
			.catch(() => {
				setReady(true);
				setAuthenticated(false);
			});

		return () => {
			if (refreshTimer) {
				window.clearInterval(refreshTimer);
			}
		};
	}, [requireAuth]);

	const value = useMemo<AuthState>(
		() => ({
			ready,
			authenticated,
			token,
			profile,
			keycloak,
			login: () =>
				keycloak?.login({ redirectUri: `${window.location.origin}${window.location.pathname}` }) ??
				window.location.assign('/app'),
			logout: () =>
				keycloak?.logout({ redirectUri: runtime.appUrl() }) ??
				window.location.assign('/'),
		}),
		[ready, authenticated, token, profile, keycloak],
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	const ctx = useContext(AuthContext);
	if (!ctx) {
		throw new Error('useAuth must be used within AuthProvider');
	}
	return ctx;
}
