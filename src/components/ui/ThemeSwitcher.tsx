import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useTheme, type ThemeId } from '@/lib/theme';
import { cn } from '@/lib/cn';

type Props = {
	compact?: boolean;
	className?: string;
};

export function ThemeSwitcher({ compact = false, className }: Props) {
	const { theme, setTheme, themes } = useTheme();
	const [open, setOpen] = useState(false);
	const current = themes.find((t) => t.id === theme) ?? themes[0];

	return (
		<div className={cn('relative', className)}>
			<button
				type="button"
				aria-haspopup="listbox"
				aria-expanded={open}
				aria-label={`Theme: ${current.label}`}
				onClick={() => setOpen((v) => !v)}
				className={cn(
					'inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 font-semibold transition hover:bg-mist',
					compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-sm',
				)}
			>
				<span className="flex items-center gap-1" aria-hidden>
					{current.swatch.map((color) => (
						<span
							key={color}
							className="h-2.5 w-2.5 rounded-full border border-line/60"
							style={{ background: color }}
						/>
					))}
				</span>
				{compact ? null : <span>{current.label}</span>}
			</button>

			<AnimatePresence>
				{open ? (
					<>
						<button
							type="button"
							aria-label="Close theme menu"
							className="fixed inset-0 z-40 cursor-default"
							onClick={() => setOpen(false)}
						/>
						<motion.ul
							role="listbox"
							aria-label="Choose theme"
							initial={{ opacity: 0, y: 8, scale: 0.98 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: 6, scale: 0.98 }}
							transition={{ duration: 0.18 }}
							className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-paper p-1.5 shadow-[var(--shadow-lift)]"
						>
							{themes.map((item) => (
								<li key={item.id}>
									<button
										type="button"
										role="option"
										aria-selected={theme === item.id}
										onClick={() => {
											setTheme(item.id as ThemeId);
											setOpen(false);
										}}
										className={cn(
											'flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition',
											theme === item.id ? 'bg-mist' : 'hover:bg-canvas',
										)}
									>
										<span className="mt-0.5 flex shrink-0 gap-1" aria-hidden>
											{item.swatch.map((color) => (
												<span
													key={color}
													className="h-3 w-3 rounded-full border border-line/50"
													style={{ background: color }}
												/>
											))}
										</span>
										<span>
											<span className="block text-sm font-semibold text-ink">{item.label}</span>
											<span className="mt-0.5 block text-xs leading-snug text-muted">
												{item.blurb}
											</span>
										</span>
									</button>
								</li>
							))}
						</motion.ul>
					</>
				) : null}
			</AnimatePresence>
		</div>
	);
}

export function ThemeGallery({ className }: { className?: string }) {
	const { theme, setTheme, themes } = useTheme();

	return (
		<div className={cn('grid gap-3 sm:grid-cols-2', className)}>
			{themes.map((item) => (
				<button
					key={item.id}
					type="button"
					onClick={() => setTheme(item.id)}
					className={cn(
						'group relative overflow-hidden rounded-2xl border p-4 text-left transition',
						theme === item.id
							? 'border-teal shadow-[var(--shadow-glow)]'
							: 'border-line hover:border-ink/20 hover:shadow-[var(--shadow-panel)]',
					)}
				>
					<div
						className="mb-3 flex h-16 overflow-hidden rounded-xl border border-line"
						aria-hidden
					>
						{item.swatch.map((color, i) => (
							<div
								key={color}
								className="flex-1 transition group-hover:scale-[1.02]"
								style={{
									background: color,
									transitionDelay: `${i * 40}ms`,
								}}
							/>
						))}
					</div>
					<p className="font-display text-lg font-bold tracking-tight">{item.label}</p>
					<p className="mt-1 text-sm text-muted">{item.blurb}</p>
					{theme === item.id ? (
						<span className="mt-3 inline-flex rounded-full bg-teal px-2.5 py-1 text-[11px] font-bold text-paper">
							Active
						</span>
					) : (
						<span className="mt-3 inline-flex text-[11px] font-semibold text-muted">Try theme</span>
					)}
				</button>
			))}
		</div>
	);
}
