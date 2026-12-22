import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';

const assists = [
	{
		where: 'Home',
		title: 'Daily brief',
		body: 'What needs attention across tasks, unpaid GST invoices, leads, hours, and open roles.',
	},
	{
		where: 'Grow',
		title: 'Follow-up drafts',
		body: 'WhatsApp/email nudges from a lead timeline — edit before you send.',
	},
	{
		where: 'Grow / People',
		title: 'Summaries',
		body: 'Lead and candidate summaries so a 2–3 person team can hand off context fast.',
	},
	{
		where: 'Money',
		title: 'Payment reminders',
		body: 'Unpaid invoice nudges with WhatsApp-friendly links when you choose to send.',
	},
	{
		where: 'Work → Money',
		title: 'Timesheet → lines',
		body: 'Suggestions that turn billable hours into invoice lines instead of retyping.',
	},
	{
		where: 'Projects',
		title: 'Risk signals',
		body: 'Overdue and blocker cues so the board doesn’t go quiet until it’s too late.',
	},
];

export function AiPage() {
	return (
		<>
			<MarketingHero
				eyebrow="AI layer"
				title="Assists inside the modules, plus a help chat"
				body="OpenRouter free models power briefs, drafts, and summaries where founders already work. Ask EUP answers product questions on the site and in the app."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/demo">
						<Button variant="primary" size="lg">
							See it in the demo
						</Button>
					</Link>
					<Link to="/security">
						<Button variant="ghost" size="lg">
							Trust notes
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<MarketingSection
				eyebrow="Where it shows up"
				title="Embedded across the company loop"
				body="AI is a platform layer — not a top-level nav module — per the locked product scope."
			>
				<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{assists.map((item, i) => (
						<motion.article
							key={item.title}
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.04 }}
							className="rounded-2xl border border-line bg-canvas p-5"
						>
							<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-deep">
								{item.where}
							</p>
							<h3 className="font-display mt-2 text-lg font-bold tracking-tight">{item.title}</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
						</motion.article>
					))}
				</div>
			</MarketingSection>

			<section className="border-t border-line bg-ink text-paper">
				<div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:px-6 md:py-24">
					<div>
						<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal">Example brief</p>
						<p className="font-display mt-4 text-3xl font-bold tracking-tight md:text-4xl md:leading-[1.1]">
							3 unpaid invoices · 2 tasks due · 1 interview today
						</p>
						<p className="mt-4 text-base text-paper/65">
							Actions deep-link into Invoices, Tasks, and ATS — you stay in the OS.
						</p>
					</div>
					<ul className="space-y-3 rounded-[1.25rem] border border-paper/15 bg-paper/5 p-6">
						{['Follow up GST', 'Clear board blockers', 'Advance ATS pipeline'].map((action) => (
							<li
								key={action}
								className="rounded-full border border-paper/15 bg-paper/5 px-4 py-2.5 text-sm font-semibold"
							>
								{action}
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="bg-paper section-pad">
				<div className="mx-auto max-w-3xl px-4 text-center md:px-6">
					<p className="eyebrow text-teal-deep">Guardrails</p>
					<h2 className="display-lg mt-3 text-ink">You stay in control</h2>
					<p className="mx-auto mt-4 text-base text-muted md:text-lg">
						Drafts are editable. Don’t paste secrets into prompts. Privacy and DPDP paths live in Settings —
						see{' '}
						<Link to="/privacy" className="font-semibold text-teal-deep hover:underline">
							Privacy
						</Link>{' '}
						for the overview.
					</p>
				</div>
			</section>

			<MarketingCta title="Turn on the brief in your workspace" body="Connect /api/v2 and the Home AI layer starts summarizing what needs attention." />
		</>
	);
}
