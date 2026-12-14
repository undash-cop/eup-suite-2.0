import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { marketingFeatures, product } from '@/config/product';

export function FeaturesPage() {
	return (
		<section className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
			<p className="eyebrow">Product</p>
			<motion.h1
				initial={{ opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				className="font-display mt-3 text-4xl font-extrabold tracking-tight md:text-5xl"
			>
				{product.shortName} modules
			</motion.h1>
			<p className="mt-4 max-w-2xl text-muted">
				Work, Grow, Money, People — plus GSTIN profile, payments, WhatsApp-ready flows, and AI. No
				empty enterprise shell.
			</p>

			<div className="mt-14 divide-y divide-line border-y border-line">
				{marketingFeatures.map((feature, i) => (
					<motion.div
						key={feature.key}
						initial={{ opacity: 0, y: 10 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ delay: i * 0.03 }}
						className="grid gap-2 py-7 md:grid-cols-[200px_1fr] md:items-start md:gap-10"
					>
						<p className="font-display text-xl font-bold">{feature.title}</p>
						<p className="max-w-2xl text-sm leading-relaxed text-muted md:text-base">{feature.body}</p>
					</motion.div>
				))}
			</div>

			<div className="mt-12 flex flex-wrap gap-3">
				<Link to="/app">
					<Button variant="dark">Open workspace</Button>
				</Link>
				<Link to="/pricing">
					<Button variant="ghost">View pricing</Button>
				</Link>
			</div>
		</section>
	);
}
