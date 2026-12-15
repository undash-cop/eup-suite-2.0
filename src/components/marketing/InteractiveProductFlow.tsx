import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const stages = [
	{
		id: 'work',
		label: 'Work',
		title: 'Tasks → board → hours',
		body: 'Capture today’s work, drag delivery on a board, then log billable hours that feed invoices.',
		cta: { to: '/app/tasks', label: 'Open tasks' },
		preview: 'work' as const,
	},
	{
		id: 'grow',
		label: 'Grow',
		title: 'Form → lead → follow-up',
		body: 'Publish a capture form, land a lead, and draft a WhatsApp nudge without leaving the OS.',
		cta: { to: '/app/leads', label: 'Open leads' },
		preview: 'grow' as const,
	},
	{
		id: 'money',
		label: 'Money',
		title: 'Client → GST invoice → paid',
		body: 'Bill with HSN/SAC, CGST/SGST/IGST breakup, payment link, and mark paid when UPI clears.',
		cta: { to: '/app/invoices', label: 'Open invoices' },
		preview: 'money' as const,
	},
	{
		id: 'people',
		label: 'People',
		title: 'Role → interview → hire',
		body: 'Move candidates through Applied → Offer → Hired, then hand off into your 2–3 seat team.',
		cta: { to: '/app/ats', label: 'Open ATS' },
		preview: 'people' as const,
	},
];

function WorkPreview() {
	return (
		<div className="space-y-3">
			<div className="flex items-center justify-between gap-3">
				<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">This week</p>
				<span className="status-chip" data-tone="ok">
					4 due
				</span>
			</div>
			{[
				{ title: 'Ship board filters', owner: 'You', done: true },
				{ title: 'Review timesheet', owner: 'Priya', done: false },
				{ title: 'Client kickoff notes', owner: 'You', done: false },
			].map((row, i) => (
				<motion.div
					key={row.title}
					initial={{ opacity: 0, x: -8 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.05 + i * 0.06 }}
					className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-3 py-2.5"
				>
					<span
						className={cn(
							'flex h-5 w-5 items-center justify-center rounded-md border text-[10px] font-bold',
							row.done ? 'border-teal bg-teal text-paper' : 'border-line bg-paper text-muted',
						)}
					>
						{row.done ? '✓' : ''}
					</span>
					<div className="min-w-0 flex-1">
						<p className="truncate text-sm font-semibold">{row.title}</p>
						<p className="text-xs text-muted">{row.owner}</p>
					</div>
				</motion.div>
			))}
		</div>
	);
}

function GrowPreview() {
	return (
		<div className="space-y-4">
			<div className="rounded-xl border border-line bg-canvas p-4">
				<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">New lead</p>
				<p className="font-display mt-2 text-xl font-bold tracking-tight">Nexus Labs Pvt Ltd</p>
				<p className="mt-1 text-sm text-muted">via /f/demo-intake · just now</p>
			</div>
			<div className="space-y-2">
				{['new', 'contacted', 'qualified'].map((stage, i) => (
					<motion.div
						key={stage}
						initial={{ opacity: 0, y: 6 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.07 }}
						className="flex items-center gap-3"
					>
						<span
							className={cn(
								'h-2.5 w-2.5 rounded-full',
								i === 0 ? 'bg-teal' : 'bg-line',
							)}
						/>
						<span className="text-sm font-semibold capitalize">{stage}</span>
						{i === 0 ? (
							<span className="ml-auto text-xs font-semibold text-teal-deep">Active</span>
						) : null}
					</motion.div>
				))}
			</div>
		</div>
	);
}

function MoneyPreview() {
	return (
		<div className="space-y-3">
			<div className="rounded-xl border border-line bg-ink p-4 text-paper">
				<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal">INV-2026-014</p>
				<p className="font-display mt-2 text-2xl font-bold tracking-tight">₹48,720</p>
				<p className="mt-1 text-sm text-paper/60">CGST 9% · SGST 9% · HSN 998314</p>
			</div>
			<div className="grid grid-cols-3 gap-2">
				{['Draft', 'Sent', 'Paid'].map((label, i) => (
					<motion.div
						key={label}
						initial={{ opacity: 0, scale: 0.96 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ delay: i * 0.05 }}
						className={cn(
							'rounded-xl border px-2 py-3 text-center text-xs font-bold',
							i === 1 ? 'border-teal bg-[var(--accent-soft)] text-teal-deep' : 'border-line bg-canvas text-muted',
						)}
					>
						{label}
					</motion.div>
				))}
			</div>
		</div>
	);
}

