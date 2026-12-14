import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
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
	const { pathname } = useLocation();
	const onHero = pathname === '/';

	return (
		<div className="min-h-screen atmosphere">
			<header
				className={cn(
					'relative z-30 border-b transition-[background-color,border-color] duration-300',
					onHero
						? 'absolute inset-x-0 top-0 border-white/10 bg-ink/80 backdrop-blur-md'
						: 'border-line/80 bg-paper/90 backdrop-blur-md',
				)}
			>
				<div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 md:px-6">
					<BrandLogo
						variant={onHero ? 'dark' : 'light'}
						imgClassName="h-9 sm:h-10"
						showTagline={false}
					/>
					<nav className="hidden items-center gap-1 sm:flex">
						{links.map((link) => (
							<NavLink
								key={link.to}
								to={link.to}
								className={({ isActive }) =>
									cn(
										'rounded-[var(--radius-control)] px-3 py-2 text-sm font-semibold transition-colors',
										onHero
											? isActive
												? 'bg-paper/10 text-paper'
												: 'text-paper/75 hover:bg-paper/10 hover:text-paper'
											: isActive
												? 'bg-mist text-ink'
												: 'text-ink-soft hover:bg-mist hover:text-ink',
									)
								}
							>
								{link.label}
							</NavLink>
						))}
						<Link to="/app" className="ml-2">
							<Button variant={onHero ? 'primary' : 'dark'} size="sm">
								Open app
							</Button>
						</Link>
					</nav>
					<button
						type="button"
						className={cn(
							'rounded-[var(--radius-control)] border px-3 py-1.5 text-sm font-semibold sm:hidden',
							onHero ? 'border-paper/30 text-paper' : 'border-line text-ink',
						)}
						aria-expanded={open}
						aria-label="Menu"
						onClick={() => setOpen((v) => !v)}
					>
						{open ? 'Close' : 'Menu'}
					</button>
				</div>
				{open ? (
					<div
						className={cn(
							'border-t px-4 py-3 sm:hidden',
							onHero ? 'border-paper/15 bg-ink/95' : 'border-line bg-paper',
						)}
					>
						<div className="flex flex-col gap-1">
							{links.map((link) => (
								<Link
									key={link.to}
									to={link.to}
									className={cn(
										'rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-semibold',
										onHero ? 'text-paper hover:bg-paper/10' : 'hover:bg-mist',
									)}
									onClick={() => setOpen(false)}
								>
									{link.label}
								</Link>
							))}
							<Link to="/app" onClick={() => setOpen(false)} className="mt-1">
								<Button variant="primary" className="w-full">
									Open app
								</Button>
							</Link>
						</div>
					</div>
				) : null}
			</header>
			<Outlet />
			<footer className="border-t border-line bg-paper">
				<div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:flex-row md:items-end md:justify-between md:px-6">
					<div className="space-y-3">
						<BrandLogo variant="light" to={null} imgClassName="h-9" />
						<p className="max-w-sm text-sm leading-relaxed text-muted">
							{product.name} — company OS for Indian micro Pvt Ltd teams. Built by{' '}
							<a
								className="font-semibold text-ink underline-offset-2 hover:underline"
								href={product.builderUrl}
							>
								{product.builderName}
							</a>
							.
						</p>
					</div>
					<div className="flex flex-wrap gap-4 text-sm font-semibold text-ink-soft">
						<Link to="/features" className="hover:text-ink">
							Features
						</Link>
						<Link to="/pricing" className="hover:text-ink">
							Pricing
						</Link>
						<Link to="/app" className="hover:text-ink">
							Open app
						</Link>
					</div>
				</div>
				<div className="petal-rail h-1 w-full" />
			</footer>
		</div>
	);
}
