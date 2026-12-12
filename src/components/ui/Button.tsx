import { motion } from 'framer-motion';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Props = {
	variant?: 'primary' | 'ghost' | 'dark' | 'amber';
	children: ReactNode;
	className?: string;
	type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
	disabled?: boolean;
	onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
};

export function Button({
	variant = 'primary',
	className,
	children,
	type = 'button',
	disabled,
	onClick,
}: Props) {
	const styles =
		variant === 'primary'
			? 'bg-teal text-ink hover:bg-teal-deep hover:text-paper'
			: variant === 'dark'
				? 'bg-ink text-paper hover:bg-ink-soft'
				: variant === 'amber'
					? 'bg-amber text-ink hover:brightness-105'
					: 'bg-transparent text-ink hover:bg-mist border border-line';

	return (
		<motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="inline-flex">
			<button
				type={type}
				disabled={disabled}
				onClick={onClick}
				className={cn(
					'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50',
					styles,
					className,
				)}
			>
				{children}
			</button>
		</motion.div>
	);
}
