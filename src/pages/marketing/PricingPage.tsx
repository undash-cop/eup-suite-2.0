import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';
import { cn } from '@/lib/cn';

const tiers = [
	{
		name: 'Solo',
		price: '₹49',
		period: '/mo',
		blurb: 'One founder running the whole loop alone.',
		points: [
			'1 seat (Owner)',
			'Full Work → Grow → Money → People',
			'GST invoices + payment links',
			'AI brief & drafts (OpenRouter)',
			'WhatsApp-friendly nudges',
		],
		cta: { to: '/app', label: 'Start free trial' },
	},
	{
		name: 'Team',
		price: '₹99',
		period: '/mo',
		blurb: 'The fair default for 2–3 person Indian Pvt Ltds.',
		points: [
			'Up to 3 seats (Owner + Members)',
			'Everything in Solo',
			'Projects, board & timesheets',
			'Marketing lite + ATS hire handoff',
			'INR + GST invoice for EUP itself',
		],
		highlight: true,
		cta: { to: '/app', label: 'Start free trial' },
	},
	{
		name: 'Studio',
		price: '₹249',
		period: '/mo',
		blurb: 'For a growing Pvt Ltd that needs more than three seats.',
		points: [
			'Up to 10 seats (Owner + Members)',
			'Everything in Team',
			'Projects, board & timesheets',
			'Marketing lite + ATS hire handoff',
			'INR + GST invoice for EUP itself',
		],
		cta: { to: '/app', label: 'Start free trial' },
	},
	{
		name: 'Custom',
		price: 'Custom',
		period: '',
		blurb: 'For a company that needs its own seat count and price.',
		points: [
			'Seats and monthly price set in Billing',
			'Everything in Studio',
			'Annual billing keeps about 2 months',
			'INR + GST invoice for EUP itself',
		],
		cta: { to: '/app/settings', label: 'Set up in Billing' },
	},
];

const included = [
	{ title: 'No module paywalls', body: 'Tasks, CRM lite, GST invoices, ATS, and AI assists ship on every plan — per product scope.' },
	{ title: 'GST on the bill', body: 'Prices above are pre-GST. Your company gets an 18% GST invoice for the subscription.' },
	{ title: '14-day trial', body: 'Self-serve onboarding with live workspace access. Card only when you choose a paid plan.' },
	{ title: 'Annual option', body: 'Choose Annual in Settings → Billing and keep ~2 months — Solo ₹490/yr · Team ₹990/yr · Studio ₹2,490/yr (pre-GST).' },
];

export function PricingPage() {
	const mailto = `mailto:${product.salesEmail}?subject=${encodeURIComponent('EUP Suite seats beyond Studio')}`;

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
						Fair INR pricing for micro Pvt Ltds
					</motion.h1>
					<p className="mx-auto mt-5 max-w-xl text-base text-muted md:text-lg">
						₹49 Solo · ₹99 Team · ₹249 Studio · Custom. Full founder loop on every plan — no feature ladder. GST invoiced. Self-serve.
					</p>
				</div>
			</section>

			<section className="bg-canvas">
				<div className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:px-6 lg:py-20">
					{tiers.map((tier, i) => (
						<motion.article
							key={tier.name}
							initial={{ opacity: 0, y: 18 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: i * 0.06 }}
							className={cn(
								'relative flex flex-col rounded-[1.25rem] border bg-paper p-5 lg:p-5',
								tier.highlight
									? 'border-teal shadow-[var(--shadow-glow)] md:-translate-y-1'
									: 'border-line shadow-[var(--shadow-panel)]',
							)}
						>
							{tier.highlight ? (
								<span className="absolute -top-3 left-7 rounded-full bg-teal px-3 py-1 text-[11px] font-bold text-paper">
									Most teams
								</span>
							) : null}
							<p className="font-display text-xl font-bold">{tier.name}</p>
							<p className="mt-4 flex items-baseline gap-1">
								<span className="font-display text-3xl font-extrabold tracking-tight lg:text-4xl">{tier.price}</span>
								{tier.period ? <span className="text-sm text-muted">{tier.period}</span> : null}
							</p>
							<p className="mt-1 text-xs font-semibold text-muted">+ 18% GST · billed in INR</p>
							<p className="mt-3 text-sm leading-relaxed text-muted">{tier.blurb}</p>
							<ul className="mt-6 flex-1 space-y-2.5 text-sm">
								{tier.points.map((point) => (
									<li key={point} className="flex gap-2.5">
										<span className="font-bold text-teal">✓</span>
										<span className="text-ink-soft">{point}</span>
									</li>
								))}
							</ul>
							<Link to={tier.cta.to} className="mt-6 block">
								<Button variant={tier.highlight ? 'primary' : 'dark'} className="w-full">
									{tier.cta.label}
								</Button>
							</Link>
						</motion.article>
					))}
				</div>
			</section>

			<section className="border-t border-line bg-paper section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="max-w-2xl">
						<p className="eyebrow text-teal-deep">Why this shape</p>
						<h2 className="display-lg mt-3 text-ink">Built fair for 2–3 person teams</h2>
						<p className="mt-4 text-base text-muted md:text-lg">
							We dropped Enterprise theater and stopped locking ATS, timesheets, or AI behind a higher tier.
						</p>
					</div>
					<div className="mt-12 grid gap-6 sm:grid-cols-2">
						{included.map((item, i) => (
							<motion.div
								key={item.title}
								initial={{ opacity: 0, y: 10 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.04 }}
								className="rounded-[1.25rem] border border-line bg-canvas p-5"
							>
								<h3 className="font-display text-lg font-bold tracking-tight">{item.title}</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
							</motion.div>
						))}
					</div>
					<p className="mt-10 text-sm text-muted">
						Custom seats and price can be set in Settings → Billing, or{' '}
						<a href={mailto} className="font-semibold text-ink underline-offset-2 hover:underline">
							email sales
						</a>
						.
					</p>
				</div>
			</section>

			<MarketingCta
				title="Start with the full OS"
				body="Trial the same Work → Grow → Money → People loop you’ll keep on Solo, Team, or Studio — no bait modules."
			/>
		</>
	);
}
