import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { HelpChat } from '@/components/help/HelpChat';
import { product } from '@/config/product';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const primaryLinks = [
	{ to: '/features', label: 'Product' },
	{ to: '/demo', label: 'Demo' },
	{ to: '/start', label: 'Start' },
	{ to: '/pricing', label: 'Pricing' },
];

const footerColumns = [
	{
		title: 'Product',
		links: [
			{ to: '/features', label: 'Features' },
			{ to: '/solutions', label: 'Solutions' },
			{ to: '/demo', label: 'Demo' },
			{ to: '/start', label: 'Get started' },
			{ to: '/ai', label: 'AI layer' },
			{ to: '/whatsapp', label: 'WhatsApp' },
			{ to: '/integrations', label: 'Integrations' },
			{ to: '/compare', label: 'Compare' },
			{ to: '/gst', label: 'GST for India' },
			{ to: '/pricing', label: 'Pricing' },
		],
	},
	{
		title: 'Resources',
		links: [
			{ to: '/customers', label: 'Customers' },
			{ to: '/knowledge', label: 'Knowledge base' },
			{ to: '/faq', label: 'FAQ' },
			{ to: '/security', label: 'Security' },
			{ to: '/changelog', label: 'Changelog' },
		],
	},
	{
		title: 'Company',
		links: [
			{ to: '/about', label: 'About' },
			{ to: '/contact', label: 'Contact' },
			{ to: '/privacy', label: 'Privacy' },
			{ to: '/terms', label: 'Terms' },
			{ to: '/app', label: 'Open app' },
		],
		external: [{ href: `mailto:${product.salesEmail}`, label: 'Email sales' }],
	},
];

const FOOTER_YEAR = 2026;

export function MarketingShell() {
	const [open, setOpen] = useState(false);

	return (
		<div className="min-h-screen bg-paper">
			<header className="sticky top-0 z-30 border-b border-line/70 bg-paper/75 backdrop-blur-xl">
				<div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
					<BrandLogo variant="light" imgClassName="h-8 sm:h-9" showTagline={false} />
					<nav className="hidden items-center gap-1 lg:flex">
						{primaryLinks.map((link) => (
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
						<Link to="/app" className="ml-2">
							<Button variant="primary" size="sm">
								Get started
							</Button>
						</Link>
					</nav>
					<button
						type="button"
						className="rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold lg:hidden"
						aria-expanded={open}
						aria-label="Menu"
						onClick={() => setOpen((v) => !v)}
					>
						{open ? 'Close' : 'Menu'}
					</button>
				</div>
				{open ? (
					<div className="border-t border-line bg-paper px-4 py-3 lg:hidden">
						<div className="flex flex-col gap-1">
							{primaryLinks.map((link) => (
								<Link
									key={link.to}
									to={link.to}
									className="rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-mist"
									onClick={() => setOpen(false)}
								>
									{link.label}
								</Link>
							))}
							{[
								{ to: '/solutions', label: 'Solutions' },
								{ to: '/whatsapp', label: 'WhatsApp' },
								{ to: '/integrations', label: 'Integrations' },
								{ to: '/ai', label: 'AI' },
								{ to: '/gst', label: 'GST' },
								{ to: '/compare', label: 'Compare' },
								{ to: '/faq', label: 'FAQ' },
								{ to: '/knowledge', label: 'Knowledge base' },
								{ to: '/about', label: 'About' },
								{ to: '/contact', label: 'Contact' },
							].map((link) => (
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
						{footerColumns.map((column) => (
							<div key={column.title} className="space-y-2.5">
								<p className="font-semibold text-ink">{column.title}</p>
								{column.links.map((link) => (
									<Link
										key={link.to}
										to={link.to}
										className="block text-muted transition hover:text-ink"
									>
										{link.label}
									</Link>
								))}
								{'external' in column && column.external
									? column.external.map((link) => (
											<a
												key={link.href}
												href={link.href}
												className="block text-muted transition hover:text-ink"
											>
												{link.label}
											</a>
										))
									: null}
							</div>
						))}
					</div>
				</div>
				<div className="border-t border-line">
					<div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between md:px-6">
						<p>
							© {FOOTER_YEAR} {product.builderName}. {product.tagline}.
						</p>
						<div className="flex flex-wrap gap-4">
							<Link to="/privacy" className="hover:text-ink">
								Privacy
							</Link>
							<Link to="/terms" className="hover:text-ink">
								Terms
							</Link>
							<Link to="/security" className="hover:text-ink">
								Security
							</Link>
							<Link to="/contact" className="hover:text-ink">
								Contact
							</Link>
						</div>
					</div>
				</div>
			</footer>
			<HelpChat />
		</div>
	);
}
