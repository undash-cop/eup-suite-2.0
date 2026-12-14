import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';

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
		<section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
			<p className="eyebrow">Pricing</p>
			<motion.h1
				initial={{ opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				className="font-display mt-3 text-4xl font-extrabold tracking-tight md:text-5xl"
			>
				INR pricing, GST invoiced
			</motion.h1>
			<p className="mt-4 max-w-xl text-muted">
				Built for Indian Pvt Ltd billing — contact sales to confirm seats and rollout.
			</p>

			<div className="mt-14 grid gap-8 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-line lg:border-y lg:border-line">
				{tiers.map((tier, i) => (
					<motion.article
						key={tier.name}
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.06 }}
						className={
							tier.highlight
								? 'relative bg-ink px-6 py-8 text-paper lg:px-8'
								: 'border-t border-line px-1 py-8 lg:border-t-0 lg:px-8'
						}
					>
						{tier.highlight ? (
							<p className="eyebrow mb-3 !text-teal">Most teams</p>
						) : (
							<p className="eyebrow mb-3 opacity-0">.</p>
						)}
						<p className="font-display text-2xl font-bold">{tier.name}</p>
						<p className="mt-3 flex items-baseline gap-1">
							<span className="font-display text-3xl font-extrabold tracking-tight">{tier.price}</span>
							{tier.period ? (
								<span className={`text-sm ${tier.highlight ? 'text-paper/60' : 'text-muted'}`}>
									{tier.period}
								</span>
							) : null}
						</p>
						<p className={`mt-3 text-sm ${tier.highlight ? 'text-paper/70' : 'text-muted'}`}>
							{tier.blurb}
						</p>
						<ul className="mt-6 space-y-2.5 text-sm">
							{tier.points.map((point) => (
								<li key={point} className="flex gap-2">
									<span className={tier.highlight ? 'text-teal' : 'text-teal-deep'}>—</span>
									<span>{point}</span>
								</li>
							))}
						</ul>
						<a href={mailto} className="mt-8 inline-block">
							<Button variant={tier.highlight ? 'primary' : 'dark'}>Contact sales</Button>
						</a>
					</motion.article>
				))}
			</div>
		</section>
	);
}
