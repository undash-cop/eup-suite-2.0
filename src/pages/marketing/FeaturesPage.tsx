import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { marketingFeatures, product } from '@/config/product';

const accents = [
	'border-petal-blue',
	'border-petal-green',
	'border-amber',
	'border-coral',
	'border-teal',
	'border-petal-blue',
];

export function FeaturesPage() {
	return (
		<section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
			<div className="max-w-2xl">
				<p className="eyebrow">Product</p>
				<motion.h1
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					className="font-display mt-3 text-4xl font-extrabold tracking-tight md:text-5xl"
				>
					{product.shortName} modules
				</motion.h1>
				<p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
					Work, Grow, Money, People — plus GSTIN profile, payments, WhatsApp-ready flows, and AI.
					No empty enterprise shell.
				</p>
			</div>

			<div className="mt-16 border-t border-line">
				{marketingFeatures.map((feature, i) => (
					<motion.div
						key={feature.key}
						initial={{ opacity: 0, y: 12 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ delay: i * 0.04 }}
						className={`border-b border-line border-l-4 ${accents[i % accents.length]}`}
					>
						<div className="grid gap-3 py-8 pl-5 md:grid-cols-[minmax(140px,200px)_1fr] md:items-baseline md:gap-12 md:pl-7">
							<div>
								<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
									{String(i + 1).padStart(2, '0')}
								</p>
								<p className="font-display mt-1 text-2xl font-bold tracking-tight">{feature.title}</p>
							</div>
							<p className="max-w-2xl text-sm leading-relaxed text-muted md:text-base">
								{feature.body}
							</p>
						</div>
					</motion.div>
				))}
			</div>

			<div className="mt-14 flex flex-wrap gap-3">
				<Link to="/app">
					<Button variant="dark" size="lg">
						Open workspace
					</Button>
				</Link>
				<Link to="/pricing">
					<Button variant="ghost" size="lg">
						View pricing
					</Button>
				</Link>
			</div>
		</section>
	);
}
