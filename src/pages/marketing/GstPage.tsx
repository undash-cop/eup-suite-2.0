import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';

const steps = [
	{
		title: 'Company master',
		body: 'Legal name, GSTIN, state code, address, bank/UPI, and signatory — set once in Settings.',
	},
	{
		title: 'Clients as bill-to',
		body: 'GSTIN and address on the party you invoice. Shared with delivery context so timesheets and projects stay attached.',
	},
	{
		title: 'GST invoice',
		body: 'Series, HSN/SAC, CGST/SGST/IGST breakup, PDF, payment link, paid/unpaid, credit notes with the same tax split, and e-invoice JSON for the CA.',
	},
	{
		title: 'Hand off to CA',
		body: 'Record vendor bills, then download a monthly GSTR-1 JSON for upload on gst.gov.in, a GSTR-3B summary with cash payable after input tax credit, and a CA review pack. IRN generation on NIC starts after Undash finishes ERP registration and the company saves its e-invoice API user.',
	},
];

const inclusions = [
	{ label: 'In', items: ['HSN/SAC lines', 'CGST / SGST / IGST', 'Invoice series', 'BYO merchants + UPI collect', 'UPI QR on invoice PDF', 'GST credit notes', 'E-invoice JSON', 'Vendor bills', 'Monthly GSTR pack', 'GSTR-1 upload JSON', 'GSTR-3B summary'] },
	{ label: 'Next', items: ['NIC ERP registration and IRN', 'GSTR-1 filing on gst.gov.in'] },
	{ label: 'Out', items: ['Full payroll / PF / ESI', 'Inventory / e-com sellers', 'Multi-entity ERP tax engines'] },
];

export function GstPage() {
	return (
		<>
			<MarketingHero
				eyebrow="GST for India"
				title="Invoices your CA can open — built into the company OS"
				body="Not a bolt-on billing tab. GST plumbing sits next to clients, timesheets, and payment status so founders close cash without a second system."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/app">
						<Button variant="primary" size="lg">
							Start with GSTIN
						</Button>
					</Link>
					<Link to="/pricing">
						<Button variant="ghost" size="lg">
							INR plans
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<MarketingSection
				eyebrow="Flow"
				title="From company profile to paid"
				body="The same loop Product Scope locks for Money — Clients + GST Invoices."
			>
				<div className="grid gap-5 md:grid-cols-2">
					{steps.map((step, i) => (
						<motion.article
							key={step.title}
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.05 }}
							className="rounded-[1.25rem] border border-line bg-canvas p-6"
						>
							<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-deep">
								Step {i + 1}
							</p>
							<h3 className="font-display mt-2 text-xl font-bold tracking-tight">{step.title}</h3>
							<p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
						</motion.article>
					))}
				</div>
			</MarketingSection>

			<section className="border-t border-line bg-canvas section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="max-w-2xl">
						<p className="eyebrow text-teal-deep">Boundary</p>
						<h2 className="display-lg mt-3 text-ink">What’s in, next, and out</h2>
					</div>
					<div className="mt-12 grid gap-6 md:grid-cols-3">
						{inclusions.map((col) => (
							<div key={col.label} className="rounded-2xl border border-line bg-paper p-5">
								<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{col.label}</p>
								<ul className="mt-4 space-y-2.5">
									{col.items.map((item) => (
										<li key={item} className="text-sm font-semibold text-ink-soft">
											{item}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
					<div className="mt-10 overflow-hidden rounded-[1.25rem] border border-line bg-ink p-6 text-paper md:p-8">
						<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal">Sample line</p>
						<p className="font-display mt-3 text-2xl font-bold tracking-tight md:text-3xl">₹48,720 · INV-2026-014</p>
						<p className="mt-2 text-sm text-paper/65">CGST 9% · SGST 9% · HSN 998314 · Asia/Kolkata</p>
					</div>
				</div>
			</section>

			<MarketingCta title="Set GSTIN once. Invoice from the same OS." body="Pair with timesheets and clients so billable work doesn’t die in a spreadsheet." />
		</>
	);
}
