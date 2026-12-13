import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ApiError, v2, type AiBrief } from '@/lib/api';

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

	const data = query.data ?? fallback;
	const actions = brief.data?.actions?.length ? brief.data.actions : fallbackBrief.actions;
	const blurb = brief.data?.summary || data.ai_blurb;

	const tiles = [
		{ label: 'Open tasks', value: data.open_tasks, to: '/app/tasks' },
		{ label: 'Open leads', value: data.open_leads, to: '/app/leads' },
		{ label: 'Unpaid invoices', value: data.unpaid_invoices, to: '/app/invoices' },
		{ label: 'Hours this week', value: data.hours_this_week, to: '/app/timesheets' },
		{ label: 'Open roles', value: data.open_roles, to: '/app/ats' },
	];

	return (
		<div className="space-y-7">
			<div className="border-b border-line pb-5">
				<p className="eyebrow">Home</p>
				<h1 className="font-display mt-2 text-3xl font-bold tracking-tight md:text-[2.15rem]">
					Today at the company
				</h1>
				<p className="mt-2 text-sm text-muted">Work, pipeline, cash, and hiring in one glance.</p>
			</div>

			<div className="data-panel grid grid-cols-2 divide-x divide-y divide-line xl:grid-cols-5 xl:divide-y-0">
				{tiles.map((tile, i) => (
					<motion.div
						key={tile.label}
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.04 }}
					>
						<Link to={tile.to} className="block px-4 py-4 transition hover:bg-mist/70">
							<p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
								{tile.label}
							</p>
							<p className="font-display mt-2 text-3xl font-bold tracking-tight">{tile.value}</p>
						</Link>
					</motion.div>
				))}
			</div>

			<motion.section
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.16 }}
				className="relative overflow-hidden rounded-[var(--radius-panel)] atmosphere-dark p-6 text-paper md:p-7"
			>
				<div className="grain absolute inset-0" />
				<div className="relative space-y-4">
					<p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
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
