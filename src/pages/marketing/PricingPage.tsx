import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';
import { cn } from '@/lib/cn';

const tiers = [
	{
		name: 'Starter',
		price: '₹4,999',
		period: '/ month',
		blurb: '2–3 person Pvt Ltd getting the OS running.',
		points: ['Tasks & CRM lite', 'GST invoices (basic)', 'Up to 3 users'],
	},
	{
		name: 'Business',
		price: '₹9,999',
		period: '/ month',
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
		<section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
			<div className="max-w-2xl">
				<p className="eyebrow">Pricing</p>
				<motion.h1
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					className="font-display mt-3 text-4xl font-extrabold tracking-tight md:text-5xl"
				>
					INR pricing, GST invoiced
				</motion.h1>
				<p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
					Built for Indian Pvt Ltd billing — contact sales to confirm seats and rollout.
				</p>
			</div>

			<div className="mt-16 grid border-y border-line lg:grid-cols-3 lg:divide-x lg:divide-line">
				{tiers.map((tier, i) => (
					<motion.article
						key={tier.name}
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.06 }}
						className={cn(
							'relative flex flex-col px-1 py-10 lg:px-8',
							tier.highlight ? 'bg-ink text-paper lg:-mx-px lg:px-9' : 'border-t border-line lg:border-t-0',
						)}
					>
						{tier.highlight ? (
							<p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-teal">
								Most teams
							</p>
						) : (
							<p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-transparent">
								·
							</p>
						)}
						<p className="font-display text-xl font-bold">{tier.name}</p>
						<p className="mt-4 flex flex-wrap items-baseline gap-1.5">
							<span className="font-display text-4xl font-extrabold tracking-tight">{tier.price}</span>
							{tier.period ? (
								<span className={cn('text-sm', tier.highlight ? 'text-paper/55' : 'text-muted')}>
									{tier.period}
								</span>
							) : null}
						</p>
						<p className={cn('mt-3 text-sm leading-relaxed', tier.highlight ? 'text-paper/70' : 'text-muted')}>
							{tier.blurb}
						</p>
						<ul className="mt-8 flex-1 space-y-3 text-sm">
							{tier.points.map((point) => (
								<li key={point} className="flex gap-3">
									<span
										className={cn(
											'mt-2 h-1.5 w-1.5 shrink-0 rounded-full',
											tier.highlight ? 'bg-teal' : 'bg-teal-deep',
										)}
										aria-hidden
									/>
									<span>{point}</span>
								</li>
							))}
						</ul>
						<a href={mailto} className="mt-10 inline-block">
							<Button variant={tier.highlight ? 'primary' : 'dark'} className="w-full sm:w-auto">
								Contact sales
							</Button>
						</a>
					</motion.article>
				))}
			</div>
		</section>
	);
}
