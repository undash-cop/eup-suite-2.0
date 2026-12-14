import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { BrandLogo } from '@/components/brand/BrandLogo';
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
	dark,
}: {
	items: NavItemExtra[];
	onNavigate?: () => void;
	dark?: boolean;
}) {
	const groups = groupNav(items);
	return (
		<nav className="flex-1 space-y-5 overflow-y-auto px-1">
			{Object.entries(groups).map(([group, groupItems]) => (
				<div key={group}>
					{group !== 'Main' ? (
						<p
							className={cn(
								'mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em]',
								dark ? 'text-paper/40' : 'text-muted',
							)}
						>
							{group}
						</p>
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
											'relative block rounded-[var(--radius-control)] px-3 py-2 text-sm font-semibold transition-colors',
											dark
												? isActive
													? 'bg-paper/12 text-paper'
													: item.secondary
														? 'text-paper/45 hover:bg-paper/8 hover:text-paper/80'
														: 'text-paper/70 hover:bg-paper/8 hover:text-paper'
												: isActive
													? 'bg-ink text-paper'
													: item.secondary
														? 'text-muted hover:bg-mist'
														: 'text-ink-soft hover:bg-mist',
											isActive && dark ? 'before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-teal' : null,
										)
									}
								>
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
		<div className="min-h-screen app-surface">
			<div className="mx-auto flex min-h-screen max-w-[1500px]">
				<aside className="sticky top-0 hidden h-screen w-[15.75rem] shrink-0 flex-col bg-ink px-3 py-5 text-paper md:flex">
					<div className="petal-rail absolute inset-y-0 left-0 w-1" aria-hidden />
					<div className="relative px-2 pb-2">
						<BrandLogo variant="dark" to="/app" imgClassName="h-9" showTagline />
					</div>
					<div className="relative mt-6 flex min-h-0 flex-1 flex-col">
						<NavGroups items={navItems} dark />
					</div>
					<div className="relative mt-4 space-y-3 border-t border-paper/10 px-2 pt-4">
						<div>
							<p className="truncate text-sm font-semibold text-paper">
								{auth.profile?.name ?? 'Signed in'}
							</p>
							<p className="truncate text-xs text-paper/50">{auth.profile?.email}</p>
						</div>
						<Button
							variant="ghost"
							className="w-full border-paper/15 text-paper hover:bg-paper/10"
							onClick={() => auth.logout()}
						>
							Sign out
						</Button>
					</div>
				</aside>

				<main className="flex min-w-0 flex-1 flex-col">
					<div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-paper/95 px-4 py-3 backdrop-blur md:hidden">
						<div className="flex min-w-0 items-center gap-3">
							<button
								type="button"
								className="rounded-[var(--radius-control)] border border-line px-2.5 py-1.5 text-xs font-bold"
								aria-expanded={menuOpen}
								onClick={() => setMenuOpen(true)}
							>
								Menu
							</button>
							<BrandLogo variant="mark" to="/app" compact showTagline={false} imgClassName="h-7 w-7" />
						</div>
						<Button variant="ghost" size="sm" onClick={() => auth.logout()}>
							Sign out
						</Button>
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
							className="fixed inset-0 z-40 bg-ink/50 md:hidden"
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
							className="fixed inset-y-0 left-0 z-50 flex w-[17rem] flex-col bg-ink px-3 py-5 text-paper md:hidden"
						>
							<div className="mb-4 flex items-center justify-between gap-2 px-2">
								<BrandLogo variant="dark" to={null} imgClassName="h-9" showTagline={false} />
								<button
									type="button"
									className="text-sm text-paper/60"
									onClick={() => setMenuOpen(false)}
								>
									Close
								</button>
							</div>
							<NavGroups items={navItems} dark onNavigate={() => setMenuOpen(false)} />
						</motion.aside>
					</>
				) : null}
			</AnimatePresence>
		</div>
	);
}
