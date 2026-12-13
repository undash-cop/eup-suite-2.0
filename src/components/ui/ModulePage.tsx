import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

type Props = {
	eyebrow: string;
	title: string;
	description: string;
	actionLabel?: string;
	onAction?: () => void;
	children?: ReactNode;
	emptyTitle?: string;
	emptyBody?: string;
};

export function ModulePage({
	eyebrow,
	title,
	description,
	actionLabel,
	onAction,
	children,
	emptyTitle = 'Nothing here yet',
	emptyBody = 'Create your first record to start running the company from EUP.',
}: Props) {
	return (
		<div className="space-y-8">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-deep">
						{eyebrow}
					</p>
					<h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">
						{title}
					</h1>
					<p className="mt-2 max-w-2xl text-muted">{description}</p>
				</div>
				{actionLabel ? (
					<Button variant="dark" onClick={onAction}>
						{actionLabel}
					</Button>
				) : null}
			</div>

			{children ? (
				<motion.div
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
				>
					{children}
				</motion.div>
			) : (
				<motion.div
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					className="relative overflow-hidden rounded-3xl border border-dashed border-line bg-paper/80 px-6 py-16 text-center"
				>
					<div className="grain absolute inset-0" />
					<p className="font-display relative text-xl font-bold">{emptyTitle}</p>
					<p className="relative mx-auto mt-2 max-w-md text-sm text-muted">{emptyBody}</p>
				</motion.div>
			)}
		</div>
	);
}
