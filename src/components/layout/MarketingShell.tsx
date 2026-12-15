import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { product } from '@/config/product';
import { Button } from '@/components/ui/Button';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { cn } from '@/lib/cn';

const links = [
	{ to: '/features', label: 'Product' },
	{ to: '/pricing', label: 'Pricing' },
];

const FOOTER_YEAR = 2026;

export function MarketingShell() {
	const [open, setOpen] = useState(false);

	return (
		<div className="min-h-screen bg-paper">
			<header className="sticky top-0 z-30 border-b border-line/70 bg-paper/75 backdrop-blur-xl">
				<div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
					<BrandLogo variant="light" imgClassName="h-8 sm:h-9" showTagline={false} />
					<nav className="hidden items-center gap-1 sm:flex">
						{links.map((link) => (
							<NavLink
								key={link.to}
								to={link.to}
								className={({ isActive }) =>
									cn(
										'rounded-full px-3.5 py-2 text-sm font-semibold transition-colors',
										isActive ? 'bg-mist text-ink' : 'text-muted hover:bg-mist hover:text-ink',
									)
								}
							>
								{link.label}
							</NavLink>
						))}
						<ThemeSwitcher className="ml-1" />
						<Link to="/app" className="ml-1">
							<Button variant="primary" size="sm">
								Get started
							</Button>
						</Link>
					</nav>
					<div className="flex items-center gap-2 sm:hidden">
						<ThemeSwitcher compact />
						<button
							type="button"
							className="rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold"
							aria-expanded={open}
							aria-label="Menu"
							onClick={() => setOpen((v) => !v)}
						>
							{open ? 'Close' : 'Menu'}
						</button>
					</div>
				</div>
				{open ? (
					<div className="border-t border-line bg-paper px-4 py-3 sm:hidden">
						<div className="flex flex-col gap-1">
							{links.map((link) => (
								<Link
									key={link.to}
									to={link.to}
									className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-mist"
									onClick={() => setOpen(false)}
								>
									{link.label}
								</Link>
							))}
							<Link to="/app" onClick={() => setOpen(false)} className="mt-1">
								<Button variant="primary" className="w-full">
									Get started
								</Button>
							</Link>
						</div>
					</div>
				) : null}
			</header>

			<Outlet />

			<footer className="border-t border-line bg-canvas">
				<div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:flex-row md:items-start md:justify-between md:px-6">
					<div className="max-w-sm space-y-4">
						<BrandLogo variant="light" to={null} imgClassName="h-8" showTagline={false} />
						<p className="text-sm leading-relaxed text-muted">
							{product.name} — the company OS for Indian micro Pvt Ltd teams. Built by{' '}
							<a className="font-semibold text-ink underline-offset-2 hover:underline" href={product.builderUrl}>
								{product.builderName}
							</a>
							.
						</p>
					</div>
					<div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
						<div className="space-y-2.5">
							<p className="font-semibold text-ink">Product</p>
							<Link to="/features" className="block text-muted transition hover:text-ink">
								Features
							</Link>
							<Link to="/pricing" className="block text-muted transition hover:text-ink">
								Pricing
							</Link>
						</div>
						<div className="space-y-2.5">
							<p className="font-semibold text-ink">Workspace</p>
							<Link to="/app" className="block text-muted transition hover:text-ink">
								Open app
							</Link>
							<a href={`mailto:${product.salesEmail}`} className="block text-muted transition hover:text-ink">
								Contact sales
							</a>
						</div>
					</div>
				</div>
				<div className="border-t border-line">
					<p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted md:px-6">
						© {FOOTER_YEAR} {product.builderName}. {product.tagline}.
					</p>
				</div>
			</footer>
		</div>
	);
}
