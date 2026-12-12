import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { marketingFeatures, product } from '@/config/product';

export function HomePage() {
	return (
		<>
			<section className="relative overflow-hidden">
				<div className="grain absolute inset-0" />
				<div className="relative mx-auto grid min-h-[78vh] max-w-6xl items-end gap-10 px-4 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:px-6 md:pb-24">
					<div>
						<motion.p
							initial={{ opacity: 0, y: 12 }}
							animate={{ opacity: 1, y: 0 }}
							className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-ink sm:text-6xl md:text-7xl"
						>
							{product.name}
						</motion.p>
						<motion.h1
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.08 }}
							className="font-display mt-6 max-w-xl text-xl font-semibold tracking-tight text-ink-soft md:text-2xl"
						>
							{product.tagline}
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.16 }}
							className="mt-4 max-w-lg text-base text-muted"
						>
							{product.hero}
						</motion.p>
						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.24 }}
							className="mt-8 flex flex-wrap gap-3"
						>
							<Link to="/app">
								<Button variant="dark">Start workspace</Button>
							</Link>
							<Link to="/features">
								<Button variant="ghost">See modules</Button>
							</Link>
						</motion.div>
					</div>

					<motion.div
						initial={{ opacity: 0, scale: 0.96 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ delay: 0.12, duration: 0.5 }}
						className="relative min-h-[320px] overflow-hidden rounded-[2rem] atmosphere-dark p-6 text-paper shadow-2xl shadow-ink/20 md:min-h-[420px]"
					>
						<div className="grain absolute inset-0" />
						<div className="relative flex h-full flex-col justify-between gap-8">
							<div>
								<p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
									Today
								</p>
								<p className="font-display mt-3 text-3xl font-bold leading-tight">
									Sell. Deliver. Invoice. Hire.
								</p>
								<p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/75">
									Built for 2–3 person Indian Pvt Ltds — GST-ready money, lean ATS, and an AI
									layer on every screen.
								</p>
							</div>
							<div className="mt-auto grid grid-cols-2 gap-3">
								{[
									['Open leads', '12'],
									['Unpaid GST', '₹1.8L'],
									['Hours logged', '36'],
									['Open roles', '2'],
								].map(([label, value]) => (
									<div
										key={label}
										className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 backdrop-blur"
									>
										<p className="text-[11px] uppercase tracking-wide text-paper/60">{label}</p>
										<p className="font-display mt-1 text-xl font-bold">{value}</p>
									</div>
								))}
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">
					Locked 2027 scope
				</p>
				<h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
					Only the modules a micro Pvt Ltd needs
				</h2>
				<div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{marketingFeatures.map((feature, index) => (
						<motion.article
							key={feature.key}
							initial={{ opacity: 0, y: 18 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: '-40px' }}
							transition={{ delay: index * 0.05 }}
							className="rounded-3xl border border-line bg-paper/80 p-5"
						>
							<h3 className="font-display text-xl font-bold">{feature.title}</h3>
							<p className="mt-2 text-sm text-muted">{feature.body}</p>
						</motion.article>
					))}
				</div>
			</section>
		</>
	);
}
