import { Link } from 'react-router-dom';
import { InteractiveProductFlow } from '@/components/marketing/InteractiveProductFlow';
import { MarketingCta, MarketingHero } from '@/components/marketing/MarketingChrome';
import { ProductHeroVisual } from '@/components/marketing/ProductHeroVisual';
import { Button } from '@/components/ui/Button';

const beats = [
	{ label: '01', title: 'Home brief', body: 'See open tasks, unpaid invoices, and next actions in one glance.' },
	{ label: '02', title: 'Work → Grow', body: 'Tasks and boards feed delivery; forms land leads with a timeline.' },
	{ label: '03', title: 'Money → People', body: 'GST invoices collect cash; ATS moves the next hire.' },
];

export function DemoPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Demo"
				title="Click through the founder loop — no login required"
				body="Interactive previews of Work → Grow → Money → People. When you’re ready, open the workspace and set GSTIN."
			>
				<div className="flex flex-wrap gap-3">
					<a href="#loop">
						<Button variant="primary" size="lg">
							Jump to the loop
						</Button>
					</a>
					<Link to="/app">
						<Button variant="ghost" size="lg">
							Open real workspace
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<section className="border-b border-line bg-canvas">
				<div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
					<div className="product-frame mx-auto max-w-5xl">
						<div className="aspect-[16/10] w-full">
							<ProductHeroVisual />
						</div>
					</div>
					<div className="mt-10 grid gap-6 md:grid-cols-3">
						{beats.map((beat) => (
							<div key={beat.label}>
								<p className="font-display text-3xl font-extrabold tracking-tight text-teal/40">
									{beat.label}
								</p>
								<h2 className="font-display mt-2 text-xl font-bold tracking-tight">{beat.title}</h2>
								<p className="mt-2 text-sm leading-relaxed text-muted">{beat.body}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<div id="loop">
				<InteractiveProductFlow />
			</div>

			<section className="border-t border-line bg-paper section-pad">
				<div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between md:px-6">
					<div className="max-w-xl">
						<p className="eyebrow text-teal-deep">Next</p>
						<h2 className="font-display mt-2 text-3xl font-bold tracking-tight">
							Ready for live data?
						</h2>
						<p className="mt-3 text-base text-muted">
							Onboarding takes you through company profile → GSTIN → first lead. AI brief turns on once the API is connected.
						</p>
					</div>
					<div className="flex flex-wrap gap-3">
						<Link to="/start">
							<Button variant="primary" size="lg">
								Walk onboarding path
							</Button>
						</Link>
						<Link to="/app">
							<Button variant="ghost" size="lg">
								Open workspace
							</Button>
						</Link>
					</div>
				</div>
			</section>

			<MarketingCta />
		</>
	);
}
