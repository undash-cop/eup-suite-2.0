import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const faqs = [
	{
		q: 'Who is EUP Suite for?',
		a: 'Indian Private Limited companies with 2–3 people who need to sell, deliver, invoice (GST), and hire — without an enterprise suite shell.',
	},
	{
		q: 'Does it handle GST invoices?',
		a: 'Yes. Invoice series, HSN/SAC, CGST/SGST/IGST breakup, payment status, credit notes (basic), and exports your CA can use. Company GSTIN lives in Settings.',
	},
	{
		q: 'What’s included in CRM lite?',
		a: 'Forms → leads, contacts/companies, tags/lists, activity timeline, and light follow-ups. Not HubSpot-class attribution or ad managers.',
	},
	{
		q: 'How do we connect WhatsApp Cloud API?',
		a: 'Create a Meta app with the WhatsApp use case, copy the Phone number ID from API Setup, and create a system user token with whatsapp_business_messaging. Save both in Settings → Connect. For reminders after the 24-hour chat window, also save the approved invoice, task, and interview template names. The public steps are on the WhatsApp page.',
	},
	{
		q: 'How does AI work?',
		a: 'Embedded assists: daily brief on Home, WhatsApp/email follow-up drafts, lead/candidate summaries, unpaid reminders, and timesheet → invoice suggestions via OpenRouter free models. Mira, the help chat on the site and in the app, answers product questions.',
	},
	{
		q: 'Can we pay and collect in INR?',
		a: 'Your clients pay GST invoices to your own Razorpay / PayU / PhonePe / PayPal merchant or company UPI (Settings → Payments). Settlement goes to your Pvt Ltd — not a shared platform merchant.',
	},
	{
		q: 'What does EUP cost?',
		a: 'Solo is ₹49/mo (1 seat), Team is ₹99/mo (up to 3 seats), and Studio is ₹249/mo (up to 10 seats), all +18% GST, paid to Undash. Custom uses the seats and monthly price saved in Settings → Billing. Annual billing is Solo ₹490, Team ₹990, Studio ₹2,490, and 10 times the Custom monthly price. Every plan includes the full Work → Grow → Money → People loop — no module paywalls. 14-day trial.',
	},
	{
		q: 'Is there a mobile app?',
		a: 'Responsive web first — founders can run the OS from a phone browser. Native iOS/Android apps are out of scope for now.',
	},
	{
		q: 'How long to go live?',
		a: 'Self-serve onboarding targets org → GSTIN → first lead/invoice in under 15 minutes.',
	},
	{
		q: 'What about privacy (DPDP)?',
		a: 'Settings include privacy controls for consent/export/delete paths, plus audit-friendly change history where it matters. See Privacy and Security pages for the overview.',
	},
];

export function FaqPage() {
	const [open, setOpen] = useState<string | null>(faqs[0]?.q ?? null);

	return (
		<>
			<MarketingHero
				eyebrow="FAQ"
				title="Straight answers for founder-operated teams"
				body="Pricing, GST, CRM lite boundaries, AI, and how fast you can go live — without a sales deck."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/contact">
						<Button variant="primary" size="lg">
							Ask something else
						</Button>
					</Link>
					<Link to="/pricing">
						<Button variant="ghost" size="lg">
							View pricing
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<section className="bg-paper section-pad">
				<div className="mx-auto max-w-3xl px-4 md:px-6">
					<ul className="divide-y divide-line border-y border-line">
						{faqs.map((item) => {
							const expanded = open === item.q;
							return (
								<li key={item.q}>
									<button
										type="button"
										aria-expanded={expanded}
										onClick={() => setOpen(expanded ? null : item.q)}
										className="flex w-full items-start justify-between gap-4 py-5 text-left"
									>
										<span className="font-display text-lg font-bold tracking-tight md:text-xl">
											{item.q}
										</span>
										<span
											className={cn(
												'mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-sm font-bold',
												expanded ? 'bg-ink text-paper' : 'bg-paper text-muted',
											)}
										>
											{expanded ? '−' : '+'}
										</span>
									</button>
									<AnimatePresence initial={false}>
										{expanded ? (
											<motion.div
												initial={{ height: 0, opacity: 0 }}
												animate={{ height: 'auto', opacity: 1 }}
												exit={{ height: 0, opacity: 0 }}
												transition={{ duration: 0.22 }}
												className="overflow-hidden"
											>
												<p className="pb-5 pr-12 text-base leading-relaxed text-muted">{item.a}</p>
											</motion.div>
										) : null}
									</AnimatePresence>
								</li>
							);
						})}
					</ul>
					<p className="mt-8 text-sm text-muted">
						Still unsure? Read{' '}
						<Link to="/gst" className="font-semibold text-teal-deep hover:underline">
							GST for India
						</Link>{' '}
						or{' '}
						<Link to="/security" className="font-semibold text-teal-deep hover:underline">
							Security & trust
						</Link>
						.
					</p>
				</div>
			</section>

			<MarketingCta />
		</>
	);
}
