import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ProductHeroVisual } from '@/components/marketing/ProductHeroVisual';
import { Button } from '@/components/ui/Button';
import { marketingFeatures, product } from '@/config/product';

export function HomePage() {
	return (
		<>
			<section className="relative min-h-[100svh] overflow-hidden atmosphere-dark text-paper">
				<div className="absolute inset-0">
					<motion.div
						initial={{ opacity: 0, scale: 1.04 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
						className="absolute inset-0"
					>
						<ProductHeroVisual />
					</motion.div>
					<div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/78 to-ink/25" />
					<div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
					<div className="grain absolute inset-0" />
				</div>

				<div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-20 pt-24 md:px-6 md:pb-24">
					<motion.div
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.45 }}
						className="flex items-center gap-4 sm:gap-5"
					>
						<img
							src={product.logo.mark}
							alt=""
							aria-hidden
							className="h-14 w-14 object-contain sm:h-16 sm:w-16 md:h-20 md:w-20"
						/>
						<h1 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
							{product.name}
						</h1>
					</motion.div>
					<motion.p
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.08, duration: 0.45 }}
						className="font-display mt-5 max-w-xl text-xl font-semibold tracking-tight text-paper/90 md:text-2xl"
					>
						{product.tagline}
					</motion.p>
					<motion.p
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.16, duration: 0.45 }}
						className="mt-4 max-w-lg text-base leading-relaxed text-paper/70"
					>
						{product.hero}
					</motion.p>
					<motion.div
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.24, duration: 0.45 }}
						className="mt-8 flex flex-wrap gap-3"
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
								className="border-paper/35 bg-paper/10 text-paper hover:border-paper/55 hover:bg-paper/18"
							>
								See modules
							</Button>
						</Link>
					</motion.div>
				</div>
			</section>

			<section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
				<p className="eyebrow">Locked 2027 scope</p>
				<h2 className="font-display mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
					Only the modules a micro Pvt Ltd needs
				</h2>
				<p className="mt-3 max-w-2xl text-muted">
					Work, grow, collect GST, and hire — with an AI layer that drafts the busywork.
				</p>
				<div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
					{marketingFeatures.map((feature, index) => (
						<motion.article
							key={feature.key}
							initial={{ opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: '-40px' }}
							transition={{ delay: index * 0.04 }}
							className="border-t border-line pt-5"
						>
							<h3 className="font-display text-xl font-bold">{feature.title}</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted">{feature.body}</p>
						</motion.article>
					))}
				</div>
			</section>
		</>
	);
}
