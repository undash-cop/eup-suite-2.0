import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';

const tiers = [
	{
		name: 'Starter',
		blurb: '2–3 person Pvt Ltd getting the OS running.',
		points: ['Tasks & CRM lite', 'GST invoices (basic)', 'Up to 3 users'],
	},
	{
		name: 'Business',
		blurb: 'Full work → grow → money → hire loop.',
		points: ['Projects, board, timesheets', 'Marketing lite + ATS', 'AI assists'],
		highlight: true,
	},
	{
		name: 'Enterprise',
		blurb: 'Guided rollout and compliance review.',
		points: ['Custom onboarding', 'DPDP review', 'Scoped WhatsApp & payments'],
	},
];

export function PricingPage() {
	const mailto = `mailto:${product.salesEmail}?subject=${encodeURIComponent('EUP Suite inquiry')}`;

	return (
		<section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
			<motion.h1
				initial={{ opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				className="font-display text-4xl font-extrabold tracking-tight md:text-5xl"
			>
				INR pricing, GST invoiced
			</motion.h1>
			<p className="mt-4 max-w-xl text-muted">
				Contact sales for current tiers. Built for Indian Pvt Ltd billing — not US-only SaaS defaults.
			</p>
			<div className="mt-12 grid gap-4 lg:grid-cols-3">
				{tiers.map((tier, i) => (
					<motion.article
						key={tier.name}
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.06 }}
						className={
							tier.highlight
								? 'rounded-[1.75rem] atmosphere-dark p-6 text-paper'
								: 'rounded-[1.75rem] border border-line bg-paper p-6'
						}
					>
						<p className="font-display text-2xl font-bold">{tier.name}</p>
						<p className={`mt-2 text-sm ${tier.highlight ? 'text-paper/70' : 'text-muted'}`}>
							{tier.blurb}
						</p>
						<ul className="mt-6 space-y-2 text-sm">
							{tier.points.map((point) => (
								<li key={point}>• {point}</li>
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
