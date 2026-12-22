import { motion } from 'framer-motion';
import { useEffect, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

export function Modal({
	title,
	children,
	onClose,
	onSubmit,
	submitLabel = 'Save',
	busy,
	size = 'md',
}: {
	title: string;
	children: ReactNode;
	onClose: () => void;
	onSubmit: () => void;
	submitLabel?: string;
	busy?: boolean;
	size?: 'md' | 'lg';
}) {
	useEffect(() => {
		const previous = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', onKey);
		return () => {
			document.body.style.overflow = previous;
			window.removeEventListener('keydown', onKey);
		};
	}, [onClose]);

	return (
		<div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-ink/45 p-4 backdrop-blur-[2px] sm:items-center">
			<button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={onClose} />
			<motion.div
				role="dialog"
				aria-modal="true"
				aria-label={title}
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.22 }}
				className={`relative z-10 flex max-h-[min(92dvh,100%)] w-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-line bg-paper p-5 shadow-[0_24px_64px_rgba(11,31,36,0.18)] ${
					size === 'lg' ? 'max-w-2xl' : 'max-w-lg'
				}`}
			>
				<div className="mb-4 flex shrink-0 items-start justify-between gap-3">
					<h2 className="font-display text-xl font-bold tracking-tight">{title}</h2>
					<button
						type="button"
						onClick={onClose}
						className="rounded-[var(--radius-control)] px-2 py-1 text-sm text-muted hover:bg-mist hover:text-ink"
					>
						Close
					</button>
				</div>
				<div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain pr-1">{children}</div>
				<div className="mt-5 flex shrink-0 justify-end gap-2">
					<Button variant="ghost" onClick={onClose}>
						Cancel
					</Button>
					<Button variant="dark" disabled={busy} onClick={onSubmit}>
						{busy ? 'Saving…' : submitLabel}
					</Button>
				</div>
			</motion.div>
		</div>
	);
}
