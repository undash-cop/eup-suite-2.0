import { Link } from 'react-router-dom';
import { MarketingCta, MarketingHero } from '@/components/marketing/MarketingChrome';
import { OnboardingPathDemo } from '@/components/marketing/OnboardingPathDemo';
import { Button } from '@/components/ui/Button';

const outcomes = [
	{ title: 'GSTIN set', body: 'Company master ready for every invoice.' },
	{ title: 'Lead captured', body: 'Form or manual — timeline starts.' },
	{ title: 'Invoice sent', body: 'HSN/SAC + payment link in one pass.' },
];

export function StartPage() {
	return (
		<>
			<MarketingHero
				eyebrow="Get started"
				title="Org → GSTIN → first lead → first invoice"
				body="Self-serve onboarding for Indian Pvt Ltd micro teams. Click through the path, then open the real workspace when you’re ready."
			>
				<div className="flex flex-wrap gap-3">
					<a href="#path">
						<Button variant="primary" size="lg">
							Walk the path
						</Button>
					</a>
					<Link to="/demo">
						<Button variant="ghost" size="lg">
							Full product demo
						</Button>
					</Link>
				</div>
			</MarketingHero>

			<section id="path" className="border-b border-line bg-paper section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<OnboardingPathDemo />
				</div>
			</section>

			<section className="bg-canvas section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="max-w-2xl">
						<p className="eyebrow text-teal-deep">Day-one bar</p>
						<h2 className="display-lg mt-3 text-ink">What “first value” means</h2>
						<p className="mt-4 text-base text-muted md:text-lg">
							Same success criteria as product scope — without opening a second system of record.
						</p>
					</div>
					<div className="mt-10 grid gap-5 md:grid-cols-3">
						{outcomes.map((item) => (
							<div key={item.title} className="rounded-[1.25rem] border border-line bg-paper p-5">
								<h3 className="font-display text-xl font-bold tracking-tight">{item.title}</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
							</div>
						))}
					</div>
					<div className="mt-10 flex flex-wrap gap-3">
						<Link to="/app">
							<Button variant="primary" size="lg">
								Start in the app
							</Button>
						</Link>
						<Link to="/contact">
							<Button variant="ghost" size="lg">
								Book a walkthrough
							</Button>
						</Link>
					</div>
				</div>
			</section>

			<MarketingCta
				title="Minutes to first GST invoice"
				body="Set identity once. Capture a lead. Bill with India tax breakup — then let the AI brief tell you what’s next."
			/>
		</>
	);
}