function PeoplePreview() {
	return (
		<div className="space-y-3">
			<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Pipeline</p>
			<div className="grid grid-cols-3 gap-2">
				{[
					{ stage: 'Screen', name: 'Asha K.' },
					{ stage: 'Interview', name: 'Rohan M.' },
					{ stage: 'Offer', name: 'Neha S.' },
				].map((card, i) => (
					<motion.div
						key={card.name}
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.08 }}
						className="rounded-xl border border-line bg-canvas p-3"
					>
						<p className="text-[10px] font-bold uppercase tracking-wide text-muted">{card.stage}</p>
						<p className="mt-2 text-sm font-semibold">{card.name}</p>
						<div className="mt-3 h-1.5 overflow-hidden rounded-full bg-mist">
							<motion.div
								className="h-full rounded-full bg-teal"
								initial={{ width: 0 }}
								animate={{ width: `${35 + i * 25}%` }}
								transition={{ delay: 0.15 + i * 0.08, duration: 0.45 }}
							/>
						</div>
					</motion.div>
				))}
			</div>
		</div>
	);
}

function Preview({ kind }: { kind: (typeof stages)[number]['preview'] }) {
	if (kind === 'work') return <WorkPreview />;
	if (kind === 'grow') return <GrowPreview />;
	if (kind === 'money') return <MoneyPreview />;
	return <PeoplePreview />;
}

export function InteractiveProductFlow() {
	const [active, setActive] = useState(0);
	const [paused, setPaused] = useState(false);
	const stage = stages[active];

	useEffect(() => {
		if (paused) return;
		const id = window.setInterval(() => {
			setActive((prev) => (prev + 1) % stages.length);
		}, 4200);
		return () => window.clearInterval(id);
	}, [paused]);

	return (
		<section
			className="border-t border-line bg-paper section-pad"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
		>
			<div className="mx-auto max-w-6xl px-4 md:px-6">
				<div className="max-w-2xl">
					<p className="eyebrow text-teal-deep">Interactive flow</p>
					<h2 className="display-lg mt-3 text-ink">Click the loop founders actually run</h2>
					<p className="mt-4 text-base text-muted md:text-lg">
						Work → grow → money → hire. Each step is interactive — hover to pause the autoplay.
					</p>
				</div>

				<div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Product flow stages">
					{stages.map((item, i) => (
						<button
							key={item.id}
							type="button"
							role="tab"
							aria-selected={active === i}
							onClick={() => setActive(i)}
							className={cn(
								'relative rounded-full px-4 py-2 text-sm font-semibold transition',
								active === i
									? 'bg-ink text-paper'
									: 'border border-line bg-paper text-ink-soft hover:bg-mist',
							)}
						>
							{item.label}
							{active === i && !paused ? (
								<motion.span
									layoutId="flow-progress"
									className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-teal"
									initial={{ scaleX: 0 }}
									animate={{ scaleX: 1 }}
									transition={{ duration: 4.2, ease: 'linear' }}
								/>
							) : null}
						</button>
					))}
				</div>

				<div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr]">
					<AnimatePresence mode="wait">
						<motion.div
							key={stage.id}
							role="tabpanel"
							initial={{ opacity: 0, y: 12 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -8 }}
							transition={{ duration: 0.28 }}
							className="rounded-[1.25rem] border border-line bg-canvas p-6 md:p-8"
						>
							<p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-deep">
								Step {active + 1} of {stages.length}
							</p>
							<h3 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
								{stage.title}
							</h3>
							<p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{stage.body}</p>
							<div className="mt-8 flex flex-wrap gap-3">
								<Link to={stage.cta.to}>
									<Button variant="primary">{stage.cta.label}</Button>
								</Link>
								<button
									type="button"
									className="rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold hover:bg-mist"
									onClick={() => setActive((active + 1) % stages.length)}
								>
									Next step →
								</button>
							</div>
						</motion.div>
					</AnimatePresence>

					<div className="relative overflow-hidden rounded-[1.25rem] border border-line bg-paper p-5 shadow-[var(--shadow-panel)] md:p-6">
						<div
							className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full"
							style={{ background: 'radial-gradient(circle, var(--atmos-a), transparent 70%)' }}
						/>
						<AnimatePresence mode="wait">
							<motion.div
								key={stage.preview}
								initial={{ opacity: 0, scale: 0.98 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.99 }}
								transition={{ duration: 0.25 }}
								className="relative"
							>
								<Preview kind={stage.preview} />
							</motion.div>
						</AnimatePresence>
					</div>
				</div>
			</div>
		</section>
	);
}
