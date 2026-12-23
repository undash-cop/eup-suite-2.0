import { Link } from 'react-router-dom';
import { AnalyticsPreference } from '@/components/analytics/AnalyticsPreference';
import { MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';

const sections = [
	{
		title: 'What we collect in the product',
		body: 'Company profile data (legal name, GSTIN, bank/UPI), workspace users, and business records you create — leads, projects, timesheets, invoices, and ATS candidates.',
	},
	{
		title: 'Why we process it',
		body: 'To run your company OS: deliver modules you use, generate GST invoices, send reminders you trigger, and provide AI assists you request inside the product.',
	},
	{
		title: 'Your controls',
		body: 'Owners can manage users, company profile, and privacy actions in Settings. Export and delete paths are available for DPDP-minded handling of people data.',
	},
	{
		title: 'AI assists',
		body: 'Optional AI briefs and drafts use configured model providers. Don’t paste secrets into prompts you wouldn’t share with a contractor.',
	},
	{
		title: 'Marketing site',
		body: 'This public site is informational. Contact forms open your email client — we don’t store that draft on the marketing pages themselves.',
	},
	{
		title: 'Google Analytics',
		body: 'EUP Suite uses its own Google Analytics property and Google Tag Manager container to see which pages people open and which product steps they finish, such as sign-in, onboarding, leads, and invoices. This includes public pages, customer form, booking, and blog pages, and the signed-in workspace. Events do not include names, emails, GSTIN, amounts, or record IDs. You can stop analytics on this browser below.',
	},
	{
		title: 'Contact for privacy',
		body: `Email ${product.salesEmail} with subject “Privacy” for export, deletion, or clarification requests related to your workspace.`,
	},
];

export function PrivacyPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Privacy"
				title="Straightforward privacy for a founder-operated OS"
				body="Aligned with DPDP basics in product Settings — this page summarizes how EUP Suite treats company and people data."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/security">
						<Button variant="ghost" size="lg">
							Security & trust
						</Button>
					</Link>
					<a href={`mailto:${product.salesEmail}?subject=${encodeURIComponent('Privacy')}`}>
						<Button variant="primary" size="lg">
							Privacy inquiry
						</Button>
					</a>
				</div>
			</MarketingHero>

			<MarketingSection>
				<div className="mx-auto max-w-3xl space-y-8">
					{sections.map((section) => (
						<article key={section.title} className="border-b border-line pb-8 last:border-b-0 last:pb-0">
							<h2 className="font-display text-2xl font-bold tracking-tight">{section.title}</h2>
							<p className="mt-3 text-base leading-relaxed text-muted">{section.body}</p>
							{section.title === 'Google Analytics' ? (
								<div className="mt-4">
									<AnalyticsPreference />
								</div>
							) : null}
						</article>
					))}
					<p className="text-xs text-muted">
						Last updated for {product.name}. This is a product overview, not legal advice — enterprise contracts
						may include additional terms.
					</p>
				</div>
			</MarketingSection>
		</>
	);
}
