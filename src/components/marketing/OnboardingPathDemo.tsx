import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const steps = [
	{
		id: 'org',
		label: 'Company',
		title: 'Create the org',
		body: 'Legal name, CIN, state, and logo. Owner seat is you — Members come later.',
		fields: [
			{ label: 'Legal name', value: 'Nimbus Labs Pvt Ltd' },
			{ label: 'State', value: 'Karnataka' },
			{ label: 'Seats', value: 'Owner + 2 members' },
		],
	},
	{
		id: 'gstin',
		label: 'GSTIN',
		title: 'Lock India identity',
		body: 'GSTIN, address, bank/UPI, and signatory — once. Every invoice inherits this master.',
		fields: [
			{ label: 'GSTIN', value: '29AABCU9603R1ZM' },
			{ label: 'UPI', value: 'nimbus@okaxis' },
			{ label: 'Series', value: 'INV-2026-' },
		],
	},
	{
		id: 'lead',
		label: 'First lead',
		title: 'Capture inbound',
		body: 'Publish a form or add a lead. Timeline starts immediately — WhatsApp draft optional.',
		fields: [
			{ label: 'Source', value: '/f/demo-intake' },
			{ label: 'Contact', value: 'Ananya Rao' },
			{ label: 'Stage', value: 'New → Contacted' },
		],
	},
	{
		id: 'invoice',
		label: 'First invoice',
		title: 'Bill with GST breakup',
		body: 'Client bill-to, HSN/SAC lines, CGST/SGST/IGST, payment link. Mark paid when UPI clears.',
		fields: [
			{ label: 'Invoice', value: 'INV-2026-001' },
			{ label: 'Amount', value: '₹48,720' },
			{ label: 'Tax', value: 'CGST 9% · SGST 9%' },
		],
	},
];

export function OnboardingPathDemo() {
	const [index, setIndex] = useState(0);
	const step = steps[index]!;
	const progress = ((index + 1) / steps.length) * 100;

	return (
		<div className="rounded-[1.5rem] border border-line bg-canvas p-4 md:p-6">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-deep">Self-serve path</p>
					<p className="font-display mt-1 text-xl font-bold tracking-tight md:text-2xl">
						Under 15 minutes to first value
					</p>
				</div>
				<p className="text-sm font-semibold text-muted">
					Step {index + 1} of {steps.length}
				</p>
			</div>

			<div className="mt-5 h-1.5 overflow-hidden rounded-full bg-mist">
				<motion.div
					className="h-full rounded-full bg-teal"
					animate={{ width: `${progress}%` }}
					transition={{ type: 'spring', stiffness: 120, damping: 20 }}
				/>
			</div>

			<div className="mt-5 flex flex-wrap gap-2">
				{steps.map((item, i) => (
					<button
						key={item.id}
						type="button"
						onClick={() => setIndex(i)}
						className={cn(
							'rounded-full px-3 py-1.5 text-sm font-semibold transition',
							i === index
								? 'bg-ink text-paper'
								: i < index
									? 'border border-teal/40 bg-mist text-ink'
									: 'border border-line bg-paper text-muted hover:text-ink',
						)}
					>
						{item.label}
					</button>
				))}
			</div>

			<div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
				<AnimatePresence mode="wait">
					<motion.div
						key={step.id}
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.25 }}
						className="rounded-[1.25rem] border border-line bg-paper p-5 md:p-6"
					>
						<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{step.label}</p>
						<h3 className="font-display mt-2 text-2xl font-bold tracking-tight">{step.title}</h3>
						<p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{step.body}</p>
						<div className="mt-6 flex flex-wrap gap-3">
							<Button
								variant="primary"
								size="sm"
								disabled={index >= steps.length - 1}
								onClick={() => setIndex((v) => Math.min(v + 1, steps.length - 1))}
							>
								{index >= steps.length - 1 ? 'Path complete' : 'Next step'}
							</Button>
							<Button
								variant="ghost"
								size="sm"
								disabled={index === 0}
								onClick={() => setIndex((v) => Math.max(v - 1, 0))}
							>
								Back
							</Button>
							{index >= steps.length - 1 ? (
								<Link to="/app">
									<Button variant="ghost" size="sm">
										Open workspace
									</Button>
								</Link>
							) : null}
						</div>
					</motion.div>
				</AnimatePresence>

				<AnimatePresence mode="wait">
					<motion.div
						key={`${step.id}-fields`}
						initial={{ opacity: 0, scale: 0.98 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.98 }}
						transition={{ duration: 0.22 }}
						className="rounded-[1.25rem] border border-line bg-ink p-5 text-paper md:p-6"
					>
						<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal">Live preview</p>
						<ul className="mt-5 space-y-4">
							{step.fields.map((field) => (
								<li key={field.label} className="border-b border-paper/10 pb-3 last:border-0 last:pb-0">
									<p className="text-xs text-paper/55">{field.label}</p>
									<p className="mt-1 font-display text-lg font-bold tracking-tight">{field.value}</p>
								</li>
							))}
						</ul>
					</motion.div>
				</AnimatePresence>
			</div>
		</div>
	);
}
