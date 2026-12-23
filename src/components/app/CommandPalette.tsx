import { AnimatePresence, motion } from 'framer-motion';
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
	type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { AppIcon, navIconByPath } from '@/components/icons/AppIcon';
import { appNav } from '@/config/product';
import { v2, type Organization } from '@/lib/api';
import { cn } from '@/lib/cn';
import { useSafeQuery } from '@/lib/query';

type Command = {
	id: string;
	label: string;
	hint?: string;
	group: string;
	to?: string;
	run: () => void;
};

type CommandContextValue = {
	open: () => void;
};

const CommandContext = createContext<CommandContextValue | null>(null);

export function useCommandPalette() {
	const ctx = useContext(CommandContext);
	if (!ctx) throw new Error('useCommandPalette must be used within CommandPaletteProvider');
	return ctx;
}

export function CommandPaletteProvider({ children }: { children: ReactNode }) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState('');
	const [active, setActive] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);
	const navigate = useNavigate();
	const org = useSafeQuery(['organization'], v2.organization, { legal_name: '', gstin: null } as Organization);
	const hasGstin = Boolean(org.data?.gstin?.trim());

	const openPalette = useCallback(() => setOpen(true), []);

	const commands = useMemo<Command[]>(
		() =>
			appNav
				.filter((item) => !(item.hideWhenGstin && hasGstin))
				.map((item) => ({
					id: `nav-${item.to}`,
					label: item.label,
					hint: item.group ?? 'Navigate',
					group: 'Go to',
					to: item.to,
					run: () => navigate(item.to),
				})),
		[hasGstin, navigate],
	);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return commands;
		return commands.filter(
			(cmd) =>
				cmd.label.toLowerCase().includes(q) ||
				cmd.hint?.toLowerCase().includes(q) ||
				cmd.group.toLowerCase().includes(q),
		);
	}, [commands, query]);

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			const meta = event.metaKey || event.ctrlKey;
			if (meta && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				setOpen((v) => !v);
			}
			if (event.key === 'Escape') {
				setOpen(false);
				setQuery('');
				setActive(0);
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, []);

	useEffect(() => {
		if (!open) return;
		const t = window.setTimeout(() => inputRef.current?.focus(), 20);
		return () => window.clearTimeout(t);
	}, [open]);

	const closePalette = () => {
		setOpen(false);
		setQuery('');
		setActive(0);
	};

	const runActive = () => {
		const cmd = filtered[active];
		if (!cmd) return;
		cmd.run();
		closePalette();
	};

	const grouped = useMemo(() => {
		return filtered.reduce<Record<string, Command[]>>((acc, cmd) => {
			acc[cmd.group] = acc[cmd.group] ? [...acc[cmd.group], cmd] : [cmd];
			return acc;
		}, {});
	}, [filtered]);

	return (
		<CommandContext.Provider value={{ open: openPalette }}>
			{children}
			<AnimatePresence>
				{open ? (
					<div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]">
						<motion.button
							type="button"
							aria-label="Close command palette"
							className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={closePalette}
						/>
						<motion.div
							role="dialog"
							aria-modal="true"
							aria-label="Command palette"
							initial={{ opacity: 0, y: 12, scale: 0.98 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: 8, scale: 0.98 }}
							transition={{ duration: 0.18 }}
							className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-paper shadow-[var(--shadow-lift)]"
						>
							<div className="border-b border-line px-4 py-3">
								<input
									ref={inputRef}
									value={query}
									onChange={(e) => {
										setQuery(e.target.value);
										setActive(0);
									}}
									onKeyDown={(e) => {
										if (e.key === 'ArrowDown') {
											e.preventDefault();
											setActive((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
										} else if (e.key === 'ArrowUp') {
											e.preventDefault();
											setActive((i) => Math.max(i - 1, 0));
										} else if (e.key === 'Enter') {
											e.preventDefault();
											runActive();
										}
									}}
									placeholder="Jump to a module…"
									className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted"
								/>
							</div>
							<div className="max-h-80 overflow-y-auto p-2">
								{filtered.length === 0 ? (
									<p className="px-3 py-8 text-center text-sm text-muted">No matches</p>
								) : (
									Object.entries(grouped).map(([group, items]) => (
										<div key={group} className="mb-2">
											<p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
												{group}
											</p>
											<ul>
												{items.map((cmd) => {
													const index = filtered.findIndex((c) => c.id === cmd.id);
													return (
														<li key={cmd.id}>
															<button
																type="button"
																onMouseEnter={() => setActive(index)}
																onClick={() => {
																	cmd.run();
																	closePalette();
																}}
																className={cn(
																	'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition',
																	index === active ? 'bg-mist' : 'hover:bg-canvas',
																)}
															>
																<span className="flex items-center gap-2 text-sm font-semibold text-ink">
																	{cmd.to ? <AppIcon name={navIconByPath[cmd.to] ?? 'home'} /> : null}
																	{cmd.label}
																</span>
																{cmd.hint ? (
																	<span className="truncate text-xs text-muted">{cmd.hint}</span>
																) : null}
															</button>
														</li>
													);
												})}
											</ul>
										</div>
									))
								)}
							</div>
						</motion.div>
					</div>
				) : null}
			</AnimatePresence>
		</CommandContext.Provider>
	);
}

export function CommandPaletteTrigger({ className }: { className?: string }) {
	const { open } = useCommandPalette();
	return (
		<button
			type="button"
			onClick={open}
			className={cn(
				'inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-muted transition hover:bg-mist',
				className,
			)}
			aria-label="Open command palette"
		>
			<span>Quick jump</span>
			<kbd className="rounded-md border border-line bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-ink-soft">
				⌘K
			</kbd>
		</button>
	);
}
