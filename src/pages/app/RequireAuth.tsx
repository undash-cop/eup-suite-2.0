import { AuthProvider, useAuth } from '@/lib/auth';
import type { ReactNode } from 'react';

function Gate({ children }: { children: ReactNode }) {
	const auth = useAuth();
	if (!auth.ready) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center">
				<p className="font-display text-xl font-bold text-ink">Signing you in…</p>
			</div>
		);
	}
	if (!auth.authenticated) {
		return (
			<div className="atmosphere flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
				<p className="font-display text-2xl font-bold">Authentication required</p>
				<p className="text-muted">Redirecting to secure sign-in.</p>
			</div>
		);
	}
	return children;
}

export function RequireAuth({ children }: { children: ReactNode }) {
	return (
		<AuthProvider requireAuth>
			<Gate>{children}</Gate>
		</AuthProvider>
	);
}
