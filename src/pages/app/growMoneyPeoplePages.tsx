import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import { WhatsAppSetupGuide } from '@/components/app/WhatsAppSetupGuide';
import { runtime } from '@/config/runtime';
import {
	apiErrorMessage,
	downloadAuthenticatedCsv,
	downloadJsonFile,
	openAuthenticatedDocument,
	openCandidateResume,
	v2,
	type ActivityEvent,
	type AiFollowUp,
	type AiSummarize,
	type BookingPage,
	type Candidate,
	type Client,
	type ConsentRecord,
	type FormDef,
	type FormField,
	type FormSubmission,
	type SiteAnalytics,
	type EinvoiceExport,
	type Invoice,
	type PurchaseBill,
	type InvoiceDetail,
	type InvoiceSeries,
	type Job,
	type Lead,
	type MarketingFollowUp,
	type MarketingList,
	type MarketingMember,
	type Organization,
	type OrgUser,
	type OutboundWebhook,
	type RecurringInvoice,
	type PaymentIntegrationUpsert,
	type PaymentIntegrations,
	type PaymentLink,
	type PaymentProviderName,
	type Subscription,
	type SyncConnector,
	type SyncRun,
	type SyncRuns,
} from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';
import { cn } from '@/lib/cn';
import { invoiceAmountDue, invoiceDisplayStatus, supplyDefaults } from '@/lib/gst';
import { followUpActions, indiaDateKey, shiftIndiaDate } from '@/lib/indiaDate';

const LEAD_STAGES = ['new', 'contacted', 'qualified', 'won', 'lost'];
const ATS_STAGES = ['applied', 'screening', 'interview', 'offer', 'hired', 'rejected'];
const SETTINGS_TABS = ['Company', 'Payments', 'Users', 'Billing', 'Privacy', 'Invoice series', 'Connect'] as const;
const FORM_FIELD_TYPES = ['text', 'email', 'tel', 'textarea', 'select'] as const;
const LEAD_KIND_FILTERS = ['all', 'lead', 'contact'] as const;

type InvoiceDraftLine = {
	description: string;
	hsn_sac: string;
	qty: string;
	rate: string;
};

function parseCsv(text: string): Record<string, string>[] {
	const lines = text
		.replace(/^\uFEFF/, '')
		.trim()
		.split(/\r?\n/)
		.filter(Boolean);
	if (lines.length < 2) return [];
	const headers = splitCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
	return lines.slice(1).map((line) => {
		const cols = splitCsvLine(line);
		const row: Record<string, string> = {};
		headers.forEach((header, i) => {
			row[header] = (cols[i] ?? '').trim();
		});
		return row;
	});
}

function splitCsvLine(line: string): string[] {
	const out: string[] = [];
	let cur = '';
	let inQuotes = false;
	for (let i = 0; i < line.length; i++) {
		const ch = line[i];
		if (ch === '"') {
			if (inQuotes && line[i + 1] === '"') {
				cur += '"';
				i++;
			} else {
				inQuotes = !inQuotes;
			}
		} else if (ch === ',' && !inQuotes) {
			out.push(cur);
			cur = '';
		} else {
			cur += ch;
		}
	}
	out.push(cur);
	return out;
}

function tagsFromCsv(value?: string): string[] {
	return (value ?? '')
		.split(/[|,]/)
		.map((t) => t.trim())
		.filter(Boolean);
}

function blankInvoiceLine(): InvoiceDraftLine {
	return { description: 'Professional services', hsn_sac: '998314', qty: '1', rate: '10000' };
}

const TENANT_PROVIDERS: Array<{
	id: PaymentProviderName;
	title: string;
	blurb: string;
	hint: string;
}> = [
	{
		id: 'razorpay',
		title: 'Razorpay',
		blurb: 'Hosted Payment Links for cards, UPI, and netbanking.',
		hint: 'Dashboard → Settings → API Keys',
	},
	{
		id: 'payu',
		title: 'PayU',
		blurb: 'PayU hosted checkout with your merchant key.',
		hint: 'PayU Merchant Dashboard → Integration',
	},
	{
		id: 'phonepe',
		title: 'PhonePe',
		blurb: 'PhonePe Pay Page for app and web collect.',
		hint: 'PhonePe Business → Developer settings',
	},
	{
		id: 'paypal',
		title: 'PayPal',
		blurb: 'PayPal Checkout for INR (and international).',
		hint: 'Developer Dashboard → Apps & Credentials',
	},
	{
		id: 'cashfree',
		title: 'Cashfree',
		blurb: 'Cashfree Payment Gateway for UPI, cards, and netbanking.',
		hint: 'Cashfree Dashboard → Developers → API Keys',
	},
];

const RAIL_LABELS: Record<string, string> = {
	upi: 'UPI',
	razorpay: 'Razorpay',
	payu: 'PayU',
	phonepe: 'PhonePe',
	paypal: 'PayPal',
	cashfree: 'Cashfree',
};

function openPayuHostedForm(action: string, params: Record<string, string>) {
	const form = document.createElement('form');
	form.method = 'POST';
	form.action = action;
	form.target = '_blank';
	form.style.display = 'none';
	for (const [key, value] of Object.entries(params)) {
		const input = document.createElement('input');
		input.type = 'hidden';
		input.name = key;
		input.value = value;
		form.appendChild(input);
	}
	document.body.appendChild(form);
	form.submit();
	form.remove();
}

function today() {
	return indiaDateKey();
}

function readableSource(source: string | null | undefined) {
	const value = (source ?? '').trim();
	if (value.startsWith('form:')) return value.slice(5).trim();
	if (value.startsWith('booking:')) return value.slice(8).trim();
	return value;
}

function readableNote(note: string) {
	if (!note.startsWith('Form fields: {')) return note;
	const pairs = [...note.matchAll(/'([^']+)': '([^']*)'/g)];
	if (!pairs.length) return note;
	return pairs.map(([, key, value]) => `${key.replace(/_/g, ' ')}: ${value}`).join(' · ');
}

function formatActivity(event: ActivityEvent) {
	if (event.action === 'stage_change') {
		const from = String(event.payload.from ?? '?');
		const to = String(event.payload.to ?? '?');
		return `Stage ${from} → ${to}`;
	}
	if (event.action === 'created') {
		const source = readableSource(event.payload.source ? String(event.payload.source) : '');
		return source ? `Lead created via ${source}` : 'Lead created';
	}
	if (event.action === 'note' || event.action === 'note_added') {
		return readableNote(String(event.payload.note ?? event.payload.body ?? 'Note added'));
	}
	if (event.action === 'email') {
		const direction = event.payload.direction === 'in' ? 'Received' : 'Sent';
		const subject = String(event.payload.subject ?? 'Email');
		const note = String(event.payload.body ?? event.payload.note ?? '').trim();
		return note ? `${direction}: ${subject} — ${note}` : `${direction}: ${subject}`;
	}
	return event.action.split('_').join(' ');
}

function formatBooksActivity(event: ActivityEvent) {
	const payload = event.payload ?? {};
	if (event.action === 'created') {
		const number = String(payload.number ?? payload.bill_number ?? '');
		return number ? `Recorded ${number}` : 'Recorded';
	}
	if (event.action === 'updated') {
		const changes = payload.changes && typeof payload.changes === 'object' ? (payload.changes as Record<string, { from?: string; to?: string }>) : {};
		const parts = Object.entries(changes).map(([field, change]) => `${field.replace(/_/g, ' ')} ${change.from || '—'} → ${change.to || '—'}`);
		return parts.length ? `Edited: ${parts.join('; ')}` : 'Edited';
	}
	if (event.action === 'deleted') {
		const number = String(payload.bill_number ?? '');
		return number ? `Removed ${number}` : 'Removed';
	}
	if (event.action === 'payment' || event.action === 'payment_sync') {
		const amount = payload.amount ? `₹${Number(payload.amount).toLocaleString('en-IN')}` : '';
		const method = payload.method || payload.provider ? ` by ${String(payload.method || payload.provider)}` : '';
		return amount ? `Payment ${amount}${method}` : 'Payment recorded';
	}
	if (event.action === 'credit_note') {
		const number = String(payload.credit_note_number ?? '');
		return number ? `Credit note ${number}` : 'Credit note issued';
	}
	if (event.action === 'debit_note') {
		const number = String(payload.debit_note_number ?? '');
		return number ? `Debit note ${number}` : 'Debit note issued';
	}
	if (event.action === 'payment_link') return 'Payment link created';
	if (event.action === 'irn' || event.action === 'irn_generate') return 'IRN recorded';
	if (event.action === 'irn_cancel') return 'IRN cancelled';
	return event.action.split('_').join(' ');
}

