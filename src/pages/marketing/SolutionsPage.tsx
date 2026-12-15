import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';

const personas = [
	{
		title: 'Service Pvt Ltds',
		body: 'Agencies, studios, and consulting shops that sell projects, track hours, and invoice GST without a second system.',
		loop: ['Capture lead', 'Run project + timesheets', 'Send GST invoice'],
	},
	{
		title: 'Product micro-teams',
		body: '2–3 founders shipping features, nurturing early customers, and hiring the next seat — all in one OS.',
		loop: ['Ship on the board', 'Nurture CRM lite', 'Advance ATS'],
	},
	{
		title: 'Founder-operators',
		body: 'People who still do the work themselves and need AI to surface unpaid invoices, due tasks, and follow-ups.',
		loop: ['Daily AI brief', 'WhatsApp nudges', 'Cash clarity'],
	},
];

const journeys = [
	{
		label: 'Day one',
		title: 'GSTIN → first lead',
		body: 'Set company profile, publish a capture form, and land inbound without wiring five tools.',
	},
	{
		label: 'Week one',
		title: 'Delivery that bills',
		body: 'Projects, board, and timesheets feed the same client record you’ll invoice later.',
	},
	{
		label: 'Every Monday',
		title: 'Cash and pipeline',
		body: 'Unpaid GST invoices, open leads, and open roles show up in Home with next actions.',
	},
];

export function SolutionsPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Solutions"
				title="Built for the loop Indian micro teams already run"
				body="Not an enterprise suite shell — a company OS for 2–3 person Pvt Ltds that sell, deliver, invoice, and hire."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/app">
						<Button variant="primary" size="lg">
							Get started
						</Button>
					</Link>
					<Link to="/features">
						<Button variant="ghost" size="lg">
							See product
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<MarketingSection
				eyebrow="Who it’s for"
				title="One OS, three founder shapes"
				body="Same modules — tuned to how small Indian companies actually operate."
			>
				<div className="grid gap-6 md:grid-cols-3">
					{personas.map((persona, i) => (
						<motion.article
							key={persona.title}
							initial={{ opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.05 }}
							className="rounded-[1.25rem] border border-line bg-canvas p-6 md:p-7"
						>
							<p className="font-display text-2xl font-bold tracking-tight">{persona.title}</p>
							<p className="mt-3 text-sm leading-relaxed text-muted">{persona.body}</p>
							<ul className="mt-6 space-y-2">
								{persona.loop.map((step) => (
									<li key={step} className="flex items-center gap-2 text-sm font-semibold text-ink-soft">
										<span className="h-1.5 w-1.5 rounded-full bg-teal" />
										{step}
									</li>
								))}
							</ul>
						</motion.article>
					))}
				</div>
			</MarketingSection>

			<section className="border-y border-line bg-canvas section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="max-w-2xl">
						<p className="eyebrow text-teal-deep">How it unfolds</p>
						<h2 className="display-lg mt-3 text-ink">From setup to weekly rhythm</h2>
					</div>
					<div className="mt-12 grid gap-8 md:grid-cols-3">
						{journeys.map((item, i) => (
							<motion.div
								key={item.title}
								initial={{ opacity: 0, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.06 }}
							>
								<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-deep">
									{item.label}
								</p>
								<h3 className="font-display mt-3 text-2xl font-bold tracking-tight">{item.title}</h3>
								<p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{item.body}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<MarketingCta title="Match the product to your loop" body="Start with GSTIN and a lead — grow into invoices, timesheets, and hiring when you’re ready." />
		</>
	);
}
