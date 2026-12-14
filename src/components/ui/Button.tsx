import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Props = {
	variant?: 'primary' | 'ghost' | 'dark' | 'amber';
	size?: 'sm' | 'md' | 'lg';
	children: ReactNode;
	className?: string;
	type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
	disabled?: boolean;
	onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
};

export function Button({
	variant = 'primary',
	size = 'md',
	className,
	children,
	type = 'button',
	disabled,
	onClick,
}: Props) {
	const styles =
		variant === 'primary'
			? 'bg-teal text-ink shadow-[0_8px_24px_-12px_rgba(26,168,150,0.8)] hover:bg-teal-deep hover:text-paper'
			: variant === 'dark'
				? 'bg-ink text-paper hover:bg-ink-soft'
				: variant === 'amber'
					? 'bg-amber text-ink hover:brightness-105'
					: 'border border-line bg-transparent text-ink hover:bg-mist';

	const sizes =
		size === 'sm'
			? 'rounded-[var(--radius-control)] px-3 py-1.5 text-xs'
			: size === 'lg'
				? 'rounded-[var(--radius-control)] px-6 py-3 text-sm'
				: 'rounded-[var(--radius-control)] px-4 py-2.5 text-sm';

	return (
		<button
			type={type}
			disabled={disabled}
			onClick={onClick}
			className={cn(
				'inline-flex items-center justify-center gap-2 font-semibold transition-[background-color,color,transform] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
				styles,
				sizes,
				className,
			)}
		>
			{children}
		</button>
	);
}
