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
		<div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 sm:items-center">
			<button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={onClose} />
			<motion.div
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				className="relative z-10 w-full max-w-lg rounded-[1.5rem] border border-line bg-paper p-5 shadow-2xl"
			>
				<div className="mb-4 flex items-start justify-between gap-3">
					<h2 className="font-display text-xl font-bold">{title}</h2>
					<button type="button" onClick={onClose} className="text-sm text-muted hover:text-ink">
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
