import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const rows = [
	{ need: 'Tasks + board', sheets: 'Separate tabs', stack: 'Project tool', eup: 'Work module' },
	{ need: 'Leads from forms', sheets: 'Manual paste', stack: 'CRM + form app', eup: 'Forms → CRM lite' },
	{ need: 'GST invoice', sheets: 'Word/PDF templates', stack: 'Billing SaaS', eup: 'HSN/SAC + tax breakup' },
	{ need: 'Billable hours', sheets: 'Another sheet', stack: 'Time tracker', eup: 'Timesheets → invoice' },
	{ need: 'Hiring pipeline', sheets: 'Shared drive', stack: 'ATS product', eup: 'Lean ATS' },
	{ need: 'What to do today', sheets: 'Memory + WhatsApp', stack: 'Nothing coherent', eup: 'AI brief + reminders' },
];

const wins = [
	{
		title: 'One system of record',
		body: 'Clients, projects, hours, and invoices share context — your CA and your board aren’t fighting different truths.',
	},
	{
		title: 'India defaults built in',
		body: 'GSTIN, INR, WhatsApp-friendly nudges, and Asia/Kolkata-aware workflows — not a US template with a currency toggle.',
	},
	{
		title: 'No empty modules',
		body: 'Locked 2027 scope: work → grow → money → hire. Mail, e-com, and payroll theater stay out.',
	},
];

export function ComparePage() {
	return (
		<>
			<MarketingHero
				eyebrow="Compare"
				title="Spreadsheets and tool stacks vs one company OS"
				body="Founders don’t fail from lack of apps — they fail from five half-synced ones. Here’s how EUP Suite collapses the loop."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/demo">
						<Button variant="primary" size="lg">
							Try the interactive demo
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
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="max-w-2xl">
						<p className="eyebrow text-teal-deep">Side by side</p>
						<h2 className="display-lg mt-3 text-ink">Same jobs, different sprawl</h2>
					</div>
					<div className="mt-10 overflow-x-auto rounded-[1.25rem] border border-line shadow-[var(--shadow-panel)]">
						<table className="data-table min-w-[720px]">
							<thead>
								<tr>
									<th>Need</th>
									<th>Spreadsheets</th>
									<th>Tool stack</th>
									<th>EUP Suite</th>
								</tr>
							</thead>
							<tbody>
								{rows.map((row) => (
									<tr key={row.need}>
										<td className="font-semibold text-ink">{row.need}</td>
										<td className="text-muted">{row.sheets}</td>
										<td className="text-muted">{row.stack}</td>
										<td className="font-semibold text-teal-deep">{row.eup}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</section>

			<MarketingSection eyebrow="Why switch" title="What you actually gain" body="Not another dashboard — less reconciling.">
				<div className="grid gap-6 md:grid-cols-3">
					{wins.map((item, i) => (
						<motion.div
							key={item.title}
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.05 }}
							className={cn('rounded-2xl border border-line bg-canvas p-6')}
						>
							<p className="font-display text-xl font-bold tracking-tight">{item.title}</p>
							<p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
						</motion.div>
					))}
				</div>
			</MarketingSection>

			<MarketingCta title="Replace the stack, keep the loop" body="Start with GSTIN and a lead — migrate delivery and invoices when you’re ready." />
		</>
	);
}
