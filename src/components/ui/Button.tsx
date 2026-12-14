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
			? 'bg-teal text-paper shadow-[0_10px_30px_-14px_rgba(20,110,245,0.9)] hover:bg-teal-deep'
			: variant === 'dark'
				? 'bg-ink text-paper hover:bg-ink-soft'
				: variant === 'amber'
					? 'bg-amber text-ink hover:brightness-105'
					: 'border border-line bg-paper text-ink hover:bg-canvas';

	const sizes =
		size === 'sm'
			? 'rounded-full px-3.5 py-1.5 text-xs'
			: size === 'lg'
				? 'rounded-full px-6 py-3 text-[0.9375rem]'
				: 'rounded-full px-5 py-2.5 text-sm';

	return (
		<button
			type={type}
			disabled={disabled}
			onClick={onClick}
			className={cn(
				'inline-flex items-center justify-center gap-2 font-semibold transition-[background-color,color,transform,box-shadow] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
				styles,
				sizes,
				className,
			)}
		>
			{children}
		</button>
	);
}
