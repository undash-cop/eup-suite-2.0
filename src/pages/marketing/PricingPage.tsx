import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';
import { cn } from '@/lib/cn';

const tiers = [
	{
		name: 'Starter',
		price: '₹4,999',
		period: '/mo',
		blurb: '2–3 person Pvt Ltd getting the OS running.',
		points: ['Tasks & CRM lite', 'GST invoices (basic)', 'Up to 3 users'],
	},
	{
		name: 'Business',
		price: '₹9,999',
		period: '/mo',
		blurb: 'Full work → grow → money → hire loop.',
		points: ['Projects, board, timesheets', 'Marketing lite + ATS', 'AI assists via OpenRouter'],
		highlight: true,
	},
	{
		name: 'Enterprise',
		price: 'Custom',
		period: '',
		blurb: 'Guided rollout and compliance review.',
		points: ['Custom onboarding', 'DPDP review', 'Scoped WhatsApp & payments'],
	},
];

export function PricingPage() {
	const mailto = `mailto:${product.salesEmail}?subject=${encodeURIComponent('EUP Suite 3.0 inquiry')}`;

	return (
		<>
			<section className="atmosphere-soft border-b border-line">
				<div className="mx-auto max-w-6xl px-4 py-16 text-center md:px-6 md:py-28">
					<p className="eyebrow text-teal-deep">Pricing</p>
					<motion.h1
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						className="display-lg mx-auto mt-4 max-w-3xl text-ink"
					>
						Simple INR plans, GST invoiced
					</motion.h1>
					<p className="mx-auto mt-5 max-w-xl text-base text-muted md:text-lg">
						Built for Indian Pvt Ltd billing — talk to sales to confirm seats and rollout.
					</p>
				</div>
			</section>

			<section className="bg-canvas">
				<div className="mx-auto grid max-w-6xl gap-5 px-4 py-14 md:grid-cols-3 md:gap-6 md:px-6 md:py-20">
					{tiers.map((tier, i) => (
						<motion.article
							key={tier.name}
							initial={{ opacity: 0, y: 18 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: i * 0.06 }}
							className={cn(
								'relative flex flex-col rounded-[1.25rem] border bg-paper p-7 md:p-8',
								tier.highlight
									? 'border-teal shadow-[var(--shadow-glow)] md:-translate-y-2'
									: 'border-line shadow-[var(--shadow-panel)]',
							)}
						>
							{tier.highlight ? (
								<span className="absolute -top-3 left-7 rounded-full bg-teal px-3 py-1 text-[11px] font-bold text-paper">
									Most teams
								</span>
							) : null}
							<p className="font-display text-xl font-bold">{tier.name}</p>
							<p className="mt-5 flex items-baseline gap-1">
								<span className="font-display text-4xl font-extrabold tracking-tight">{tier.price}</span>
								{tier.period ? <span className="text-sm text-muted">{tier.period}</span> : null}
							</p>
							<p className="mt-3 text-sm leading-relaxed text-muted">{tier.blurb}</p>
							<ul className="mt-8 flex-1 space-y-3 text-sm">
								{tier.points.map((point) => (
									<li key={point} className="flex gap-2.5">
										<span className="font-bold text-teal">✓</span>
										<span className="text-ink-soft">{point}</span>
									</li>
								))}
							</ul>
							<a href={mailto} className="mt-8 block">
								<Button variant={tier.highlight ? 'primary' : 'dark'} className="w-full">
									Contact sales
								</Button>
							</a>
						</motion.article>
					))}
				</div>
			</section>
		</>
	);
}
