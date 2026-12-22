import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { WhatsAppThreadDemo } from '@/components/marketing/WhatsAppThreadDemo';
import { Button } from '@/components/ui/Button';
import { WhatsAppSetupGuide } from '@/components/app/WhatsAppSetupGuide';

const uses = [
	{
		title: 'Lead follow-ups',
		body: 'Draft WhatsApp from the lead timeline. Edit before send — no separate inbox product.',
	},
	{
		title: 'Payment nudges',
		body: 'Unpaid GST invoices get a UPI-friendly reminder when you choose to send it.',
	},
	{
		title: 'Interview pings',
		body: 'ATS stages trigger short candidate messages so hiring doesn’t stall in email threads.',
	},
];

const boundary = [
	{ label: 'In', items: ['Draft + send hooks', 'Lead / invoice / ATS contexts', 'India default channel'] },
	{ label: 'Out', items: ['Full WhatsApp Business Suite UI', 'Broadcast blast campaigns', 'Call-center queues'] },
];

export function WhatsAppPage() {
	return (
		<>
			<MarketingHero
				eyebrow="WhatsApp"
				title="The India default channel — inside the company OS"
				body="Founders already message on WhatsApp. EUP drafts follow-ups, payment nudges, and interview pings where the work already lives — Grow, Money, and People."
			>
				<div className="flex flex-wrap gap-3">
					<a href="#thread">
						<Button variant="primary" size="lg">
							Try the thread demo
						</Button>
					</a>
					<Link to="/ai">
						<Button variant="ghost" size="lg">
							AI drafts
						</Button>
					</Link>
					<a href="#setup">
						<Button variant="ghost" size="lg">
							API token setup
						</Button>
					</a>
				</div>
			</MarketingHero>

			<section id="thread" className="border-b border-line bg-paper section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="max-w-2xl">
						<p className="eyebrow text-teal-deep">Interactive</p>
						<h2 className="display-lg mt-3 text-ink">Switch scenarios. See the draft rhythm.</h2>
						<p className="mt-4 text-base text-muted md:text-lg">
							Autoplay pauses on hover. Same tone the AI layer uses for follow-ups and reminders.
						</p>
					</div>
					<div className="mt-10 max-w-3xl">
						<WhatsAppThreadDemo />
					</div>
				</div>
			</section>

			<MarketingSection
				eyebrow="Where it shows up"
				title="Not a chatbot side quest"
				body="WhatsApp is a platform must-have — hooks under Grow, Money, and People — per product scope."
			>
				<div className="grid gap-5 md:grid-cols-3">
					{uses.map((item, i) => (
						<motion.article
							key={item.title}
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.05 }}
							className="rounded-[1.25rem] border border-line bg-canvas p-6"
						>
							<p className="font-display text-3xl font-extrabold tracking-tight text-teal/35">
								{String(i + 1).padStart(2, '0')}
							</p>
							<h3 className="font-display mt-3 text-xl font-bold tracking-tight">{item.title}</h3>
							<p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
						</motion.article>
					))}
				</div>
			</MarketingSection>

			<section id="setup" className="border-t border-line bg-paper section-pad">
				<div className="mx-auto max-w-3xl px-4 md:px-6">
					<p className="eyebrow text-teal-deep">Cloud API</p>
					<h2 className="display-lg mt-3 text-ink">Create the WhatsApp API token</h2>
					<p className="mt-4 text-base text-muted">
						Each company uses its own Meta app. EUP stores the phone number id and token, then sends
						from the follow-up draft.
					</p>
					<div className="mt-8">
						<WhatsAppSetupGuide />
					</div>
				</div>
			</section>

			<section className="border-t border-line bg-canvas section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="max-w-2xl">
						<p className="eyebrow text-teal-deep">Boundary</p>
						<h2 className="display-lg mt-3 text-ink">Channel, not a messaging suite</h2>
					</div>
					<div className="mt-10 grid gap-6 md:grid-cols-2">
						{boundary.map((col) => (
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
				</div>
			</section>

			<MarketingCta
				title="Message where the company already runs"
				body="Pair WhatsApp drafts with GST invoices, leads, and ATS — one OS, one channel founders actually use."
			/>
		</>
	);
}
