import { motion } from 'framer-motion';
import { marketingFeatures, product } from '@/config/product';

export function FeaturesPage() {
	return (
		<section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
			<motion.h1
				initial={{ opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				className="font-display text-4xl font-extrabold tracking-tight md:text-5xl"
			>
				{product.name} modules
			</motion.h1>
			<p className="mt-4 max-w-2xl text-muted">
				Work, Grow, Money, People — plus platform must-haves (GSTIN profile, payments, WhatsApp-ready
				flows, AI). No empty enterprise shell.
			</p>
			<div className="mt-12 space-y-4">
				{marketingFeatures.map((feature, i) => (
					<motion.div
						key={feature.key}
						initial={{ opacity: 0, x: -12 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ delay: i * 0.04 }}
						className="grid gap-2 rounded-3xl border border-line bg-paper/70 px-5 py-5 md:grid-cols-[180px_1fr] md:items-center"
					>
						<p className="font-display text-lg font-bold">{feature.title}</p>
						<p className="text-sm text-muted">{feature.body}</p>
					</motion.div>
				))}
			</div>
		</section>
	);
}
