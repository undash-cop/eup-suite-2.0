import { motion } from 'framer-motion';

/** Elevated product canvas — theme-aware SaaS showcase. */
export function ProductHeroVisual() {
	return (
		<div className="relative h-full w-full overflow-hidden bg-canvas">
			<div
				className="pointer-events-none absolute inset-0"
				style={{
					background:
						'radial-gradient(ellipse 70% 55% at 20% 10%, var(--atmos-a), transparent 60%), radial-gradient(ellipse 55% 45% at 85% 20%, var(--atmos-b), transparent 55%)',
				}}
			/>
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
				className="absolute inset-4 overflow-hidden rounded-2xl border border-line bg-paper shadow-[var(--shadow-lift)] sm:inset-6 md:inset-8"
			>
				<div className="flex h-full min-h-0">
					<aside className="hidden w-[11.5rem] shrink-0 flex-col bg-ink p-4 text-paper sm:flex">
						<p className="font-display text-sm font-bold">EUP Suite</p>
						<p className="mt-1 text-[11px] text-paper/45">Company OS</p>
						<div className="mt-6 space-y-1.5">
							{[
								{ label: 'Home', active: true },
								{ label: 'Tasks' },
								{ label: 'Projects' },
								{ label: 'Leads' },
								{ label: 'Invoices' },
								{ label: 'ATS' },
							].map((item) => (
								<div
									key={item.label}
									className={
										item.active
											? 'rounded-lg bg-teal px-2.5 py-1.5 text-xs font-semibold'
											: 'rounded-lg px-2.5 py-1.5 text-xs font-medium text-paper/55'
									}
								>
									{item.label}
								</div>
							))}
						</div>
					</aside>

					<div className="flex min-w-0 flex-1 flex-col bg-canvas">
						<header className="flex items-center justify-between gap-3 border-b border-line bg-paper px-4 py-3">
							<div>
								<div className="h-2.5 w-36 rounded-full bg-line/80" />
								<div className="mt-2 h-2 w-24 rounded-full bg-mist" />
							</div>
							<motion.div
								animate={{ scale: [1, 1.03, 1] }}
								transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
								className="rounded-full bg-teal px-3 py-1.5 text-[11px] font-bold text-paper"
							>
								AI brief
							</motion.div>
						</header>

						<div className="grid flex-1 grid-cols-2 gap-3 overflow-hidden p-4 md:grid-cols-4">
							{[
								{ label: 'Tasks', value: '12' },
								{ label: 'Leads', value: '7' },
								{ label: 'Unpaid', value: '3' },
								{ label: 'Roles', value: '2' },
							].map((tile, i) => (
								<motion.div
									key={tile.label}
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.15 + i * 0.05 }}
									className="rounded-xl border border-line bg-paper p-3"
								>
									<p className="text-[10px] font-bold uppercase tracking-wide text-muted">
										{tile.label}
									</p>
									<p className="font-display mt-2 text-2xl font-bold tracking-tight">{tile.value}</p>
								</motion.div>
							))}
						</div>

						<div className="mx-4 mb-4 hidden flex-1 flex-col overflow-hidden rounded-xl border border-line bg-paper md:flex">
							<div className="border-b border-line bg-canvas px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-muted">
								Today
							</div>
							<div className="space-y-0 divide-y divide-line">
								{[
									{ title: 'Follow up GST invoice', tone: 'warn' as const },
									{ title: 'Interview — Rohan M.', tone: 'ok' as const },
									{ title: 'Clear board blockers', tone: 'ok' as const },
								].map((row, i) => (
									<motion.div
										key={row.title}
										initial={{ opacity: 0, x: 8 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: 0.35 + i * 0.07 }}
										className="flex items-center justify-between gap-3 px-4 py-3"
									>
										<p className="text-sm font-semibold text-ink">{row.title}</p>
										<span className="status-chip" data-tone={row.tone}>
											{row.tone === 'warn' ? 'Due' : 'Ready'}
										</span>
									</motion.div>
								))}
							</div>
						</div>

						<div className="mx-4 mb-4 rounded-xl bg-ink p-4 text-paper md:mx-4">
							<p className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal">Next best</p>
							<p className="font-display mt-1.5 text-sm font-bold leading-snug md:text-base">
								3 unpaid invoices · 2 tasks due · 1 interview today
							</p>
						</div>
					</div>
				</div>
			</motion.div>
		</div>
	);
}
