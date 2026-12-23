import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppIcon, type IconName } from '@/components/icons/AppIcon';
import { Button } from '@/components/ui/Button';
import { marketingFeatures, product } from '@/config/product';
import { cn } from '@/lib/cn';

export function FeaturesPage() {
	const [openKey, setOpenKey] = useState(marketingFeatures[0]?.key ?? 'work');

	return (
		<>
			<section className="atmosphere-mesh border-b border-line">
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
						{marketingFeatures.map((feature, i) => {
							const expanded = openKey === feature.key;
							return (
								<motion.li
									key={feature.key}
									initial={{ opacity: 0, y: 12 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ delay: i * 0.03 }}
									className="py-4 md:py-5"
								>
									<button
										type="button"
										onClick={() => setOpenKey(expanded ? '' : feature.key)}
										className="grid w-full gap-4 py-6 text-left md:grid-cols-[7rem_1fr_auto] md:items-center md:gap-10 md:py-8"
										aria-expanded={expanded}
									>
										<span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-teal-deep">
											<AppIcon name={feature.key as IconName} className="h-6 w-6" />
										</span>
										<div>
											<h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
												{feature.title}
											</h2>
											<p
												className={cn(
													'mt-3 max-w-2xl text-base leading-relaxed text-muted transition',
													expanded ? 'opacity-100' : 'line-clamp-1 opacity-80',
												)}
											>
												{feature.body}
											</p>
										</div>
										<span
											className={cn(
												'hidden h-9 w-9 items-center justify-center rounded-full border border-line text-sm font-bold transition md:inline-flex',
												expanded ? 'bg-ink text-paper' : 'bg-paper text-muted',
											)}
										>
											{expanded ? '−' : '+'}
										</span>
									</button>
									{expanded ? (
										<motion.div
											initial={{ opacity: 0, height: 0 }}
											animate={{ opacity: 1, height: 'auto' }}
											className="overflow-hidden pb-6 md:pl-[7rem] md:pb-10"
										>
											<div className="max-w-2xl rounded-2xl border border-line bg-canvas p-5">
												<p className="text-sm leading-relaxed text-ink-soft">
													{feature.body} Explore the interactive loop on the home page, then jump
													straight into the workspace.
												</p>
												<Link
													to="/app"
													className="mt-4 inline-flex text-sm font-semibold text-teal-deep hover:underline"
												>
													Try in workspace →
												</Link>
											</div>
										</motion.div>
									) : null}
								</motion.li>
							);
						})}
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
