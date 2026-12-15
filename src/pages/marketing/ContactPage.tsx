import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MarketingHero } from '@/components/marketing/MarketingChrome';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { product } from '@/config/product';

export function ContactPage() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [company, setCompany] = useState('');
	const [topic, setTopic] = useState('Sales');
	const [message, setMessage] = useState('');

	const onSubmit = (event: FormEvent) => {
		event.preventDefault();
		const subject = encodeURIComponent(`${product.shortName} · ${topic} · ${company || name || 'Inquiry'}`);
		const body = encodeURIComponent(
			[`Name: ${name}`, `Email: ${email}`, `Company: ${company}`, `Topic: ${topic}`, '', message].join('\n'),
		);
		window.location.href = `mailto:${product.salesEmail}?subject=${subject}&body=${body}`;
	};

	return (
		<>
			<MarketingHero
				eyebrow="Contact"
				title="Talk to the team behind EUP Suite"
				body="Sales, onboarding, DPDP questions, or a walkthrough for your Pvt Ltd — we reply on India business hours."
				align="left"
			/>

			<section className="bg-paper section-pad">
				<div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[0.9fr_1.1fr] md:px-6">
					<div className="space-y-6">
						<div>
							<p className="eyebrow">Direct</p>
							<a
								href={`mailto:${product.salesEmail}`}
								className="mt-3 block font-display text-2xl font-bold tracking-tight text-teal-deep hover:underline"
							>
								{product.salesEmail}
							</a>
							<p className="mt-2 text-sm text-muted">Preferred for pricing, seats, and rollout.</p>
						</div>
						<div className="rounded-2xl border border-line bg-canvas p-5">
							<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Builder</p>
							<p className="mt-2 font-semibold text-ink">{product.builderName}</p>
							<a
								href={product.builderUrl}
								target="_blank"
								rel="noreferrer"
								className="mt-1 inline-block text-sm font-semibold text-teal-deep hover:underline"
							>
								{product.builderUrl.replace(/^https?:\/\//, '')}
							</a>
						</div>
						<div className="rounded-2xl border border-line bg-canvas p-5">
							<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Good fits</p>
							<ul className="mt-3 space-y-2 text-sm text-ink-soft">
								<li>2–3 person Indian Pvt Ltd</li>
								<li>Need GST invoices + delivery in one OS</li>
								<li>Want AI brief without enterprise bloat</li>
							</ul>
						</div>
					</div>

					<motion.form
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						onSubmit={onSubmit}
						className="space-y-4 rounded-[1.25rem] border border-line bg-paper p-6 shadow-[var(--shadow-panel)] md:p-8"
					>
						<div className="grid gap-4 sm:grid-cols-2">
							<Field label="Your name">
								<Input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Asha" />
							</Field>
							<Field label="Work email">
								<Input
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									required
									placeholder="asha@company.in"
								/>
							</Field>
						</div>
						<Field label="Company">
							<Input
								value={company}
								onChange={(e) => setCompany(e.target.value)}
								placeholder="Acme Soft Pvt Ltd"
							/>
						</Field>
						<Field label="Topic">
							<Select value={topic} onChange={(e) => setTopic(e.target.value)}>
								<option>Sales</option>
								<option>Onboarding</option>
								<option>Security / DPDP</option>
								<option>Partnership</option>
								<option>Other</option>
							</Select>
						</Field>
						<Field label="How can we help?">
							<Textarea
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								required
								placeholder="Tell us about team size, GST needs, and timeline."
							/>
						</Field>
						<Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
							Open email draft
						</Button>
						<p className="text-xs text-muted">
							Opens your mail client with a prefilled message to {product.salesEmail}. No account required.
						</p>
					</motion.form>
				</div>
			</section>
		</>
	);
}
