import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';

const beliefs = [
	{
		title: 'Minutes to first value',
		body: 'GSTIN, first lead, first invoice — not a six-week implementation.',
	},
	{
		title: 'No empty modules',
		body: 'If it isn’t in the locked 2027 scope, it doesn’t clutter the nav.',
	},
	{
		title: 'India defaults',
		body: 'INR, GST breakup, WhatsApp-friendly nudges, Asia/Kolkata reality.',
	},
];

export function AboutPage() {
	return (
		<>
			<MarketingHero
				eyebrow="About"
				title={`${product.shortName} is the company OS for Indian micro Pvt Ltds`}
				body={`Built by ${product.builderName} for founder-operated teams of 2–3 who need work, growth, money, and hiring in one place — with AI that cuts busywork.`}
			>
				<div className="flex flex-wrap gap-3">
					<a href={product.builderUrl} target="_blank" rel="noreferrer">
						<Button variant="dark" size="lg">
							Visit {product.builderName}
						</Button>
					</a>
					<Link to="/contact">
						<Button variant="ghost" size="lg">
							Contact
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<MarketingSection
				eyebrow="Why we exist"
				title="Startups don’t need another dashboard shell"
				body="They need the operating loop: capture work, grow pipeline, collect GST cash, and hire the next seat — without five subscriptions."
			>
				<div className="grid gap-6 md:grid-cols-3">
					{beliefs.map((item, i) => (
						<motion.div
							key={item.title}
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.05 }}
							className="border-t border-line pt-5"
						>
							<p className="font-display text-xl font-bold tracking-tight">{item.title}</p>
							<p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
						</motion.div>
					))}
				</div>
			</MarketingSection>

			<section className="border-t border-line bg-canvas section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
						<div>
							<p className="eyebrow text-teal-deep">Product stance</p>
							<h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
								{product.name} · {product.tagline}
							</h2>
							<p className="mt-4 text-base leading-relaxed text-muted">
								Vite + React rewrite for speed and clarity. Fast EUP Server <code className="text-ink">/api/v2</code>{' '}
								underneath. Legacy Webpack modules stay archived — we don’t extend them.
							</p>
						</div>
						<div className="rounded-[1.25rem] border border-line bg-paper p-6 shadow-[var(--shadow-panel)]">
							<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Locked nav</p>
							<ul className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold text-ink-soft">
								{['Home', 'Work', 'Grow', 'Money', 'People', 'Settings'].map((item) => (
									<li key={item} className="rounded-xl bg-canvas px-3 py-2">
										{item}
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</section>

			<MarketingCta />
		</>
	);
}
