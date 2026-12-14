import { Link } from 'react-router-dom';
import { product } from '@/config/product';
import { cn } from '@/lib/cn';

type Props = {
	variant?: 'light' | 'dark' | 'mark';
	to?: string | null;
	className?: string;
	imgClassName?: string;
	showTagline?: boolean;
	compact?: boolean;
};

const assets = {
	light: '/svg/logo-wordmark.svg',
	dark: '/svg/logo-wordmark-light.svg',
	mark: '/svg/logo-mark.png',
} as const;

/** Crisp SVG wordmark + HTML tagline (readable at header sizes). */
export function BrandLogo({
	variant = 'light',
	to = '/',
	className,
	imgClassName,
	showTagline = true,
	compact = false,
}: Props) {
	const isMark = variant === 'mark';
	const content = (
		<span className={cn('inline-flex items-center gap-2.5', className)}>
			{isMark ? (
				<>
					<img
						src={assets.mark}
						alt=""
						aria-hidden
						className={cn('h-8 w-8 object-contain', imgClassName)}
						decoding="async"
					/>
					<span className="min-w-0">
						<span
							className={cn(
								'font-display block font-extrabold tracking-tight',
								compact ? 'text-sm' : 'text-base',
								'text-ink',
							)}
						>
							{product.name}
						</span>
						{showTagline ? (
							<span className="mt-0.5 block text-[11px] font-medium leading-tight text-muted">
								{product.tagline}
							</span>
						) : null}
					</span>
				</>
			) : (
				<span className="inline-flex items-center gap-2.5">
					<img
						src={assets[variant]}
						alt={product.name}
						className={cn('h-9 w-auto object-contain object-left sm:h-10', imgClassName)}
						decoding="async"
					/>
					{showTagline ? (
						<span
							className={cn(
								'hidden border-l pl-2.5 text-xs font-medium leading-snug sm:block',
								variant === 'dark' ? 'border-paper/20 text-paper/65' : 'border-line text-muted',
							)}
						>
							{product.tagline}
						</span>
					) : null}
				</span>
			)}
		</span>
	);

	if (to === null) return content;

	return (
		<Link to={to} className="inline-flex items-center" aria-label={product.name}>
			{content}
		</Link>
	);
}
