import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

const scenarios = [
	{
		id: 'lead',
		label: 'Lead follow-up',
		subtitle: 'Grow · CRM lite',
		thread: [
			{ from: 'you' as const, text: 'Hi Ananya — thanks for the form. Free for a 15-min call tomorrow 11am IST?' },
			{ from: 'them' as const, text: 'Yes, that works. Can you share a one-pager?' },
			{ from: 'you' as const, text: 'Sending now. Also looping in our GST-ready proposal template.' },
		],
	},
	{
		id: 'invoice',
		label: 'Payment nudge',
		subtitle: 'Money · GST invoice',
		thread: [
			{ from: 'you' as const, text: 'Hi — INV-2026-014 for ₹48,720 is unpaid. Pay via UPI link when ready.' },
			{ from: 'them' as const, text: 'Got it — clearing today.' },
			{ from: 'you' as const, text: 'Thanks. We’ll mark paid as soon as it lands.' },
		],
	},
	{
		id: 'hire',
		label: 'Interview ping',
		subtitle: 'People · ATS',
		thread: [
			{ from: 'you' as const, text: 'Hi Rohan — interview for Frontend role is Thu 4pm IST. Join link inside the OS.' },
			{ from: 'them' as const, text: 'Confirmed. I’ll bring portfolio links.' },
			{ from: 'you' as const, text: 'Perfect — see you then.' },
		],
	},
];

export function WhatsAppThreadDemo() {
	const [active, setActive] = useState(0);
	const [paused, setPaused] = useState(false);
	const scenario = scenarios[active]!;

	useEffect(() => {
		if (paused) return;
		const id = window.setInterval(() => {
			setActive((i) => (i + 1) % scenarios.length);
		}, 5200);
		return () => window.clearInterval(id);
	}, [paused]);

	return (
		<div
			className="rounded-[1.5rem] border border-line bg-canvas p-4 md:p-5"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
		>
			<div className="flex flex-wrap gap-2">
				{scenarios.map((item, i) => (
					<button
						key={item.id}
						type="button"
						onClick={() => setActive(i)}
						className={cn(
							'rounded-full px-3.5 py-1.5 text-sm font-semibold transition',
							i === active ? 'bg-ink text-paper' : 'border border-line bg-paper text-ink-soft hover:bg-mist',
						)}
					>
						{item.label}
					</button>
				))}
			</div>

			<div className="mt-5 overflow-hidden rounded-[1.25rem] border border-line bg-paper">
				<div className="flex items-center justify-between border-b border-line bg-mist/60 px-4 py-3">
					<div>
						<p className="text-sm font-bold text-ink">{scenario.label}</p>
						<p className="text-xs text-muted">{scenario.subtitle}</p>
					</div>
					<span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-deep">
						WhatsApp
					</span>
				</div>

				<div className="min-h-[16rem] space-y-3 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--mist)_55%,transparent),transparent)] p-4 md:p-5">
					<AnimatePresence mode="wait">
						<motion.div
							key={scenario.id}
							initial={{ opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -6 }}
							transition={{ duration: 0.28 }}
							className="space-y-3"
						>
							{scenario.thread.map((msg, i) => (
								<motion.div
									key={`${scenario.id}-${i}`}
									initial={{ opacity: 0, x: msg.from === 'you' ? 12 : -12 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.08 + i * 0.1 }}
									className={cn('flex', msg.from === 'you' ? 'justify-end' : 'justify-start')}
								>
									<p
										className={cn(
											'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm',
											msg.from === 'you'
												? 'rounded-br-md bg-ink text-paper'
												: 'rounded-bl-md border border-line bg-canvas text-ink-soft',
										)}
									>
										{msg.text}
									</p>
								</motion.div>
							))}
						</motion.div>
					</AnimatePresence>
				</div>
			</div>
			<p className="mt-3 text-xs text-muted">Auto-rotates · pause on hover · drafts stay editable before send</p>
		</div>
	);
}
