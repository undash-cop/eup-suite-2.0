import { product } from '@/config/product';

export function LoadingScreen({
	title = 'Opening EUP Suite',
	detail = 'Preparing the company workspace.',
}: {
	title?: string;
	detail?: string;
}) {
	return (
		<div className="atmosphere flex min-h-screen items-center justify-center px-4">
			<div className="w-full max-w-sm rounded-[1.5rem] border border-line bg-paper/90 px-8 py-10 text-center shadow-[var(--shadow-panel)]">
				<img src={product.logo.mark} alt="" className="mx-auto h-14 w-14 object-contain" />
				<p className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">{title}</p>
				<p className="mt-2 text-sm leading-relaxed text-muted">{detail}</p>
				<div className="mx-auto mt-6 h-1.5 w-36 overflow-hidden rounded-full bg-mist">
					<div className="h-full w-1/2 animate-pulse rounded-full bg-teal" />
				</div>
			</div>
		</div>
	);
}
