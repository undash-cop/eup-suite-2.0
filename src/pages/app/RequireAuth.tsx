import { AuthProvider, useAuth } from '@/lib/auth';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import type { ReactNode } from 'react';

function Gate({ children }: { children: ReactNode }) {
	const auth = useAuth();
	if (!auth.ready) {
		return <LoadingScreen title="Signing you in" detail="Checking the company session before the workspace opens." />;
	}
	if (!auth.authenticated) {
		return (
			<LoadingScreen
				title="Authentication required"
				detail="Redirecting to secure sign-in."
			/>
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
