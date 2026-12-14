import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { marketingFeatures, product } from '@/config/product';

export function FeaturesPage() {
	return (
		<>
			<section className="atmosphere-soft border-b border-line">
				<div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-28">
					<p className="eyebrow text-teal-deep">Product</p>
					<motion.h1
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						className="display-lg mt-4 max-w-3xl text-ink"
					>
						Everything a micro Pvt Ltd needs — nothing else
					</motion.h1>
					<p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
						{product.shortName} modules for work, grow, money, and hiring — with India-ready GST and AI
						assists on top.
					</p>
				</div>
			</section>

			<section className="bg-paper">
				<div className="mx-auto max-w-6xl px-4 md:px-6">
					<ul className="divide-y divide-line">
						{marketingFeatures.map((feature, i) => (
							<motion.li
								key={feature.key}
								initial={{ opacity: 0, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.03 }}
								className="grid gap-4 py-10 md:grid-cols-[7rem_1fr] md:items-start md:gap-10 md:py-14"
							>
								<p className="font-display text-3xl font-extrabold tracking-tight text-teal/45 md:text-4xl">
									{String(i + 1).padStart(2, '0')}
								</p>
								<div>
									<h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
										{feature.title}
									</h2>
									<p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{feature.body}</p>
								</div>
							</motion.li>
						))}
					</ul>

					<div className="flex flex-wrap gap-3 border-t border-line py-14">
						<Link to="/app">
							<Button variant="primary" size="lg">
								Get started
							</Button>
						</Link>
						<Link to="/pricing">
							<Button variant="ghost" size="lg">
								View pricing
							</Button>
						</Link>
					</div>
				</div>
			</section>
		</>
	);
}
