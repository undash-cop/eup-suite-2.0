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
		})
			.then(async (ok) => {
				setKeycloak(kc);
				setAuthenticated(ok);
				setToken(kc.token);
				setApiTokenProvider(() => kc.token);
				if (ok) {
					try {
						const p = await kc.loadUserProfile();
						setProfile({
							name: [p.firstName, p.lastName].filter(Boolean).join(' ') || p.username,
							email: p.email,
						});
					} catch {
						setProfile({ name: kc.tokenParsed?.preferred_username as string | undefined });
					}
				}
				setReady(true);

				refreshTimer = window.setInterval(() => {
					kc.updateToken(30)
						.then((refreshed) => {
							if (refreshed) {
								setToken(kc.token);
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
			login: () => keycloak?.login() ?? window.location.assign('/app'),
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
