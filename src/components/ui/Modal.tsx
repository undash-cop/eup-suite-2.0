import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

export function Modal({
	title,
	children,
	onClose,
	onSubmit,
	submitLabel = 'Save',
	busy,
}: {
	title: string;
	children: ReactNode;
	onClose: () => void;
	onSubmit: () => void;
	submitLabel?: string;
	busy?: boolean;
}) {
	return (
		<div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-4 backdrop-blur-[2px] sm:items-center">
			<button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={onClose} />
			<motion.div
				role="dialog"
				aria-modal="true"
				aria-label={title}
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.22 }}
				className="relative z-10 w-full max-w-lg rounded-[var(--radius-panel)] border border-line bg-paper p-5 shadow-[0_24px_64px_rgba(11,31,36,0.18)]"
			>
				<div className="mb-4 flex items-start justify-between gap-3">
					<h2 className="font-display text-xl font-bold tracking-tight">{title}</h2>
					<button
						type="button"
						onClick={onClose}
						className="rounded-[var(--radius-control)] px-2 py-1 text-sm text-muted hover:bg-mist hover:text-ink"
					>
						Close
					</button>
				</div>
				<div className="space-y-3">{children}</div>
				<div className="mt-5 flex justify-end gap-2">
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
