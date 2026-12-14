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
	toolbar?: ReactNode;
	isEmpty?: boolean;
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
	toolbar,
	isEmpty,
	emptyTitle = 'Nothing here yet',
	emptyBody = 'Create your first record to start running the company from EUP.',
}: Props) {
	const showEmpty = isEmpty === true || (!children && isEmpty !== false);

	return (
		<div className="space-y-7">
			<div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p className="eyebrow">{eyebrow}</p>
					<h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink md:text-[2.15rem]">
						{title}
					</h1>
					<p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted md:text-[0.95rem]">
						{description}
					</p>
				</div>
				{actionLabel ? (
					<Button variant="dark" onClick={onAction}>
						{actionLabel}
					</Button>
				) : null}
			</div>

			{toolbar ? <div className="flex flex-wrap items-center gap-2">{toolbar}</div> : null}

			{showEmpty ? (
				<div className="data-panel px-6 py-14 text-center">
					<p className="font-display text-xl font-bold">{emptyTitle}</p>
					<p className="mx-auto mt-2 max-w-md text-sm text-muted">{emptyBody}</p>
					{actionLabel ? (
						<div className="mt-5">
							<Button variant="dark" onClick={onAction}>
								{actionLabel}
							</Button>
						</div>
					) : null}
				</div>
			) : children ? (
				<motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
					{children}
				</motion.div>
			) : null}
		</div>
	);
}
