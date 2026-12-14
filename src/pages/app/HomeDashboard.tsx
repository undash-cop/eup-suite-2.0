import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ApiError, v2, type AiBrief, type Reminder } from '@/lib/api';

const fallback = {
	open_tasks: 0,
	open_leads: 0,
	unpaid_invoices: 0,
	hours_this_week: 0,
	open_roles: 0,
	ai_blurb: 'Connect /api/v2 to unlock your live AI brief for today.',
};

const fallbackBrief: AiBrief = {
	summary: fallback.ai_blurb,
	actions: [
		{ title: 'Review unpaid GST invoices', href: '/app/invoices' },
		{ title: 'Clear open tasks', href: '/app/tasks' },
		{ title: 'Advance ATS pipeline', href: '/app/ats' },
	],
};

export function HomeDashboard() {
	const qc = useQueryClient();

	const query = useQuery({
		queryKey: ['home'],
		queryFn: async () => {
			try {
				return await v2.home();
			} catch (err) {
				if (err instanceof ApiError) return fallback;
				throw err;
			}
		},
	});

	const brief = useQuery({
		queryKey: ['ai-brief'],
		queryFn: async () => {
			try {
				return await v2.aiBrief();
			} catch (err) {
				if (err instanceof ApiError) return fallbackBrief;
				throw err;
			}
		},
	});

	const reminders = useQuery({
		queryKey: ['reminders'],
		queryFn: async () => {
			try {
				const scan = await v2.scanReminders();
				return scan.reminders ?? [];
			} catch (err) {
				if (err instanceof ApiError) return [] as Reminder[];
				throw err;
			}
		},
	});

	const markSent = useMutation({
		mutationFn: (id: string) => v2.sendReminder(id),
		onSuccess: () => {
			void qc.invalidateQueries({ queryKey: ['reminders'] });
		},
	});

	const data = query.data ?? fallback;
	const actions = brief.data?.actions?.length ? brief.data.actions : fallbackBrief.actions;
	const blurb = brief.data?.summary || data.ai_blurb;
	const pending = reminders.data ?? [];

	const tiles = [
		{ label: 'Open tasks', value: data.open_tasks, to: '/app/tasks' },
		{ label: 'Open leads', value: data.open_leads, to: '/app/leads' },
		{ label: 'Unpaid invoices', value: data.unpaid_invoices, to: '/app/invoices' },
		{ label: 'Hours this week', value: data.hours_this_week, to: '/app/timesheets' },
		{ label: 'Open roles', value: data.open_roles, to: '/app/ats' },
	];

	return (
		<div className="space-y-6">
			<div className="border-b border-line pb-5">
				<p className="eyebrow">Home</p>
				<h1 className="font-display mt-2 text-[1.75rem] font-bold tracking-tight md:text-[2rem]">
					Today at the company
				</h1>
				<p className="mt-2 text-sm text-muted">Work, pipeline, cash, and hiring in one glance.</p>
			</div>

			<div className="data-panel grid grid-cols-2 xl:grid-cols-5">
				{tiles.map((tile, i) => (
					<motion.div
						key={tile.label}
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.04 }}
						className="border-b border-r border-line last:border-r-0 even:border-r-0 xl:border-b-0 xl:even:border-r"
					>
						<Link to={tile.to} className="block px-4 py-5 transition hover:bg-mist/60">
							<p className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
								{tile.label}
							</p>
							<p className="font-display mt-2 text-3xl font-bold tracking-tight tabular-nums">
								{tile.value}
							</p>
						</Link>
					</motion.div>
				))}
			</div>

			{pending.length ? (
				<section className="data-panel overflow-hidden">
					<div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5">
						<div>
							<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Reminders</p>
							<p className="text-sm text-ink-soft">
								{pending.length} pending · overdue invoices, tasks, interviews
							</p>
						</div>
					</div>
					<ul className="divide-y divide-line">
						{pending.map((r) => (
							<li
								key={r.id}
								className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
							>
								<div className="min-w-0">
									<div className="flex flex-wrap items-center gap-2">
										<span className="status-chip" data-tone="warn">
											{r.title ?? r.entity}
										</span>
										<span className="text-xs text-muted">
											{new Date(r.due_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
										</span>
									</div>
									<p className="mt-1 truncate text-sm text-ink">{r.message}</p>
								</div>
								<div className="flex shrink-0 flex-wrap gap-2">
									{r.whatsapp_url ? (
										<a
											href={r.whatsapp_url}
											target="_blank"
											rel="noreferrer"
											className="rounded-[var(--radius-control)] border border-line px-3 py-1.5 text-xs font-bold text-teal-deep transition hover:bg-mist"
										>
											Open WhatsApp
										</a>
									) : null}
									<button
										type="button"
										className="rounded-[var(--radius-control)] border border-line px-3 py-1.5 text-xs font-bold transition hover:bg-mist disabled:opacity-50"
										disabled={markSent.isPending}
										onClick={() => void markSent.mutateAsync(r.id)}
									>
										Mark sent
									</button>
								</div>
							</li>
						))}
					</ul>
				</section>
			) : null}

			<motion.section
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.16 }}
				className="relative overflow-hidden rounded-[var(--radius-panel)] atmosphere-dark p-6 text-paper md:p-7"
			>
				<div className="grain absolute inset-0" />
				<div className="petal-rail absolute inset-x-0 top-0 h-1" />
				<div className="relative space-y-4">
					<p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">
						AI brief · OpenRouter free
					</p>
					<p className="font-display max-w-3xl text-xl font-bold leading-snug md:text-2xl">{blurb}</p>
					<div className="flex flex-wrap gap-2 pt-1">
						{actions.map((action) => (
							<Link
								key={action.title}
								to={action.href.startsWith('/') ? action.href : '/app'}
								className="rounded-[var(--radius-control)] border border-white/15 bg-white/5 px-3 py-2 text-sm font-semibold text-paper transition hover:bg-white/10"
							>
								{action.title}
							</Link>
						))}
					</div>
				</div>
			</motion.section>
		</div>
	);
}
