import { Link, Outlet } from 'react-router-dom';
import { product } from '@/config/product';
import { Button } from '@/components/ui/Button';

export function MarketingShell() {
	return (
		<div className="min-h-screen atmosphere">
			<header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-5 md:px-6">
				<Link to="/" className="font-display text-xl font-extrabold tracking-tight">
					{product.name}
				</Link>
				<nav className="flex items-center gap-2 sm:gap-3">
					<Link
						to="/features"
						className="hidden text-sm font-medium text-ink-soft hover:text-ink sm:inline"
					>
						Features
					</Link>
					<Link
						to="/pricing"
						className="hidden text-sm font-medium text-ink-soft hover:text-ink sm:inline"
					>
						Pricing
					</Link>
					<Link to="/app">
						<Button variant="dark">Open app</Button>
					</Link>
				</nav>
			</header>
			<Outlet />
			<footer className="mx-auto max-w-6xl px-4 py-12 text-sm text-muted md:px-6">
				<p>
					{product.name} by{' '}
					<a className="font-medium text-ink underline-offset-2 hover:underline" href={product.builderUrl}>
						{product.builderName}
					</a>
				</p>
			</footer>
		</div>
	);
}
