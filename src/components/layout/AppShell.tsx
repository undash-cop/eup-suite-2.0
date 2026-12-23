import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { CommandPaletteProvider, CommandPaletteTrigger } from '@/components/app/CommandPalette';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { AppIcon, navIconByPath } from '@/components/icons/AppIcon';
import { HelpChat } from '@/components/help/HelpChat';
import { appNav, type NavItemExtra } from '@/config/product';
import { useAuth } from '@/lib/auth';
import { cn } from '@/lib/cn';
import { v2, type Organization } from '@/lib/api';
import { useSafeQuery } from '@/lib/query';
import { Button } from '@/components/ui/Button';

function groupNav(items: NavItemExtra[]) {
	return items.reduce<Record<string, NavItemExtra[]>>((acc, item) => {
		const key = item.group ?? 'Main';
		acc[key] = acc[key] ? [...acc[key], item] : [item];
		return acc;
	}, {});
}

function NavGroups({
	items,
	onNavigate,
}: {
	items: NavItemExtra[];
	onNavigate?: () => void;
}) {
	const groups = groupNav(items);
	return (
		<nav className="flex-1 space-y-5 overflow-y-auto px-1">
			{Object.entries(groups).map(([group, groupItems]) => (
				<div key={group}>
					{group !== 'Main' ? (
						<p className="mb-2 px-3 text-[11px] font-semibold text-muted">{group}</p>
					) : null}
					<ul className="space-y-0.5">
						{groupItems.map((item) => (
							<li key={item.to}>
								<NavLink
									to={item.to}
									end={item.to === '/app'}
									onClick={onNavigate}
									className={({ isActive }) =>
										cn(
											'flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors',
											isActive
												? 'bg-[var(--accent-soft)] text-teal-deep'
												: item.secondary
													? 'text-muted hover:bg-mist/70'
													: 'text-ink-soft hover:bg-mist/70 hover:text-ink',
										)
									}
								>
									<AppIcon name={navIconByPath[item.to] ?? 'home'} />
									{item.label}
								</NavLink>
							</li>
						))}
					</ul>
				</div>
			))}
		</nav>
	);
}

export function AppShell() {
	const auth = useAuth();
	const location = useLocation();
	const [menuOpen, setMenuOpen] = useState(false);
	const org = useSafeQuery(
		['organization'],
		v2.organization,
		{ legal_name: '', gstin: null } as Organization,
	);
	const hasGstin = Boolean(org.data?.gstin?.trim());
	const navItems = useMemo(
		() => appNav.filter((item) => !(item.hideWhenGstin && hasGstin)),
		[hasGstin],
	);

	return (
		<CommandPaletteProvider>
			<div className="min-h-screen app-surface">
				<div className="mx-auto flex min-h-screen max-w-[1500px]">
					<aside className="sticky top-0 hidden h-screen w-[15.5rem] shrink-0 flex-col border-r border-line bg-paper px-3 py-5 md:flex">
						<div className="px-2 pb-2">
							<BrandLogo variant="light" to="/app" imgClassName="h-8" showTagline={false} />
							<p className="mt-2 px-0.5 text-xs text-muted">Company OS</p>
						</div>
						<div className="mt-5 flex min-h-0 flex-1 flex-col">
							<NavGroups items={navItems} />
						</div>
						<div className="mt-4 space-y-3 border-t border-line px-2 pt-4">
							<div>
								<p className="truncate text-sm font-semibold">{auth.profile?.name ?? 'Signed in'}</p>
								<p className="truncate text-xs text-muted">{auth.profile?.email}</p>
							</div>
							<Button variant="ghost" className="w-full !rounded-xl" onClick={() => auth.logout()}>
								Sign out
							</Button>
						</div>
					</aside>

					<main className="flex min-w-0 flex-1 flex-col">
						<div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-paper/90 px-4 py-3 backdrop-blur md:hidden">
							<div className="flex min-w-0 items-center gap-3">
								<button
									type="button"
									className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold"
									aria-expanded={menuOpen}
									onClick={() => setMenuOpen(true)}
								>
									Menu
								</button>
								<BrandLogo variant="mark" to="/app" compact showTagline={false} imgClassName="h-7 w-7" />
							</div>
							<Button variant="ghost" size="sm" className="!rounded-xl" onClick={() => auth.logout()}>
								Sign out
							</Button>
						</div>

						<div className="hidden items-center justify-end gap-2 border-b border-line bg-paper/80 px-8 py-2.5 backdrop-blur md:flex">
							<CommandPaletteTrigger />
						</div>

						<div className="flex-1 px-4 py-5 md:px-8 md:py-8">
							<motion.div
								key={location.pathname}
								initial={{ opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.22 }}
								className="mx-auto max-w-6xl"
							>
								<Outlet />
							</motion.div>
						</div>
					</main>
				</div>

				<AnimatePresence>
					{menuOpen ? (
						<>
							<motion.button
								type="button"
								aria-label="Close menu"
								className="fixed inset-0 z-40 bg-ink/30 md:hidden"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								onClick={() => setMenuOpen(false)}
							/>
							<motion.aside
								initial={{ x: '-100%' }}
								animate={{ x: 0 }}
								exit={{ x: '-100%' }}
								transition={{ type: 'spring', stiffness: 380, damping: 36 }}
								className="fixed inset-y-0 left-0 z-50 flex w-[17rem] flex-col border-r border-line bg-paper px-3 py-5 md:hidden"
							>
								<div className="mb-4 flex items-center justify-between gap-2 px-2">
									<BrandLogo variant="light" to={null} imgClassName="h-8" showTagline={false} />
									<button type="button" className="text-sm text-muted" onClick={() => setMenuOpen(false)}>
										Close
									</button>
								</div>
								<NavGroups items={navItems} onNavigate={() => setMenuOpen(false)} />
							</motion.aside>
						</>
					) : null}
				</AnimatePresence>
			</div>
			<HelpChat signedIn accountEmail={auth.profile?.email} />
		</CommandPaletteProvider>
	);
}
