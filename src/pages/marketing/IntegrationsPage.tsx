import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';

const connectors = [
	{
		name: 'Your merchants',
		where: 'Settings → Payments',
		body: 'Connect Razorpay, PayU, PhonePe, PayPal, or Cashfree with your own keys. Invoice checkouts settle to your Pvt Ltd.',
	},
	{
		name: 'Company UPI',
		where: 'Settings → Payments',
		body: 'Set your VPA next to gateways. Fallback when no merchant is connected.',
	},
	{
		name: 'Cashfree',
		where: 'Settings → Payments',
		body: 'Cashfree app id + secret for UPI, cards, and netbanking collect on GST invoices.',
	},
	{
		name: 'WhatsApp',
		where: 'Grow · Money · People',
		body: 'Draft follow-ups, payment nudges, and interview pings from the record that already exists.',
	},
	{
		name: 'Sync jobs',
		where: 'Settings → Connect',
		body: 'Refresh merchant payment links, scan WhatsApp reminders, and rebuild the Google Calendar feed. No marketplace.',
	},
	{
		name: 'Exports',
		where: 'Invoices · Leads · Timesheets',
		body: 'Excel/PDF packs your CA can open, plus e-invoice JSON. NIC IRN generation starts after ERP registration and the company saves its e-invoice API user.',
	},
	{
		name: 'OpenRouter AI',
		where: 'Platform layer',
		body: 'Free models for briefs, drafts, and summaries — embedded, not a separate product.',
	},
	{
		name: 'Public forms',
		where: 'Grow → Capture',
		body: 'Publish `/f/{id}` forms that land leads and candidates without a marketing stack.',
	},
];

const out = [
	'Integration marketplace / Zapier theater',
	'Ad platforms and attribution suites',
	'Call-center / helpdesk connectors',
	'Deep ERP tax engines',
];

export function IntegrationsPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Integrations"
				title="Named lite connectors — not a marketplace"
				body="Bring your own Razorpay, PayU, PhonePe, PayPal, or Cashfree for GST collections. Settings can sync those merchants, WhatsApp reminders, and the Google Calendar feed."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/whatsapp">
						<Button variant="primary" size="lg">
							WhatsApp channel
						</Button>
					</Link>
					<Link to="/gst">
						<Button variant="ghost" size="lg">
							GST + collect
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<MarketingSection
				eyebrow="In scope"
				title="Connectors that earn their place"
				body="Platform must-haves from the locked 2027 scope — wired under modules, not a top-level Integrations app."
			>
				<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{connectors.map((item, i) => (
						<motion.article
							key={item.name}
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.04 }}
							whileHover={{ y: -3 }}
							className="rounded-[1.25rem] border border-line bg-canvas p-5 transition"
						>
							<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-deep">
								{item.where}
							</p>
							<h3 className="font-display mt-2 text-lg font-bold tracking-tight">{item.name}</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
						</motion.article>
					))}
				</div>
			</MarketingSection>

			<section className="border-t border-line bg-canvas section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
						<div>
							<p className="eyebrow text-teal-deep">Explicitly out</p>
							<h2 className="display-lg mt-3 text-ink">No connector zoo</h2>
							<p className="mt-4 text-base text-muted md:text-lg">
								A 2–3 person Pvt Ltd doesn’t need an integration marketplace. Named lite connectors only.
							</p>
						</div>
						<ul className="space-y-3 rounded-[1.25rem] border border-line bg-paper p-6">
							{out.map((item) => (
								<li key={item} className="flex gap-3 text-sm font-semibold text-ink-soft">
									<span className="mt-0.5 text-muted">—</span>
									{item}
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<MarketingCta
				title="Connect what India founders already use"
				body="Your merchants, UPI, WhatsApp, GST exports, and a light AI layer — enough to run the company without five SaaS tabs."
			/>
		</>
	);
}
