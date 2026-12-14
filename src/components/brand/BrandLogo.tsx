import { Link } from 'react-router-dom';
import { product } from '@/config/product';
import { cn } from '@/lib/cn';

type Props = {
	variant?: 'light' | 'dark' | 'mark';
	to?: string | null;
	className?: string;
	imgClassName?: string;
	showTagline?: boolean;
};

const assets = {
	light: '/svg/logo-wordmark.svg',
	dark: '/svg/logo-wordmark-light.svg',
	mark: '/svg/logo-mark.png',
} as const;

/** Prefer crisp SVG wordmarks; PNG mark for compact app chrome. */
export function BrandLogo({
	variant = 'light',
	to = '/',
	className,
	imgClassName,
	showTagline = true,
}: Props) {
	const src = assets[variant];
	const img = (
		<img
			src={src}
			alt={`${product.name} — ${product.tagline}`}
			className={cn(
				variant === 'mark' ? 'h-8 w-8 object-contain' : 'h-9 w-auto object-contain object-left sm:h-10',
				!showTagline && variant !== 'mark' ? 'max-h-8' : null,
				imgClassName,
			)}
			decoding="async"
		/>
	);

	if (to === null) {
		return <span className={cn('inline-flex items-center', className)}>{img}</span>;
	}

	return (
		<Link to={to} className={cn('inline-flex items-center', className)} aria-label={product.name}>
			{img}
		</Link>
	);
}
