import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';

const stories = [
	{
		segment: 'Design studio · Bengaluru',
		title: 'Hours that become GST invoices',
		body: 'A three-person studio logs timesheets on client projects, then bills with HSN lines instead of rebuilding the same sheet for the CA.',
		metrics: ['Timesheets → invoice', '2 seats + owner', 'Weekly cash review'],
	},
	{
		segment: 'B2B SaaS · Pune',
		title: 'Inbound form to qualified lead',
		body: 'Public capture form feeds CRM lite. Founders draft WhatsApp follow-ups from the timeline and keep stages honest.',
		metrics: ['Forms → leads', 'AI summarize', 'No second CRM'],
	},
	{
		segment: 'Services Pvt Ltd · Hyderabad',
		title: 'Hire the third seat without ATS sprawl',
		body: 'Open role, screening → interview → offer in one board. Hired handoff into the team when they’re ready.',
		metrics: ['Lean ATS', 'Home open roles', 'Same OS as delivery'],
	},
];

const proofs = [
	{ value: 'GST-ready', label: 'Invoices with tax breakup' },
	{ value: '2–3 seats', label: 'Owner / Member roles' },
	{ value: '<15 min', label: 'Onboarding target to first value' },
];

export function CustomersPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Customers"
				title="Patterns from micro Pvt Ltds running the loop"
				body="Anonymized journeys — how 2–3 person teams use Work, Grow, Money, and People without stacking five tools."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/solutions">
						<Button variant="ghost" size="lg">
							See solutions
						</Button>
					</Link>
					<Link to="/contact">
						<Button variant="primary" size="lg">
							Tell us your loop
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<section className="border-b border-line bg-paper">
				<div className="mx-auto grid max-w-6xl gap-0 px-4 md:grid-cols-3 md:px-6">
					{proofs.map((item, i) => (
						<div
							key={item.value}
							className={`flex flex-col gap-1 py-8 md:px-8 md:py-10 ${
								i < proofs.length - 1 ? 'border-b border-line md:border-b-0 md:border-r' : ''
							}`}
						>
							<p className="font-display text-xl font-bold tracking-tight md:text-2xl">{item.value}</p>
							<p className="text-sm text-muted">{item.label}</p>
						</div>
					))}
				</div>
			</section>

			<MarketingSection
				eyebrow="Journeys"
				title="Three shapes of the same OS"
				body="Not case-study theater — the operating patterns Product Scope optimizes for."
			>
				<div className="space-y-6">
					{stories.map((story, i) => (
						<motion.article
							key={story.title}
							initial={{ opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.05 }}
							className="grid gap-6 rounded-[1.25rem] border border-line bg-canvas p-6 md:grid-cols-[1fr_auto] md:items-end md:p-8"
						>
							<div>
								<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-deep">
									{story.segment}
								</p>
								<h3 className="font-display mt-2 text-2xl font-bold tracking-tight md:text-3xl">
									{story.title}
								</h3>
								<p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{story.body}</p>
							</div>
							<ul className="flex flex-wrap gap-2 md:justify-end">
								{story.metrics.map((m) => (
									<li
										key={m}
										className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink-soft"
									>
										{m}
									</li>
								))}
							</ul>
						</motion.article>
					))}
				</div>
			</MarketingSection>

			<MarketingCta title="Running a similar company?" body="We’ll map your GST, delivery, and hiring loop to the locked modules — no empty suite." />
		</>
	);
}
