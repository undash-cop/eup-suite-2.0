import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { InteractiveProductFlow } from '@/components/marketing/InteractiveProductFlow';
import { ProductHeroVisual } from '@/components/marketing/ProductHeroVisual';
import { AppIcon, type IconName } from '@/components/icons/AppIcon';
import { Button } from '@/components/ui/Button';
import { marketingFeatures, product } from '@/config/product';

const fadeUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
};

const proofs = [
	{ value: 'GST-ready', label: 'INR invoices with HSN/SAC' },
	{ value: '2–3 seats', label: 'Built for micro Pvt Ltd teams' },
	{ value: 'AI brief', label: 'OpenRouter free models included' },
];

export function HomePage() {
	return (
		<>
			{/* Webflow SaaS hero: brand → line → CTA → full-bleed product plane */}
			<section className="atmosphere-mesh overflow-hidden">
				<div className="mx-auto max-w-6xl px-4 pt-16 md:px-6 md:pt-24">
					<div className="mx-auto max-w-3xl text-center">
						<motion.div
							{...fadeUp}
							transition={{ duration: 0.4 }}
							className="mb-6 flex items-center justify-center gap-3"
						>
							<motion.img
								src={product.logo.mark}
								alt=""
								aria-hidden
								className="h-11 w-11 object-contain sm:h-12 sm:w-12"
								animate={{ y: [0, -4, 0] }}
								transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
							/>
							<span className="rounded-full border border-line bg-paper/90 px-3.5 py-1.5 text-sm font-semibold text-ink-soft">
								{product.tagline}
							</span>
						</motion.div>

						<motion.h1
							{...fadeUp}
							transition={{ delay: 0.05, duration: 0.55 }}
							className="display-xl text-ink"
						>
							{product.name}
						</motion.h1>

						<motion.p
							{...fadeUp}
							transition={{ delay: 0.12, duration: 0.45 }}
							className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
						>
							{product.hero}
						</motion.p>

						<motion.div
							{...fadeUp}
							transition={{ delay: 0.2, duration: 0.45 }}
							className="mt-9 flex flex-wrap items-center justify-center gap-3"
						>
							<Link to="/app">
								<Button variant="primary" size="lg">
									Get started
								</Button>
							</Link>
							<Link to="/demo">
								<Button variant="ghost" size="lg">
									Interactive demo
								</Button>
							</Link>
						</motion.div>
					</div>

					<motion.div
						initial={{ opacity: 0, y: 36, scale: 0.985 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						transition={{ delay: 0.28, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
						className="product-frame relative mx-auto mt-14 max-w-5xl md:mt-20"
					>
						<div className="aspect-[16/10] w-full">
							<ProductHeroVisual />
						</div>
					</motion.div>
				</div>
			</section>

			{/* Proof strip — Webflow social-proof rhythm */}
			<section className="border-y border-line bg-paper">
				<div className="mx-auto grid max-w-6xl gap-0 px-4 md:grid-cols-3 md:px-6">
					{proofs.map((item, i) => (
						<div
							key={item.value}
							className={`flex flex-col gap-1 py-8 md:px-8 md:py-10 ${
								i < proofs.length - 1 ? 'border-b border-line md:border-b-0 md:border-r' : ''
							}`}
						>
							<p className="font-display text-xl font-bold tracking-tight md:text-2xl">{item.value}</p>
							<p className="text-sm text-muted">{item.label}</p>
						</div>
					))}
				</div>
			</section>

			<section className="border-b border-line bg-canvas">
				<div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between md:px-6">
					<div>
						<p className="eyebrow text-teal-deep">Explore</p>
						<p className="mt-1 font-display text-xl font-bold tracking-tight md:text-2xl">
							Demo, start path, WhatsApp, and GST
						</p>
					</div>
					<div className="flex flex-wrap gap-2">
						{[
							{ to: '/demo', label: 'Interactive demo' },
							{ to: '/start', label: 'Get started path' },
							{ to: '/whatsapp', label: 'WhatsApp' },
							{ to: '/gst', label: 'GST for India' },
						].map((link) => (
							<Link
								key={link.to}
								to={link.to}
								className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold transition hover:bg-mist"
							>
								{link.label}
							</Link>
						))}
					</div>
				</div>
			</section>

			<InteractiveProductFlow />

			{/* Three pillars */}
			<section className="bg-paper section-pad">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<div className="max-w-2xl">
						<p className="eyebrow">Modules</p>
						<h2 className="display-lg mt-3 text-ink">One OS for work, growth, and cash</h2>
						<p className="mt-4 text-base text-muted md:text-lg">
							The same loop founders already run — without five tabs and a shared spreadsheet.
						</p>
					</div>
					<div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
						{marketingFeatures.slice(0, 3).map((feature, i) => (
							<motion.div
								key={feature.key}
								initial={{ opacity: 0, y: 14 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.06 }}
								whileHover={{ y: -4 }}
								className="rounded-2xl border border-transparent p-1 transition hover:border-line hover:bg-canvas/70"
							>
								<span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mist text-teal-deep">
									<AppIcon name={feature.key as IconName} className="h-5 w-5" />
								</span>
								<h3 className="font-display mt-3 text-2xl font-bold tracking-tight">{feature.title}</h3>
								<p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{feature.body}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* Alternating narrative — Webflow section pattern */}
			<section className="border-t border-line bg-canvas section-pad">
				<div className="mx-auto max-w-6xl space-y-24 px-4 md:space-y-32 md:px-6">
					{marketingFeatures.slice(3).map((feature, i) => (
						<motion.div
							key={feature.key}
							initial={{ opacity: 0, y: 24 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: '-80px' }}
							transition={{ duration: 0.5 }}
							className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
								i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
							}`}
						>
							<div>
								<span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-teal-deep shadow-[var(--shadow-panel)]">
									<AppIcon name={feature.key as IconName} className="h-5 w-5" />
								</span>
								<h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
									{feature.title}
								</h2>
								<p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{feature.body}</p>
								<Link
									to="/features"
									className="mt-7 inline-flex items-center gap-1 text-sm font-semibold text-teal-deep transition hover:gap-2"
								>
									Explore modules
									<span aria-hidden>→</span>
								</Link>
							</div>
							<div className="relative overflow-hidden rounded-[1.25rem] border border-line bg-paper p-6 shadow-[var(--shadow-panel)] md:p-8">
								<div
									className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full"
									style={{
										background:
											i === 0
												? 'radial-gradient(circle, rgba(20,110,245,0.16), transparent 70%)'
												: i === 1
													? 'radial-gradient(circle, rgba(232,135,58,0.16), transparent 70%)'
													: 'radial-gradient(circle, rgba(20,110,245,0.12), transparent 70%)',
									}}
								/>
								{i === 0 ? (
									<div className="relative space-y-3">
										<div className="flex gap-2">
											{['Applied', 'Screen', 'Offer'].map((stage) => (
												<div
													key={stage}
													className="flex-1 rounded-xl border border-line bg-canvas p-3"
												>
													<p className="text-[10px] font-bold uppercase tracking-wide text-muted">
														{stage}
													</p>
													<div className="mt-3 space-y-2">
														<div className="h-8 rounded-lg bg-paper border border-line" />
														<div className="h-8 rounded-lg bg-paper border border-line" />
													</div>
												</div>
											))}
										</div>
									</div>
								) : i === 1 ? (
									<div className="relative rounded-xl border border-line bg-ink p-5 text-paper">
										<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal">
											AI brief
										</p>
										<p className="font-display mt-3 text-lg font-bold leading-snug">
											3 unpaid invoices · 2 tasks due · 1 interview today
										</p>
										<div className="mt-5 flex flex-wrap gap-2">
											<span className="rounded-full bg-paper/10 px-3 py-1.5 text-xs font-semibold">
												Follow up GST
											</span>
											<span className="rounded-full bg-paper/10 px-3 py-1.5 text-xs font-semibold">
												Clear board
											</span>
										</div>
									</div>
								) : (
									<div className="relative space-y-3">
										<div className="rounded-xl border border-line bg-canvas p-4">
											<p className="text-[11px] font-bold uppercase tracking-wide text-muted">
												Company profile
											</p>
											<div className="mt-3 grid grid-cols-2 gap-3">
												<div>
													<p className="text-[10px] text-muted">GSTIN</p>
													<p className="mt-1 font-semibold tabular-nums">27AABCU9603R1ZM</p>
												</div>
												<div>
													<p className="text-[10px] text-muted">Currency</p>
													<p className="mt-1 font-semibold">INR · Asia/Kolkata</p>
												</div>
											</div>
										</div>
										<div className="flex gap-2">
											<div className="h-10 flex-1 rounded-xl bg-teal/10" />
											<div className="h-10 w-24 rounded-xl bg-amber/20" />
										</div>
									</div>
								)}
							</div>
						</motion.div>
					))}
				</div>
			</section>

			{/* CTA band */}
			<section className="atmosphere-dark text-paper">
				<div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
					<div className="max-w-xl">
						<h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl md:leading-[1.05]">
							Run the company from one workspace
						</h2>
						<p className="mt-4 text-base text-paper/65 md:text-lg">
							GSTIN onboarding to first invoice in minutes — built for 2–3 person Indian Pvt Ltd teams.
						</p>
					</div>
					<div className="flex flex-wrap gap-3">
						<Link to="/app">
							<Button variant="primary" size="lg">
								Get started
							</Button>
						</Link>
						<Link to="/solutions">
							<Button
								variant="ghost"
								size="lg"
								className="border-paper/20 bg-transparent text-paper hover:bg-paper/10"
							>
								See solutions
							</Button>
						</Link>
					</div>
				</div>
			</section>
		</>
	);
}
