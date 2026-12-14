import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ProductHeroVisual } from '@/components/marketing/ProductHeroVisual';
import { Button } from '@/components/ui/Button';
import { marketingFeatures, product } from '@/config/product';

const petal = ['bg-petal-blue', 'bg-petal-green', 'bg-amber', 'bg-coral', 'bg-teal', 'bg-petal-blue'];

export function HomePage() {
	return (
		<>
			<section className="relative min-h-[100svh] overflow-hidden atmosphere-dark text-paper">
				{/* Full-bleed product visual — desktop only (mobile stays brand-first, no overlap) */}
				<div className="absolute inset-0 bg-ink atmosphere-dark">
					<motion.div
						initial={{ opacity: 0, x: 40 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
						className="absolute inset-0 left-[36%] hidden md:block"
					>
						<ProductHeroVisual />
					</motion.div>
					<div className="absolute inset-0 hidden bg-gradient-to-r from-ink from-35% via-ink/90 via-48% to-transparent md:block" />
					<div className="grain absolute inset-0" />
				</div>

				<div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-16 pt-24 md:px-6 md:pb-24 md:pt-28">
					<div className="max-w-xl">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5 }}
							className="flex items-center gap-4"
						>
							<img
								src={product.logo.mark}
								alt=""
								aria-hidden
								className="h-16 w-16 object-contain drop-shadow-lg sm:h-[4.5rem] sm:w-[4.5rem]"
							/>
							<div>
								<p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">
									by {product.builderName}
								</p>
								<h1 className="font-display mt-1 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
									{product.name}
								</h1>
							</div>
						</motion.div>

						<motion.p
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1, duration: 0.45 }}
							className="font-display mt-7 text-2xl font-semibold tracking-tight text-paper sm:text-3xl"
						>
							{product.tagline}
						</motion.p>

						<motion.p
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.18, duration: 0.45 }}
							className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-paper/72"
						>
							{product.hero}
						</motion.p>

						<motion.div
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.26, duration: 0.45 }}
							className="mt-9 flex flex-wrap gap-3"
						>
							<Link to="/app">
								<Button variant="primary" size="lg">
									Start workspace
								</Button>
							</Link>
							<Link to="/features">
								<Button
									variant="ghost"
									size="lg"
									className="border-paper/30 bg-paper/5 text-paper hover:border-paper/50 hover:bg-paper/12"
								>
									See modules
								</Button>
							</Link>
						</motion.div>
					</div>
				</div>

				{/* Bottom petal rail motion */}
				<motion.div
					initial={{ scaleX: 0 }}
					animate={{ scaleX: 1 }}
					transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
					className="petal-rail absolute inset-x-0 bottom-0 h-1 origin-left"
				/>
			</section>

			<section className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
				<div className="max-w-2xl">
					<p className="eyebrow">Locked 2027 scope</p>
					<h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
						Only what a 2–3 person Pvt Ltd runs daily
					</h2>
					<p className="mt-3 text-muted">
						Work, grow, collect GST, hire — AI drafts the busywork. Nothing else in the nav.
					</p>
				</div>

				<div className="mt-14 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
					{marketingFeatures.map((feature, index) => (
						<motion.article
							key={feature.key}
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: '-50px' }}
							transition={{ delay: index * 0.05, duration: 0.4 }}
							className="group relative border-t border-line px-0 py-8 sm:px-5 sm:py-9"
						>
							<span
								className={`absolute left-0 top-8 h-8 w-1 rounded-full sm:left-0 ${petal[index % petal.length]}`}
								aria-hidden
							/>
							<p className="pl-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted sm:pl-5">
								{String(index + 1).padStart(2, '0')}
							</p>
							<h3 className="font-display mt-2 pl-4 text-xl font-bold tracking-tight sm:pl-5">
								{feature.title}
							</h3>
							<p className="mt-2 pl-4 text-sm leading-relaxed text-muted sm:pl-5">{feature.body}</p>
						</motion.article>
					))}
				</div>
			</section>
		</>
	);
}
