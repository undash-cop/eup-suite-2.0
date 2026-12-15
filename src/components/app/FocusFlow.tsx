import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

type Step = {
	id: string;
	label: string;
	title: string;
	body: string;
	to: string;
	cta: string;
};

const steps: Step[] = [
	{
		id: 'cash',
		label: 'Cash',
		title: 'Clear unpaid GST invoices',
		body: 'Send payment links or mark UPI clears so cash isn’t stuck in sent.',
		to: '/app/invoices',
		cta: 'Open invoices',
	},
	{
		id: 'work',
		label: 'Work',
		title: 'Knock out due tasks',
		body: 'Close today’s blockers before they spill into tomorrow’s board.',
		to: '/app/tasks',
		cta: 'Open tasks',
	},
	{
		id: 'pipeline',
		label: 'Pipeline',
		title: 'Advance a lead',
		body: 'Move one lead forward or draft a WhatsApp follow-up from the timeline.',
		to: '/app/leads',
		cta: 'Open leads',
	},
	{
		id: 'hire',
		label: 'Hire',
		title: 'Push ATS one stage',
		body: 'Screen, interview, or offer — keep the lean pipeline moving.',
		to: '/app/ats',
		cta: 'Open ATS',
	},
];

export function FocusFlow() {
	const [index, setIndex] = useState(0);
	const step = steps[index];
	const progress = ((index + 1) / steps.length) * 100;

	return (
		<section className="data-panel overflow-hidden">
			<div className="flex flex-col gap-3 border-b border-line px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Focus flow</p>
					<p className="text-sm text-ink-soft">Guided founder loop · {index + 1}/{steps.length}</p>
				</div>
				<div className="interactive-rail">
					{steps.map((item, i) => (
						<button
							key={item.id}
							type="button"
							onClick={() => setIndex(i)}
							className={cn(
								'shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition',
								i === index ? 'bg-ink text-paper' : 'bg-mist text-muted hover:bg-line/60',
							)}
						>
							{item.label}
						</button>
					))}
				</div>
			</div>

			<div className="h-1 bg-mist">
				<motion.div
					className="h-full bg-teal"
					animate={{ width: `${progress}%` }}
					transition={{ type: 'spring', stiffness: 260, damping: 28 }}
				/>
			</div>

			<div className="p-5 md:p-6">
				<AnimatePresence mode="wait">
					<motion.div
						key={step.id}
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -6 }}
						transition={{ duration: 0.22 }}
						className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
					>
						<div className="max-w-xl">
							<p className="text-xs font-semibold text-teal-deep">{step.label}</p>
							<h2 className="font-display mt-1 text-2xl font-bold tracking-tight md:text-[1.75rem]">
								{step.title}
							</h2>
							<p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
						</div>
						<div className="flex flex-wrap gap-2">
							<Link
								to={step.to}
								className="rounded-full bg-teal px-4 py-2.5 text-sm font-semibold text-paper shadow-[var(--btn-primary-shadow)] transition hover:bg-teal-deep"
							>
								{step.cta}
							</Link>
							<button
								type="button"
								onClick={() => setIndex((index + 1) % steps.length)}
								className="rounded-full border border-line bg-paper px-4 py-2.5 text-sm font-semibold hover:bg-mist"
							>
								Skip →
							</button>
						</div>
					</motion.div>
				</AnimatePresence>
			</div>
		</section>
	);
}
