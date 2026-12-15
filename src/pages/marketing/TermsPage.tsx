import { Link } from 'react-router-dom';
import { MarketingHero, MarketingSection } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';
import { product } from '@/config/product';

const sections = [
	{
		title: 'Agreement',
		body: `By using ${product.name} (the “Service”), you agree to these terms between you (or your Pvt Ltd) and ${product.builderName}. If you use the Service on behalf of a company, you represent that you can bind that company.`,
	},
	{
		title: 'The Service',
		body: 'EUP Suite provides a company OS for work, CRM lite, GST invoicing, ATS, and related AI assists. Features may change as we ship within the published product scope. Beta or preview labels, when shown, mean the feature may change or be withdrawn.',
	},
	{
		title: 'Accounts & access',
		body: 'You are responsible for workspace users (Owner / Member), credentials, and activity under your org. Keep GSTIN and company profile accurate. Do not share login secrets or attempt unauthorized access.',
	},
	{
		title: 'Your data',
		body: 'You retain rights to content you upload (leads, invoices, candidates, etc.). You grant us a limited license to host and process that data to provide the Service. Privacy details are summarized on the Privacy page; product controls live in Settings.',
	},
	{
		title: 'Acceptable use',
		body: 'No unlawful content, no abuse of messaging/payment features, no reverse engineering that violates law, and no resale of the Service except as agreed in writing. We may suspend workspaces that threaten the platform or other customers.',
	},
	{
		title: 'Billing',
		body: 'Paid plans are billed in INR with GST as applicable to your subscription. Fees are described on Pricing or in an order form. Failure to pay may result in suspension after notice.',
	},
	{
		title: 'Disclaimer & liability',
		body: 'The Service is provided as available. We do not warrant uninterrupted operation or that AI outputs are error-free — review drafts and tax figures before sending. Liability is limited to fees paid for the Service in the three months before a claim, to the extent permitted by law.',
	},
	{
		title: 'Contact',
		body: `Questions about these terms: ${product.salesEmail}. Governing discussions for Indian Pvt Ltd customers are expected under Indian law unless a signed order says otherwise.`,
	},
];

export function TermsPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Terms"
				title="Terms of use for EUP Suite"
				body="A plain-language overview for founder-operated teams. Enterprise orders may include additional terms."
			>
				<div className="flex flex-wrap gap-3">
					<Link to="/privacy">
						<Button variant="ghost" size="lg">
							Privacy
						</Button>
					</Link>
					<a href={`mailto:${product.salesEmail}?subject=${encodeURIComponent('Terms')}`}>
						<Button variant="primary" size="lg">
							Ask about terms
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
						</article>
					))}
					<p className="text-xs text-muted">
						Last updated for {product.name}. This page is informational and not a substitute for a signed
						contract or legal advice.
					</p>
				</div>
			</MarketingSection>
		</>
	);
}