function PipelineBookingBanner({ target }: { target: 'lead' | 'candidate' }) {
	const pages = useSafeQuery(['booking-pages'], v2.bookingPages, [] as BookingPage[]);
	const published = (pages.data ?? []).filter(
		(p) => p.is_published && p.pipeline_target === target,
	);
	if (!published.length) {
		return (
			<div className="mb-4 rounded-[var(--radius-control)] border border-line bg-mist/60 px-4 py-3 text-sm">
				<span className="text-muted">
					Share a Calendly-style link so guests book into this pipeline —{' '}
				</span>
				<Link className="link-action" to="/app/schedule">
					Open Schedule
				</Link>
			</div>
		);
	}
	return (
		<div className="mb-4 rounded-[var(--radius-control)] border border-line bg-mist/60 px-4 py-3 text-sm">
			<p className="font-semibold">Booking links for this pipeline</p>
			<ul className="mt-2 space-y-1">
				{published.map((p) => (
					<li key={p.id} className="flex flex-wrap items-center gap-3">
						<span>{p.title}</span>
						<button
							type="button"
							className="link-action"
							onClick={() =>
								void navigator.clipboard.writeText(`${window.location.origin}/b/${p.id}`)
							}
						>
							Copy /b/{p.id.slice(0, 8)}…
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

export function LeadsPage() {
	const { data = [], isLoading } = useSafeQuery(['leads'], v2.leads, [] as Lead[]);
	const create = useApiMutation(v2.createLead, ['leads', 'home']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Lead>) => v2.updateLead(id, body),
		['leads', 'home'],
	);
	const remove = useApiMutation(v2.deleteLead, ['leads', 'home']);
	const importRows = useApiMutation(v2.importLeads, ['leads', 'home']);
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Lead | null>(null);
	const [form, setForm] = useState({
		name: '',
		email: '',
		phone: '',
		stage: 'new',
		source: '',
		company_name: '',
		kind: 'lead',
		tags: '',
	});
	const [kindFilter, setKindFilter] = useState<(typeof LEAD_KIND_FILTERS)[number]>('all');
	const [timelineLead, setTimelineLead] = useState<Lead | null>(null);
	const [activity, setActivity] = useState<ActivityEvent[]>([]);
	const [activityLoading, setActivityLoading] = useState(false);
	const [noteText, setNoteText] = useState('');
	const [noteBusy, setNoteBusy] = useState(false);
	const [emailSubject, setEmailSubject] = useState('');
	const [emailBody, setEmailBody] = useState('');
	const [emailDirection, setEmailDirection] = useState<'in' | 'out'>('out');
	const [emailBusy, setEmailBusy] = useState(false);
	const [draft, setDraft] = useState<AiFollowUp | null>(null);
	const [summary, setSummary] = useState<{ lead: Lead; result: AiSummarize } | null>(null);
	const [summaryBusy, setSummaryBusy] = useState(false);
	const [importBusy, setImportBusy] = useState(false);
	const [importError, setImportError] = useState('');
	const [leadError, setLeadError] = useState('');
	const importInputRef = useRef<HTMLInputElement>(null);

	const filtered = useMemo(() => {
		if (kindFilter === 'all') return data;
		return data.filter((lead) => (lead.kind ?? 'lead') === kindFilter);
	}, [data, kindFilter]);

	const blankForm = () => ({
		name: '',
		email: '',
		phone: '',
		stage: 'new',
		source: '',
		company_name: '',
		kind: 'lead',
		tags: '',
	});

	const openCreate = () => {
		setEditing(null);
		setForm(blankForm());
		setOpen(true);
	};

	const openEdit = (lead: Lead) => {
		setEditing(lead);
		setForm({
			name: lead.name,
			email: lead.email ?? '',
			phone: lead.phone ?? '',
			stage: lead.stage,
			source: readableSource(lead.source),
			company_name: lead.company_name ?? '',
			kind: lead.kind === 'contact' ? 'contact' : 'lead',
			tags: (lead.tags ?? []).join(', '),
		});
		setOpen(true);
	};

	const openTimeline = async (lead: Lead) => {
		setTimelineLead(lead);
		setDraft(null);
		setNoteText('');
		setActivityLoading(true);
		try {
			setActivity(await v2.leadActivity(lead.id));
		} catch {
			setActivity([]);
		} finally {
			setActivityLoading(false);
		}
	};

	const draftWhatsApp = async (lead: Lead) => {
		try {
			const result = await v2.aiFollowUp({ entity: 'lead', entity_id: lead.id });
			setDraft(result);
			if (!timelineLead || timelineLead.id !== lead.id) {
				await openTimeline(lead);
				setDraft(result);
			}
		} catch (err) {
			setImportError(apiErrorMessage(err, 'Could not draft the WhatsApp follow-up'));
		}
	};

	const summarizeLead = async (lead: Lead) => {
		setSummaryBusy(true);
		try {
			const result = await v2.aiSummarize({ entity: 'lead', entity_id: lead.id });
			setSummary({ lead, result });
		} finally {
			setSummaryBusy(false);
		}
	};

	const addNote = async () => {
		if (!timelineLead || !noteText.trim()) return;
		setNoteBusy(true);
		try {
			await v2.addLeadNote(timelineLead.id, noteText.trim());
			setNoteText('');
			setActivity(await v2.leadActivity(timelineLead.id));
		} finally {
			setNoteBusy(false);
		}
	};

	const logEmail = async () => {
		if (!timelineLead || !emailSubject.trim()) return;
		setEmailBusy(true);
		try {
			await v2.logLeadEmail(timelineLead.id, {
				direction: emailDirection,
				subject: emailSubject.trim(),
				body: emailBody.trim(),
			});
			setEmailSubject('');
			setEmailBody('');
			setActivity(await v2.leadActivity(timelineLead.id));
		} finally {
			setEmailBusy(false);
		}
	};

	const onImportCsv = async (file: File | null) => {
		if (!file) return;
		setImportBusy(true);
		try {
			const text = await file.text();
			const rows = parseCsv(text)
				.map((row) => ({
					name: row.name || '',
					email: row.email || undefined,
					phone: row.phone || undefined,
					company_name: row.company_name || row.company || undefined,
					stage: row.stage || 'new',
					source: row.source || undefined,
					tags: tagsFromCsv(row.tags),
					kind: (row.kind === 'contact' ? 'contact' : 'lead') as Lead['kind'],
				}))
				.filter((row) => row.name);
			if (!rows.length) {
				setImportError('The CSV needs a header row and at least one name.');
				return;
			}
			await importRows.mutateAsync(rows);
			setImportError('');
		} catch (err) {
			setImportError(apiErrorMessage(err, 'Could not import this CSV'));
		} finally {
			setImportBusy(false);
		}
	};

	const toPayload = () => ({
		name: form.name,
		email: form.email || undefined,
		phone: form.phone || undefined,
		stage: form.stage,
		source: form.source || undefined,
		company_name: form.company_name || undefined,
		kind: form.kind,
		tags: tagsFromCsv(form.tags),
	});

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Leads & Contacts"
				description="CRM lite — capture inbound interest and move stages."
				actionLabel="Add lead"
				onAction={openCreate}
				toolbar={
					<>
						<input
							ref={importInputRef}
							type="file"
							accept=".csv,text/csv"
							className="hidden"
							onChange={(e) => {
								const file = e.target.files?.[0] ?? null;
								e.target.value = '';
								void onImportCsv(file);
							}}
						/>
						<Button
							variant="ghost"
							disabled={importBusy || importRows.isPending}
							onClick={() => importInputRef.current?.click()}
						>
							{importBusy || importRows.isPending ? 'Importing…' : 'Import CSV'}
						</Button>
						<Button
							variant="ghost"
							onClick={() => void downloadAuthenticatedCsv('/exports/leads.csv', 'leads.csv')}
						>
							Export CSV
						</Button>
					</>
				}
				isEmpty={!isLoading && !data.length}
				emptyTitle="No leads yet"
				emptyBody="Add a lead or publish a form — inbound interest shows up here."
			>
				<PipelineBookingBanner target="lead" />
				{importError ? <p className="mb-3 text-sm text-red-800">{importError}</p> : null}
				{leadError ? <p className="mb-3 text-sm text-red-800">{leadError}</p> : null}
				<p className="mb-2 text-xs text-muted md:hidden">Swipe the table sideways to see stage and actions.</p>
				<div className="mb-3 flex flex-wrap gap-2">
					{LEAD_KIND_FILTERS.map((filter) => (
						<button
							key={filter}
							type="button"
							className={cn(
								'rounded-[var(--radius-control)] border px-3 py-1.5 text-xs font-semibold capitalize',
								kindFilter === filter
									? 'border-teal bg-mist text-teal-deep'
									: 'border-line bg-paper text-muted',
							)}
							onClick={() => setKindFilter(filter)}
						>
							{filter === 'all' ? 'All' : filter === 'lead' ? 'Leads' : 'Contacts'}
						</button>
					))}
				</div>
				<div className="data-panel">
					<table className="data-table">
						<thead>
							<tr>
								<th className="px-4 py-3">Name</th>
								<th className="px-4 py-3">Kind</th>
								<th className="px-4 py-3">Company</th>
								<th className="px-4 py-3">Stage</th>
								<th className="px-4 py-3">Tags</th>
								<th className="px-4 py-3">Email</th>
								<th className="px-4 py-3" />
							</tr>
						</thead>
						<tbody>
							{filtered.map((lead) => (
								<tr key={lead.id} className="border-t border-line">
									<td className="whitespace-nowrap px-4 py-3 font-medium">{lead.name}</td>
									<td className="px-4 py-3 capitalize">{lead.kind ?? 'lead'}</td>
									<td className="px-4 py-3">{lead.company_name ?? '—'}</td>
									<td className="px-4 py-3">
										<Select
											value={lead.stage}
											onChange={(e) => {
												setLeadError('');
												void update
													.mutateAsync({ id: lead.id, stage: e.target.value })
													.catch((err: unknown) =>
														setLeadError(apiErrorMessage(err, 'Could not update this lead')),
													);
											}}
										>
											{LEAD_STAGES.map((s) => (
												<option key={s} value={s}>
													{s}
												</option>
											))}
										</Select>
									</td>
									<td className="px-4 py-3 text-xs text-muted">
										{(lead.tags ?? []).length ? (lead.tags ?? []).join(', ') : '—'}
									</td>
									<td className="px-4 py-3">{lead.email ?? '—'}</td>
									<td className="px-4 py-3">
										<div className="flex flex-wrap gap-2">
											<button type="button" className="link-action" onClick={() => openEdit(lead)}>
												Edit
											</button>
											<button
												type="button"
												className="link-action"
												onClick={() => void openTimeline(lead)}
											>
												Timeline
											</button>
											<button
												type="button"
												className="link-action"
												disabled={summaryBusy}
												onClick={() => void summarizeLead(lead)}
											>
												AI summarize
											</button>
											<button
												type="button"
												className="link-action"
												onClick={() => void draftWhatsApp(lead)}
											>
												WhatsApp
											</button>
											<button
												type="button"
												className="link-danger"
												onClick={() => {
													if (!window.confirm(`Delete lead “${lead.name}”?`)) return;
													void remove.mutateAsync(lead.id);
												}}
											>
												Delete
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</ModulePage>
			{open ? (
				<Modal
					title={editing ? 'Edit lead / contact' : 'Add lead'}
					onClose={() => setOpen(false)}
					busy={create.isPending || update.isPending}
					onSubmit={async () => {
						const payload = toPayload();
						setLeadError('');
						try {
							if (editing) await update.mutateAsync({ id: editing.id, ...payload });
							else await create.mutateAsync(payload);
							setOpen(false);
						} catch (err) {
							setLeadError(apiErrorMessage(err, 'Could not save this lead'));
						}
					}}
				>
					{leadError ? <p className="text-sm text-red-800">{leadError}</p> : null}
					<Field label="Name">
						<Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
					</Field>
					<Field label="Kind">
						<Select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}>
							<option value="lead">Lead</option>
							<option value="contact">Contact</option>
						</Select>
					</Field>
					<Field label="Email">
						<Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
					</Field>
					<Field label="Phone">
						<Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
					</Field>
					<Field label="Company">
						<Input
							value={form.company_name}
							onChange={(e) => setForm({ ...form, company_name: e.target.value })}
						/>
					</Field>
					<Field label="Tags (comma-separated)">
						<Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
					</Field>
					<Field label="Source">
						<Input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
					</Field>
					{editing ? (
						<Field label="Stage">
							<Select value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
								{LEAD_STAGES.map((s) => (
									<option key={s} value={s}>
										{s}
									</option>
								))}
							</Select>
						</Field>
					) : null}
				</Modal>
			) : null}
			{summary ? (
				<Modal
					title={`AI summary · ${summary.lead.name}`}
					onClose={() => setSummary(null)}
					submitLabel="Close"
					onSubmit={() => setSummary(null)}
				>
					<p className="text-sm leading-relaxed text-ink">{summary.result.summary}</p>
					{summary.result.highlights?.length ? (
						<ul className="mt-3 space-y-1 text-xs text-muted">
							{summary.result.highlights.map((h) => (
								<li key={h}>· {h}</li>
							))}
						</ul>
					) : null}
				</Modal>
			) : null}
			{timelineLead ? (
				<Modal
					title={`${timelineLead.name} — activity`}
					onClose={() => {
						setTimelineLead(null);
						setDraft(null);
						setNoteText('');
					}}
					busy={activityLoading}
					submitLabel="Close"
					onSubmit={async () => {
						setTimelineLead(null);
						setDraft(null);
						setNoteText('');
					}}
				>
					{draft ? (
						<div className="mb-4 space-y-2 rounded-xl bg-mist px-3 py-3 text-sm">
							<p className="font-semibold text-teal-deep">{draft.summary}</p>
							<p className="whitespace-pre-wrap text-ink">{draft.message}</p>
							<WhatsAppSendButton phone={timelineLead.phone} message={draft.message} />
							{followUpActions(draft, timelineLead.phone).map((a) => (
									<a
										key={a.title}
										href={a.href}
										target="_blank"
										rel="noreferrer"
										className="mr-3 text-xs font-semibold text-teal-deep underline"
									>
										{a.title}
									</a>
								))}
						</div>
					) : (
						<button
							type="button"
							className="mb-3 text-xs font-semibold text-teal-deep"
							onClick={() => void draftWhatsApp(timelineLead)}
						>
							Draft WhatsApp follow-up
						</button>
					)}
					{activityLoading ? (
						<p className="mb-4 text-sm text-muted">Loading…</p>
					) : activity.length ? (
						<ul className="mb-4 space-y-2">
							{activity.map((event) => (
								<li key={event.id} className="rounded-xl border border-line px-3 py-2 text-sm">
									<p className="font-medium">{formatActivity(event)}</p>
									<p className="text-xs text-muted">
										{new Date(event.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
									</p>
								</li>
							))}
						</ul>
					) : (
						<p className="mb-4 text-sm text-muted">No activity yet.</p>
					)}
					<div className="mb-4 space-y-2">
						<Field label="Add note">
							<Textarea
								value={noteText}
								onChange={(e) => setNoteText(e.target.value)}
								placeholder="Call notes, next steps…"
							/>
						</Field>
						<Button
							variant="ghost"
							disabled={noteBusy || !noteText.trim()}
							onClick={() => void addNote()}
						>
							{noteBusy ? 'Saving…' : 'Add note'}
						</Button>
					</div>
					<div className="mb-4 space-y-2">
						<Field label="Log email">
							<Select
								value={emailDirection}
								onChange={(e) => setEmailDirection(e.target.value === 'in' ? 'in' : 'out')}
							>
								<option value="out">Sent</option>
								<option value="in">Received</option>
							</Select>
						</Field>
						<Field label="Subject">
							<Input value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} />
						</Field>
						<Field label="Email note">
							<Textarea
								value={emailBody}
								onChange={(e) => setEmailBody(e.target.value)}
								placeholder="What was said — not a full mailbox."
							/>
						</Field>
						<Button
							variant="ghost"
							disabled={emailBusy || !emailSubject.trim()}
							onClick={() => void logEmail()}
						>
							{emailBusy ? 'Saving…' : 'Log email'}
						</Button>
					</div>
				</Modal>
			) : null}
		</>
	);
}

const DEFAULT_FIELDS: FormField[] = [
	{ key: 'name', label: 'Name', type: 'text', required: true },
	{ key: 'email', label: 'Email', type: 'email' },
	{ key: 'phone', label: 'Phone', type: 'tel' },
	{ key: 'company', label: 'Company', type: 'text' },
];

type FieldDraft = FormField & { optionsText?: string };

function toFieldDrafts(fields?: FormField[]): FieldDraft[] {
	const source = fields?.length ? fields : DEFAULT_FIELDS;
	return source.map((f) => ({
		...f,
		optionsText: (f.options ?? []).join(', '),
	}));
}

function draftsToFields(drafts: FieldDraft[]): FormField[] {
	return drafts
		.filter((f) => f.key.trim() && f.label.trim())
		.map(({ optionsText, ...f }) => {
			const field: FormField = {
				key: f.key.trim(),
				label: f.label.trim(),
				type: f.type || 'text',
				required: Boolean(f.required),
			};
			if (field.type === 'select') {
				field.options = tagsFromCsv(optionsText);
			}
			return field;
		});
}

function FormFieldBuilder({
	fields,
	onChange,
}: {
	fields: FieldDraft[];
	onChange: (next: FieldDraft[]) => void;
}) {
	const updateAt = (index: number, patch: Partial<FieldDraft>) => {
		onChange(fields.map((f, i) => (i === index ? { ...f, ...patch } : f)));
	};

	return (
		<div className="space-y-3">
			{fields.map((field, index) => (
				<div key={index} className="space-y-2 rounded-xl border border-line px-3 py-3">
					<div className="grid gap-2 sm:grid-cols-2">
						<Field label="Label">
							<Input
								value={field.label}
								onChange={(e) => {
									const label = e.target.value;
									const key =
										field.key && field.key !== slugKey(fields[index]?.label ?? '')
											? field.key
											: slugKey(label);
									updateAt(index, { label, key });
								}}
							/>
						</Field>
						<Field label="Key">
							<Input value={field.key} onChange={(e) => updateAt(index, { key: e.target.value })} />
						</Field>
						<Field label="Type">
							<Select value={field.type} onChange={(e) => updateAt(index, { type: e.target.value })}>
								{FORM_FIELD_TYPES.map((t) => (
									<option key={t} value={t}>
										{t}
									</option>
								))}
							</Select>
						</Field>
						<Field label="Required">
							<Select
								value={field.required ? 'yes' : 'no'}
								onChange={(e) => updateAt(index, { required: e.target.value === 'yes' })}
							>
								<option value="no">Optional</option>
								<option value="yes">Required</option>
							</Select>
						</Field>
					</div>
					{field.type === 'select' ? (
						<Field label="Options (comma-separated)">
							<Input
								value={field.optionsText ?? ''}
								onChange={(e) => updateAt(index, { optionsText: e.target.value })}
								placeholder="Option A, Option B"
							/>
						</Field>
					) : null}
					<div className="flex justify-end">
						<button
							type="button"
							className="link-danger text-xs"
							disabled={fields.length <= 1}
							onClick={() => onChange(fields.filter((_, i) => i !== index))}
						>
							Remove field
						</button>
					</div>
				</div>
			))}
			<Button
				variant="ghost"
				onClick={() =>
					onChange([
						...fields,
						{ key: `field_${fields.length + 1}`, label: 'New field', type: 'text', required: false },
					])
				}
			>
				Add field
			</Button>
		</div>
	);
}

function slugKey(label: string) {
	return label
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '_')
		.replace(/^_|_$/g, '')
		.slice(0, 40);
}

function formEmbedSnippet(formId: string, mode: 'iframe' | 'inline' = 'iframe'): string {
	const origin = window.location.origin;
	const modeAttr = mode === 'inline' ? ' data-eup-mode="inline"' : ' data-height="560"';
	return [
		`<!-- EUP Suite form plugin (${mode}) -->`,
		`<div data-eup-form="${formId}"${modeAttr}></div>`,
		`<script src="${origin}/embed/form.js" async></script>`,
	].join('\n');
}

export function FormsPage() {
	const { data = [], isLoading } = useSafeQuery(['forms'], v2.forms, [] as FormDef[]);
	const analytics = useSafeQuery(['analytics'], () => v2.analytics(14), {
		days: 14,
		page_views: 0,
		form_views: 0,
		form_submits: 0,
		conversion: 0,
		series: [],
		forms: [],
	} as SiteAnalytics);
	const org = useSafeQuery(['organization'], v2.organization, { legal_name: '' } as Organization);
	const create = useApiMutation(v2.createForm, ['forms', 'leads', 'home']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<FormDef>) => v2.updateForm(id, body),
		['forms'],
	);
	const remove = useApiMutation(v2.deleteForm, ['forms']);
	const submit = useApiMutation(
		({ id, payload }: { id: string; payload: Record<string, string> }) => v2.submitForm(id, payload),
		['forms', 'leads', 'home'],
	);
	const [open, setOpen] = useState(false);
	const [editingForm, setEditingForm] = useState<FormDef | null>(null);
	const [title, setTitle] = useState('');
	const [fieldDrafts, setFieldDrafts] = useState<FieldDraft[]>(() => toFieldDrafts(DEFAULT_FIELDS));
	const [testId, setTestId] = useState<string | null>(null);
	const [testValues, setTestValues] = useState<Record<string, string>>({});
	const [responsesFor, setResponsesFor] = useState<FormDef | null>(null);
	const [responses, setResponses] = useState<FormSubmission[]>([]);
	const [responsesBusy, setResponsesBusy] = useState(false);
	const [embedCopied, setEmbedCopied] = useState<string | null>(null);
	const [formError, setFormError] = useState('');
	const [publishError, setPublishError] = useState('');

	const openCreate = () => {
		setEditingForm(null);
		setTitle('');
		setFieldDrafts(toFieldDrafts(DEFAULT_FIELDS));
		setFormError('');
		setOpen(true);
	};

	const openEditFields = (form: FormDef) => {
		setEditingForm(form);
		setTitle(form.title);
		setFieldDrafts(toFieldDrafts(form.fields));
		setFormError('');
		setOpen(true);
	};

	const openResponses = async (form: FormDef) => {
		setResponsesFor(form);
		setResponsesBusy(true);
		try {
			setResponses(await v2.formSubmissions(form.id));
		} catch {
			setResponses([]);
		} finally {
			setResponsesBusy(false);
		}
	};

	const testFields = useMemo(() => {
		const form = data.find((f) => f.id === testId);
		return form?.fields?.length ? form.fields : DEFAULT_FIELDS;
	}, [data, testId]);

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Forms & Capture"
				description="Publish a public link or website embed plugin — every submission becomes a lead."
				actionLabel="New form"
				onAction={openCreate}
				isEmpty={!isLoading && !data.length}
				emptyTitle="No forms yet"
				emptyBody="Create a capture form, publish it, then share /f/{id} or paste the website plugin snippet."
			>
				<div className="data-panel mb-4 space-y-3 px-4 py-4">
					<div className="flex flex-wrap items-end justify-between gap-3">
						<div>
							<p className="text-sm font-semibold">Lead generation · last 14 days</p>
							<p className="text-xs text-muted">
								{analytics.data?.form_views ?? 0} form views · {analytics.data?.form_submits ?? 0} submits ·{' '}
								{analytics.data?.conversion ?? 0}% conversion
							</p>
						</div>
						{org.data?.id ? (
							<Button
								variant="ghost"
								onClick={() => {
									void navigator.clipboard.writeText(
										`<script src="${window.location.origin}/embed/pixel.js" data-eup-site="${org.data?.id}" async></script>`,
									);
								}}
							>
								Copy site pixel
							</Button>
						) : null}
					</div>
					{(analytics.data?.forms ?? []).length ? (
						<ul className="divide-y divide-line">
							{(analytics.data?.forms ?? []).map((row) => (
								<li key={row.form_id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
									<span className="font-semibold">{row.title}</span>
									<span className="text-xs text-muted">
										{row.views} views · {row.submits} leads · {row.conversion}%
									</span>
								</li>
							))}
						</ul>
					) : null}
				</div>
				{publishError ? <p className="text-sm text-red-800">{publishError}</p> : null}
				<div className="space-y-3">
					{data.map((form) => (
						<div
							key={form.id}
							className="flex flex-wrap items-center justify-between gap-3 data-panel px-4 py-4"
						>
							<div>
								<p className="font-semibold">{form.title}</p>
								<p className="text-xs text-muted">
									<span className="status-chip mr-2" data-tone={form.is_published ? 'ok' : 'neutral'}>
										{form.is_published ? 'Published' : 'Draft'}
									</span>
									{(form.fields ?? []).length || 3} fields · {form.submission_count ?? 0} responses ·
									/f/{form.id.slice(0, 8)}…
								</p>
								{embedCopied === form.id ? (
									<p className="mt-1 text-xs text-teal-deep">Website plugin snippet copied.</p>
								) : null}
							</div>
							<div className="flex flex-wrap gap-2">
								<Button
									variant="ghost"
									onClick={() => {
										void navigator.clipboard.writeText(`${window.location.origin}/f/${form.id}`);
									}}
								>
									Copy link
								</Button>
								<Button
									variant="ghost"
									disabled={!form.is_published}
									onClick={() => {
										void navigator.clipboard.writeText(formEmbedSnippet(form.id)).then(() => {
											setEmbedCopied(form.id);
											window.setTimeout(() => setEmbedCopied(null), 2500);
										});
									}}
								>
									Copy website plugin
								</Button>
								<Button
									variant="ghost"
									disabled={!form.is_published}
									onClick={() => {
										void navigator.clipboard.writeText(formEmbedSnippet(form.id, 'inline')).then(() => {
											setEmbedCopied(form.id);
											window.setTimeout(() => setEmbedCopied(null), 2500);
										});
									}}
								>
									Copy inline plugin
								</Button>
								<Button variant="ghost" onClick={() => openEditFields(form)}>
									Edit fields
								</Button>
								<Button variant="ghost" onClick={() => void openResponses(form)}>
									Responses{form.submission_count ? ` (${form.submission_count})` : ''}
								</Button>
								<Button
									variant="ghost"
									onClick={() => {
										setTestId(form.id);
										const seed: Record<string, string> = {};
										(form.fields?.length ? form.fields : DEFAULT_FIELDS).forEach((f) => {
											seed[f.key] = '';
										});
										setTestValues(seed);
									}}
								>
									Test submit
								</Button>
								<Button
									variant="ghost"
									onClick={() => {
										setPublishError('');
										void update
											.mutateAsync({ id: form.id, is_published: !form.is_published })
											.catch((err: unknown) =>
												setPublishError(apiErrorMessage(err, 'Could not update this form')),
											);
									}}
								>
									{form.is_published ? 'Unpublish' : 'Publish'}
								</Button>
								<Button
									variant="ghost"
									onClick={() => {
										if (!window.confirm(`Delete form “${form.title}”?`)) return;
										void remove.mutateAsync(form.id);
									}}
								>
									Delete
								</Button>
							</div>
						</div>
					))}
				</div>
			</ModulePage>
			{open ? (
				<Modal
					title={editingForm ? `Edit fields · ${editingForm.title}` : 'New form'}
					size="lg"
					onClose={() => setOpen(false)}
					busy={create.isPending || update.isPending}
					onSubmit={async () => {
						const fields = draftsToFields(fieldDrafts);
						if (!fields.length) {
							setFormError('Add at least one field with a label.');
							return;
						}
						try {
							if (editingForm) {
								await update.mutateAsync({
									id: editingForm.id,
									title: title.trim() || editingForm.title,
									fields,
								});
							} else {
								await create.mutateAsync({
									title,
									is_published: false,
									fields,
								});
							}
							setFormError('');
							setOpen(false);
						} catch (err) {
							setFormError(apiErrorMessage(err, 'Could not save this form'));
						}
					}}
				>
					<Field label="Title">
						<Input value={title} onChange={(e) => setTitle(e.target.value)} />
					</Field>
					{formError ? <p className="text-sm text-red-800">{formError}</p> : null}
					<p className="text-xs font-semibold text-muted">Fields</p>
					<FormFieldBuilder fields={fieldDrafts} onChange={setFieldDrafts} />
				</Modal>
			) : null}
			{testId ? (
				<Modal
					title="Test form → lead"
					size="lg"
					onClose={() => setTestId(null)}
					busy={submit.isPending}
					onSubmit={async () => {
						await submit.mutateAsync({ id: testId, payload: testValues });
						setTestId(null);
					}}
				>
					{testFields.map((field) => (
						<Field key={field.key} label={field.label}>
							{field.type === 'textarea' ? (
								<Textarea
									required={Boolean(field.required)}
									value={testValues[field.key] ?? ''}
									onChange={(e) => setTestValues({ ...testValues, [field.key]: e.target.value })}
								/>
							) : field.type === 'select' ? (
								<Select
									required={Boolean(field.required)}
									value={testValues[field.key] ?? ''}
									onChange={(e) => setTestValues({ ...testValues, [field.key]: e.target.value })}
								>
									<option value="">Select…</option>
									{(field.options ?? []).map((opt) => (
										<option key={opt} value={opt}>
											{opt}
										</option>
									))}
								</Select>
							) : (
								<Input
									type={field.type || 'text'}
									required={Boolean(field.required)}
									value={testValues[field.key] ?? ''}
									onChange={(e) => setTestValues({ ...testValues, [field.key]: e.target.value })}
								/>
							)}
						</Field>
					))}
				</Modal>
			) : null}
			{responsesFor ? (
				<Modal
					title={`Responses · ${responsesFor.title}`}
					size="lg"
					onClose={() => setResponsesFor(null)}
					busy={responsesBusy}
					submitLabel="Close"
					onSubmit={() => setResponsesFor(null)}
				>
					{responsesBusy ? (
						<p className="text-sm text-muted">Loading…</p>
					) : responses.length ? (
						<div className="data-panel overflow-x-auto">
							<table className="data-table">
								<thead>
									<tr>
										<th className="px-3 py-2">Submitted</th>
										<th className="px-3 py-2">Lead</th>
										<th className="px-3 py-2">Answers</th>
									</tr>
								</thead>
								<tbody>
									{responses.map((row) => (
										<tr key={row.id} className="border-t border-line">
											<td className="px-3 py-2 text-xs text-muted whitespace-nowrap">
												{row.created_at
													? new Date(row.created_at).toLocaleString('en-IN', {
															timeZone: 'Asia/Kolkata',
														})
													: '—'}
											</td>
											<td className="px-3 py-2 text-xs">
												{row.lead_id ? (
													<a
														href={`/app/leads`}
														className="font-semibold text-teal-deep underline-offset-2 hover:underline"
														title={row.lead_id}
													>
														{row.lead_name || 'Open lead'}
														{row.lead_email ? (
															<span className="mt-0.5 block font-normal text-muted">
																{row.lead_email}
															</span>
														) : null}
													</a>
												) : (
													'—'
												)}
											</td>
											<td className="px-3 py-2 text-xs">
												<pre className="max-w-sm whitespace-pre-wrap break-words font-sans">
													{JSON.stringify(row.payload ?? {}, null, 2)}
												</pre>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : (
						<p className="text-sm text-muted">No responses yet. Publish the form or use Test submit.</p>
					)}
				</Modal>
			) : null}
		</>
	);
}

export function MarketingPage() {
	const { data = [], isLoading } = useSafeQuery(['marketing'], v2.marketingLists, [] as MarketingList[]);
	const leads = useSafeQuery(['leads'], v2.leads, [] as Lead[]);
	const create = useApiMutation(v2.createMarketingList, ['marketing']);
	const saveList = useApiMutation(
		({ id, ...body }: { id: string; tags: string[]; nurture_note: string; follow_up_prompt: string }) =>
			v2.updateMarketingList(id, body),
		['marketing'],
	);
	const addMember = useApiMutation(
		({ listId, lead_id }: { listId: string; lead_id: string }) => v2.addMarketingMember(listId, lead_id),
		['marketing', 'marketing-members'],
	);
	const removeMember = useApiMutation(
		({ listId, memberId }: { listId: string; memberId: string }) =>
			v2.removeMarketingMember(listId, memberId),
		['marketing', 'marketing-members'],
	);
	const [open, setOpen] = useState(false);
	const [selectedListId, setSelectedListId] = useState<string | null>(null);
	const [memberOpen, setMemberOpen] = useState<string | null>(null);
	const [name, setName] = useState('');
	const [leadId, setLeadId] = useState('');
	const [tagsText, setTagsText] = useState('');
	const [nurtureNote, setNurtureNote] = useState('');
	const [followUpPrompt, setFollowUpPrompt] = useState('');
	const [followUp, setFollowUp] = useState<MarketingFollowUp | null>(null);
	const [listError, setListError] = useState('');

	const selectedList = data.find((l) => l.id === selectedListId) ?? null;
	const members = useSafeQuery(
		['marketing-members', selectedListId ?? 'none'],
		() => (selectedListId ? v2.marketingMembers(selectedListId) : Promise.resolve([] as MarketingMember[])),
		[] as MarketingMember[],
	);

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Marketing lite"
				description="Simple lists for nurture — add leads, not an ad platform."
				actionLabel="New list"
				onAction={() => setOpen(true)}
				isEmpty={!isLoading && !data.length}
				emptyTitle="No lists yet"
				emptyBody="Create a list and add leads for light nurture follow-ups."
			>
				{listError ? <p className="mb-3 text-sm text-red-800">{listError}</p> : null}
				<div className="space-y-4">
					<div className="grid gap-3 sm:grid-cols-2">
						{data.map((list) => (
							<div
								key={list.id}
								className={cn(
									'data-panel p-4',
									selectedListId === list.id ? 'ring-1 ring-teal-deep/40' : '',
								)}
							>
								<p className="font-display text-lg font-bold">{list.name}</p>
								<p className="mt-1 text-sm text-muted">
									{list.member_count} members
									{list.tags?.length ? ` · ${list.tags.join(', ')}` : ''}
								</p>
								<div className="mt-3 flex flex-wrap gap-3">
									<button
										type="button"
										className="link-action"
										onClick={() => {
											setSelectedListId(list.id);
											setTagsText((list.tags ?? []).join(', '));
											setNurtureNote(list.nurture_note ?? '');
											setFollowUpPrompt(list.follow_up_prompt ?? '');
											setFollowUp(null);
										}}
									>
										Open
									</button>
									<button
										type="button"
										className="link-action"
										onClick={() => {
											setSelectedListId(list.id);
											setMemberOpen(list.id);
											setLeadId(leads.data?.[0]?.id ?? '');
										}}
									>
										Add lead
									</button>
								</div>
							</div>
						))}
					</div>
					{selectedList ? (
						<div className="data-panel">
							<div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
								<div>
									<p className="font-display text-base font-bold">{selectedList.name}</p>
									<p className="text-xs text-muted">List members</p>
								</div>
								<div className="flex flex-wrap gap-2">
									<button
										type="button"
										className="link-action"
										onClick={() => {
											setMemberOpen(selectedList.id);
											setLeadId(leads.data?.[0]?.id ?? '');
										}}
									>
										Add lead
									</button>
									<button type="button" className="link-action" onClick={() => setSelectedListId(null)}>
										Close
									</button>
								</div>
							</div>
							<div className="space-y-3 border-b border-line px-4 py-3">
								<Field label="Tags">
									<Input
										value={tagsText}
										onChange={(e) => setTagsText(e.target.value)}
										placeholder="warm, demo"
									/>
								</Field>
								<Field label="Nurture note">
									<Textarea
										value={nurtureNote}
										onChange={(e) => setNurtureNote(e.target.value)}
										placeholder="What this list should hear next"
									/>
								</Field>
								<Field label="Follow-up prompt">
									<Textarea
										value={followUpPrompt}
										onChange={(e) => setFollowUpPrompt(e.target.value)}
										placeholder="Hi {name}, following up from {list}."
									/>
								</Field>
								<p className="text-xs text-muted">
									Use {'{name}'}, {'{list}'}, and {'{note}'} in the prompt. Follow-ups open WhatsApp.
									They are not sent from EUP.
								</p>
								<Button
									variant="dark"
									disabled={saveList.isPending}
									onClick={() => {
										setListError('');
										void saveList
											.mutateAsync({
												id: selectedList.id,
												tags: tagsText
													.split(',')
													.map((tag) => tag.trim())
													.filter(Boolean),
												nurture_note: nurtureNote,
												follow_up_prompt: followUpPrompt,
											})
											.catch((err: unknown) =>
												setListError(apiErrorMessage(err, 'Could not save this list')),
											);
									}}
								>
									Save list
								</Button>
								{followUp ? (
									<div className="rounded-xl bg-mist px-3 py-2 text-sm">
										<p className="font-semibold">{followUp.lead_name}</p>
										<p className="mt-1 whitespace-pre-wrap">{followUp.message}</p>
										<WhatsAppSendButton
											phone={(leads.data ?? []).find((lead) => lead.id === followUp.lead_id)?.phone}
											message={followUp.message}
										/>
										{followUp.whatsapp_url ? (
											<a
												href={followUp.whatsapp_url}
												target="_blank"
												rel="noreferrer"
												className="mt-2 inline-block text-xs font-semibold text-teal-deep underline"
											>
												Open WhatsApp
											</a>
										) : (
											<p className="mt-1 text-xs text-muted">Add a phone number on the lead to open WhatsApp.</p>
										)}
									</div>
								) : null}
							</div>
							{(members.data ?? []).length ? (
								<table className="data-table">
									<thead>
										<tr>
											<th className="px-4 py-3">Lead</th>
											<th className="px-4 py-3">Email</th>
											<th className="px-4 py-3" />
										</tr>
									</thead>
									<tbody>
										{(members.data ?? []).map((m) => (
											<tr key={m.id} className="border-t border-line">
												<td className="px-4 py-3 font-medium">{m.lead_name}</td>
												<td className="px-4 py-3">{m.lead_email ?? '—'}</td>
												<td className="px-4 py-3">
													<div className="flex flex-wrap gap-2">
														<button
															type="button"
															className="link-action"
															onClick={() =>
																void v2
																	.marketingFollowUp(selectedList.id, m.id)
																	.then(setFollowUp)
																	.catch((err: unknown) =>
																		setListError(apiErrorMessage(err, 'Could not draft this follow-up')),
																	)
															}
														>
															Draft follow-up
														</button>
														<button
															type="button"
															className="link-danger"
															onClick={() => {
																if (!window.confirm(`Remove ${m.lead_name} from this list?`)) return;
																void removeMember.mutateAsync({
																	listId: selectedList.id,
																	memberId: m.id,
																});
															}}
														>
															Remove
														</button>
													</div>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							) : (
								<p className="px-4 py-6 text-sm text-muted">No members yet — add a lead to this list.</p>
							)}
						</div>
					) : null}
				</div>
			</ModulePage>
			{open ? (
				<Modal
					title="New list"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						setListError('');
						try {
							await create.mutateAsync({ name });
							setOpen(false);
							setName('');
						} catch (err) {
							setListError(apiErrorMessage(err, 'Could not create this list'));
						}
					}}
				>
					{listError ? <p className="text-sm text-red-800">{listError}</p> : null}
					<Field label="List name">
						<Input value={name} onChange={(e) => setName(e.target.value)} />
					</Field>
				</Modal>
			) : null}
			{memberOpen ? (
				<Modal
					title="Add lead to list"
					onClose={() => setMemberOpen(null)}
					busy={addMember.isPending}
					onSubmit={async () => {
						setListError('');
						try {
							await addMember.mutateAsync({ listId: memberOpen, lead_id: leadId });
							setMemberOpen(null);
						} catch (err) {
							setListError(apiErrorMessage(err, 'Could not add this lead'));
						}
					}}
				>
					{listError ? <p className="text-sm text-red-800">{listError}</p> : null}
					<Field label="Lead">
						<Select value={leadId} onChange={(e) => setLeadId(e.target.value)}>
							{(leads.data ?? []).map((lead) => (
								<option key={lead.id} value={lead.id}>
									{lead.name}
								</option>
							))}
						</Select>
					</Field>
				</Modal>
			) : null}
		</>
	);
}

export function ClientsPage() {
	const { data = [], isLoading } = useSafeQuery(['clients'], v2.clients, [] as Client[]);
	const create = useApiMutation(v2.createClient, ['clients']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Client>) => v2.updateClient(id, body),
		['clients'],
	);
	const remove = useApiMutation(v2.deleteClient, ['clients']);
	const importRows = useApiMutation(v2.importClients, ['clients']);
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Client | null>(null);
	const [form, setForm] = useState({
		name: '',
		gstin: '',
		email: '',
		phone: '',
		state_code: '',
		address_line1: '',
		address_line2: '',
		city: '',
		pincode: '',
	});
	const [importBusy, setImportBusy] = useState(false);
	const [importError, setImportError] = useState('');
	const [clientError, setClientError] = useState('');
	const importInputRef = useRef<HTMLInputElement>(null);

	const startCreate = () => {
		setEditing(null);
		setForm({
			name: '',
			gstin: '',
			email: '',
			phone: '',
			state_code: '',
			address_line1: '',
			address_line2: '',
			city: '',
			pincode: '',
		});
		setOpen(true);
	};
	const startEdit = (client: Client) => {
		setEditing(client);
		setForm({
			name: client.name,
			gstin: client.gstin ?? '',
			email: client.email ?? '',
			phone: client.phone ?? '',
			state_code: client.state_code ?? '',
			address_line1: client.address?.line1 ?? '',
			address_line2: String(client.address?.line2 ?? ''),
			city: String(client.address?.city ?? ''),
			pincode: String(client.address?.pincode ?? ''),
		});
		setOpen(true);
	};

	const toPayload = () => ({
		name: form.name,
		gstin: form.gstin || undefined,
		email: form.email || undefined,
		phone: form.phone || undefined,
		state_code: form.state_code || undefined,
		address: {
			line1: form.address_line1,
			line2: form.address_line2,
			city: form.city,
			pincode: form.pincode,
		},
	});

	const onImportCsv = async (file: File | null) => {
		if (!file) return;
		setImportBusy(true);
		try {
			const text = await file.text();
			const rows = parseCsv(text)
				.map((row) => ({
					name: row.name || '',
					gstin: row.gstin || undefined,
					email: row.email || undefined,
					phone: row.phone || undefined,
					state_code: row.state_code || undefined,
					address:
						row.address_line1 || row.address || row.city || row.pincode
							? {
									line1: row.address_line1 || row.address,
									line2: row.address_line2 || undefined,
									city: row.city || undefined,
									pincode: row.pincode || undefined,
								}
							: undefined,
				}))
				.filter((row) => row.name);
			if (!rows.length) {
				setImportError('The CSV needs a header row and at least one name.');
				return;
			}
			await importRows.mutateAsync(rows);
			setImportError('');
		} catch (err) {
			setImportError(apiErrorMessage(err, 'Could not import this CSV'));
		} finally {
			setImportBusy(false);
		}
	};

	return (
		<>
			<ModulePage
				eyebrow="Money"
				title="Clients"
				description="Bill-to parties with GSTIN for invoices."
				actionLabel="Add client"
				onAction={startCreate}
				toolbar={
					<>
						<input
							ref={importInputRef}
							type="file"
							accept=".csv,text/csv"
							className="hidden"
							onChange={(e) => {
								const file = e.target.files?.[0] ?? null;
								e.target.value = '';
								void onImportCsv(file);
							}}
						/>
						<Button
							variant="ghost"
							disabled={importBusy || importRows.isPending}
							onClick={() => importInputRef.current?.click()}
						>
							{importBusy || importRows.isPending ? 'Importing…' : 'Import CSV'}
						</Button>
					</>
				}
				isEmpty={!isLoading && !data.length}
				emptyTitle="No clients yet"
				emptyBody="Add a bill-to party with GSTIN before creating invoices."
			>
				{importError ? <p className="mb-3 text-sm text-red-800">{importError}</p> : null}
				{clientError ? <p className="mb-3 text-sm text-red-800">{clientError}</p> : null}
				<div className="data-panel">
					<table className="data-table">
						<thead>
							<tr>
								<th className="px-4 py-3">Name</th>
								<th className="px-4 py-3">GSTIN</th>
								<th className="px-4 py-3">Email</th>
								<th className="px-4 py-3" />
							</tr>
						</thead>
						<tbody>
							{data.map((client) => (
								<tr key={client.id} className="border-t border-line">
									<td className="px-4 py-3 font-medium">{client.name}</td>
									<td className="px-4 py-3">{client.gstin ?? '—'}</td>
									<td className="px-4 py-3">{client.email ?? '—'}</td>
									<td className="px-4 py-3">
										<div className="flex gap-2">
											<button type="button" className="link-action" onClick={() => startEdit(client)}>
												Edit
											</button>
											<button
												type="button"
												className="link-danger"
												onClick={() => {
													if (!window.confirm(`Delete client “${client.name}”?`)) return;
													void remove.mutateAsync(client.id);
												}}
											>
												Delete
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</ModulePage>
			{open ? (
				<Modal
					title={editing ? 'Edit client' : 'Add client'}
					onClose={() => setOpen(false)}
					busy={create.isPending || update.isPending}
					onSubmit={async () => {
						const payload = toPayload();
						setClientError('');
						try {
							if (editing) await update.mutateAsync({ id: editing.id, ...payload });
							else await create.mutateAsync(payload);
							setOpen(false);
						} catch (err) {
							setClientError(apiErrorMessage(err, 'Could not save this client'));
						}
					}}
				>
					{clientError ? <p className="text-sm text-red-800">{clientError}</p> : null}
					<Field label="Name">
						<Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
					</Field>
					<Field label="GSTIN">
						<Input value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} />
					</Field>
					<Field label="State code">
						<Input
							value={form.state_code}
							onChange={(e) => setForm({ ...form, state_code: e.target.value })}
							placeholder="29"
						/>
					</Field>
					<Field label="Address line 1">
						<Input
							value={form.address_line1}
							onChange={(e) => setForm({ ...form, address_line1: e.target.value })}
						/>
					</Field>
					<Field label="Address line 2">
						<Input
							value={form.address_line2}
							onChange={(e) => setForm({ ...form, address_line2: e.target.value })}
						/>
					</Field>
					<div className="grid gap-3 sm:grid-cols-2">
						<Field label="City">
							<Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
						</Field>
						<Field label="PIN">
							<Input value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
						</Field>
					</div>
					<Field label="Email">
						<Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
					</Field>
					<Field label="Phone">
						<Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
					</Field>
				</Modal>
			) : null}
		</>
	);
}

export function InvoicesPage() {
	const clients = useSafeQuery(['clients'], v2.clients, [] as Client[]);
	const org = useSafeQuery(['organization'], v2.organization, null as Organization | null);
	const series = useSafeQuery(['invoice-series'], v2.invoiceSeries, [] as InvoiceSeries[]);
	const { data = [], isLoading } = useSafeQuery(['invoices'], v2.invoices, [] as Invoice[]);
	const recurring = useSafeQuery(['recurring-invoices'], v2.recurringInvoices, [] as RecurringInvoice[]);
	const repeat = useApiMutation((invoiceId: string) => v2.repeatInvoice(invoiceId), ['recurring-invoices']);
	const runRecurring = useApiMutation(() => v2.runRecurringInvoices(), [
		'invoices',
		'recurring-invoices',
		'home',
		'invoice-series',
	]);
	const toggleRecurring = useApiMutation(
		({ id, active }: { id: string; active: boolean }) => v2.setRecurringActive(id, active),
		['recurring-invoices'],
	);
	const create = useApiMutation(v2.createInvoice, ['invoices', 'home', 'invoice-series']);
	const pay = useApiMutation(
		({ id, ...body }: { id: string; amount: number; paid_on: string; method?: string }) =>
			v2.payInvoice(id, body),
		['invoices', 'home'],
	);
	const credit = useApiMutation(
		({ id, ...body }: { id: string; amount: number; reason?: string; issue_date?: string }) =>
			v2.creditNote(id, body),
		['invoices', 'home'],
	);
	const debit = useApiMutation(
		({ id, ...body }: { id: string; amount: number; reason?: string; issue_date?: string }) =>
			v2.debitNote(id, body),
		['invoices', 'home'],
	);
	const recordIrn = useApiMutation(
		({ id, ...body }: { id: string; irn: string; ack_no?: string; ack_date?: string }) => v2.recordIrn(id, body),
		['invoices'],
	);
	const [open, setOpen] = useState(false);
	const [clientId, setClientId] = useState('');
	const [seriesId, setSeriesId] = useState('');
	const [number, setNumber] = useState('');
	const [nextHint, setNextHint] = useState('');
	const [issueDate, setIssueDate] = useState('');
	const [dueDate, setDueDate] = useState('');
	const [notes, setNotes] = useState('');
	const [lines, setLines] = useState<InvoiceDraftLine[]>([blankInvoiceLine()]);
	const [place, setPlace] = useState('29');
	const [sameState, setSameState] = useState(true);
	const [creditFor, setCreditFor] = useState<Invoice | null>(null);
	const [creditAmount, setCreditAmount] = useState('');
	const [creditReason, setCreditReason] = useState('');
	const [debitFor, setDebitFor] = useState<Invoice | null>(null);
	const [debitAmount, setDebitAmount] = useState('');
	const [debitReason, setDebitReason] = useState('');
	const [payLink, setPayLink] = useState<PaymentLink | null>(null);
	const [invoiceDraft, setInvoiceDraft] = useState<AiFollowUp | null>(null);
	const [invoiceDraftPhone, setInvoiceDraftPhone] = useState<string | null>(null);
	const [detail, setDetail] = useState<InvoiceDetail | null>(null);
	const [detailBusy, setDetailBusy] = useState(false);
	const [trailTitle, setTrailTitle] = useState('');
	const [trail, setTrail] = useState<ActivityEvent[]>([]);
	const [trailLoading, setTrailLoading] = useState(false);
	const [trailError, setTrailError] = useState('');
	const [einvoice, setEinvoice] = useState<EinvoiceExport | null>(null);
	const [irnDraft, setIrnDraft] = useState('');
	const [ackDraft, setAckDraft] = useState('');
	const [irnError, setIrnError] = useState('');
	const [irnBusy, setIrnBusy] = useState(false);
	const [cancelReason, setCancelReason] = useState('2');
	const [cancelRemark, setCancelRemark] = useState('');
	const [invoiceNotice, setInvoiceNotice] = useState('');
	const [einvoiceMonth, setEinvoiceMonth] = useState(() =>
		new Intl.DateTimeFormat('en-CA', {
			timeZone: 'Asia/Kolkata',
			year: 'numeric',
			month: '2-digit',
		})
			.format(new Date())
			.slice(0, 7),
	);
	const purchases = useSafeQuery(['purchases', einvoiceMonth], () => v2.purchases(einvoiceMonth), [] as PurchaseBill[]);
	const createPurchase = useApiMutation(v2.createPurchase, ['purchases']);
	const updatePurchase = useApiMutation(
		({ id, ...body }: { id: string } & Parameters<typeof v2.updatePurchase>[1]) => v2.updatePurchase(id, body),
		['purchases'],
	);
	const removePurchase = useApiMutation((id: string) => v2.deletePurchase(id), ['purchases']);
	const [purchaseOpen, setPurchaseOpen] = useState(false);
	const [editingPurchase, setEditingPurchase] = useState<PurchaseBill | null>(null);
	const [showAllMonths, setShowAllMonths] = useState(false);
	const [vendorName, setVendorName] = useState('');
	const [vendorGstin, setVendorGstin] = useState('');
	const [vendorState, setVendorState] = useState('29');
	const [billNumber, setBillNumber] = useState('');
	const [billDate, setBillDate] = useState('');
	const [purchaseTaxable, setPurchaseTaxable] = useState('');
	const [purchaseRate, setPurchaseRate] = useState('18');
	const [itcEligible, setItcEligible] = useState(true);

	const visibleInvoices = showAllMonths
		? data
		: data.filter((inv) => inv.issue_date.startsWith(einvoiceMonth));
	const taxSeries = (series.data ?? []).filter((s) => s.document_type === 'tax_invoice');
	const defaultTaxSeries = taxSeries.find((s) => s.is_default) ?? taxSeries[0];
	const seriesHint = defaultTaxSeries
		? `Default series ${defaultTaxSeries.prefix}${defaultTaxSeries.next_number ? ` · next ${defaultTaxSeries.next_number}` : ''}`
		: 'Series auto-assigned on create';
	const creditRemaining = (inv: Invoice) =>
		Math.max(0, Number(inv.credit_remaining ?? Number(inv.total) - Number(inv.amount_credited ?? 0)));
	const applyClientTax = (id: string) => {
		const client = (clients.data ?? []).find((row) => row.id === id);
		const next = supplyDefaults(org.data?.state_code, client?.state_code);
		setPlace(next.place);
		setSameState(next.sameState);
	};

	const linePreview = useMemo(() => {
		const computed = lines.map((line) => {
			const qty = Number(line.qty) || 0;
			const rate = Number(line.rate) || 0;
			const taxable = qty * rate;
			const cgst = sameState ? taxable * 0.09 : 0;
			const sgst = sameState ? taxable * 0.09 : 0;
			const igst = sameState ? 0 : taxable * 0.18;
			return { qty, rate, taxable, cgst, sgst, igst };
		});
		const value = computed.reduce((sum, row) => sum + row.taxable, 0);
		const cgst = computed.reduce((sum, row) => sum + row.cgst, 0);
		const sgst = computed.reduce((sum, row) => sum + row.sgst, 0);
		const igst = computed.reduce((sum, row) => sum + row.igst, 0);
		return { rows: computed, value, cgst, sgst, igst, total: value + cgst + sgst + igst };
	}, [lines, sameState]);

	const dueAmount = (inv: Invoice) => invoiceAmountDue(inv);
	const isCredit = (inv: Invoice) => (inv.document_type ?? 'tax_invoice') === 'credit_note';
	const isNote = (inv: Invoice) => {
		const documentType = inv.document_type ?? 'tax_invoice';
		return documentType === 'credit_note' || documentType === 'debit_note';
	};

	const updateLine = (index: number, patch: Partial<InvoiceDraftLine>) => {
		setLines((prev) => prev.map((line, i) => (i === index ? { ...line, ...patch } : line)));
	};

	const openBooksTrail = async (title: string, load: () => Promise<ActivityEvent[]>) => {
		setTrailTitle(title);
		setTrail([]);
		setTrailError('');
		setTrailLoading(true);
		try {
			setTrail(await load());
		} catch (err) {
			setTrailError(apiErrorMessage(err, 'Could not load this history'));
		} finally {
			setTrailLoading(false);
		}
	};

	const previewSeries = async (id: string) => {
		try {
			const next = await v2.nextInvoiceNumber(id || undefined);
			setNextHint(next.number);
			if (!id) setSeriesId(next.series_id);
		} catch {
			setNextHint('');
		}
	};

	const openCreate = async () => {
		const initialSeries = defaultTaxSeries?.id ?? '';
		setClientId(clients.data?.[0]?.id ?? '');
		setSeriesId(initialSeries);
		setIssueDate(today());
		setDueDate(shiftIndiaDate(today(), 15));
		setNotes('');
		setLines([blankInvoiceLine()]);
		applyClientTax(clients.data?.[0]?.id ?? '');
		setNumber('');
		setNextHint('');
		setInvoiceNotice('');
		setOpen(true);
		await previewSeries(initialSeries);
	};

	return (
		<>
			<ModulePage
				eyebrow="Money"
				title="GST Invoices"
				description="HSN/SAC lines with CGST/SGST/IGST breakup, credit notes, vendor bills for input tax credit, monthly GSTR-1 JSON for upload on gst.gov.in, a GSTR-3B summary, and print/PDF."
				actionLabel="Create invoice"
				onAction={() => void openCreate()}
				toolbar={
					<>
						<Link className="link-action text-sm" to="/app/estimates">
							Estimates →
						</Link>
						<Button
							variant="ghost"
							onClick={() => void downloadAuthenticatedCsv('/exports/invoices.csv', 'invoices.csv')}
						>
							Export CSV
						</Button>
						<Button
							variant="ghost"
							onClick={() =>
								void downloadAuthenticatedCsv('/exports/invoice-lines.csv', 'invoice-lines.csv')
							}
						>
							Export lines
						</Button>
						<Button
							variant="ghost"
							onClick={() =>
								void downloadAuthenticatedCsv(
									`/exports/purchases.csv?month=${encodeURIComponent(einvoiceMonth)}`,
									`purchases-${einvoiceMonth}.csv`,
								)
							}
						>
							Export purchases
						</Button>
						<Button
							variant="ghost"
							onClick={() => void downloadAuthenticatedCsv('/exports/audit-trail.csv', 'audit-trail.csv')}
						>
							Export audit trail
						</Button>
						<Input
							type="month"
							aria-label="CA pack month"
							value={einvoiceMonth}
							onChange={(e) => {
								setEinvoiceMonth(e.target.value);
								setInvoiceNotice('');
							}}
							className="w-40"
						/>
						<label className="flex items-center gap-2 text-sm">
							<input
								type="checkbox"
								checked={showAllMonths}
								onChange={(e) => setShowAllMonths(e.target.checked)}
							/>
							Show all months
						</label>
						<Button
							variant="ghost"
							onClick={() => {
								setInvoiceNotice('');
								void v2
									.einvoicePack(einvoiceMonth)
									.then((pack) => {
										downloadJsonFile(`einvoice-pack-${pack.month}.json`, pack);
										setInvoiceNotice(
											pack.count
												? `${pack.ready} of ${pack.count} documents are ready for the CA. NIC filing stays with the CA or GSP.`
												: 'No invoices or credit notes in that month.',
										);
									})
									.catch((err: unknown) =>
										setInvoiceNotice(apiErrorMessage(err, 'Could not download the e-invoice pack')),
									);
							}}
						>
							E-invoice pack
						</Button>
						<Button
							variant="ghost"
							onClick={() => {
								setInvoiceNotice('');
								void v2
									.gstrPack(einvoiceMonth)
									.then((pack) => {
										downloadJsonFile(`gstr-pack-${pack.month}.json`, pack);
										setInvoiceNotice(
											pack.counts.documents || pack.purchases.length
												? `${pack.counts.documents} documents · ${pack.purchases.length} purchase bill${pack.purchases.length === 1 ? '' : 's'} · cash payable IGST ₹${pack.gstr3b.cash_payable?.igst ?? '0.00'}. Filing stays with the CA.`
												: 'No invoices, credit notes, or purchase bills in that month.',
										);
									})
									.catch((err: unknown) =>
										setInvoiceNotice(apiErrorMessage(err, 'Could not download the GSTR pack')),
									);
							}}
						>
							GSTR pack
						</Button>
						<Button
							variant="ghost"
							onClick={() => {
								setInvoiceNotice('');
								void v2
									.gstr1Json(einvoiceMonth)
									.then((result) => {
										downloadJsonFile(result.filename, result.document);
										const hasRows = Boolean(
											result.document.b2b?.length || result.document.b2cl?.length || result.document.b2cs?.length,
										);
										if (!hasRows) {
											setInvoiceNotice('No invoices or credit notes in that month.');
											return;
										}
										setInvoiceNotice(
											result.warnings.length
												? `Downloaded ${result.filename}. ${result.warnings.length} warning${result.warnings.length === 1 ? '' : 's'}: ${result.warnings[0]}`
												: `Downloaded ${result.filename}. Upload it on gst.gov.in under Prepare Offline. Filing stays with the company.`,
										);
									})
									.catch((err: unknown) =>
										setInvoiceNotice(apiErrorMessage(err, 'Could not download the GSTR-1 JSON')),
									);
							}}
						>
							GSTR-1 JSON
						</Button>
						<Button
							variant="ghost"
							onClick={() => {
								setInvoiceNotice('');
								void v2
									.gstr3bOutward(einvoiceMonth)
									.then((summary) => {
										downloadJsonFile(`gstr3b-outward-${summary.month}.json`, summary);
										const empty =
											summary.table_3_1_a.taxable_value === '0.00' &&
											summary.table_3_1_a.igst === '0.00' &&
											summary.table_3_1_a.cgst === '0.00' &&
											summary.table_3_1_a.sgst === '0.00' &&
											summary.table_3_2.length === 0 &&
											summary.table_4_a.igst === '0.00' &&
											summary.table_4_a.cgst === '0.00' &&
											summary.table_4_a.sgst === '0.00';
										setInvoiceNotice(
											empty
												? 'No invoices, credit notes, or purchase bills in that month.'
												: `GSTR-3B cash payable IGST ₹${summary.cash_payable.igst} · CGST ₹${summary.cash_payable.cgst} · SGST ₹${summary.cash_payable.sgst}. Credit carried IGST ₹${summary.credit_carried.igst} · CGST ₹${summary.credit_carried.cgst} · SGST ₹${summary.credit_carried.sgst}.`,
										);
									})
									.catch((err: unknown) =>
										setInvoiceNotice(apiErrorMessage(err, 'Could not download the GSTR-3B outward summary')),
									);
							}}
						>
							GSTR-3B summary
						</Button>
						<Button
							variant="ghost"
							onClick={() => {
								setVendorName('');
								setVendorGstin('');
								setVendorState(org.data?.state_code || '29');
								setBillNumber('');
								setBillDate(indiaDateKey(new Date()));
								setPurchaseTaxable('');
								setPurchaseRate('18');
								setItcEligible(true);
								setEditingPurchase(null);
								setPurchaseOpen(true);
							}}
						>
							Add purchase bill
						</Button>
						<Button
							variant="ghost"
							onClick={() => {
								setInvoiceNotice('');
								void runRecurring
									.mutateAsync()
									.then((result) =>
										setInvoiceNotice(
											result.created
												? `Issued ${result.numbers.join(', ')}`
												: 'No recurring invoices are due.',
										),
									)
									.catch((err: unknown) =>
										setInvoiceNotice(apiErrorMessage(err, 'Could not issue recurring invoices')),
									);
							}}
						>
							Issue due recurring
						</Button>
						<p className="text-xs text-muted">{seriesHint}</p>
					</>
				}
				isEmpty={!isLoading && !data.length && !(purchases.data ?? []).length}
				emptyTitle="No invoices yet"
				emptyBody="Create a GST tax invoice — leave number blank to auto-assign from series."
			>
				{(recurring.data ?? []).length ? (
					<div className="data-panel mb-4 px-4 py-3">
						<p className="text-sm font-semibold">Recurring schedules</p>
						<ul className="mt-2 space-y-1 text-sm">
							{(recurring.data ?? []).map((row) => (
								<li key={row.id} className="flex flex-wrap items-center justify-between gap-2">
									<span>
										{row.client_name} · {row.cadence} · next {row.next_issue_date}
										{row.active ? '' : ' · paused'}
									</span>
									<button
										type="button"
										className="link-action"
										onClick={() => {
											setInvoiceNotice('');
											void toggleRecurring
												.mutateAsync({ id: row.id, active: !row.active })
												.catch((err: unknown) =>
													setInvoiceNotice(apiErrorMessage(err, 'Could not update this schedule')),
												);
										}}
									>
										{row.active ? 'Pause' : 'Resume'}
									</button>
								</li>
							))}
						</ul>
					</div>
				) : null}
				{invoiceNotice ? <p className="mb-3 text-sm text-teal-deep">{invoiceNotice}</p> : null}
				<p className="mb-2 text-xs text-muted md:hidden">Swipe the table sideways to see status and actions.</p>
				<div className="data-panel">
					<table className="data-table">
						<thead>
							<tr>
								<th className="px-4 py-3">Number</th>
								<th className="px-4 py-3">Type</th>
								<th className="px-4 py-3">Client</th>
								<th className="px-4 py-3">Total</th>
								<th className="px-4 py-3">Status</th>
								<th className="px-4 py-3">Date</th>
								<th className="px-4 py-3" />
							</tr>
						</thead>
						<tbody>
							{visibleInvoices.length ? null : (
								<tr className="border-t border-line">
									<td className="px-4 py-3 text-sm text-muted" colSpan={7}>
										No invoices or credit notes in {einvoiceMonth}.
									</td>
								</tr>
							)}
							{visibleInvoices.map((inv) => (
								<tr key={inv.id} className="border-t border-line">
									<td className="whitespace-nowrap px-4 py-3 font-medium">{inv.number}</td>
									<td className="px-4 py-3 text-xs uppercase tracking-wide text-muted">
										{isCredit(inv) ? 'Credit' : (inv.document_type ?? 'tax_invoice') === 'debit_note' ? 'Debit' : 'Tax'}
									</td>
									<td className="whitespace-nowrap px-4 py-3">{inv.client_name}</td>
									<td className="whitespace-nowrap px-4 py-3">₹{Number(inv.total).toLocaleString('en-IN')}</td>
									<td className="px-4 py-3">
										<span
											className="status-chip"
											data-tone={
												invoiceDisplayStatus(inv) === 'paid'
													? 'ok'
													: invoiceDisplayStatus(inv) === 'credited'
														? 'warn'
														: 'bad'
											}
										>
											{invoiceDisplayStatus(inv)}
										</span>
									</td>
									<td className="whitespace-nowrap px-4 py-3">{inv.issue_date}</td>
									<td className="px-4 py-3">
										<div className="flex flex-wrap gap-2">
											<button
												type="button"
												className="link-action"
												disabled={detailBusy}
												onClick={async () => {
													setDetailBusy(true);
													setEinvoice(null);
													setIrnDraft('');
													setAckDraft('');
													try {
														setDetail(await v2.invoice(inv.id));
													} finally {
														setDetailBusy(false);
													}
												}}
											>
												View
											</button>
											<button
												type="button"
												className="link-action"
												onClick={() =>
													void openBooksTrail(`Invoice ${inv.number} history`, () => v2.invoiceActivity(inv.id))
												}
											>
												History
											</button>
											<button
												type="button"
												className="link-action"
												onClick={() => void openAuthenticatedDocument(`/invoices/${inv.id}/pdf`)}
											>
												PDF
											</button>
											{!isNote(inv) ? (
												<button
													type="button"
													className="link-action"
													disabled={repeat.isPending}
													onClick={() => {
														setInvoiceNotice('');
														void repeat
															.mutateAsync(inv.id)
															.then(() => setInvoiceNotice(`${inv.number} now repeats monthly.`))
															.catch((err: unknown) => {
																const body =
																	err && typeof err === 'object' && 'body' in err
																		? (err as { body?: unknown }).body
																		: null;
																const detail =
																	body && typeof body === 'object'
																		? String(
																				(body as { detail?: unknown; error?: unknown }).detail ??
																					(body as { error?: unknown }).error ??
																					'',
																			)
																		: '';
																setInvoiceNotice(detail || (err instanceof Error ? err.message : 'Could not start the repeat'));
															});
													}}
												>
													Repeat monthly
												</button>
											) : null}
											{!isNote(inv) && dueAmount(inv) > 0 ? (
												<>
													<button
														type="button"
														className="link-action"
														onClick={() => {
															const amount = dueAmount(inv);
															if (amount <= 0) {
																setInvoiceNotice(`${inv.number} has nothing left to collect.`);
																return;
															}
															const ok = window.confirm(
																`Record ₹${amount.toLocaleString('en-IN')} as paid by UPI for ${inv.number}?`,
															);
															if (!ok) return;
															setInvoiceNotice('');
															void pay
																.mutateAsync({
																	id: inv.id,
																	amount,
																	paid_on: today(),
																	method: 'upi',
																})
																.then(() => setInvoiceNotice(`${inv.number} marked paid.`))
																.catch((err: unknown) =>
																	setInvoiceNotice(err instanceof Error ? err.message : 'Could not record the payment'),
																);
														}}
													>
														Mark paid
													</button>
													<button
														type="button"
														className="link-action"
														onClick={async () => {
															setInvoiceDraft(null);
															setInvoiceNotice('');
															try {
																setPayLink(await v2.paymentLink(inv.id));
															} catch (err) {
																setInvoiceNotice(apiErrorMessage(err, 'Could not create a pay link'));
															}
														}}
													>
														Pay link
													</button>
													<button
														type="button"
														className="link-action"
														onClick={async () => {
															setPayLink(null);
															setInvoiceNotice('');
															try {
																const detailRow = await v2.invoice(inv.id);
																setInvoiceDraftPhone(
																	(clients.data ?? []).find((client) => client.id === detailRow.client_id)
																		?.phone ?? null,
																);
																setInvoiceDraft(
																	await v2.aiFollowUp({ entity: 'invoice', entity_id: inv.id }),
																);
															} catch (err) {
																setInvoiceNotice(apiErrorMessage(err, 'Could not draft the WhatsApp reminder'));
															}
														}}
													>
														WhatsApp
													</button>
												</>
											) : null}
											<button
												type="button"
												className="link-action"
												onClick={async () => {
													const exported = await v2.einvoice(inv.id);
													setEinvoice(exported);
													downloadJsonFile(`einvoice-${inv.number}.json`, exported.payload);
												}}
											>
												E-invoice
											</button>
											{!isNote(inv) && creditRemaining(inv) > 0 ? (
												<button
													type="button"
													className="link-action"
													onClick={() => {
														setCreditFor(inv);
														setCreditAmount(String(creditRemaining(inv)));
														setCreditReason(`Credit against ${inv.number}`);
													}}
												>
													Credit note
												</button>
											) : null}
											{!isNote(inv) ? (
												<button
													type="button"
													className="link-action"
													onClick={() => {
														setDebitFor(inv);
														setDebitAmount('');
														setDebitReason(`Debit against ${inv.number}`);
													}}
												>
													Debit note
												</button>
											) : null}
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<div className="data-panel mt-4">
					<div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
						<p className="text-sm font-semibold">Purchase bills for {einvoiceMonth}</p>
						<p className="text-xs text-muted">Eligible bills feed input tax credit in the GSTR-3B summary.</p>
					</div>
					{purchases.isLoading ? (
						<p className="px-4 pb-4 text-sm text-muted">Loading purchase bills…</p>
					) : (purchases.data ?? []).length ? (
						<table className="data-table">
							<thead>
								<tr>
									<th className="px-4 py-3">Bill</th>
									<th className="px-4 py-3">Vendor</th>
									<th className="px-4 py-3">Taxable</th>
									<th className="px-4 py-3">Tax</th>
									<th className="px-4 py-3">ITC</th>
									<th className="px-4 py-3">Date</th>
									<th className="px-4 py-3" />
								</tr>
							</thead>
							<tbody>
								{(purchases.data ?? []).map((bill) => (
									<tr key={bill.id} className="border-t border-line">
										<td className="whitespace-nowrap px-4 py-3 font-medium">{bill.bill_number}</td>
										<td className="px-4 py-3">
											{bill.vendor_name}
											{bill.vendor_gstin ? (
												<span className="ml-2 text-xs text-muted">{bill.vendor_gstin}</span>
											) : null}
										</td>
										<td className="whitespace-nowrap px-4 py-3">
											₹{Number(bill.taxable_value).toLocaleString('en-IN')}
										</td>
										<td className="whitespace-nowrap px-4 py-3">
											₹
											{(
												Number(bill.cgst_amount) +
												Number(bill.sgst_amount) +
												Number(bill.igst_amount)
											).toLocaleString('en-IN')}
										</td>
										<td className="px-4 py-3">{bill.itc_eligible ? 'Eligible' : 'Blocked'}</td>
										<td className="whitespace-nowrap px-4 py-3">{bill.bill_date}</td>
										<td className="px-4 py-3">
											<div className="flex flex-wrap gap-2">
											<button
												type="button"
												className="link-action"
												onClick={() => {
													setEditingPurchase(bill);
													setVendorName(bill.vendor_name);
													setVendorGstin(bill.vendor_gstin ?? '');
													setVendorState(bill.vendor_state);
													setBillNumber(bill.bill_number);
													setBillDate(bill.bill_date);
													setPurchaseTaxable(String(bill.taxable_value));
													setPurchaseRate(String(Number(bill.gst_rate)));
													setItcEligible(bill.itc_eligible);
													setPurchaseOpen(true);
												}}
											>
												Edit
											</button>
											<button
												type="button"
												className="link-action"
												onClick={() =>
													void openBooksTrail(`Bill ${bill.bill_number} history`, () => v2.purchaseActivity(bill.id))
												}
											>
												History
											</button>
											<button
												type="button"
												className="link-action"
												onClick={() => {
													setInvoiceNotice('');
													void removePurchase
														.mutateAsync(bill.id)
														.then(() => setInvoiceNotice(`Removed ${bill.bill_number}`))
														.catch((err: unknown) =>
															setInvoiceNotice(apiErrorMessage(err, 'Could not remove this purchase bill')),
														);
												}}
											>
												Remove
											</button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					) : (
						<p className="px-4 pb-4 text-sm text-muted">No purchase bills in this month.</p>
					)}
				</div>
			</ModulePage>
			{purchaseOpen ? (
				<Modal
					title={editingPurchase ? 'Edit purchase bill' : 'Add purchase bill'}
					onClose={() => {
						setPurchaseOpen(false);
						setEditingPurchase(null);
					}}
					busy={createPurchase.isPending || updatePurchase.isPending}
					onSubmit={async () => {
						setInvoiceNotice('');
						const payload = {
							vendor_name: vendorName.trim(),
							vendor_gstin: vendorGstin.trim() || undefined,
							vendor_state: vendorState.trim(),
							bill_number: billNumber.trim(),
							bill_date: billDate,
							taxable_value: Number(purchaseTaxable),
							gst_rate: Number(purchaseRate),
							itc_eligible: itcEligible,
						};
						try {
							if (editingPurchase) {
								await updatePurchase.mutateAsync({ id: editingPurchase.id, ...payload });
								setInvoiceNotice(`Updated ${billNumber.trim()}`);
							} else {
								await createPurchase.mutateAsync(payload);
								setInvoiceNotice(`Recorded ${billNumber.trim()}`);
							}
							setPurchaseOpen(false);
							setEditingPurchase(null);
						} catch (err) {
							setInvoiceNotice(
								apiErrorMessage(
									err,
									editingPurchase ? 'Could not update this purchase bill' : 'Could not record this purchase bill',
								),
							);
						}
					}}
				>
					<Field label="Vendor">
						<Input value={vendorName} onChange={(e) => setVendorName(e.target.value)} />
					</Field>
					<Field label="Vendor GSTIN">
						<Input value={vendorGstin} onChange={(e) => setVendorGstin(e.target.value)} />
					</Field>
					<Field label="Vendor state">
						<Input value={vendorState} onChange={(e) => setVendorState(e.target.value)} />
					</Field>
					<Field label="Bill number">
						<Input value={billNumber} onChange={(e) => setBillNumber(e.target.value)} />
					</Field>
					<Field label="Bill date">
						<Input type="date" value={billDate} onChange={(e) => setBillDate(e.target.value)} />
					</Field>
					<Field label="Taxable value">
						<Input value={purchaseTaxable} onChange={(e) => setPurchaseTaxable(e.target.value)} />
					</Field>
					<Field label="GST rate">
						<Select value={purchaseRate} onChange={(e) => setPurchaseRate(e.target.value)}>
							<option value="0">0%</option>
							<option value="5">5%</option>
							<option value="12">12%</option>
							<option value="18">18%</option>
							<option value="28">28%</option>
						</Select>
					</Field>
					<label className="flex items-center gap-2 text-sm">
						<input type="checkbox" checked={itcEligible} onChange={(e) => setItcEligible(e.target.checked)} />
						Eligible for input tax credit
					</label>
				</Modal>
			) : null}
			{open ? (
				<Modal
					title="Create GST invoice"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						const trimmed = number.trim();
						setInvoiceNotice('');
						try {
						await create.mutateAsync({
							client_id: clientId,
							...(seriesId ? { series_id: seriesId } : {}),
							...(trimmed ? { number: trimmed } : {}),
							issue_date: issueDate,
							due_date: dueDate || undefined,
							place_of_supply: place,
							notes: notes.trim() || undefined,
							lines: lines.map((line, index) => {
								const row = linePreview.rows[index];
								return {
									description: line.description,
									hsn_sac: line.hsn_sac || undefined,
									quantity: row.qty,
									rate: row.rate,
									taxable_value: row.taxable,
									cgst_rate: sameState ? 9 : 0,
									sgst_rate: sameState ? 9 : 0,
									igst_rate: sameState ? 0 : 18,
									cgst_amount: row.cgst,
									sgst_amount: row.sgst,
									igst_amount: row.igst,
								};
							}),
						});
						setOpen(false);
						} catch (err) {
							setInvoiceNotice(apiErrorMessage(err, 'Could not create this invoice'));
						}
					}}
				>
					{invoiceNotice ? <p className="text-sm text-red-700">{invoiceNotice}</p> : null}
					<Field label="Client">
						<Select
							value={clientId}
							onChange={(e) => {
								setClientId(e.target.value);
								applyClientTax(e.target.value);
							}}
						>
							{(clients.data ?? []).map((c) => (
								<option key={c.id} value={c.id}>
									{c.name}
								</option>
							))}
						</Select>
					</Field>
					<Field label="Series">
						<Select
							value={seriesId}
							onChange={(e) => {
								const nextId = e.target.value;
								setSeriesId(nextId);
								setNumber('');
								void previewSeries(nextId);
							}}
						>
							{taxSeries.map((row) => (
								<option key={row.id} value={row.id}>
									{row.prefix}
									{row.is_default ? ' · default' : ''}
								</option>
							))}
						</Select>
					</Field>
					<Field label="Invoice number">
						<Input
							value={number}
							onChange={(e) => setNumber(e.target.value)}
							placeholder={nextHint || 'Leave blank for auto'}
						/>
					</Field>
					<p className="text-xs text-muted">
						{nextHint
							? `Next from this series: ${nextHint}. Leave the number blank to assign it on save.`
							: seriesHint}
					</p>
					<div className="grid gap-3 sm:grid-cols-2">
						<Field label="Issue date">
							<Input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
						</Field>
						<Field label="Due date">
							<Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
						</Field>
					</div>
					<Field label="Place of supply (state)">
						<Input value={place} onChange={(e) => setPlace(e.target.value)} />
					</Field>
					<Field label="Tax type">
						<Select
							value={sameState ? 'intra' : 'inter'}
							onChange={(e) => setSameState(e.target.value === 'intra')}
						>
							<option value="intra">Intra-state (CGST + SGST)</option>
							<option value="inter">Inter-state (IGST)</option>
						</Select>
					</Field>
					<div className="space-y-3">
						<p className="text-xs font-semibold text-muted">Line items</p>
						{lines.map((line, index) => {
							const row = linePreview.rows[index];
							return (
								<div key={index} className="space-y-2 rounded-xl border border-line px-3 py-3">
									<Field label="Description">
										<Input
											value={line.description}
											onChange={(e) => updateLine(index, { description: e.target.value })}
										/>
									</Field>
									<div className="grid gap-2 sm:grid-cols-4">
										<Field label="HSN/SAC">
											<Input
												value={line.hsn_sac}
												onChange={(e) => updateLine(index, { hsn_sac: e.target.value })}
											/>
										</Field>
										<Field label="Qty">
											<Input
												type="number"
												min="0"
												step="0.01"
												value={line.qty}
												onChange={(e) => updateLine(index, { qty: e.target.value })}
											/>
										</Field>
										<Field label="Rate (₹)">
											<Input
												type="number"
												min="0"
												step="0.01"
												value={line.rate}
												onChange={(e) => updateLine(index, { rate: e.target.value })}
											/>
										</Field>
										<Field label="Taxable">
											<Input readOnly value={row.taxable.toFixed(2)} />
										</Field>
									</div>
									<div className="flex justify-end">
										<button
											type="button"
											className="link-danger text-xs"
											disabled={lines.length <= 1}
											onClick={() => setLines((prev) => prev.filter((_, i) => i !== index))}
										>
											Remove line
										</button>
									</div>
								</div>
							);
						})}
						<Button variant="ghost" onClick={() => setLines((prev) => [...prev, blankInvoiceLine()])}>
							Add line
						</Button>
					</div>
					<Field label="Notes">
						<Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Payment terms, remarks…" />
					</Field>
					<p className="rounded-xl bg-mist px-3 py-2 text-xs text-muted">
						Taxable ₹{linePreview.value.toFixed(2)} · CGST ₹{linePreview.cgst.toFixed(2)} · SGST ₹
						{linePreview.sgst.toFixed(2)} · IGST ₹{linePreview.igst.toFixed(2)} · Grand total ₹
						{linePreview.total.toFixed(2)}
					</p>
				</Modal>
			) : null}
			{creditFor ? (
				<Modal
					title={`Credit note — ${creditFor.number}`}
					onClose={() => setCreditFor(null)}
					busy={credit.isPending}
					submitLabel="Issue credit note"
					onSubmit={async () => {
						setInvoiceNotice('');
						try {
							await credit.mutateAsync({
								id: creditFor.id,
								amount: Number(creditAmount),
								reason: creditReason || undefined,
								issue_date: today(),
							});
							setCreditFor(null);
						} catch (err) {
							setInvoiceNotice(apiErrorMessage(err, 'Could not issue this credit note'));
						}
					}}
				>
					{invoiceNotice ? <p className="text-sm text-red-700">{invoiceNotice}</p> : null}
					<p className="text-xs text-muted">
						Amount is the tax-inclusive total. The credit note copies the original CGST, SGST, or IGST
						split. Remaining to credit: ₹{creditRemaining(creditFor).toLocaleString('en-IN')}.
					</p>
					<Field label="Amount (₹)">
						<Input
							type="number"
							max={creditRemaining(creditFor)}
							value={creditAmount}
							onChange={(e) => setCreditAmount(e.target.value)}
						/>
					</Field>
					<Field label="Reason">
						<Textarea value={creditReason} onChange={(e) => setCreditReason(e.target.value)} />
					</Field>
				</Modal>
			) : null}
			{debitFor ? (
				<Modal
					title={`Debit note — ${debitFor.number}`}
					onClose={() => setDebitFor(null)}
					busy={debit.isPending}
					submitLabel="Issue debit note"
					onSubmit={async () => {
						setInvoiceNotice('');
						try {
							await debit.mutateAsync({
								id: debitFor.id,
								amount: Number(debitAmount),
								reason: debitReason || undefined,
								issue_date: today(),
							});
							setDebitFor(null);
						} catch (err) {
							setInvoiceNotice(apiErrorMessage(err, 'Could not issue this debit note'));
						}
					}}
				>
					{invoiceNotice ? <p className="text-sm text-red-700">{invoiceNotice}</p> : null}
					<p className="text-xs text-muted">
						Use a debit note when the tax invoice understated the value or tax. The amount is the extra
						tax-inclusive total, and it is added to what is still due on {debitFor.number}.
					</p>
					<Field label="Amount (₹)">
						<Input
							type="number"
							value={debitAmount}
							onChange={(e) => setDebitAmount(e.target.value)}
						/>
					</Field>
					<Field label="Reason">
						<Textarea value={debitReason} onChange={(e) => setDebitReason(e.target.value)} />
					</Field>
				</Modal>
			) : null}
			{payLink ? (
				<Modal
					title={
						payLink.provider && payLink.provider !== 'upi'
							? `Collect via your ${payLink.provider}`
							: 'Collect via your UPI'
					}
					onClose={() => setPayLink(null)}
					submitLabel="Close"
					onSubmit={() => setPayLink(null)}
				>
					<p className="text-sm text-muted">{payLink.message}</p>
					<p className="mt-2 rounded-xl border border-line bg-canvas px-3 py-2 text-xs leading-relaxed text-muted">
						Client payments settle to{' '}
						<span className="font-semibold text-ink">your merchant or UPI</span> from Settings → Payments.
						EUP subscription billing uses a separate Undash Razorpay account — never mixed.
					</p>
					<p className="font-display mt-4 text-2xl font-bold">
						₹{Number(payLink.amount).toLocaleString('en-IN')}
					</p>
					<p className="text-xs text-muted">
						{(payLink.provider || 'upi').toUpperCase()} · mark paid after the transfer clears
					</p>
					<div className="mt-3 flex flex-wrap gap-3 text-sm">
						{payLink.checkout_url && payLink.provider === 'payu' && payLink.form_params ? (
							<button
								type="button"
								className="font-semibold text-teal-deep underline"
								onClick={() => openPayuHostedForm(payLink.checkout_url!, payLink.form_params!)}
							>
								Open PayU checkout
							</button>
						) : null}
						{payLink.checkout_url && !(payLink.provider === 'payu' && payLink.form_params) ? (
							<a
								href={payLink.checkout_url}
								target="_blank"
								rel="noreferrer"
								className="font-semibold text-teal-deep underline"
							>
								Open {payLink.provider || 'checkout'}
							</a>
						) : null}
						{payLink.razorpay_url && !payLink.checkout_url ? (
							<a
								href={payLink.razorpay_url}
								target="_blank"
								rel="noreferrer"
								className="font-semibold text-teal-deep underline"
							>
								Open Razorpay
							</a>
						) : null}
						{payLink.upi_intent ? (
							<a href={payLink.upi_intent} className="font-semibold text-teal-deep underline">
								Open UPI
							</a>
						) : null}
						{payLink.whatsapp_nudge ? (
							<a
								href={payLink.whatsapp_nudge}
								target="_blank"
								rel="noreferrer"
								className="font-semibold text-teal-deep underline"
							>
								WhatsApp nudge
							</a>
						) : null}
					</div>
				</Modal>
			) : null}
			{invoiceDraft ? (
				<Modal
					title="WhatsApp draft"
					onClose={() => setInvoiceDraft(null)}
					submitLabel="Close"
					onSubmit={() => setInvoiceDraft(null)}
				>
					<p className="text-sm font-semibold text-teal-deep">{invoiceDraft.summary}</p>
					<p className="whitespace-pre-wrap text-sm">{invoiceDraft.message}</p>
					<WhatsAppSendButton phone={invoiceDraftPhone} message={invoiceDraft.message} />
					{followUpActions(invoiceDraft, invoiceDraftPhone).map((a) => (
							<a
								key={a.title}
								href={a.href}
								target="_blank"
								rel="noreferrer"
								className="mr-3 text-xs font-semibold text-teal-deep underline"
							>
								{a.title}
							</a>
						))}
				</Modal>
			) : null}
			{detail ? (
				<Modal
					title={`Invoice ${detail.number}`}
					onClose={() => setDetail(null)}
					submitLabel="Close"
					onSubmit={() => setDetail(null)}
					size="lg"
				>
					<div className="space-y-3 text-sm">
						<div className="flex flex-wrap items-center gap-2">
							<span
								className="status-chip"
								data-tone={
									invoiceDisplayStatus(detail) === 'paid'
										? 'ok'
										: invoiceDisplayStatus(detail) === 'credited'
											? 'warn'
											: 'bad'
								}
							>
								{invoiceDisplayStatus(detail)}
							</span>
							<span className="text-muted">
								{(detail.document_type ?? 'tax_invoice') === 'credit_note'
									? 'Credit note'
									: (detail.document_type ?? 'tax_invoice') === 'debit_note'
										? 'Debit note'
										: 'Tax invoice'}{' '}
								·{' '}
								{detail.issue_date}
								{detail.credit_of_invoice_number ? ` · Against ${detail.credit_of_invoice_number}` : ''}
							</span>
						</div>
						{detail.due_date || detail.place_of_supply ? (
							<p className="text-xs text-muted">
								{detail.due_date ? `Due ${detail.due_date}` : ''}
								{detail.due_date && detail.place_of_supply ? ' · ' : ''}
								{detail.place_of_supply ? `Place of supply ${detail.place_of_supply}` : ''}
							</p>
						) : null}
						<p>
							<span className="text-muted">Client</span>
							<br />
							<span className="font-medium">{detail.client_name}</span>
							{detail.client_gstin ? (
								<span className="ml-2 text-xs text-muted">{detail.client_gstin}</span>
							) : null}
						</p>
						<div className="data-panel overflow-x-auto">
							<table className="data-table">
								<thead>
									<tr>
										<th className="px-3 py-2">Description</th>
										<th className="px-3 py-2">HSN/SAC</th>
										<th className="px-3 py-2">Qty</th>
										<th className="px-3 py-2">Rate</th>
										<th className="px-3 py-2">Taxable</th>
										<th className="px-3 py-2">CGST</th>
										<th className="px-3 py-2">SGST</th>
										<th className="px-3 py-2">IGST</th>
									</tr>
								</thead>
								<tbody>
									{detail.lines.map((line) => (
										<tr key={line.id} className="border-t border-line">
											<td className="px-3 py-2">{line.description}</td>
											<td className="px-3 py-2">{line.hsn_sac ?? '—'}</td>
											<td className="px-3 py-2">{line.quantity}</td>
											<td className="px-3 py-2">₹{Number(line.rate).toLocaleString('en-IN')}</td>
											<td className="px-3 py-2">
												₹{Number(line.taxable_value).toLocaleString('en-IN')}
											</td>
											<td className="px-3 py-2">₹{Number(line.cgst_amount ?? 0).toLocaleString('en-IN')}</td>
											<td className="px-3 py-2">₹{Number(line.sgst_amount ?? 0).toLocaleString('en-IN')}</td>
											<td className="px-3 py-2">₹{Number(line.igst_amount ?? 0).toLocaleString('en-IN')}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<div className="rounded-xl bg-mist px-3 py-2 text-xs text-muted">
							Taxable ₹{Number(detail.taxable_value).toLocaleString('en-IN')} · CGST ₹
							{Number(detail.cgst_amount).toLocaleString('en-IN')} · SGST ₹
							{Number(detail.sgst_amount).toLocaleString('en-IN')} · IGST ₹
							{Number(detail.igst_amount).toLocaleString('en-IN')}
						</div>
						<p className="font-display text-xl font-bold">
							Total ₹{Number(detail.total).toLocaleString('en-IN')}
							{detail.amount_paid != null ? (
								<span className="ml-2 text-sm font-normal text-muted">
									· Paid ₹{Number(detail.amount_paid).toLocaleString('en-IN')}
								</span>
							) : null}
						</p>
						{(detail.document_type ?? 'tax_invoice') === 'tax_invoice' ? (
							<p className="text-xs text-muted">
								Debited ₹{Number(detail.amount_debited ?? 0).toLocaleString('en-IN')} · Credited ₹
								{Number(detail.amount_credited ?? 0).toLocaleString('en-IN')} · still due ₹
								{invoiceAmountDue(detail).toLocaleString('en-IN')} · left to credit ₹
								{Number(detail.credit_remaining ?? detail.total).toLocaleString('en-IN')}
							</p>
						) : null}
						{detail.credits?.length ? (
							<ul className="space-y-1 text-xs text-muted">
								{detail.credits.map((row) => (
									<li key={row.id}>
										{row.number} · ₹{Number(row.total).toLocaleString('en-IN')} · {row.issue_date}
									</li>
								))}
							</ul>
						) : null}
						{detail.debits?.length ? (
							<ul className="space-y-1 text-xs text-muted">
								{detail.debits.map((row) => (
									<li key={row.id}>
										{row.number} · ₹{Number(row.total).toLocaleString('en-IN')} · {row.issue_date}
									</li>
								))}
							</ul>
						) : null}
						{detail.notes ? <p className="text-muted">{detail.notes}</p> : null}
						<div className="space-y-2 rounded-xl border border-line px-3 py-3">
							<p className="text-xs font-semibold text-muted">E-invoice / IRP</p>
							<p className="text-xs text-muted">
								Generate the IRN on NIC when the company API user is saved in Settings, Connect. You can
								still download the JSON or record an IRN returned by the CA.
							</p>
							{detail.irn ? (
								<p className="break-all text-xs">
									IRN {detail.irn}
									{detail.irn_ack_no ? ` · Ack ${detail.irn_ack_no}` : ''}
									{detail.irn_status === 'cancelled' ? ' · Cancelled' : ''}
								</p>
							) : (
								<p className="text-xs text-muted">IRN not recorded yet.</p>
							)}
							{einvoice?.warnings.length ? (
								<ul className="list-disc pl-4 text-xs text-muted">
									{einvoice.warnings.map((warning) => (
										<li key={warning}>{warning}</li>
									))}
								</ul>
							) : null}
							<div className="flex flex-wrap gap-2">
								<Button
									variant="ghost"
									onClick={async () => {
										const exported = await v2.einvoice(detail.id);
										setEinvoice(exported);
										downloadJsonFile(`einvoice-${detail.number}.json`, exported.payload);
									}}
								>
									Download e-invoice JSON
								</Button>
								{!detail.irn ? (
									<Button
										variant="dark"
										disabled={irnBusy}
										onClick={async () => {
											setIrnError('');
											setIrnBusy(true);
											try {
												setDetail(await v2.generateIrn(detail.id));
											} catch (err) {
												setIrnError(apiErrorMessage(err, 'Could not generate the IRN'));
											} finally {
												setIrnBusy(false);
											}
										}}
									>
										{irnBusy ? 'Generating…' : 'Generate IRN'}
									</Button>
								) : null}
								{detail.irn && detail.irn_status === 'registered' ? (
									<>
										<Select value={cancelReason} onChange={(e) => setCancelReason(e.target.value)}>
											<option value="1">Duplicate</option>
											<option value="2">Data entry mistake</option>
											<option value="3">Order cancelled</option>
											<option value="4">Others</option>
										</Select>
										<Input
											value={cancelRemark}
											onChange={(e) => setCancelRemark(e.target.value)}
											placeholder="Cancel remark"
										/>
										<Button
											variant="ghost"
											disabled={irnBusy}
											onClick={async () => {
												setIrnError('');
												setIrnBusy(true);
												try {
													setDetail(
														await v2.cancelIrn(detail.id, {
															reason: cancelReason,
															remark: cancelRemark.trim() || undefined,
														}),
													);
												} catch (err) {
													setIrnError(apiErrorMessage(err, 'Could not cancel the IRN'));
												} finally {
													setIrnBusy(false);
												}
											}}
										>
											{irnBusy ? 'Cancelling…' : 'Cancel IRN'}
										</Button>
									</>
								) : null}
							</div>
							<Field label="IRN">
								<Input value={irnDraft} onChange={(e) => setIrnDraft(e.target.value)} placeholder="64-character IRN" />
							</Field>
							<Field label="Ack number">
								<Input value={ackDraft} onChange={(e) => setAckDraft(e.target.value)} />
							</Field>
							<Button
								variant="dark"
								disabled={recordIrn.isPending || irnDraft.trim().length !== 64}
								onClick={async () => {
									setIrnError('');
									try {
										await recordIrn.mutateAsync({
											id: detail.id,
											irn: irnDraft.trim(),
											ack_no: ackDraft.trim() || undefined,
										});
										setDetail(await v2.invoice(detail.id));
										setIrnDraft('');
										setAckDraft('');
									} catch (err) {
										setIrnError(apiErrorMessage(err, 'Could not save this IRN'));
									}
								}}
							>
								Save IRN
							</Button>
							{irnError ? <p className="text-sm text-red-800">{irnError}</p> : null}
						</div>
					</div>
				</Modal>
			) : null}
			{trailTitle ? (
				<Modal
					title={trailTitle}
					onClose={() => setTrailTitle('')}
					submitLabel="Close"
					onSubmit={() => setTrailTitle('')}
					busy={trailLoading}
				>
					<p className="mb-3 text-xs text-muted">
						This history is kept for the books. It cannot be turned off. Removed bills stay on the audit trail export.
					</p>
					{trailLoading ? (
						<p className="text-sm text-muted">Loading history…</p>
					) : trailError ? (
						<p className="text-sm text-red-800">{trailError}</p>
					) : trail.length ? (
						<ul className="space-y-2">
							{trail.map((event) => (
								<li key={event.id} className="rounded-xl border border-line px-3 py-2 text-sm">
									<p className="font-medium">{formatBooksActivity(event)}</p>
									<p className="text-xs text-muted">
										{event.actor_email || 'System'} ·{' '}
										{new Date(event.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
									</p>
								</li>
							))}
						</ul>
					) : (
						<p className="text-sm text-muted">No history yet. Records created before this trail was added have no earlier entries.</p>
					)}
				</Modal>
			) : null}
		</>
	);
}

function careersEmbedSnippet(orgId: string, jobId?: string, mode: 'iframe' | 'inline' = 'iframe'): string {
	const origin = window.location.origin;
	const jobAttr = jobId ? ` data-eup-job="${jobId}"` : '';
	const modeAttr = mode === 'inline' ? ' data-eup-mode="inline"' : ' data-height="720"';
	return [
		`<!-- EUP Suite careers plugin (${mode}) -->`,
		`<div data-eup-careers="${orgId}"${jobAttr}${modeAttr}></div>`,
		`<script src="${origin}/embed/careers.js" async></script>`,
	].join('\n');
}

export function AtsPage() {
	const jobs = useSafeQuery(['jobs'], v2.jobs, [] as Job[]);
	const candidates = useSafeQuery(['candidates'], v2.candidates, [] as Candidate[]);
	const organization = useSafeQuery(['organization'], v2.organization, null);
	const createJob = useApiMutation(v2.createJob, ['jobs', 'home']);
	const updateJob = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Job>) => v2.updateJob(id, body),
		['jobs', 'home'],
	);
	const deleteJob = useApiMutation(v2.deleteJob, ['jobs', 'home', 'candidates']);
	const createCandidate = useApiMutation(v2.createCandidate, ['candidates', 'home']);
	const updateCandidate = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Candidate>) => v2.updateCandidate(id, body),
		['candidates', 'home', 'users'],
	);
	const deleteCandidate = useApiMutation(v2.deleteCandidate, ['candidates', 'home']);
	const hire = useApiMutation(
		({ id, ...body }: { id: string; role?: string; email?: string; name?: string }) =>
			v2.hireCandidate(id, body),
		['candidates', 'users', 'home'],
	);
	const [jobOpen, setJobOpen] = useState(false);
	const [candOpen, setCandOpen] = useState(false);
	const [notesOpen, setNotesOpen] = useState<Candidate | null>(null);
	const [hireOpen, setHireOpen] = useState<Candidate | null>(null);
	const [hireEmail, setHireEmail] = useState('');
	const [hireRole, setHireRole] = useState('member');
	const [candDraft, setCandDraft] = useState<AiFollowUp | null>(null);
	const [candDraftPhone, setCandDraftPhone] = useState<string | null>(null);
	const [summary, setSummary] = useState<{ candidate: Candidate; result: AiSummarize } | null>(null);
	const [summaryBusy, setSummaryBusy] = useState(false);
	const [jobTitle, setJobTitle] = useState('');
	const [jobDescription, setJobDescription] = useState('');
	const [jobFilter, setJobFilter] = useState('all');
	const [stageFilter, setStageFilter] = useState('all');
	const [evalOpen, setEvalOpen] = useState<Candidate | null>(null);
	const requestedEval = useRef(new Set<string>());
	const [cand, setCand] = useState({
		name: '',
		email: '',
		phone: '',
		job_id: '',
		stage: 'applied',
		notes: '',
	});
	const [notes, setNotes] = useState('');

	const changeStage = async (c: Candidate, stage: string) => {
		if (stage === 'hired') {
			setHireOpen(c);
			setHireEmail(c.email ?? '');
			setHireRole('member');
			return;
		}
		await updateCandidate.mutateAsync({ id: c.id, stage });
	};

	const summarizeCandidate = async (c: Candidate) => {
		setSummaryBusy(true);
		try {
			if (c.has_resume) {
				await v2.evaluateCandidate(c.id);
				let latest = c;
				for (let attempt = 0; attempt < 45; attempt += 1) {
					await new Promise((resolve) => window.setTimeout(resolve, 1500));
					const rows = await v2.candidates();
					latest = rows.find((row) => row.id === c.id) ?? latest;
					if (latest.ai_eval_status && latest.ai_eval_status !== 'pending') break;
				}
				await candidates.refetch();
				setEvalOpen(latest);
				return;
			}
			const result = await v2.aiSummarize({ entity: 'candidate', entity_id: c.id });
			setSummary({ candidate: c, result });
		} finally {
			setSummaryBusy(false);
		}
	};

	const hasContent = (jobs.data?.length ?? 0) > 0 || (candidates.data?.length ?? 0) > 0;
	const jobTitleById = useMemo(() => {
		const map = new Map<string, string>();
		for (const job of jobs.data ?? []) map.set(job.id, job.title);
		return map;
	}, [jobs.data]);
	const visibleCandidates = (candidates.data ?? []).filter((candidate) => {
		if (jobFilter !== 'all' && candidate.job_id !== jobFilter) return false;
		if (stageFilter !== 'all' && candidate.stage !== stageFilter) return false;
		return true;
	});

	useEffect(() => {
		const pending = (candidates.data ?? []).filter(
			(candidate) =>
				candidate.stage === 'applied' &&
				(!candidate.ai_eval_status || candidate.ai_eval_status === 'pending'),
		);
		for (const candidate of pending) {
			if (candidate.ai_eval_status === 'pending' || requestedEval.current.has(candidate.id)) continue;
			requestedEval.current.add(candidate.id);
			void v2.evaluateCandidate(candidate.id).then(() => candidates.refetch?.());
		}
		if (!(candidates.data ?? []).some((candidate) => candidate.ai_eval_status === 'pending')) return;
		const timer = window.setInterval(() => void candidates.refetch?.(), 4000);
		return () => window.clearInterval(timer);
	}, [candidates.data]);

	return (
		<>
			<ModulePage
				eyebrow="People"
				title="ATS"
				description="Lean hiring pipeline from applied to hired — with notes."
				actionLabel="Post opening"
				onAction={() => {
					setJobTitle('');
					setJobDescription('');
					setJobOpen(true);
				}}
				toolbar={
					<Button
						variant="ghost"
						onClick={() => {
							setCand({
								name: '',
								email: '',
								phone: '',
								job_id: jobs.data?.[0]?.id ?? '',
								stage: 'applied',
								notes: '',
							});
							setCandOpen(true);
						}}
					>
						Add candidate
					</Button>
				}
				isEmpty={!jobs.isLoading && !candidates.isLoading && !hasContent}
				emptyTitle="No openings yet"
				emptyBody="Post a role and add candidates — hire converts them into team seats."
			>
				<PipelineBookingBanner target="candidate" />
				{organization.data?.id ? (
					<div className="mb-4 flex flex-wrap gap-3 text-sm">
						<a className="link-action" href={`/careers/${organization.data.id}`} target="_blank" rel="noreferrer">
							Open careers page
						</a>
						<button
							type="button"
							className="link-action"
							onClick={() =>
								void navigator.clipboard.writeText(`${window.location.origin}/careers/${organization.data?.id}`)
							}
						>
							Copy careers link
						</button>
						<button
							type="button"
							className="link-action"
							onClick={() => void navigator.clipboard.writeText(careersEmbedSnippet(organization.data!.id!))}
						>
							Copy careers embed
						</button>
					</div>
				) : null}
				<div className="space-y-6">
					{(jobs.data?.length ?? 0) > 0 ? (
						<div>
							<div className="mb-3 flex items-end justify-between gap-3">
								<div>
									<p className="font-display text-lg font-bold">Openings</p>
									<p className="text-xs text-muted">
										{(jobs.data ?? []).filter((job) => job.status === 'open').length} open ·{' '}
										{(jobs.data ?? []).filter((job) => job.is_published).length} on the careers page
									</p>
								</div>
							</div>
						<div className="grid gap-3 lg:grid-cols-2">
							{(jobs.data ?? []).map((job) => {
								const applicants = (candidates.data ?? []).filter((candidate) => candidate.job_id === job.id);
								const scored = applicants.filter((candidate) => candidate.match_score != null);
								const average =
									scored.length > 0
										? Math.round(scored.reduce((sum, candidate) => sum + (candidate.match_score ?? 0), 0) / scored.length)
										: null;
								return (
								<div key={job.id} className="data-panel p-4">
									<div className="flex items-start justify-between gap-3">
										<p className="font-display text-lg font-bold">{job.title}</p>
										<span className="status-chip" data-tone={job.status === 'open' ? 'ok' : 'neutral'}>
											{job.status}
										</span>
									</div>
									{job.description ? <p className="mt-2 line-clamp-3 text-sm text-muted">{job.description}</p> : null}
									<p className="mt-2 text-xs text-muted">
										{applicants.length} candidate{applicants.length === 1 ? '' : 's'}
										{average != null ? ` · average match ${average}` : ''}
										{' · '}
										{job.is_published ? 'Published on the careers page' : 'Not on the careers page'}
									</p>
									<div className="mt-3 flex flex-wrap gap-3">
										{job.status === 'open' ? (
											<button
												type="button"
												className="link-action"
												onClick={() =>
													void updateJob.mutateAsync({ id: job.id, is_published: !job.is_published })
												}
											>
												{job.is_published ? 'Unpublish' : 'Publish to careers'}
											</button>
										) : null}
										{job.is_published && organization.data?.id ? (
											<>
												<button
													type="button"
													className="link-action"
													onClick={() =>
														void navigator.clipboard.writeText(
															`${window.location.origin}/careers/${organization.data?.id}/${job.id}`,
														)
													}
												>
													Copy role link
												</button>
												<button
													type="button"
													className="link-action"
													onClick={() =>
														void navigator.clipboard.writeText(
															careersEmbedSnippet(organization.data!.id!, job.id),
														)
													}
												>
													Copy role embed
												</button>
												<button
													type="button"
													className="link-action"
													onClick={() =>
														void navigator.clipboard.writeText(
															careersEmbedSnippet(organization.data!.id!, job.id, 'inline'),
														)
													}
												>
													Copy inline apply
												</button>
											</>
										) : null}
										{job.status === 'open' ? (
											<button
												type="button"
												className="link-action"
												onClick={() => void updateJob.mutateAsync({ id: job.id, status: 'closed' })}
											>
												Close opening
											</button>
										) : null}
										<button
											type="button"
											className="link-danger"
											onClick={() => {
												if (window.confirm(`Delete opening “${job.title}”?`)) {
													void deleteJob.mutateAsync(job.id);
												}
											}}
										>
											Delete
										</button>
									</div>
								</div>
								);
							})}
						</div>
						</div>
					) : null}
					{(candidates.data?.length ?? 0) > 0 ? (
						<div className="data-panel overflow-hidden">
							<div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-4 py-3">
								<div>
									<p className="font-display text-lg font-bold">Candidates</p>
									<p className="text-xs text-muted">{visibleCandidates.length} shown</p>
								</div>
								<div className="flex flex-wrap gap-2">
									<Select value={jobFilter} onChange={(e) => setJobFilter(e.target.value)}>
										<option value="all">All roles</option>
										{(jobs.data ?? []).map((job) => (
											<option key={job.id} value={job.id}>
												{job.title}
											</option>
										))}
									</Select>
									<Select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
										<option value="all">All stages</option>
										{ATS_STAGES.map((stage) => (
											<option key={stage} value={stage}>
												{stage}
											</option>
										))}
									</Select>
								</div>
							</div>
							<table className="data-table">
								<thead>
									<tr>
										<th className="px-4 py-3">Candidate</th>
										<th className="px-4 py-3">Role</th>
										<th className="px-4 py-3">Match</th>
										<th className="px-4 py-3">Stage</th>
										<th className="px-4 py-3" />
									</tr>
								</thead>
								<tbody>
									{visibleCandidates.map((c) => (
										<tr key={c.id} className="border-t border-line align-top">
											<td className="px-4 py-3">
												<p className="font-medium">
													{c.name}
													{c.linked_user_id ? (
														<span className="status-chip ml-2" data-tone="ok">
															on team
														</span>
													) : null}
												</p>
												<p className="text-xs text-muted">{c.email ?? 'No email'}</p>
												{c.phone ? <p className="text-xs text-muted">{c.phone}</p> : null}
											</td>
											<td className="px-4 py-3 text-sm">{jobTitleById.get(c.job_id) ?? '—'}</td>
											<td className="px-4 py-3">
												{c.ai_eval_status === 'pending' ? (
													<span className="text-xs text-muted">Evaluating…</span>
												) : c.match_score != null ? (
													<button type="button" className="text-left" onClick={() => setEvalOpen(c)}>
														<span
															className="status-chip"
															data-tone={c.match_score >= 70 ? 'ok' : c.match_score >= 40 ? 'warn' : 'bad'}
														>
															{c.match_score}
														</span>
														<span className="mt-1 block text-xs text-muted">View summary</span>
													</button>
												) : (
													<span className="text-xs text-muted">—</span>
												)}
											</td>
											<td className="px-4 py-3">
												<Select
													value={c.stage}
													onChange={(e) => void changeStage(c, e.target.value)}
												>
													{ATS_STAGES.map((s) => (
														<option key={s} value={s}>
															{s}
														</option>
													))}
												</Select>
											</td>
											<td className="px-4 py-3">
												<div className="flex max-w-xs flex-wrap gap-x-3 gap-y-1">
													<button
														type="button"
														className="link-action"
														onClick={() => {
															setNotesOpen(c);
															setNotes(c.notes ?? '');
														}}
													>
														{c.notes ? 'Notes' : 'Add notes'}
													</button>
													{c.has_resume ? (
														<button
															type="button"
															className="link-action"
															onClick={() => void openCandidateResume(c.id)}
														>
															Open resume
														</button>
													) : null}
													{c.has_resume ? (
														<button
															type="button"
															className="link-action"
															disabled={summaryBusy || c.ai_eval_status === 'pending'}
															onClick={() => void summarizeCandidate(c)}
														>
															{c.ai_summary ? 'Re-run AI summary' : 'Run AI summary'}
														</button>
													) : null}
													{c.portfolio_url ? (
														<a
															className="link-action"
															href={c.portfolio_url}
															target="_blank"
															rel="noreferrer"
														>
															Portfolio
														</a>
													) : null}
													{c.has_resume ? null : (
														<button
															type="button"
															className="link-action"
															disabled={summaryBusy}
															onClick={() => void summarizeCandidate(c)}
														>
															AI summarize
														</button>
													)}
													{!c.linked_user_id && c.stage !== 'rejected' ? (
														<button
															type="button"
															className="link-action"
															onClick={() => {
																setHireOpen(c);
																setHireEmail(c.email ?? '');
																setHireRole('member');
															}}
														>
															Hire to team
														</button>
													) : null}
													<button
														type="button"
														className="link-action"
														onClick={async () => {
															setCandDraftPhone(c.phone ?? null);
															setCandDraft(
																await v2.aiFollowUp({ entity: 'candidate', entity_id: c.id }),
															);
														}}
													>
														WhatsApp
													</button>
													<button
														type="button"
														className="link-danger"
														onClick={() => {
															if (window.confirm(`Delete candidate “${c.name}”?`)) {
																void deleteCandidate.mutateAsync(c.id);
															}
														}}
													>
														Delete
													</button>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : null}
				</div>
			</ModulePage>
			{evalOpen ? (
				<Modal
					title={`Match · ${evalOpen.name}`}
					onClose={() => setEvalOpen(null)}
					submitLabel="Close"
					onSubmit={() => setEvalOpen(null)}
				>
					<p className="text-sm font-semibold">
						Score {evalOpen.match_score ?? '—'}
						{evalOpen.ai_eval_status === 'fallback' ? ' · AI unavailable, keyword match' : ''}
					</p>
					{evalOpen.ai_evaluated_at ? (
						<p className="mt-1 text-xs text-muted">
							Updated{' '}
							{new Date(evalOpen.ai_evaluated_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
						</p>
					) : null}
					<p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink">
						{evalOpen.ai_summary || 'No summary yet.'}
					</p>
				</Modal>
			) : null}
			{summary ? (
				<Modal
					title={`AI summary · ${summary.candidate.name}`}
					onClose={() => setSummary(null)}
					submitLabel="Close"
					onSubmit={() => setSummary(null)}
				>
					<p className="text-sm leading-relaxed text-ink">{summary.result.summary}</p>
					{summary.result.highlights?.length ? (
						<ul className="mt-3 space-y-1 text-xs text-muted">
							{summary.result.highlights.map((h) => (
								<li key={h}>· {h}</li>
							))}
						</ul>
					) : null}
				</Modal>
			) : null}
			{candDraft ? (
				<Modal
					title="WhatsApp draft"
					onClose={() => setCandDraft(null)}
					submitLabel="Close"
					onSubmit={() => setCandDraft(null)}
				>
					<p className="text-sm font-semibold text-teal-deep">{candDraft.summary}</p>
					<p className="whitespace-pre-wrap text-sm">{candDraft.message}</p>
					<WhatsAppSendButton phone={candDraftPhone} message={candDraft.message} />
					{followUpActions(candDraft, candDraftPhone).map((a) => (
							<a
								key={a.title}
								href={a.href}
								target="_blank"
								rel="noreferrer"
								className="mr-3 text-xs font-semibold text-teal-deep underline"
							>
								{a.title}
							</a>
						))}
				</Modal>
			) : null}
			{jobOpen ? (
				<Modal
					title="Post opening"
					onClose={() => setJobOpen(false)}
					busy={createJob.isPending}
					onSubmit={async () => {
						await createJob.mutateAsync({
							title: jobTitle,
							description: jobDescription || undefined,
							status: 'open',
						});
						setJobOpen(false);
					}}
				>
					<Field label="Role title">
						<Input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
					</Field>
					<Field label="Description">
						<Textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} />
					</Field>
				</Modal>
			) : null}
			{candOpen ? (
				<Modal
					title="Add candidate"
					onClose={() => setCandOpen(false)}
					busy={createCandidate.isPending}
					onSubmit={async () => {
						await createCandidate.mutateAsync(cand);
						setCandOpen(false);
					}}
				>
					<Field label="Job">
						<Select value={cand.job_id} onChange={(e) => setCand({ ...cand, job_id: e.target.value })}>
							{(jobs.data ?? []).map((j) => (
								<option key={j.id} value={j.id}>
									{j.title}
								</option>
							))}
						</Select>
					</Field>
					<Field label="Name">
						<Input value={cand.name} onChange={(e) => setCand({ ...cand, name: e.target.value })} />
					</Field>
					<Field label="Email">
						<Input value={cand.email} onChange={(e) => setCand({ ...cand, email: e.target.value })} />
					</Field>
					<Field label="Phone">
						<Input value={cand.phone} onChange={(e) => setCand({ ...cand, phone: e.target.value })} />
					</Field>
					<Field label="Notes">
						<Textarea value={cand.notes} onChange={(e) => setCand({ ...cand, notes: e.target.value })} />
					</Field>
				</Modal>
			) : null}
			{notesOpen ? (
				<Modal
					title={`Notes · ${notesOpen.name}`}
					onClose={() => setNotesOpen(null)}
					busy={updateCandidate.isPending}
					onSubmit={async () => {
						await updateCandidate.mutateAsync({ id: notesOpen.id, notes });
						setNotesOpen(null);
					}}
				>
					<Field label="Interview / screening notes">
						<Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
					</Field>
				</Modal>
			) : null}
			{hireOpen ? (
				<Modal
					title={`Hire to team · ${hireOpen.name}`}
					onClose={() => setHireOpen(null)}
					busy={hire.isPending}
					submitLabel="Hire"
					onSubmit={async () => {
						await hire.mutateAsync({
							id: hireOpen.id,
							email: hireEmail || undefined,
							name: hireOpen.name,
							role: hireRole,
						});
						setHireOpen(null);
					}}
				>
					<p className="text-sm text-muted">Creates (or links) a team user seat and marks the candidate hired.</p>
					<Field label="Work email">
						<Input value={hireEmail} onChange={(e) => setHireEmail(e.target.value)} required />
					</Field>
					<Field label="Role">
						<Select value={hireRole} onChange={(e) => setHireRole(e.target.value)}>
							<option value="member">member</option>
							<option value="owner">owner</option>
						</Select>
					</Field>
				</Modal>
			) : null}
		</>
	);
}

export function SettingsPage() {
	const empty: Organization = {
		legal_name: 'Your Pvt Ltd',
		gstin: null,
		cin: null,
		trade_name: '',
		state_code: '',
		address: { line1: '', line2: '', city: '', state: '', pincode: '' },
		bank_upi: { upi: '', whatsapp: '', bank_account: '', ifsc: '' },
		logo_url: '',
		contact_email: '',
		contact_phone: '',
		signatory_name: '',
		signatory_title: '',
	};
	const { data } = useSafeQuery(['organization'], v2.organization, empty);
	const update = useApiMutation(v2.updateOrganization, ['organization']);
	const me = useSafeQuery(['me'], v2.me, { id: '', email: '', name: '', role: 'member', status: 'active' } as OrgUser);
	const isOwner = (me.data?.role ?? 'member') === 'owner';
	const [form, setForm] = useState<Organization | null>(null);
	const [saveError, setSaveError] = useState('');
	const [saveNote, setSaveNote] = useState('');
	const [tab, setTab] = useState<(typeof SETTINGS_TABS)[number]>('Company');
	const current = form ?? data ?? empty;
	const bank = current.bank_upi ?? {};
	const address = current.address ?? {};

	return (
		<ModulePage
			eyebrow="Settings"
			title="Company settings"
			description="Profile, how clients pay invoices, seats, EUP billing, privacy, and invoice series."
		>
			<div className="flex flex-wrap gap-1 border-b border-line pb-3">
				{SETTINGS_TABS.map((item) => (
					<button
						key={item}
						type="button"
						onClick={() => setTab(item)}
						className={cn(
							'rounded-[var(--radius-control)] px-3 py-2 text-sm font-semibold transition',
							tab === item ? 'bg-ink text-paper' : 'text-ink-soft hover:bg-mist',
						)}
					>
						{item}
					</button>
				))}
			</div>

			{tab === 'Company' ? (
				<div className="max-w-xl space-y-3 data-panel p-5">
					<Field label="Legal name">
						<Input
							value={current.legal_name ?? ''}
							onChange={(e) => setForm({ ...current, legal_name: e.target.value })}
						/>
					</Field>
					<Field label="Trade name">
						<Input
							value={current.trade_name ?? ''}
							onChange={(e) => setForm({ ...current, trade_name: e.target.value })}
						/>
					</Field>
					<Field label="GSTIN">
						<Input
							value={current.gstin ?? ''}
							onChange={(e) => setForm({ ...current, gstin: e.target.value })}
						/>
					</Field>
					<Field label="CIN">
						<Input value={current.cin ?? ''} onChange={(e) => setForm({ ...current, cin: e.target.value })} />
					</Field>
					<Field label="State code">
						<Input
							value={current.state_code ?? ''}
							onChange={(e) => setForm({ ...current, state_code: e.target.value })}
						/>
					</Field>
					<Field label="Logo URL">
						<Input
							value={current.logo_url ?? ''}
							onChange={(e) => setForm({ ...current, logo_url: e.target.value })}
							placeholder="https://…"
						/>
					</Field>
					{current.logo_url ? (
						<img src={current.logo_url} alt="" className="h-12 w-auto max-w-[180px] object-contain" />
					) : null}
					<Field label="Contact email">
						<Input
							type="email"
							value={current.contact_email ?? ''}
							onChange={(e) => setForm({ ...current, contact_email: e.target.value })}
						/>
					</Field>
					<Field label="Contact phone">
						<Input
							value={current.contact_phone ?? ''}
							onChange={(e) => setForm({ ...current, contact_phone: e.target.value })}
							placeholder="+91…"
						/>
					</Field>
					<Field label="Address line">
						<Input
							value={address.line1 ?? ''}
							onChange={(e) =>
								setForm({ ...current, address: { ...address, line1: e.target.value } })
							}
						/>
					</Field>
					{address.line1 ? null : (
						<p className="text-xs text-muted">Add the street address so the CA e-invoice export is complete.</p>
					)}
					<Field label="Address line 2">
						<Input
							value={address.line2 ?? ''}
							onChange={(e) =>
								setForm({ ...current, address: { ...address, line2: e.target.value } })
							}
						/>
					</Field>
					<div className="grid gap-3 sm:grid-cols-3">
						<Field label="City">
							<Input
								value={address.city ?? ''}
								onChange={(e) =>
									setForm({ ...current, address: { ...address, city: e.target.value } })
								}
							/>
						</Field>
						<Field label="State">
							<Input
								value={address.state ?? ''}
								onChange={(e) =>
									setForm({ ...current, address: { ...address, state: e.target.value } })
								}
							/>
						</Field>
						<Field label="PIN">
							<Input
								value={address.pincode ?? ''}
								onChange={(e) =>
									setForm({ ...current, address: { ...address, pincode: e.target.value } })
								}
							/>
						</Field>
					</div>
					<Field label="Bank account">
						<Input
							value={bank.bank_account ?? ''}
							onChange={(e) =>
								setForm({ ...current, bank_upi: { ...bank, bank_account: e.target.value } })
							}
						/>
					</Field>
					<Field label="IFSC">
						<Input
							value={bank.ifsc ?? ''}
							onChange={(e) =>
								setForm({ ...current, bank_upi: { ...bank, ifsc: e.target.value } })
							}
						/>
					</Field>
					<Field label="Signatory name">
						<Input
							value={current.signatory_name ?? ''}
							onChange={(e) => setForm({ ...current, signatory_name: e.target.value })}
						/>
					</Field>
					<Field label="Signatory title">
						<Input
							value={current.signatory_title ?? ''}
							onChange={(e) => setForm({ ...current, signatory_title: e.target.value })}
							placeholder="Director"
						/>
					</Field>
					<Field label="WhatsApp business number">
						<Input
							value={bank.whatsapp ?? ''}
							onChange={(e) =>
								setForm({ ...current, bank_upi: { ...bank, whatsapp: e.target.value } })
							}
							placeholder="+91…"
						/>
					</Field>
					<p className="text-xs text-muted">
						UPI ID and payment gateways live under the Payments tab — used for GST invoice collect.
					</p>
					{saveError ? <p className="text-sm text-red-700">{saveError}</p> : null}
					{saveNote ? <p className="text-sm text-teal-deep">{saveNote}</p> : null}
					{isOwner ? (
						<Button
							variant="dark"
							disabled={update.isPending}
							onClick={() => {
								setSaveError('');
								setSaveNote('');
								void update
									.mutateAsync(current)
									.then(() => setSaveNote('Company profile saved.'))
									.catch((err: unknown) => {
										setSaveError(apiErrorMessage(err, 'Could not save the company profile'));
									});
							}}
						>
							{update.isPending ? 'Saving…' : 'Save company profile'}
						</Button>
					) : (
						<p className="text-xs text-muted">Only an owner can change the company profile.</p>
					)}
				</div>
			) : null}

			{tab === 'Payments' ? <PaymentsSection /> : null}
			{tab === 'Users' ? <UsersSection /> : null}
			{tab === 'Billing' ? <BillingSection /> : null}
			{tab === 'Privacy' ? <PrivacySection /> : null}
			{tab === 'Invoice series' ? <SeriesSection /> : null}
			{tab === 'Connect' ? <ConnectSection /> : null}
		</ModulePage>
	);
}

function PaymentsSection() {
	const isOwner = useIsOwner();
	const emptyOrg: Organization = {
		legal_name: '',
		bank_upi: { upi: '', whatsapp: '', bank_account: '', ifsc: '' },
	};
	const emptyIntegrations: PaymentIntegrations = { default: 'upi', providers: {} };
	const { data: org = emptyOrg } = useSafeQuery(['organization'], v2.organization, emptyOrg);
	const { data: integrations = emptyIntegrations } = useSafeQuery(
		['payment-integrations'],
		v2.paymentIntegrations,
		emptyIntegrations,
	);
	const saveOrg = useApiMutation(v2.updateOrganization, ['organization', 'payment-integrations']);
	const upsert = useApiMutation(
		({ provider, body }: { provider: string; body: PaymentIntegrationUpsert }) =>
			v2.upsertPaymentIntegration(provider, body),
		['payment-integrations', 'organization'],
	);
	const disconnect = useApiMutation(v2.disconnectPaymentIntegration, [
		'payment-integrations',
		'organization',
	]);
	const setDefault = useApiMutation(v2.setPaymentDefault, ['payment-integrations', 'organization']);

	const bank = org.bank_upi ?? {};
	const [upiDraft, setUpiDraft] = useState<string | null>(null);
	const [drafts, setDrafts] = useState<Partial<Record<PaymentProviderName, PaymentIntegrationUpsert>>>({});
	const [openGateway, setOpenGateway] = useState<PaymentProviderName | null>(null);
	const [note, setNote] = useState<string | null>(null);

	const upiValue = upiDraft ?? bank.upi ?? '';
	const upiReady = Boolean((bank.upi || '').trim());
	const defaultRail = integrations.default || 'upi';
	const activeLabel = RAIL_LABELS[defaultRail] || defaultRail;
	const connectedCount = TENANT_PROVIDERS.filter((p) => integrations.providers?.[p.id]?.connected).length;

	const patchDraft = (id: PaymentProviderName, patch: PaymentIntegrationUpsert) => {
		setDrafts((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
	};

	const saveUpi = async () => {
		try {
			await saveOrg.mutateAsync({
				bank_upi: { ...bank, upi: upiValue.trim() },
			});
			setUpiDraft(null);
			setNote(upiValue.trim() ? 'UPI ID saved' : 'UPI ID cleared');
			if (upiValue.trim() && defaultRail !== 'upi' && connectedCount === 0) {
				await setDefault.mutateAsync('upi');
			}
		} catch {
			setNote('Could not save UPI ID — sign in and try again.');
		}
	};

	return (
		<div className="mx-auto max-w-2xl space-y-6">
			<section className="overflow-hidden rounded-[1.5rem] border border-line bg-gradient-to-br from-canvas via-paper to-mist/40">
				<div className="border-b border-line px-5 py-4 md:px-6">
					<p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-deep">Invoice collect</p>
					<h3 className="font-display mt-1 text-xl font-bold tracking-tight text-ink md:text-2xl">
						How clients pay you
					</h3>
					<p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
						Money settles to <span className="font-semibold text-ink">your</span> UPI or gateway.
						EUP Suite subscription uses a separate Undash Razorpay account under Billing.
					</p>
				</div>
				<div className="grid gap-3 px-5 py-4 sm:grid-cols-3 md:px-6">
					<div>
						<p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Active rail</p>
						<p className="mt-1 font-display text-lg font-bold text-ink">{activeLabel}</p>
					</div>
					<div>
						<p className="text-[11px] font-semibold uppercase tracking-wide text-muted">UPI</p>
						<p className="mt-1 text-sm font-semibold text-ink">{upiReady ? 'Ready' : 'Add VPA'}</p>
					</div>
					<div>
						<p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Gateways</p>
						<p className="mt-1 text-sm font-semibold text-ink">
							{connectedCount ? `${connectedCount} connected` : 'None yet'}
						</p>
					</div>
				</div>
			</section>

			<section className="space-y-3">
				<div>
					<p className="text-xs font-semibold uppercase tracking-wide text-muted">Default for new pay links</p>
					<p className="mt-1 text-sm text-muted">Pick what invoice “Pay link” opens first.</p>
				</div>
				<div className="grid gap-2 sm:grid-cols-2">
					{(
						[
							{
								id: 'upi' as const,
								title: 'UPI',
								subtitle: upiReady ? bank.upi : 'Needs a VPA below',
								ready: upiReady,
							},
							...TENANT_PROVIDERS.map((p) => ({
								id: p.id,
								title: p.title,
								subtitle: integrations.providers?.[p.id]?.connected
									? `${integrations.providers[p.id].mode || 'live'} · connected`
									: 'Connect keys below',
								ready: Boolean(integrations.providers?.[p.id]?.connected),
							})),
						]
					).map((rail) => {
						const selected = defaultRail === rail.id;
						return (
							<button
								key={rail.id}
								type="button"
								disabled={!isOwner || setDefault.isPending || (!rail.ready && rail.id !== 'upi')}
								onClick={() => {
									if (!rail.ready && rail.id !== 'upi') {
										setOpenGateway(rail.id as PaymentProviderName);
										setNote(`Connect ${rail.title} before setting it as default`);
										return;
									}
									void setDefault.mutateAsync(rail.id).then(() => setNote(`Pay links use ${rail.title}`));
								}}
								className={cn(
									'rounded-[1.15rem] border px-4 py-3 text-left transition',
									selected
										? 'border-ink bg-ink text-paper shadow-sm'
										: 'border-line bg-paper text-ink hover:border-ink/30 hover:bg-canvas',
									!rail.ready && rail.id !== 'upi' ? 'opacity-70' : '',
								)}
							>
								<div className="flex items-center justify-between gap-2">
									<span className="font-display text-base font-bold tracking-tight">{rail.title}</span>
									{selected ? (
										<span className="text-[10px] font-bold uppercase tracking-wide opacity-80">Default</span>
									) : null}
								</div>
								<p className={cn('mt-1 truncate text-xs', selected ? 'text-paper/70' : 'text-muted')}>
									{rail.subtitle}
								</p>
							</button>
						);
					})}
				</div>
			</section>

			<section className="data-panel space-y-4 p-5">
				<div className="flex flex-wrap items-start justify-between gap-3">
					<div>
						<p className="font-display text-lg font-bold tracking-tight">UPI ID</p>
						<p className="mt-1 text-sm text-muted">
							Your company VPA for direct collect and as fallback if a gateway call fails.
						</p>
					</div>
					<span
						className={cn(
							'rounded-[var(--radius-control)] px-2 py-1 text-[11px] font-bold uppercase tracking-wide',
							upiReady ? 'bg-mist text-teal-deep' : 'bg-mist text-muted',
						)}
					>
						{upiReady ? 'Configured' : 'Required for UPI'}
					</span>
				</div>
				<Field label="UPI VPA">
					<Input
						value={upiValue}
						onChange={(e) => setUpiDraft(e.target.value)}
						placeholder="company@oksbi"
						autoComplete="off"
					/>
					<p className="mt-1.5 text-xs text-muted">Example: yourpvtlt@okaxis — not Undash’s merchant.</p>
				</Field>
				<div className="flex flex-wrap gap-2">
					{isOwner ? (
					<Button variant="dark" disabled={saveOrg.isPending} onClick={() => void saveUpi()}>
						{saveOrg.isPending ? 'Saving…' : 'Save UPI ID'}
					</Button>
					) : (
						<p className="text-xs text-muted">Only an owner can change payment settings.</p>
					)}
					{upiReady && defaultRail !== 'upi' ? (
						<Button
							variant="ghost"
							disabled={setDefault.isPending}
							onClick={() =>
								void setDefault.mutateAsync('upi').then(() => setNote('Pay links use UPI'))
							}
						>
							Make UPI default
						</Button>
					) : null}
				</div>
			</section>

			<section className="space-y-3">
				<div>
					<p className="text-xs font-semibold uppercase tracking-wide text-muted">Payment gateways</p>
					<p className="mt-1 text-sm text-muted">
						Connect one merchant you already use. Expand a row to paste keys — leave the rest collapsed.
					</p>
				</div>

				<div className="space-y-2">
					{TENANT_PROVIDERS.map((item) => {
						const cfg = integrations.providers?.[item.id];
						const draft: PaymentIntegrationUpsert = drafts[item.id] ?? {};
						const connected = Boolean(cfg?.connected);
						const expanded = openGateway === item.id;
						const isDefault = defaultRail === item.id;

						return (
							<div
								key={item.id}
								className={cn(
									'overflow-hidden rounded-[1.25rem] border transition',
									expanded ? 'border-ink/25 bg-paper shadow-sm' : 'border-line bg-canvas',
									isDefault ? 'ring-1 ring-teal-deep/30' : '',
								)}
							>
								<button
									type="button"
									className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
									onClick={() => setOpenGateway(expanded ? null : item.id)}
									aria-expanded={expanded}
								>
									<span
										className={cn(
											'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold',
											connected ? 'bg-mist text-teal-deep' : 'bg-mist text-muted',
										)}
									>
										{item.title.slice(0, 2)}
									</span>
									<span className="min-w-0 flex-1">
										<span className="flex flex-wrap items-center gap-2">
											<span className="font-display text-base font-bold tracking-tight">{item.title}</span>
											{isDefault ? (
												<span className="rounded bg-mist px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal-deep">
													Default
												</span>
											) : null}
										</span>
										<span className="mt-0.5 block truncate text-xs text-muted">
											{connected
												? `${cfg?.mode || 'live'} · ${item.blurb}`
												: item.blurb}
										</span>
									</span>
									<span
										className={cn(
											'shrink-0 rounded-[var(--radius-control)] px-2 py-1 text-[10px] font-bold uppercase tracking-wide',
											connected ? 'bg-mist text-teal-deep' : 'bg-mist text-muted',
										)}
									>
										{connected ? 'Connected' : 'Setup'}
									</span>
									<span className="shrink-0 text-muted" aria-hidden>
										{expanded ? '▾' : '▸'}
									</span>
								</button>

								{expanded ? (
									<div className="space-y-3 border-t border-line bg-paper px-4 py-4">
										<p className="text-xs text-muted">
											Keys from <span className="font-semibold text-ink">{item.hint}</span>. Secrets stay on
											your org and are masked after save.
										</p>

										{item.id === 'razorpay' ? (
											<>
												<Field label="Key ID">
													<Input
														value={draft.key_id ?? cfg?.key_id ?? ''}
														onChange={(e) => patchDraft(item.id, { key_id: e.target.value })}
														placeholder="rzp_live_…"
													/>
												</Field>
												<Field label="Key secret">
													<Input
														type="password"
														value={draft.key_secret ?? ''}
														onChange={(e) => patchDraft(item.id, { key_secret: e.target.value })}
														placeholder={cfg?.key_secret_masked || 'Paste secret to update'}
													/>
												</Field>
												<Field label="Webhook secret">
													<Input
														type="password"
														value={draft.webhook_secret ?? ''}
														onChange={(e) =>
															patchDraft(item.id, { webhook_secret: e.target.value })
														}
														placeholder={
															cfg?.webhook_secret_masked || 'Razorpay webhook signing secret'
														}
													/>
												</Field>
												<p className="rounded-xl bg-mist px-3 py-2 text-xs leading-relaxed text-muted">
													Tenant webhook URL (Razorpay Dashboard → Webhooks):
													<br />
													<code className="break-all font-semibold text-ink">
														{runtime.apiRoot()}/webhooks/tenant/razorpay
													</code>
												</p>
											</>
										) : null}

										{item.id === 'payu' ? (
											<>
												<Field label="Merchant key">
													<Input
														value={draft.merchant_key ?? cfg?.merchant_key ?? ''}
														onChange={(e) => patchDraft(item.id, { merchant_key: e.target.value })}
													/>
												</Field>
												<Field label="Merchant salt">
													<Input
														type="password"
														value={draft.merchant_salt ?? ''}
														onChange={(e) => patchDraft(item.id, { merchant_salt: e.target.value })}
														placeholder={cfg?.merchant_salt_masked || 'Paste salt to update'}
													/>
												</Field>
											</>
										) : null}

										{item.id === 'phonepe' ? (
											<>
												<Field label="Merchant ID">
													<Input
														value={draft.merchant_id ?? cfg?.merchant_id ?? ''}
														onChange={(e) => patchDraft(item.id, { merchant_id: e.target.value })}
													/>
												</Field>
												<Field label="Salt key">
													<Input
														type="password"
														value={draft.salt_key ?? ''}
														onChange={(e) => patchDraft(item.id, { salt_key: e.target.value })}
														placeholder={cfg?.salt_key_masked || 'Paste salt key to update'}
													/>
												</Field>
												<Field label="Salt index">
													<Input
														value={draft.salt_index ?? cfg?.salt_index ?? '1'}
														onChange={(e) => patchDraft(item.id, { salt_index: e.target.value })}
													/>
												</Field>
											</>
										) : null}

										{item.id === 'paypal' ? (
											<>
												<Field label="Client ID">
													<Input
														value={draft.client_id ?? cfg?.client_id ?? ''}
														onChange={(e) => patchDraft(item.id, { client_id: e.target.value })}
													/>
												</Field>
												<Field label="Client secret">
													<Input
														type="password"
														value={draft.client_secret ?? ''}
														onChange={(e) => patchDraft(item.id, { client_secret: e.target.value })}
														placeholder={cfg?.client_secret_masked || 'Paste secret to update'}
													/>
												</Field>
											</>
										) : null}

										{item.id === 'cashfree' ? (
											<>
												<Field label="App ID">
													<Input
														value={draft.app_id ?? cfg?.app_id ?? ''}
														onChange={(e) => patchDraft(item.id, { app_id: e.target.value })}
														placeholder="Cashfree app id"
													/>
												</Field>
												<Field label="Secret key">
													<Input
														type="password"
														value={draft.secret_key ?? ''}
														onChange={(e) => patchDraft(item.id, { secret_key: e.target.value })}
														placeholder={cfg?.secret_key_masked || 'Paste secret key to update'}
													/>
												</Field>
											</>
										) : null}

										<Field label="Environment">
											<Select
												value={draft.mode ?? cfg?.mode ?? 'live'}
												onChange={(e) => patchDraft(item.id, { mode: e.target.value })}
											>
												<option value="live">Live</option>
												<option value="test">Test / sandbox</option>
											</Select>
										</Field>

										<div className="flex flex-wrap gap-2 pt-1">
											{isOwner ? (
											<>
											<Button
												variant="dark"
												disabled={upsert.isPending}
												onClick={() =>
													void upsert
														.mutateAsync({
															provider: item.id,
															body: {
																enabled: true,
																mode: draft.mode ?? cfg?.mode ?? 'live',
																set_default: isDefault || (!connected && defaultRail === 'upi'),
																...draft,
															},
														})
														.then(() => {
															setDrafts((prev) => ({ ...prev, [item.id]: {} }));
															setNote(`${item.title} connected`);
														})
														.catch(() => setNote(`Could not connect ${item.title} — check keys and sign-in.`))
												}
											>
												{upsert.isPending ? 'Saving…' : connected ? 'Save changes' : `Connect ${item.title}`}
											</Button>
											{connected ? (
												<>
													{!isDefault ? (
														<Button
															variant="ghost"
															disabled={setDefault.isPending}
															onClick={() =>
																void setDefault
																	.mutateAsync(item.id)
																	.then(() => setNote(`Pay links use ${item.title}`))
															}
														>
															Set as default
														</Button>
													) : null}
													<Button
														variant="ghost"
														disabled={disconnect.isPending}
														onClick={() =>
															void disconnect
																.mutateAsync(item.id)
																.then(() => {
																	if (openGateway === item.id) setOpenGateway(null);
																	setNote(`${item.title} disconnected`);
																})
														}
													>
														Disconnect
													</Button>
												</>
											) : null}
											</>
											) : (
												<p className="text-xs text-muted">Only an owner can connect a merchant.</p>
											)}
										</div>
									</div>
								) : null}
							</div>
						);
					})}
				</div>
			</section>

			{note ? (
				<p className="rounded-[1rem] border border-line bg-canvas px-4 py-2.5 text-sm font-semibold text-teal-deep">
					{note}
				</p>
			) : null}
		</div>
	);
}

function useIsOwner() {
	const me = useSafeQuery(['me'], v2.me, {
		id: '',
		email: '',
		name: '',
		role: 'member',
		status: 'active',
	} as OrgUser);
	return (me.data?.role ?? 'member') === 'owner';
}

function UsersSection() {
	const isOwner = useIsOwner();
	const { data = [] } = useSafeQuery(['users'], v2.users, [] as OrgUser[]);
	const create = useApiMutation(v2.createUser, ['users']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<OrgUser>) => v2.updateUser(id, body),
		['users'],
	);
	const remove = useApiMutation(v2.deleteUser, ['users']);
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState({ name: '', email: '', role: 'member' });
	const [userError, setUserError] = useState('');

	return (
		<div className="max-w-xl space-y-3">
			<div className="flex items-end justify-between gap-3">
				<div>
					<p className="text-xs font-semibold uppercase tracking-wide text-muted">Users</p>
					<p className="mt-1 text-sm text-muted">Owner / Member seats follow the plan on Billing: Solo 1, Team 3, Studio 10, or the Custom seat count.</p>
				</div>
				{isOwner ? (
					<Button variant="ghost" onClick={() => setOpen(true)}>
						Invite
					</Button>
				) : (
					<p className="text-xs text-muted">Only an owner can invite or change seats.</p>
				)}
			</div>
			{userError ? <p className="text-sm text-red-800">{userError}</p> : null}
			{data.length ? (
				<div className="data-panel">
					<table className="data-table">
						<thead>
							<tr>
								<th className="px-4 py-3">Name</th>
								<th className="px-4 py-3">Role</th>
								<th className="px-4 py-3">Email</th>
								<th className="px-4 py-3" />
							</tr>
						</thead>
						<tbody>
							{data.map((user) => (
								<tr key={user.id} className="border-t border-line">
									<td className="px-4 py-3 font-medium">{user.name}</td>
									<td className="px-4 py-3">
										{isOwner ? (
											<Select
												value={user.role}
												onChange={(e) => {
													setUserError('');
													void update
														.mutateAsync({ id: user.id, role: e.target.value })
														.catch((err: unknown) =>
															setUserError(apiErrorMessage(err, 'Could not change this role')),
														);
												}}
											>
												<option value="owner">owner</option>
												<option value="member">member</option>
											</Select>
										) : (
											user.role
										)}
									</td>
									<td className="px-4 py-3">{user.email}</td>
									<td className="px-4 py-3">
										{isOwner ? (
											<button
												type="button"
												className="link-danger"
												onClick={() => {
													if (!window.confirm(`Remove ${user.name} from the team?`)) return;
													setUserError('');
													void remove.mutateAsync(user.id).catch((err: unknown) =>
														setUserError(apiErrorMessage(err, 'Could not remove this seat')),
													);
												}}
											>
												Remove
											</button>
										) : null}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			) : (
				<p className="data-panel px-4 py-6 text-sm text-muted">
					No seats loaded yet — invite your co-founder.
				</p>
			)}
			{open ? (
				<Modal
					title="Invite user"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						setUserError('');
						try {
							await create.mutateAsync(form);
							setOpen(false);
							setForm({ name: '', email: '', role: 'member' });
						} catch (err) {
							setUserError(apiErrorMessage(err, 'Could not invite this seat'));
						}
					}}
				>
					{userError ? <p className="text-sm text-red-800">{userError}</p> : null}
					<Field label="Name">
						<Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
					</Field>
					<Field label="Email">
						<Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
					</Field>
					<Field label="Role">
						<Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
							<option value="member">member</option>
							<option value="owner">owner</option>
						</Select>
					</Field>
				</Modal>
			) : null}
		</div>
	);
}

function BillingSection() {
	const isOwner = useIsOwner();
	const empty: Subscription = {
		plan: 'team',
		status: 'trialing',
		seats: 3,
		amount_inr: 99,
		gst_rate: 18,
		gst_amount: 17.82,
		total_inr: 116.82,
		billing_interval: 'monthly',
		plans: [],
	};
	const { data } = useSafeQuery(['billing'], v2.billingSubscription, empty);
	const update = useApiMutation(v2.updateBillingSubscription, ['billing']);
	const checkout = useApiMutation(() => v2.billingCheckout(), ['billing']);
	const sub = data ?? empty;
	const [email, setEmail] = useState('');
	const [checkoutNote, setCheckoutNote] = useState<string | null>(null);
	const [billingError, setBillingError] = useState('');
	const [customSeats, setCustomSeats] = useState('11');
	const [customPrice, setCustomPrice] = useState('');
	const [planChoice, setPlanChoice] = useState<string | null>(null);
	const interval = sub.billing_interval === 'annual' ? 'annual' : 'monthly';

	return (
		<div className="max-w-xl space-y-4 data-panel p-5">
			<p className="rounded-xl border border-line bg-canvas px-3 py-2 text-xs leading-relaxed text-muted">
				<span className="font-semibold text-ink">EUP subscription</span> is paid to Undash via Razorpay.
				Client GST invoice collections use your own merchants or UPI in Settings → Payments — separate
				rails, separate accounts.
			</p>
			<div className="flex flex-wrap items-center gap-2">
				<span className="status-chip" data-tone={sub.status === 'active' ? 'ok' : 'warn'}>
					{sub.status === 'past_due' ? 'Past due' : sub.status === 'trialing' ? 'Trial' : sub.status}
				</span>
				<p className="font-display text-xl font-bold capitalize">{sub.plan} plan</p>
			</div>
			<p className="text-sm text-muted">
				₹{Number(sub.amount_inr).toLocaleString('en-IN')} + GST {Number(sub.gst_rate)}% ={' '}
				<span className="font-semibold text-ink">
					₹{Number(sub.total_inr).toLocaleString('en-IN')}
				</span>
				{' · '}
				{sub.seats} {sub.seats === 1 ? 'seat' : 'seats'}
				{` · ${interval === 'annual' ? 'annual' : 'monthly'}`}
				{sub.current_period_end ? ` · period ends ${sub.current_period_end}` : ''}
			</p>
			{(sub.plans?.length ?? 0) > 0 ? (
				<Field label="Plan">
					<Select
						value={planChoice ?? sub.plan}
						disabled={!isOwner}
						onChange={(e) => {
							setBillingError('');
							const next = e.target.value;
							if (next === 'custom') {
								setPlanChoice('custom');
								return;
							}
							setPlanChoice(null);
							void update.mutateAsync({ plan: next }).catch((err: unknown) => {
								setBillingError(apiErrorMessage(err, 'Could not change the plan'));
							});
						}}
					>
						{[
							...(sub.plans ?? []),
							...((sub.plans ?? []).some((plan) => plan.id === 'custom')
								? []
								: [{ id: 'custom', label: 'Custom', amount_inr: 0, seats: 0 }]),
						].map((p) => {
							const price = interval === 'annual' ? (p.amount_annual_inr ?? p.amount_inr) : p.amount_inr;
							const priceLabel = p.id === 'custom' ? '' : ` · ₹${Number(price).toLocaleString('en-IN')}`;
							const seatLabel = p.id === 'custom' ? 'seats you set' : `${p.seats} ${p.seats === 1 ? 'seat' : 'seats'}`;
							return (
								<option key={p.id} value={p.id}>
									{p.label}{priceLabel} · {seatLabel}
								</option>
							);
						})}
					</Select>
				</Field>
			) : null}
			{(planChoice ?? sub.plan) === 'custom' ? (
				<div className="grid gap-3 sm:grid-cols-2">
					<Field label="Custom seats">
						<Input
							type="number"
							min={1}
							disabled={!isOwner}
							value={customSeats}
							onChange={(e) => setCustomSeats(e.target.value)}
						/>
					</Field>
					<Field label="Custom monthly price">
						<Input
							type="number"
							min={1}
							disabled={!isOwner}
							value={customPrice}
							onChange={(e) => setCustomPrice(e.target.value)}
						/>
					</Field>
					{isOwner ? (
						<Button
							variant="ghost"
							disabled={update.isPending}
							onClick={() => {
								setBillingError('');
								void update
									.mutateAsync({
										plan: 'custom',
										seats: Number(customSeats),
										amount_inr: Number(customPrice),
									})
									.catch((err: unknown) => {
										setBillingError(apiErrorMessage(err, 'Could not save the custom plan'));
									});
							}}
						>
							Save custom plan
						</Button>
					) : null}
				</div>
			) : null}
			<Field label="Billing">
				<Select
					value={interval}
					disabled={!isOwner}
					onChange={(e) => {
						setBillingError('');
						const next = e.target.value;
						void update
							.mutateAsync({ billing_interval: next })
							.then((saved) => {
								if ((saved.billing_interval || 'monthly') !== next) {
									setBillingError('Annual billing is not available on this API yet.');
								}
							})
							.catch((err: unknown) => {
								setBillingError(apiErrorMessage(err, 'Could not change billing'));
							});
					}}
				>
					<option value="monthly">Monthly</option>
					<option value="annual">Annual · about 2 months free</option>
				</Select>
			</Field>
			<Field label="Billing email">
				<Input
					value={email || sub.billing_email || ''}
					onChange={(e) => setEmail(e.target.value)}
					placeholder="accounts@company.in"
				/>
			</Field>
			{billingError ? <p className="text-sm text-red-800">{billingError}</p> : null}
			{checkoutNote ? <p className="text-sm font-semibold text-warm">{checkoutNote}</p> : null}
			<div className="flex flex-wrap gap-2">
				{isOwner ? (
				<>
				<Button
					variant="ghost"
					disabled={update.isPending}
					onClick={() =>
						void update.mutateAsync({
							billing_email: email || sub.billing_email || undefined,
						})
					}
				>
					Save email
				</Button>
				<Button
					variant="dark"
					disabled={checkout.isPending}
					onClick={async () => {
						setCheckoutNote(null);
						try {
							const result = await checkout.mutateAsync(undefined);
							if (result.checkout_url) {
								window.open(result.checkout_url, '_blank', 'noopener,noreferrer');
								setCheckoutNote('Razorpay checkout opened — complete payment to activate.');
							} else {
								setCheckoutNote(
									'No checkout URL returned. In production, Razorpay must be configured on the API.',
								);
							}
						} catch (err) {
							const detail =
								err && typeof err === 'object' && 'body' in err
									? (err as { body?: { detail?: string } }).body?.detail
									: undefined;
							setCheckoutNote(detail || (err instanceof Error ? err.message : 'Checkout failed'));
						}
					}}
				>
					{checkout.isPending ? 'Starting…' : 'Pay with Razorpay'}
				</Button>
				{sub.status === 'active' ? (
					<Button
						variant="ghost"
						onClick={() =>
							void openAuthenticatedDocument('/billing/invoice').catch((err: unknown) => {
								setBillingError(apiErrorMessage(err, 'Could not open the subscription invoice'));
							})
						}
					>
						Download GST invoice
					</Button>
				) : null}
				</>
				) : (
					<p className="text-xs text-muted">Only an owner can change billing.</p>
				)}
			</div>
		</div>
	);
}

function PrivacySection() {
	const isOwner = useIsOwner();
	const { data = [] } = useSafeQuery(['consents'], v2.privacyConsents, [] as ConsentRecord[]);
	const leads = useSafeQuery(['leads'], v2.leads, [] as Lead[]);
	const candidates = useSafeQuery(['candidates'], v2.candidates, [] as Candidate[]);
	const recordConsent = useApiMutation(v2.privacyConsent, ['consents']);
	const [subjectType, setSubjectType] = useState('lead');
	const [subjectId, setSubjectId] = useState('');
	const subjects =
		subjectType === 'candidate'
			? (candidates.data ?? []).map((row) => ({ id: row.id, label: row.name }))
			: (leads.data ?? []).map((row) => ({ id: row.id, label: row.email ? `${row.name} · ${row.email}` : row.name }));
	const [consentPurpose, setConsentPurpose] = useState('marketing');
	const [consentGranted, setConsentGranted] = useState('true');
	const [exportResult, setExportResult] = useState<Record<string, unknown> | null>(null);
	const [privacyError, setPrivacyError] = useState('');
	const [busy, setBusy] = useState(false);

	const runExport = async () => {
		setBusy(true);
		setPrivacyError('');
		try {
			const result = await v2.privacyExport({ subject_type: subjectType, subject_id: subjectId });
			setExportResult(result.data);
		} catch (err) {
			setPrivacyError(apiErrorMessage(err, 'Could not export this subject'));
		} finally {
			setBusy(false);
		}
	};

	const runDelete = async () => {
		if (!window.confirm('Anonymize this subject? This cannot be undone.')) return;
		setBusy(true);
		setPrivacyError('');
		try {
			await v2.privacyDelete({ subject_type: subjectType, subject_id: subjectId });
			setExportResult(null);
		} catch (err) {
			setPrivacyError(apiErrorMessage(err, 'Could not anonymize this subject'));
		} finally {
			setBusy(false);
		}
	};

	return (
		<div className="space-y-6">
			<div className="max-w-xl space-y-3 data-panel p-5">
				<p className="text-xs font-semibold uppercase tracking-wide text-muted">Record consent</p>
				<Field label="Subject type">
					<Select
						value={subjectType}
						onChange={(e) => {
							setSubjectType(e.target.value);
							setSubjectId('');
						}}
					>
						<option value="lead">Lead</option>
						<option value="candidate">Candidate</option>
					</Select>
				</Field>
				<Field label="Person">
					<Select value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
						<option value="">Choose a person</option>
						{subjects.map((row) => (
							<option key={row.id} value={row.id}>
								{row.label}
							</option>
						))}
					</Select>
				</Field>
				<Field label="Purpose">
					<Input
						value={consentPurpose}
						onChange={(e) => setConsentPurpose(e.target.value)}
						placeholder="marketing"
					/>
				</Field>
				<Field label="Granted">
					<Select value={consentGranted} onChange={(e) => setConsentGranted(e.target.value)}>
						<option value="true">Granted</option>
						<option value="false">Denied</option>
					</Select>
				</Field>
				<Button
					variant="dark"
					disabled={recordConsent.isPending || !subjectId.trim() || !consentPurpose.trim()}
					onClick={() => {
						setPrivacyError('');
						void recordConsent
							.mutateAsync({
								subject_type: subjectType,
								subject_id: subjectId.trim(),
								purpose: consentPurpose.trim(),
								granted: consentGranted === 'true',
							})
							.catch((err: unknown) =>
								setPrivacyError(apiErrorMessage(err, 'Could not save this consent')),
							);
					}}
				>
					{recordConsent.isPending ? 'Saving…' : 'Save consent'}
				</Button>
			</div>
			<div className="max-w-xl space-y-3 data-panel p-5">
				<p className="text-xs font-semibold uppercase tracking-wide text-muted">Data subject request</p>
				<Field label="Subject type">
					<Select
						value={subjectType}
						onChange={(e) => {
							setSubjectType(e.target.value);
							setSubjectId('');
						}}
					>
						<option value="lead">Lead</option>
						<option value="candidate">Candidate</option>
					</Select>
				</Field>
				<Field label="Person">
					<Select value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
						<option value="">Choose a person</option>
						{subjects.map((row) => (
							<option key={row.id} value={row.id}>
								{row.label}
							</option>
						))}
					</Select>
				</Field>
				{isOwner ? (
				<div className="flex flex-wrap gap-2">
					<Button variant="ghost" disabled={busy || !subjectId} onClick={() => void runExport()}>
						Export
					</Button>
					<Button variant="dark" disabled={busy || !subjectId} onClick={() => void runDelete()}>
						Delete / anonymize
					</Button>
				</div>
				) : (
					<p className="text-xs text-muted">Only an owner can export or anonymize a subject.</p>
				)}
				{privacyError ? <p className="text-sm text-red-800">{privacyError}</p> : null}
				{exportResult ? (
					<pre className="overflow-auto rounded-xl bg-mist px-3 py-2 text-xs text-ink">
						{JSON.stringify(exportResult, null, 2)}
					</pre>
				) : null}
			</div>
			<div className="max-w-2xl space-y-3">
				<p className="text-xs font-semibold uppercase tracking-wide text-muted">Consents</p>
				{data.length ? (
					<div className="data-panel">
						<table className="data-table">
							<thead>
								<tr>
									<th className="px-4 py-3">Subject</th>
									<th className="px-4 py-3">Purpose</th>
									<th className="px-4 py-3">Granted</th>
									<th className="px-4 py-3">When</th>
								</tr>
							</thead>
							<tbody>
								{data.map((c) => (
									<tr key={c.id} className="border-t border-line">
										<td className="px-4 py-3 text-sm">
											{c.subject_type} · {c.subject_id.slice(0, 8)}…
										</td>
										<td className="px-4 py-3 text-sm">{c.purpose}</td>
										<td className="px-4 py-3">
											<span className="status-chip" data-tone={c.granted ? 'ok' : 'bad'}>
												{c.granted ? 'yes' : 'no'}
											</span>
										</td>
										<td className="px-4 py-3 text-xs text-muted">
											{new Date(c.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				) : (
					<p className="data-panel px-4 py-6 text-sm text-muted">No consent records yet.</p>
				)}
			</div>
		</div>
	);
}

function SeriesSection() {
	const isOwner = useIsOwner();
	const { data = [] } = useSafeQuery(['invoice-series'], v2.invoiceSeries, [] as InvoiceSeries[]);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<InvoiceSeries>) => v2.updateInvoiceSeries(id, body),
		['invoice-series'],
	);
	const create = useApiMutation(v2.createInvoiceSeries, ['invoice-series']);
	const [drafts, setDrafts] = useState<Record<string, Partial<InvoiceSeries>>>({});
	const [newType, setNewType] = useState('tax_invoice');
	const [newPrefix, setNewPrefix] = useState('');
	const [seriesError, setSeriesError] = useState('');

	return (
		<div className="max-w-xl space-y-3">
			<p className="text-sm text-muted">
				Keep a default series for tax invoices, credit notes, and debit notes, and add extra prefixes when a branch or
				document type needs its own numbers. GST numbers stay within 16 characters.
			</p>
			<div className="space-y-3 data-panel p-4">
				<p className="text-xs font-semibold uppercase tracking-wide text-muted">Add series</p>
				<div className="grid gap-3 sm:grid-cols-2">
					<Field label="Document">
						<Select value={newType} onChange={(e) => setNewType(e.target.value)}>
							<option value="tax_invoice">Tax invoice</option>
							<option value="credit_note">Credit note</option>
							<option value="debit_note">Debit note</option>
							<option value="estimate">Estimate</option>
						</Select>
					</Field>
					<Field label="Prefix">
						<Input value={newPrefix} onChange={(e) => setNewPrefix(e.target.value)} placeholder="SVC" />
					</Field>
				</div>
				{isOwner ? (
				<Button
					variant="dark"
					disabled={create.isPending || !newPrefix.trim()}
					onClick={() => {
						setSeriesError('');
						void create
							.mutateAsync({ document_type: newType, prefix: newPrefix.trim() })
							.then(() => {
								setNewPrefix('');
							})
							.catch((err: unknown) => setSeriesError(apiErrorMessage(err, 'Could not add this series')));
					}}
				>
					Add series
				</Button>
				) : (
					<p className="text-xs text-muted">Only an owner can add an invoice series.</p>
				)}
				{seriesError ? <p className="text-sm text-red-800">{seriesError}</p> : null}
			</div>
			{data.length ? (
				data.map((row) => {
					const draft = drafts[row.id] ?? {};
					const prefix = draft.prefix ?? row.prefix;
					const pad = draft.pad_width ?? row.pad_width;
					const next = draft.next_seq ?? row.next_seq;
					const fyAware = draft.fy_aware ?? row.fy_aware;
					return (
						<div key={row.id} className="space-y-3 data-panel p-4">
							<p className="text-xs font-semibold uppercase tracking-wide text-muted">
								{row.document_type.replace('_', ' ')}
								{row.is_default ? ' · default' : ''}
								{row.next_number ? ` · next ${row.next_number}` : ''}
							</p>
							<Field label="Prefix">
								<Input
									value={prefix}
									onChange={(e) =>
										setDrafts({ ...drafts, [row.id]: { ...draft, prefix: e.target.value } })
									}
								/>
							</Field>
							<div className="grid grid-cols-2 gap-3">
								<Field label="Next sequence">
									<Input
										type="number"
										value={String(next)}
										onChange={(e) =>
											setDrafts({
												...drafts,
												[row.id]: { ...draft, next_seq: Number(e.target.value) },
											})
										}
									/>
								</Field>
								<Field label="Pad width">
									<Input
										type="number"
										value={String(pad)}
										onChange={(e) =>
											setDrafts({
												...drafts,
												[row.id]: { ...draft, pad_width: Number(e.target.value) },
											})
										}
									/>
								</Field>
							</div>
							<label className="flex items-center gap-2 text-sm">
								<input
									type="checkbox"
									checked={fyAware}
									onChange={(e) =>
										setDrafts({ ...drafts, [row.id]: { ...draft, fy_aware: e.target.checked } })
									}
								/>
								Include financial year in the number
							</label>
							{isOwner ? (
							<div className="flex flex-wrap gap-2">
								<Button
									variant="dark"
									disabled={update.isPending}
									onClick={() => {
										setSeriesError('');
										void update
											.mutateAsync({
												id: row.id,
												prefix,
												next_seq: Number(next),
												pad_width: Number(pad),
												fy_aware: fyAware,
											})
											.catch((err: unknown) =>
												setSeriesError(apiErrorMessage(err, 'Could not save this series')),
											);
									}}
								>
									Save series
								</Button>
								{seriesError ? <p className="text-sm text-red-800">{seriesError}</p> : null}
								{row.is_default ? null : (
									<Button
										variant="ghost"
										disabled={update.isPending}
										onClick={() => void update.mutateAsync({ id: row.id, is_default: true })}
									>
										Make default
									</Button>
								)}
							</div>
							) : (
								<p className="text-xs text-muted">Only an owner can change invoice series.</p>
							)}
						</div>
					);
				})
			) : (
				<p className="data-panel px-4 py-6 text-sm text-muted">
					Series will appear after the first invoice number preview.
				</p>
			)}
		</div>
	);
}

function syncLine(run: SyncRun | undefined) {
	if (!run) return 'Not run yet';
	const summary = run.summary ?? {};
	if (run.connector === 'payments') {
		return `${run.status} · checked ${summary.checked ?? 0} · settled ${summary.settled ?? 0}`;
	}
	if (run.connector === 'whatsapp') {
		return `${run.status} · ${summary.pending ?? 0} reminders ready`;
	}
	return `${run.status} · ${summary.events ?? 0} calendar events`;
}

function WhatsAppSendButton({ phone, message }: { phone?: string | null; message: string }) {
	const api = useSafeQuery(['whatsapp-api'], v2.whatsappApi, {
		enabled: false,
		connected: false,
		phone_number_id: '',
		token_set: false,
	});
	const send = useApiMutation(v2.sendWhatsapp, []);
	const [note, setNote] = useState('');
	if (!api.data?.enabled) return null;
	return (
		<div className="mt-2">
			<Button
				variant="ghost"
				disabled={send.isPending || !phone || !message.trim()}
				onClick={() => {
					setNote('');
					void send
						.mutateAsync({ phone: phone || '', message })
						.then((result) =>
							setNote(
								result.channel === 'whatsapp_template'
									? 'Sent with the follow-up template.'
									: 'Sent on WhatsApp.',
							),
						)
						.catch((err: unknown) => setNote(apiErrorMessage(err, 'Could not send this WhatsApp message')));
				}}
			>
				{send.isPending ? 'Sending…' : 'Send on WhatsApp'}
			</Button>
			{note ? <p className="mt-1 text-xs text-muted">{note}</p> : null}
		</div>
	);
}

function EinvoiceConnect({ isOwner, onError }: { isOwner: boolean; onError: (message: string) => void }) {
	const einvoiceApi = useSafeQuery(['einvoice-api'], v2.einvoiceApi, {
		platform_ready: false,
		environment: 'sandbox',
		enabled: false,
		connected: false,
		username: '',
		password_set: false,
	});
	const save = useApiMutation(v2.saveEinvoiceApi, ['einvoice-api']);
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [testNote, setTestNote] = useState('');
	const [testing, setTesting] = useState(false);

	return (
		<div className="data-panel space-y-3 px-4 py-4">
			<p className="text-sm font-semibold">NIC e-invoice</p>
			<p className="text-xs text-muted">
				{einvoiceApi.data?.platform_ready
					? `Undash ERP credentials are configured for ${einvoiceApi.data.environment}. Save the API username and password this company created on the e-invoice portal for EUP.`
					: 'NIC ERP registration is not finished on the server yet. After Undash receives the sandbox client ID, secret, and public key, this company can save its e-invoice API user here.'}
			</p>
			{isOwner ? (
				<>
					<Field label="API username">
						<Input
							value={username || einvoiceApi.data?.username || ''}
							onChange={(e) => setUsername(e.target.value)}
							autoComplete="off"
						/>
					</Field>
					<Field label="API password">
						<Input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder={einvoiceApi.data?.password_set ? 'Saved' : ''}
							autoComplete="new-password"
						/>
					</Field>
					<Button
						variant="dark"
						disabled={save.isPending}
						onClick={() => {
							onError('');
							void save
								.mutateAsync({
									username: username || einvoiceApi.data?.username || '',
									password: password || undefined,
									enabled: true,
								})
								.then(() => setPassword(''))
								.catch((err: unknown) => onError(apiErrorMessage(err, 'Could not save the e-invoice API user')));
						}}
					>
						{save.isPending ? 'Saving…' : 'Save e-invoice API'}
					</Button>
					<Button
						variant="ghost"
						disabled={testing || !einvoiceApi.data?.connected}
						onClick={() => {
							onError('');
							setTestNote('');
							setTesting(true);
							void v2
								.testEinvoiceApi()
								.then((result) =>
									setTestNote(`NIC accepted the API user for ${result.gstin} on ${result.environment}.`),
								)
								.catch((err: unknown) => onError(apiErrorMessage(err, 'Could not test the e-invoice API user')))
								.finally(() => setTesting(false));
						}}
					>
						{testing ? 'Testing…' : 'Test connection'}
					</Button>
					{testNote ? <p className="text-xs text-teal-deep">{testNote}</p> : null}
				</>
			) : (
				<p className="text-xs text-muted">Only an owner can save the e-invoice API user.</p>
			)}
		</div>
	);
}

function ConnectSection() {
	const isOwner = useIsOwner();
	const hooks = useSafeQuery(['webhooks'], v2.webhooks, [] as OutboundWebhook[]);
	const feed = useSafeQuery(['calendar-feed'], v2.calendarFeed, { url: '' });
	const sync = useSafeQuery(['integration-sync'], v2.syncRuns, {
		connectors: [],
		latest: {},
		runs: [],
	} as SyncRuns);
	const create = useApiMutation(v2.createWebhook, ['webhooks']);
	const remove = useApiMutation(v2.deleteWebhook, ['webhooks']);
	const rotate = useApiMutation(() => v2.rotateCalendarFeed(), ['calendar-feed']);
	const runSync = useApiMutation((connector: SyncConnector) => v2.runSync(connector), [
		'integration-sync',
		'invoices',
		'reminders',
		'calendar-feed',
		'home',
	]);
	const [url, setUrl] = useState('');
	const [secret, setSecret] = useState<string | null>(null);
	const [connectError, setConnectError] = useState('');
	const whatsappApi = useSafeQuery(['whatsapp-api'], v2.whatsappApi, {
		enabled: false,
		connected: false,
		phone_number_id: '',
		token_set: false,
		template_language: 'en',
		invoice_template: '',
		task_template: '',
		interview_template: '',
		followup_template: '',
		auto_send_reminders: false,
	});
	const saveWhatsapp = useApiMutation(v2.saveWhatsappApi, ['whatsapp-api']);
	const [waPhoneId, setWaPhoneId] = useState('');
	const [waToken, setWaToken] = useState('');
	const [invoiceTemplate, setInvoiceTemplate] = useState('');
	const [taskTemplate, setTaskTemplate] = useState('');
	const [interviewTemplate, setInterviewTemplate] = useState('');
	const [followupTemplate, setFollowupTemplate] = useState('');
	const [autoSendReminders, setAutoSendReminders] = useState<boolean | null>(null);
	const [templateLanguage, setTemplateLanguage] = useState('');
	const latest = sync.data?.latest ?? {};

	return (
		<div className="space-y-4">
			{connectError ? <p className="text-sm text-red-800">{connectError}</p> : null}
			<div className="data-panel space-y-3 px-4 py-4">
				<p className="text-sm font-semibold">WhatsApp Cloud API</p>
				<p className="text-xs text-muted">
					Save this company’s WhatsApp phone number id and access token. Follow-up texts need an open
					24-hour chat. Approved templates can send invoice, task, and interview reminders after that
					window. The token is not shown again.
				</p>
				<details className="rounded-xl border border-line bg-canvas px-3 py-2">
					<summary className="cursor-pointer text-sm font-semibold">How to create the API token</summary>
					<div className="mt-3">
						<WhatsAppSetupGuide compact />
					</div>
				</details>
				<p className="text-xs text-muted">
					{whatsappApi.data?.connected
						? `Connected${whatsappApi.data.phone_number_id ? ` · ${whatsappApi.data.phone_number_id}` : ''}`
						: 'Not connected. Drafts still open WhatsApp.'}
				</p>
				{isOwner ? (
					<>
						<Field label="Phone number id">
							<Input
								value={waPhoneId || whatsappApi.data?.phone_number_id || ''}
								onChange={(e) => setWaPhoneId(e.target.value)}
							/>
						</Field>
						<Field label="Access token">
							<Input
								type="password"
								value={waToken}
								onChange={(e) => setWaToken(e.target.value)}
								placeholder={whatsappApi.data?.token_set ? 'Saved' : 'Paste the Cloud API token'}
							/>
						</Field>
						<p className="text-xs text-muted">
							Create these templates in Meta and wait until they are approved. Invoice body:
							company, invoice number, amount due. Task body: company, task title. Interview body:
							candidate name, company. Language is usually en.
						</p>
						<Field label="Template language">
							<Input
								value={templateLanguage || whatsappApi.data?.template_language || 'en'}
								onChange={(e) => setTemplateLanguage(e.target.value)}
							/>
						</Field>
						<Field label="Invoice reminder template">
							<Input
								value={invoiceTemplate || whatsappApi.data?.invoice_template || ''}
								onChange={(e) => setInvoiceTemplate(e.target.value)}
								placeholder="eup_invoice_reminder"
							/>
						</Field>
						<Field label="Task reminder template">
							<Input
								value={taskTemplate || whatsappApi.data?.task_template || ''}
								onChange={(e) => setTaskTemplate(e.target.value)}
								placeholder="eup_task_reminder"
							/>
						</Field>
						<Field label="Interview reminder template">
							<Input
								value={interviewTemplate || whatsappApi.data?.interview_template || ''}
								onChange={(e) => setInterviewTemplate(e.target.value)}
								placeholder="eup_interview_reminder"
							/>
						</Field>
						<Field label="Follow-up template">
							<Input
								value={followupTemplate || whatsappApi.data?.followup_template || ''}
								onChange={(e) => setFollowupTemplate(e.target.value)}
								placeholder="eup_follow_up"
							/>
						</Field>
						<p className="text-xs text-muted">
							The follow-up template body should be {'{{1}}'}. EUP puts the draft message in that
							slot when the 24-hour chat window is closed.
						</p>
						<label className="flex items-center gap-2 text-sm">
							<input
								type="checkbox"
								checked={autoSendReminders ?? Boolean(whatsappApi.data?.auto_send_reminders)}
								onChange={(e) => setAutoSendReminders(e.target.checked)}
							/>
							Send due reminders automatically every 15 minutes
						</label>
						<Button
							variant="dark"
							disabled={saveWhatsapp.isPending}
							onClick={() => {
								setConnectError('');
								void saveWhatsapp
									.mutateAsync({
										phone_number_id: waPhoneId || whatsappApi.data?.phone_number_id || '',
										access_token: waToken || undefined,
										enabled: true,
										template_language: templateLanguage || whatsappApi.data?.template_language || 'en',
										invoice_template: invoiceTemplate || whatsappApi.data?.invoice_template || '',
										task_template: taskTemplate || whatsappApi.data?.task_template || '',
										interview_template: interviewTemplate || whatsappApi.data?.interview_template || '',
										followup_template: followupTemplate || whatsappApi.data?.followup_template || '',
										auto_send_reminders: autoSendReminders ?? Boolean(whatsappApi.data?.auto_send_reminders),
									})
									.then(() => setWaToken(''))
									.catch((err: unknown) =>
										setConnectError(apiErrorMessage(err, 'Could not save WhatsApp API')),
									);
							}}
						>
							{saveWhatsapp.isPending ? 'Saving…' : 'Save WhatsApp API'}
						</Button>
					</>
				) : (
					<p className="text-xs text-muted">Only an owner can connect WhatsApp.</p>
				)}
			</div>
			<EinvoiceConnect isOwner={isOwner} onError={setConnectError} />
			<div className="data-panel space-y-3 px-4 py-4">
				<p className="text-sm font-semibold">Sync named connectors</p>
				<p className="text-xs text-muted">
					Refresh merchant payment links, prepare WhatsApp reminders, and rebuild the Google Calendar
					feed. This does not send WhatsApp messages or sign in to Google.
				</p>
				<div className="flex flex-wrap gap-2">
					<Button
						variant="dark"
						disabled={runSync.isPending}
						onClick={() => {
							setConnectError('');
							void runSync.mutateAsync('all').catch((err: unknown) =>
								setConnectError(apiErrorMessage(err, 'Could not sync connectors')),
							);
						}}
					>
						Sync all
					</Button>
					<Button
						variant="ghost"
						disabled={runSync.isPending}
						onClick={() => {
							setConnectError('');
							void runSync.mutateAsync('payments').catch((err: unknown) =>
								setConnectError(apiErrorMessage(err, 'Could not sync payments')),
							);
						}}
					>
						Payments
					</Button>
					<Button
						variant="ghost"
						disabled={runSync.isPending}
						onClick={() => {
							setConnectError('');
							void runSync.mutateAsync('whatsapp').catch((err: unknown) =>
								setConnectError(apiErrorMessage(err, 'Could not sync WhatsApp reminders')),
							);
						}}
					>
						WhatsApp
					</Button>
					<Button
						variant="ghost"
						disabled={runSync.isPending}
						onClick={() => {
							setConnectError('');
							void runSync.mutateAsync('google_calendar').catch((err: unknown) =>
								setConnectError(apiErrorMessage(err, 'Could not sync the calendar feed')),
							);
						}}
					>
						Google Calendar
					</Button>
				</div>
				<ul className="space-y-1 text-xs text-muted">
					<li>Payments: {syncLine(latest.payments)}</li>
					<li>WhatsApp: {syncLine(latest.whatsapp)}</li>
					<li>Google Calendar: {syncLine(latest.google_calendar)}</li>
				</ul>
				{latest.payments?.summary.errors?.length ? (
					<p className="text-xs text-muted">{latest.payments.summary.errors[0]}</p>
				) : null}
				{latest.whatsapp?.summary.note ? <p className="text-xs text-muted">{latest.whatsapp.summary.note}</p> : null}
			</div>
			<div className="data-panel space-y-3 px-4 py-4">
				<p className="text-sm font-semibold">Google Calendar subscribe link</p>
				<p className="text-xs text-muted">
					Add this URL in Google Calendar → Other calendars → From URL. It publishes open tasks with a
					due time and confirmed bookings. Two-way Google sync needs a Google OAuth client, which is not
					configured here.
				</p>
				<p className="break-all text-xs">{feed.data?.url || 'Loading feed…'}</p>
				<div className="flex flex-wrap gap-2">
					<Button
						variant="ghost"
						disabled={!feed.data?.url}
						onClick={() => void navigator.clipboard.writeText(feed.data?.url ?? '')}
					>
						Copy feed URL
					</Button>
					{isOwner ? (
					<Button
						variant="ghost"
						onClick={() => {
							if (!window.confirm('Rotate the calendar feed URL? The old link will stop working.')) return;
							setConnectError('');
							void rotate.mutateAsync().catch((err: unknown) =>
								setConnectError(apiErrorMessage(err, 'Could not rotate the calendar feed')),
							);
						}}
					>
						Rotate URL
					</Button>
					) : null}
				</div>
			</div>
			<div className="data-panel space-y-3 px-4 py-4">
				<p className="text-sm font-semibold">Outbound webhooks</p>
				<p className="text-xs text-muted">
					HTTPS endpoints receive form submitted, invoice paid, lead stage changed, and booking
					confirmed. The signing secret is shown once.
				</p>
				<div className="flex flex-wrap gap-2">
					<Input
						value={url}
						onChange={(e) => setUrl(e.target.value)}
						placeholder="https://example.com/eup-hook"
					/>
					{isOwner ? (
					<Button
						variant="ghost"
						disabled={!url.trim() || create.isPending}
						onClick={() => {
							setConnectError('');
							void create
								.mutateAsync(url.trim())
								.then((row) => {
									setSecret(row.secret ?? null);
									setUrl('');
								})
								.catch((err: unknown) =>
									setConnectError(apiErrorMessage(err, 'Could not add this webhook')),
								);
						}}
					>
						Add webhook
					</Button>
					) : (
						<p className="text-xs text-muted">Only an owner can add a webhook.</p>
					)}
				</div>
				{secret ? <p className="break-all text-xs">Signing secret: {secret}</p> : null}
				<ul className="space-y-2">
					{(hooks.data ?? []).map((hook) => (
						<li key={hook.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
							<span className="break-all">
								{hook.url}
								{hook.last_status ? ` · last ${hook.last_status}` : ''}
								{hook.last_error ? ` · ${hook.last_error}` : ''}
							</span>
							{isOwner ? (
							<button
								type="button"
								className="link-danger"
								onClick={() => {
									if (!window.confirm(`Delete webhook ${hook.url}?`)) return;
									setConnectError('');
									void remove.mutateAsync(hook.id).catch((err: unknown) =>
										setConnectError(apiErrorMessage(err, 'Could not delete this webhook')),
									);
								}}
							>
								Delete
							</button>
							) : null}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
