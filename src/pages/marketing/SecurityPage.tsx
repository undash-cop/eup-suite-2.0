import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';

const pillars = [
	{
		title: 'Company identity once',
		body: 'Legal name, GSTIN, CIN, bank/UPI, and signatory live in Settings — not scattered across tabs.',
	},
	{
		title: 'GST-ready money trail',
		body: 'Invoice series, HSN/SAC, tax breakup, payment status, and exports your CA can actually use.',
	},
	{
		title: 'DPDP-minded privacy',
		body: 'Consent, export, and delete paths for people data — with change history where it matters.',
	},
	{
		title: 'Simple access',
		body: 'Owner / Member seats for 2–3 person teams. No RBAC theater — clear responsibility.',
	},
	{
		title: 'India messaging defaults',
		body: 'WhatsApp-friendly reminders for unpaid invoices, interviews, and follow-ups.',
	},
	{
		title: 'Operational trust',
		body: 'Backups, India-friendly latency goals, and authenticated document/PDF flows for invoices.',
	},
];

const checklist = [
	'Auth via Keycloak for the workspace',
	'Org-scoped API access on /api/v2',
	'Audit-friendly activity on leads and hiring stages',
	'Privacy controls under Settings → Privacy',
	'INR + GST subscription billing for EUP itself',
];

export function SecurityPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Security & trust"
				title="Production controls for a small Pvt Ltd — not enterprise theater"
				body="Identity, GST money, privacy, and access designed for founder-operated teams who still need CA-ready records."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/contact">
						<Button variant="primary" size="lg">
							Ask about compliance
						</Button>
					</Link>
					<Link to="/privacy">
						<Button variant="ghost" size="lg">
							Privacy overview
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<MarketingSection
				eyebrow="Platform"
				title="What we lock in for India 2027"
				body="Must-haves from the product scope — shipped as platform capability, not empty modules."
			>
				<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{pillars.map((item, i) => (
						<motion.div
							key={item.title}
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.04 }}
							className="rounded-2xl border border-line bg-canvas p-5"
						>
							<p className="font-display text-lg font-bold tracking-tight">{item.title}</p>
							<p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
						</motion.div>
					))}
				</div>
			</MarketingSection>

			<section className="border-t border-line bg-canvas section-pad">
				<div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-center md:px-6">
					<div>
						<p className="eyebrow text-teal-deep">Checklist</p>
						<h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
							What reviewers usually ask
						</h2>
						<p className="mt-4 text-base text-muted">
							Straight answers for founders, advisors, and buyers evaluating EUP Suite for a micro team.
						</p>
					</div>
					<ul className="space-y-3 rounded-[1.25rem] border border-line bg-paper p-6 shadow-[var(--shadow-panel)]">
						{checklist.map((item) => (
							<li key={item} className="flex gap-3 text-sm font-semibold text-ink-soft">
								<span className="mt-0.5 font-bold text-teal">✓</span>
								{item}
							</li>
						))}
					</ul>
				</div>
			</section>

			<MarketingCta title="Need a DPDP or GST walkthrough?" body="We’ll map Settings, invoices, and privacy controls to how your Pvt Ltd operates." />
		</>
	);
}
