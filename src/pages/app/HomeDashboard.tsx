import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FocusFlow } from '@/components/app/FocusFlow';
import {
	ApiError,
	apiErrorMessage,
	v2,
	type AiBrief,
	type HomeAttentionItem,
	type HomeSummary,
	type Invoice,
	type Reminder,
	type SiteAnalytics,
} from '@/lib/api';
import { invoiceAmountDue } from '@/lib/gst';

const fallback: HomeSummary = {
	open_tasks: 0,
	open_leads: 0,
	unpaid_invoices: 0,
	hours_this_week: 0,
	open_roles: 0,
	ai_blurb: 'Connect /api/v2 to unlock your live AI brief for today.',
};

const fallbackBrief: AiBrief = {
	summary: 'Connect /api/v2 to unlock your live AI brief for today.',
	actions: [
		{ title: 'Review unpaid GST invoices', href: '/app/invoices' },
		{ title: 'Clear open tasks', href: '/app/tasks' },
		{ title: 'Advance ATS pipeline', href: '/app/ats' },
	],
};

export function HomeDashboard() {
	const qc = useQueryClient();
	const [reminderError, setReminderError] = useState('');

	const query = useQuery({
		queryKey: ['home'],
		queryFn: async () => {
			try {
				return await v2.home();
			} catch (err) {
				if (err instanceof ApiError) return fallback;
				throw err;
			}
		},
	});

	const brief = useQuery({
		queryKey: ['ai-brief'],
		queryFn: async () => {
			try {
				return await v2.aiBrief();
			} catch (err) {
				if (err instanceof ApiError) return fallbackBrief;
				throw err;
			}
		},
	});

	const analytics = useQuery({
		queryKey: ['analytics'],
		queryFn: async () => {
			try {
				return await v2.analytics(14);
			} catch (err) {
				if (err instanceof ApiError) {
					return {
						days: 14,
						page_views: 0,
						form_views: 0,
						form_submits: 0,
						conversion: 0,
						series: [],
						forms: [],
					} satisfies SiteAnalytics;
				}
				throw err;
			}
		},
	});

	const organization = useQuery({
		queryKey: ['organization'],
		queryFn: async () => {
			try {
				return await v2.organization();
			} catch (err) {
				if (err instanceof ApiError) return null;
				throw err;
			}
		},
	});

	const invoices = useQuery({
		queryKey: ['invoices'],
		queryFn: async () => {
			try {
				return await v2.invoices();
			} catch (err) {
				if (err instanceof ApiError) return [] as Invoice[];
				throw err;
			}
		},
	});

	const reminders = useQuery({
		queryKey: ['reminders'],
		queryFn: async () => {
			try {
				const scan = await v2.scanReminders();
				return scan.reminders ?? [];
			} catch (err) {
				if (err instanceof ApiError) return [] as Reminder[];
				throw err;
			}
		},
	});

	const markSent = useMutation({
		mutationFn: (id: string) => v2.sendReminder(id),
		onSuccess: () => {
			setReminderError('');
			void qc.invalidateQueries({ queryKey: ['reminders'] });
		},
		onError: (err: unknown) => {
			setReminderError(err instanceof ApiError ? apiErrorMessage(err, 'Could not send this reminder') : 'Could not send this reminder');
		},
	});
	const sendDue = useMutation({
		mutationFn: () => v2.sendDueReminders(),
		onSuccess: (result) => {
			setReminderError(
				result.failed.length
					? `${result.sent} sent. ${result.failed.length} could not be sent. ${result.failed[0]?.detail ?? ''}`
					: '',
			);
			void qc.invalidateQueries({ queryKey: ['reminders'] });
		},
		onError: (err: unknown) => {
			setReminderError(err instanceof ApiError ? apiErrorMessage(err, 'Could not send due reminders') : 'Could not send due reminders');
		},
	});

	const data = query.data ?? fallback;
	const homeReady = !query.isLoading && !invoices.isLoading && !organization.isLoading;
	const gstinReady = Boolean(organization.data?.gstin?.trim());
	const actions = (brief.data?.actions?.length ? brief.data.actions : fallbackBrief.actions).filter(
		(action) => !(gstinReady && action.href === '/app/onboarding'),
	);
	const rawBlurb = brief.data?.summary || data.ai_blurb || '';
	const pending = reminders.data ?? [];
	const measure = analytics.data;
	const maxSeries = Math.max(
		1,
		...(measure?.series ?? []).map((day) => Math.max(day.page_views, day.form_views, day.form_submits)),
	);

	const unpaidInvoices = (invoices.data ?? []).filter(
		(inv) => (inv.document_type ?? 'tax_invoice') !== 'credit_note' && invoiceAmountDue(inv) > 0,
	);
	const unpaidCount = invoices.data ? unpaidInvoices.length : data.unpaid_invoices;
	const unpaidAttention = invoices.data
		? unpaidInvoices.slice(0, 6).map((inv) => ({
				id: inv.id,
				title: inv.number,
				detail: `${inv.client_name} · ₹${invoiceAmountDue(inv).toLocaleString('en-IN')} due`,
				href: '/app/invoices',
			}))
		: data.attention_invoices;
	const blurb = (
		invoices.data
			? rawBlurb.replace(
					/\d+ unpaid GST invoices?/,
					`${unpaidCount} unpaid GST invoice${unpaidCount === 1 ? '' : 's'}`,
				)
			: rawBlurb
	).replace(/\b1 open roles\b/, '1 open role');

	const tiles = [
		{ label: 'Open tasks', value: data.open_tasks, to: '/app/tasks' },
		{ label: 'Open leads', value: data.open_leads, to: '/app/leads' },
		{ label: 'Unpaid invoices', value: unpaidCount, to: '/app/invoices' },
		{ label: 'Hours this week', value: data.hours_this_week, to: '/app/timesheets' },
		{ label: 'Open roles', value: data.open_roles, to: '/app/ats' },
	];

	if (!homeReady) {
		return (
			<div className="space-y-3">
				<p className="eyebrow">Home</p>
				<h1 className="font-display text-[1.75rem] font-bold tracking-tight">Today at the company</h1>
				<p className="text-sm text-muted">Loading today’s tasks, cash, and hiring…</p>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<div className="border-b border-line pb-5">
				<p className="eyebrow">Home</p>
				<h1 className="font-display mt-2 text-[1.75rem] font-bold tracking-tight md:text-[2rem]">
					Today at the company
				</h1>
				<p className="mt-2 text-sm text-muted">Work, pipeline, cash, and hiring in one glance.</p>
			</div>

			<div className="data-panel grid grid-cols-2 xl:grid-cols-5">
				{tiles.map((tile, i) => (
					<motion.div
						key={tile.label}
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.04 }}
						className="border-b border-r border-line last:border-r-0 even:border-r-0 xl:border-b-0 xl:even:border-r"
					>
						<Link to={tile.to} className="block px-4 py-5 transition hover:bg-mist/60">
							<p className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
								{tile.label}
							</p>
							<p className="font-display mt-2 text-3xl font-bold tracking-tight tabular-nums">
								{tile.value}
							</p>
						</Link>
					</motion.div>
				))}
			</div>

			<section className="data-panel overflow-hidden">
				<div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-4 py-3.5">
					<div>
						<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
							Website · last {measure?.days ?? 14} days
						</p>
						<p className="text-sm text-ink-soft">
							Page views, form views, and lead conversion from the site pixel and public forms.
						</p>
					</div>
					<Link to="/app/forms" className="text-xs font-bold text-teal-deep">
						Forms
					</Link>
				</div>
				<div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
					{[
						{ label: 'Page views', value: measure?.page_views ?? 0 },
						{ label: 'Form views', value: measure?.form_views ?? 0 },
						{ label: 'Form leads', value: measure?.form_submits ?? 0 },
						{ label: 'Conversion', value: `${measure?.conversion ?? 0}%` },
					].map((tile) => (
						<div key={tile.label} className="bg-paper px-4 py-4">
							<p className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{tile.label}</p>
							<p className="font-display mt-2 text-2xl font-bold tabular-nums">{tile.value}</p>
						</div>
					))}
				</div>
				{measure?.series?.length ? (
					<div className="flex items-end gap-1 px-4 py-4" aria-label="Daily page views">
						{measure.series.map((day) => (
							<div key={day.date} className="flex flex-1 flex-col items-center gap-1">
								<div
									className="w-full rounded-t bg-teal/80"
									style={{ height: `${Math.max(4, (day.page_views / maxSeries) * 56)}px` }}
									title={`${day.date}: ${day.page_views} views, ${day.form_submits} leads`}
								/>
							</div>
						))}
					</div>
				) : null}
			</section>

			<div className="grid gap-4 lg:grid-cols-2">
				<AttentionList title="Today’s tasks" empty="No tasks due today." items={data.today_tasks} to="/app/tasks" />
				<AttentionList title="Open leads" empty="No open leads." items={data.attention_leads} to="/app/leads" />
				<AttentionList
					title="Unpaid invoices"
					empty="No unpaid invoices."
					items={unpaidAttention}
					to="/app/invoices"
				/>
				<AttentionList
					title="Project blockers"
					empty="No project blockers."
					items={data.project_blockers}
					to="/app/projects"
				/>
				<AttentionList title="Open roles" empty="No open roles." items={data.attention_roles} to="/app/ats" />
			</div>

			<FocusFlow />

			{pending.length ? (
				<section className="data-panel overflow-hidden">
					<div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5">
						<div>
							<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Reminders</p>
							<p className="text-sm text-ink-soft">
								{pending.length} pending · overdue invoices, tasks, interviews
							</p>
							{reminderError ? <p className="mt-1 text-xs text-red-800">{reminderError}</p> : null}
						</div>
						<button
							type="button"
							className="rounded-[var(--radius-control)] border border-line px-3 py-1.5 text-xs font-bold transition hover:bg-mist disabled:opacity-50"
							disabled={sendDue.isPending}
							onClick={() => void sendDue.mutateAsync()}
						>
							{sendDue.isPending ? 'Sending…' : 'Send due reminders'}
						</button>
					</div>
					<ul className="divide-y divide-line">
						{pending.map((r) => (
							<li
								key={r.id}
								className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
							>
								<div className="min-w-0">
									<div className="flex flex-wrap items-center gap-2">
										<span className="status-chip" data-tone="warn">
											{r.title ?? r.entity}
										</span>
										<span className="text-xs text-muted">
											{new Date(r.due_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
										</span>
									</div>
									<p className="mt-1 truncate text-sm text-ink">{r.message}</p>
								</div>
								<div className="flex shrink-0 flex-wrap gap-2">
									{r.whatsapp_url ? (
										<a
											href={r.whatsapp_url}
											target="_blank"
											rel="noreferrer"
											className="rounded-[var(--radius-control)] border border-line px-3 py-1.5 text-xs font-bold text-teal-deep transition hover:bg-mist"
										>
											Open WhatsApp
										</a>
									) : null}
									<button
										type="button"
										className="rounded-[var(--radius-control)] border border-line px-3 py-1.5 text-xs font-bold transition hover:bg-mist disabled:opacity-50"
										disabled={markSent.isPending}
										onClick={() => void markSent.mutateAsync(r.id)}
									>
										{markSent.isPending ? 'Sending…' : 'Send'}
									</button>
								</div>
							</li>
						))}
					</ul>
				</section>
			) : null}

			<motion.section
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.16 }}
				className="data-panel overflow-hidden"
			>
				<div className="border-b border-line bg-canvas px-5 py-3">
					<p className="text-xs font-semibold text-teal">AI brief · OpenRouter free</p>
				</div>
				<div className="space-y-4 p-5 md:p-6">
					<p className="font-display max-w-3xl text-xl font-bold leading-snug tracking-tight md:text-2xl">
						{blurb}
					</p>
					<div className="flex flex-wrap gap-2">
						{actions.map((action) => (
							<Link
								key={action.title}
								to={action.href.startsWith('/') ? action.href : '/app'}
								className="rounded-full border border-line bg-paper px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-mist"
							>
								{action.title}
							</Link>
						))}
					</div>
				</div>
			</motion.section>
		</div>
	);
}

function AttentionList({
	title,
	empty,
	items,
	to,
}: {
	title: string;
	empty: string;
	items?: HomeAttentionItem[];
	to: string;
}) {
	const rows = items ?? [];
	return (
		<section className="data-panel overflow-hidden">
			<div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
				<p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">{title}</p>
				<Link to={to} className="text-xs font-bold text-teal-deep">
					Open
				</Link>
			</div>
			{rows.length ? (
				<ul className="divide-y divide-line">
					{rows.map((item) => (
						<li key={item.id}>
							<Link to={item.href} className="block px-4 py-3 transition hover:bg-mist/60">
								<p className="text-sm font-semibold text-ink">{item.title}</p>
								{item.detail ? <p className="mt-0.5 text-xs text-muted">{item.detail}</p> : null}
							</Link>
						</li>
					))}
				</ul>
			) : (
				<p className="px-4 py-4 text-sm text-muted">{empty}</p>
			)}
		</section>
	);
}
