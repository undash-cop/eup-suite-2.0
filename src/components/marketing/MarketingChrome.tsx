import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export function MarketingHero({
	eyebrow,
	title,
	body,
	align = 'left',
	children,
}: {
	eyebrow: string;
	title: string;
	body: string;
	align?: 'left' | 'center';
	children?: ReactNode;
}) {
	return (
		<section className="atmosphere-mesh border-b border-line">
			<div
				className={cn(
					'mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24',
					align === 'center' && 'text-center',
				)}
			>
				<p className={cn('eyebrow text-teal-deep', align === 'center' && 'mx-auto')}>{eyebrow}</p>
				<motion.h1
					initial={{ opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					className={cn(
						'display-lg mt-4 max-w-3xl text-ink',
						align === 'center' && 'mx-auto',
					)}
				>
					{title}
				</motion.h1>
				<p
					className={cn(
						'mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg',
						align === 'center' && 'mx-auto',
					)}
				>
					{body}
				</p>
				{children ? <div className="mt-8">{children}</div> : null}
			</div>
		</section>
	);
}

export function MarketingCta({
	title = 'Run the company from one workspace',
	body = 'GSTIN onboarding to first invoice in minutes — built for 2–3 person Indian Pvt Ltd teams.',
}: {
	title?: string;
	body?: string;
}) {
	return (
		<section className="atmosphere-dark text-paper">
			<div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
				<div className="max-w-xl">
					<h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl md:leading-[1.05]">
						{title}
					</h2>
					<p className="mt-4 text-base text-paper/65 md:text-lg">{body}</p>
				</div>
				<div className="flex flex-wrap gap-3">
					<Link to="/app">
						<Button variant="primary" size="lg">
							Get started
						</Button>
					</Link>
					<Link to="/contact">
						<Button
							variant="ghost"
							size="lg"
							className="border-paper/20 bg-transparent text-paper hover:bg-paper/10"
						>
							Talk to us
						</Button>
					</Link>
				</div>
			</div>
		</section>
	);
}

export function MarketingSection({
	eyebrow,
	title,
	body,
	children,
	className,
}: {
	eyebrow?: string;
	title?: string;
	body?: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<section className={cn('bg-paper section-pad', className)}>
			<div className="mx-auto max-w-6xl px-4 md:px-6">
				{(eyebrow || title || body) && (
					<div className="max-w-2xl">
						{eyebrow ? <p className="eyebrow text-teal-deep">{eyebrow}</p> : null}
						{title ? (
							<h2 className={cn('display-lg text-ink', eyebrow ? 'mt-3' : '')}>{title}</h2>
						) : null}
						{body ? <p className="mt-4 text-base text-muted md:text-lg">{body}</p> : null}
					</div>
				)}
				<div className={cn((eyebrow || title || body) && 'mt-12')}>{children}</div>
			</div>
		</section>
	);
}
