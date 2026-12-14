import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { product } from '@/config/product';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const links = [
	{ to: '/features', label: 'Features' },
	{ to: '/pricing', label: 'Pricing' },
];

export function MarketingShell() {
	const [open, setOpen] = useState(false);

	return (
		<div className="min-h-screen atmosphere">
			<header className="relative z-20 border-b border-line/70 bg-paper/80 backdrop-blur-md">
				<div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
					<BrandLogo variant="light" imgClassName="h-10 sm:h-11" />
					<nav className="hidden items-center gap-6 sm:flex">
						{links.map((link) => (
							<NavLink
								key={link.to}
								to={link.to}
								className={({ isActive }) =>
									cn(
										'text-sm font-medium transition-colors',
										isActive ? 'text-ink' : 'text-ink-soft hover:text-ink',
									)
								}
							>
								{link.label}
							</NavLink>
						))}
						<Link to="/app">
							<Button variant="dark" size="sm">
								Open app
							</Button>
						</Link>
					</nav>
					<button
						type="button"
						className="rounded-[var(--radius-control)] border border-line px-3 py-1.5 text-sm font-semibold sm:hidden"
						aria-expanded={open}
						aria-label="Menu"
						onClick={() => setOpen((v) => !v)}
					>
						{open ? 'Close' : 'Menu'}
					</button>
				</div>
				{open ? (
					<div className="border-t border-line bg-paper px-4 py-3 sm:hidden">
						<div className="flex flex-col gap-2">
							{links.map((link) => (
								<Link
									key={link.to}
									to={link.to}
									className="rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium hover:bg-mist"
									onClick={() => setOpen(false)}
								>
									{link.label}
								</Link>
							))}
							<Link to="/app" onClick={() => setOpen(false)}>
								<Button variant="dark" className="w-full">
									Open app
								</Button>
							</Link>
						</div>
					</div>
				) : null}
			</header>
			<Outlet />
			<footer className="border-t border-line/80 bg-paper/60">
				<div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6">
					<div className="space-y-2">
						<BrandLogo variant="light" to={null} imgClassName="h-9" />
						<p className="text-sm text-muted">
							{product.name} by{' '}
							<a
								className="font-medium text-ink underline-offset-2 hover:underline"
								href={product.builderUrl}
							>
								{product.builderName}
							</a>
						</p>
					</div>
					<p className="text-sm text-muted">{product.tagline}</p>
				</div>
			</footer>
		</div>
	);
}
