import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';

const entries = [
	{
		date: 'Dec 2026',
		tag: 'Marketing',
		title: 'Public site expands',
		body: 'Solutions, Demo, AI, Compare, GST, FAQ, Customers, Changelog, Security, About, Contact, Privacy, and Terms — single production look.',
	},
	{
		date: 'Dec 2026',
		tag: 'UX',
		title: 'Interactive founder loop',
		body: 'Home tour for Work → Grow → Money → People, ⌘K jump in the app, and Home focus flow.',
	},
	{
		date: 'Dec 2026',
		tag: 'Platform',
		title: 'India must-haves wired',
		body: 'GST invoices, WhatsApp reminders, Razorpay-class pay links, DPDP privacy paths, and onboarding in the Vite React UI.',
	},
	{
		date: '2026',
		tag: 'Rewrite',
		title: `${product.name} on Vite + React 19`,
		body: 'Tailwind v4, Framer Motion, TanStack Query, Keycloak — Fast EUP Server /api/v2. Legacy Webpack tree archived under _legacy/.',
	},
];

export function ChangelogPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Changelog"
				title="What shipped recently"
				body="High-signal updates for founders evaluating the OS — not every commit, the product-visible ones."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/features">
						<Button variant="ghost" size="lg">
							See product
						</Button>
					</Link>
					<Link to="/app">
						<Button variant="primary" size="lg">
							Open workspace
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<section className="bg-paper section-pad">
				<div className="mx-auto max-w-3xl px-4 md:px-6">
					<ol className="relative space-y-0 border-l border-line pl-6 md:pl-8">
						{entries.map((entry, i) => (
							<motion.li
								key={entry.title}
								initial={{ opacity: 0, x: -8 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.04 }}
								className="relative pb-10 last:pb-0"
							>
								<span className="absolute -left-[1.55rem] top-1.5 h-2.5 w-2.5 rounded-full bg-teal md:-left-[2.05rem]" />
								<div className="flex flex-wrap items-center gap-2">
									<span className="text-xs font-semibold text-muted">{entry.date}</span>
									<span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-bold text-ink-soft">
										{entry.tag}
									</span>
								</div>
								<h2 className="font-display mt-2 text-2xl font-bold tracking-tight">{entry.title}</h2>
								<p className="mt-2 text-base leading-relaxed text-muted">{entry.body}</p>
							</motion.li>
						))}
					</ol>
				</div>
			</section>

			<MarketingCta title="Want a walkthrough of what’s live?" body="We’ll map modules to your Pvt Ltd loop — GST, delivery, and hiring." />
		</>
	);
}
