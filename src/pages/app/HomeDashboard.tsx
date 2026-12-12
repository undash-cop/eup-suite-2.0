import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ApiError, v2 } from '@/lib/api';

const fallback = {
	open_tasks: 0,
	open_leads: 0,
	unpaid_invoices: 0,
	hours_this_week: 0,
	open_roles: 0,
	ai_blurb: 'Connect /api/v2 to unlock your live AI brief for today.',
};

export function HomeDashboard() {
	const query = useQuery({
		queryKey: ['home'],
		queryFn: async () => {
			try {
				return await v2.home();
			} catch (err) {
				if (err instanceof ApiError) {
					return fallback;
				}
				throw err;
			}
		},
	});

	const data = query.data ?? fallback;

	const tiles = [
		{ label: 'Open tasks', value: data.open_tasks, to: '/app/tasks' },
		{ label: 'Open leads', value: data.open_leads, to: '/app/leads' },
		{ label: 'Unpaid invoices', value: data.unpaid_invoices, to: '/app/invoices' },
		{ label: 'Hours this week', value: data.hours_this_week, to: '/app/timesheets' },
		{ label: 'Open roles', value: data.open_roles, to: '/app/ats' },
	];

	return (
		<div className="space-y-8">
			<div>
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">Home</p>
				<h1 className="font-display mt-2 text-3xl font-bold tracking-tight md:text-4xl">
					Today at the company
				</h1>
				<p className="mt-2 text-muted">Work, pipeline, cash, and hiring in one glance.</p>
			</div>

			<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
				{tiles.map((tile, i) => (
					<motion.div
						key={tile.label}
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.05 }}
					>
						<Link
							to={tile.to}
							className="block rounded-3xl border border-line bg-paper/80 p-4 transition hover:-translate-y-0.5 hover:border-teal"
						>
							<p className="text-xs uppercase tracking-wide text-muted">{tile.label}</p>
							<p className="font-display mt-2 text-3xl font-bold">{tile.value}</p>
						</Link>
					</motion.div>
				))}
			</div>

			<motion.section
				initial={{ opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2 }}
				className="relative overflow-hidden rounded-[1.75rem] atmosphere-dark p-6 text-paper"
			>
				<div className="grain absolute inset-0" />
				<div className="relative">
					<p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">AI brief</p>
					<p className="font-display mt-3 max-w-3xl text-2xl font-bold leading-snug">
						{data.ai_blurb}
					</p>
				</div>
			</motion.section>
		</div>
	);
}
