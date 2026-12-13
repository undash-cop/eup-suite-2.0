import { motion } from 'framer-motion';
import { NavLink, Outlet } from 'react-router-dom';
import { appNav, product } from '@/config/product';
import { useAuth } from '@/lib/auth';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';

export function AppShell() {
	const auth = useAuth();

	const groups = appNav.reduce<Record<string, typeof appNav>>((acc, item) => {
		const key = item.group ?? 'Main';
		acc[key] = acc[key] ? [...acc[key], item] : [item];
		return acc;
	}, {});

	return (
		<div className="min-h-screen atmosphere">
			<div className="mx-auto flex min-h-screen max-w-[1400px]">
				<aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line/80 bg-paper/70 px-4 py-6 backdrop-blur-md md:flex">
					<div className="px-2">
						<p className="font-display text-xl font-extrabold tracking-tight">{product.name}</p>
						<p className="mt-1 text-xs text-muted">Company OS</p>
					</div>
					<nav className="mt-8 flex-1 space-y-6 overflow-y-auto px-1">
						{Object.entries(groups).map(([group, items]) => (
							<div key={group}>
								{group !== 'Main' ? (
									<p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
										{group}
									</p>
								) : null}
								<ul className="space-y-1">
									{items.map((item) => (
										<li key={item.to}>
											<NavLink
												to={item.to}
												end={item.to === '/app'}
												className={({ isActive }) =>
													cn(
														'block rounded-xl px-3 py-2 text-sm font-medium transition-colors',
														isActive
															? 'bg-ink text-paper'
															: 'text-ink-soft hover:bg-mist',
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
					<div className="mt-4 space-y-3 border-t border-line px-2 pt-4">
						<div>
							<p className="text-sm font-semibold">{auth.profile?.name ?? 'Signed in'}</p>
							<p className="text-xs text-muted">{auth.profile?.email}</p>
						</div>
						<Button variant="ghost" className="w-full" onClick={() => auth.logout()}>
							Sign out
						</Button>
					</div>
				</aside>

				<main className="flex-1 px-4 py-6 md:px-8 md:py-8">
					<div className="mb-6 flex items-center justify-between md:hidden">
						<p className="font-display text-lg font-bold">{product.name}</p>
						<Button variant="ghost" onClick={() => auth.logout()}>
							Sign out
						</Button>
					</div>
					<nav className="mb-6 flex gap-2 overflow-x-auto pb-2 md:hidden">
						{appNav.map((item) => (
							<NavLink
								key={item.to}
								to={item.to}
								end={item.to === '/app'}
								className={({ isActive }) =>
									cn(
										'whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold',
										isActive ? 'bg-ink text-paper' : 'bg-mist text-ink',
									)
								}
							>
								{item.label}
							</NavLink>
						))}
					</nav>
					<motion.div
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3 }}
					>
						<Outlet />
					</motion.div>
				</main>
			</div>
		</div>
	);
}
