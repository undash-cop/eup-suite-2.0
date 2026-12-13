import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import {
	downloadAuthenticatedCsv,
	openAuthenticatedDocument,
	v2,
	type ActivityEvent,
	type AiFollowUp,
	type Candidate,
	type Client,
	type FormDef,
	type FormField,
	type Invoice,
	type Job,
	type Lead,
	type MarketingList,
	type Organization,
	type OrgUser,
	type PaymentLink,
} from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

const LEAD_STAGES = ['new', 'contacted', 'qualified', 'won', 'lost'];
const ATS_STAGES = ['applied', 'screening', 'interview', 'offer', 'hired', 'rejected'];

function today() {
	return new Date().toISOString().slice(0, 10);
}

function formatActivity(event: ActivityEvent) {
	if (event.action === 'stage_change') {
		const from = String(event.payload.from ?? '?');
		const to = String(event.payload.to ?? '?');
		return `Stage ${from} → ${to}`;
	}
	if (event.action === 'created') {
		const source = event.payload.source ? ` via ${String(event.payload.source)}` : '';
		return `Lead created${source}`;
	}
	return event.action.split('_').join(' ');
}

export function LeadsPage() {
	const { data = [] } = useSafeQuery(['leads'], v2.leads, [] as Lead[]);
	const create = useApiMutation(v2.createLead, ['leads', 'home']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Lead>) => v2.updateLead(id, body),
		['leads', 'home'],
	);
	const remove = useApiMutation(v2.deleteLead, ['leads', 'home']);
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState({ name: '', email: '', phone: '', stage: 'new', source: '', company_name: '' });
	const [timelineLead, setTimelineLead] = useState<Lead | null>(null);
	const [activity, setActivity] = useState<ActivityEvent[]>([]);
	const [activityLoading, setActivityLoading] = useState(false);
	const [draft, setDraft] = useState<AiFollowUp | null>(null);

	const openTimeline = async (lead: Lead) => {
		setTimelineLead(lead);
		setDraft(null);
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
		const result = await v2.aiFollowUp({ entity: 'lead', entity_id: lead.id });
		setDraft(result);
		if (!timelineLead || timelineLead.id !== lead.id) {
			await openTimeline(lead);
			setDraft(result);
		}
	};

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Leads & Contacts"
				description="CRM lite — capture inbound interest and move stages."
				actionLabel="Add lead"
				onAction={() => {
					setForm({ name: '', email: '', phone: '', stage: 'new', source: '', company_name: '' });
					setOpen(true);
				}}
			>
				<div className="mb-4">
					<Button
						variant="ghost"
						onClick={() => void downloadAuthenticatedCsv('/exports/leads.csv', 'leads.csv')}
					>
						Export CSV
					</Button>
				</div>
				{data.length ? (
					<div className="overflow-hidden rounded-3xl border border-line bg-paper">
						<table className="w-full text-left text-sm">
							<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
								<tr>
									<th className="px-4 py-3">Name</th>
									<th className="px-4 py-3">Stage</th>
									<th className="px-4 py-3">Email</th>
									<th className="px-4 py-3">Source</th>
									<th className="px-4 py-3" />
								</tr>
							</thead>
							<tbody>
								{data.map((lead) => (
									<tr key={lead.id} className="border-t border-line">
										<td className="px-4 py-3 font-medium">{lead.name}</td>
										<td className="px-4 py-3">
											<Select
												value={lead.stage}
												onChange={(e) => void update.mutateAsync({ id: lead.id, stage: e.target.value })}
											>
												{LEAD_STAGES.map((s) => (
													<option key={s} value={s}>
														{s}
													</option>
												))}
											</Select>
										</td>
										<td className="px-4 py-3">{lead.email ?? '—'}</td>
										<td className="px-4 py-3">{lead.source ?? '—'}</td>
										<td className="px-4 py-3">
											<div className="flex flex-wrap gap-2">
												<button
													type="button"
													className="text-xs font-semibold text-teal-deep"
													onClick={() => void openTimeline(lead)}
												>
													Timeline
												</button>
												<button
													type="button"
													className="text-xs font-semibold text-teal-deep"
													onClick={() => void draftWhatsApp(lead)}
												>
													WhatsApp
												</button>
												<button
													type="button"
													className="text-xs font-semibold text-coral"
													onClick={() => void remove.mutateAsync(lead.id)}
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
			</ModulePage>
			{open ? (
				<Modal
					title="Add lead"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						await create.mutateAsync(form);
						setOpen(false);
					}}
				>
					<Field label="Name">
						<Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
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
					<Field label="Source">
						<Input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
					</Field>
				</Modal>
			) : null}
			{timelineLead ? (
				<Modal
					title={`${timelineLead.name} — activity`}
					onClose={() => {
						setTimelineLead(null);
						setDraft(null);
					}}
					busy={activityLoading}
					submitLabel="Close"
					onSubmit={async () => {
						setTimelineLead(null);
						setDraft(null);
					}}
				>
					{draft ? (
						<div className="mb-4 space-y-2 rounded-xl bg-mist px-3 py-3 text-sm">
							<p className="font-semibold text-teal-deep">{draft.summary}</p>
							<p className="whitespace-pre-wrap text-ink">{draft.message}</p>
							{draft.actions
								.filter((a) => a.href && a.href !== '#')
								.map((a) => (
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
						<p className="text-sm text-muted">Loading…</p>
					) : activity.length ? (
						<ul className="space-y-2">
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
						<p className="text-sm text-muted">No activity yet.</p>
					)}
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

export function FormsPage() {
	const { data = [] } = useSafeQuery(['forms'], v2.forms, [] as FormDef[]);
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
	const [title, setTitle] = useState('');
	const [fieldsText, setFieldsText] = useState(
		DEFAULT_FIELDS.map((f) => f.key).join(', '),
	);
	const [testId, setTestId] = useState<string | null>(null);
	const [testValues, setTestValues] = useState({ name: '', email: '', phone: '' });

	const parseFields = (): FormField[] => {
		const keys = fieldsText
			.split(',')
			.map((k) => k.trim())
			.filter(Boolean);
		if (!keys.length) return DEFAULT_FIELDS;
		return keys.map((key) => ({
			key,
			label: key.charAt(0).toUpperCase() + key.slice(1),
			type: key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text',
			required: key === 'name',
		}));
	};

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Forms & Capture"
				description="Publish capture forms that create leads. Public link: /f/{id}"
				actionLabel="New form"
				onAction={() => {
					setTitle('');
					setFieldsText(DEFAULT_FIELDS.map((f) => f.key).join(', '));
					setOpen(true);
				}}
			>
				{data.length ? (
					<div className="space-y-3">
						{data.map((form) => (
							<div
								key={form.id}
								className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-paper px-4 py-4"
							>
								<div>
									<p className="font-semibold">{form.title}</p>
									<p className="text-xs text-muted">
										{form.is_published ? 'Published' : 'Draft'} · {(form.fields ?? []).length || 3}{' '}
										fields · /f/{form.id.slice(0, 8)}…
									</p>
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
										onClick={() => {
											setTestId(form.id);
											setTestValues({ name: '', email: '', phone: '' });
										}}
									>
										Test submit
									</Button>
									<Button
										variant="ghost"
										onClick={() =>
											void update.mutateAsync({ id: form.id, is_published: !form.is_published })
										}
									>
										{form.is_published ? 'Unpublish' : 'Publish'}
									</Button>
									<Button variant="ghost" onClick={() => void remove.mutateAsync(form.id)}>
										Delete
									</Button>
								</div>
							</div>
						))}
					</div>
				) : null}
			</ModulePage>
			{open ? (
				<Modal
					title="New form"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						await create.mutateAsync({
							title,
							is_published: false,
							fields: parseFields(),
						});
						setOpen(false);
					}}
				>
					<Field label="Title">
						<Input value={title} onChange={(e) => setTitle(e.target.value)} />
					</Field>
					<Field label="Field keys (comma-separated)">
						<Input value={fieldsText} onChange={(e) => setFieldsText(e.target.value)} />
					</Field>
				</Modal>
			) : null}
			{testId ? (
				<Modal
					title="Test form → lead"
					onClose={() => setTestId(null)}
					busy={submit.isPending}
					onSubmit={async () => {
						await submit.mutateAsync({ id: testId, payload: testValues });
						setTestId(null);
					}}
				>
					<Field label="Name">
						<Input
							value={testValues.name}
							onChange={(e) => setTestValues({ ...testValues, name: e.target.value })}
						/>
					</Field>
					<Field label="Email">
						<Input
							value={testValues.email}
							onChange={(e) => setTestValues({ ...testValues, email: e.target.value })}
						/>
					</Field>
					<Field label="Phone">
						<Input
							value={testValues.phone}
							onChange={(e) => setTestValues({ ...testValues, phone: e.target.value })}
						/>
					</Field>
				</Modal>
			) : null}
		</>
	);
}

export function MarketingPage() {
	const { data = [] } = useSafeQuery(['marketing'], v2.marketingLists, [] as MarketingList[]);
	const leads = useSafeQuery(['leads'], v2.leads, [] as Lead[]);
	const create = useApiMutation(v2.createMarketingList, ['marketing']);
	const addMember = useApiMutation(
		({ listId, lead_id }: { listId: string; lead_id: string }) => v2.addMarketingMember(listId, lead_id),
		['marketing'],
	);
	const [open, setOpen] = useState(false);
	const [memberOpen, setMemberOpen] = useState<string | null>(null);
	const [name, setName] = useState('');
	const [leadId, setLeadId] = useState('');

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Marketing lite"
				description="Simple lists for nurture — add leads, not an ad platform."
				actionLabel="New list"
				onAction={() => setOpen(true)}
			>
				{data.length ? (
					<div className="grid gap-3 sm:grid-cols-2">
						{data.map((list) => (
							<div key={list.id} className="rounded-3xl border border-line bg-paper p-4">
								<p className="font-display text-lg font-bold">{list.name}</p>
								<p className="mt-1 text-sm text-muted">{list.member_count} members</p>
								<button
									type="button"
									className="mt-3 text-xs font-semibold text-teal-deep"
									onClick={() => {
										setMemberOpen(list.id);
										setLeadId(leads.data?.[0]?.id ?? '');
									}}
								>
									Add lead
								</button>
							</div>
						))}
					</div>
				) : null}
			</ModulePage>
			{open ? (
				<Modal
					title="New list"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						await create.mutateAsync({ name });
						setOpen(false);
						setName('');
					}}
				>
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
						await addMember.mutateAsync({ listId: memberOpen, lead_id: leadId });
						setMemberOpen(null);
					}}
				>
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
	const { data = [] } = useSafeQuery(['clients'], v2.clients, [] as Client[]);
	const create = useApiMutation(v2.createClient, ['clients']);
	const remove = useApiMutation(v2.deleteClient, ['clients']);
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState({ name: '', gstin: '', email: '', phone: '', state_code: '' });

	return (
		<>
			<ModulePage
				eyebrow="Money"
				title="Clients"
				description="Bill-to parties with GSTIN for invoices."
				actionLabel="Add client"
				onAction={() => setOpen(true)}
			>
				{data.length ? (
					<div className="overflow-hidden rounded-3xl border border-line bg-paper">
						<table className="w-full text-left text-sm">
							<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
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
											<button
												type="button"
												className="text-xs font-semibold text-coral"
												onClick={() => void remove.mutateAsync(client.id)}
											>
												Delete
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				) : null}
			</ModulePage>
			{open ? (
				<Modal
					title="Add client"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						await create.mutateAsync(form);
						setOpen(false);
					}}
				>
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
	const { data = [] } = useSafeQuery(['invoices'], v2.invoices, [] as Invoice[]);
	const create = useApiMutation(v2.createInvoice, ['invoices', 'home']);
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
	const [open, setOpen] = useState(false);
	const [clientId, setClientId] = useState('');
	const [number, setNumber] = useState('');
	const [issueDate, setIssueDate] = useState('');
	const [description, setDescription] = useState('Professional services');
	const [hsn, setHsn] = useState('998314');
	const [taxable, setTaxable] = useState('10000');
	const [place, setPlace] = useState('29');
	const [sameState, setSameState] = useState(true);
	const [creditFor, setCreditFor] = useState<Invoice | null>(null);
	const [creditAmount, setCreditAmount] = useState('');
	const [creditReason, setCreditReason] = useState('');
	const [payLink, setPayLink] = useState<PaymentLink | null>(null);
	const [invoiceDraft, setInvoiceDraft] = useState<AiFollowUp | null>(null);

	const linePreview = useMemo(() => {
		const value = Number(taxable) || 0;
		const half = sameState ? value * 0.09 : 0;
		const igst = sameState ? 0 : value * 0.18;
		return { value, cgst: half, sgst: half, igst, total: value + half + half + igst };
	}, [taxable, sameState]);

	const dueAmount = (inv: Invoice) => Math.max(0, Number(inv.total) - Number(inv.amount_paid ?? 0));
	const isCredit = (inv: Invoice) => (inv.document_type ?? 'tax_invoice') === 'credit_note';

	return (
		<>
			<ModulePage
				eyebrow="Money"
				title="GST Invoices"
				description="HSN/SAC lines with CGST/SGST/IGST breakup, UPI collect, credit notes, and print/PDF."
				actionLabel="Create invoice"
				onAction={() => {
					setClientId(clients.data?.[0]?.id ?? '');
					setNumber(`INV-${Date.now().toString().slice(-6)}`);
					setIssueDate(today());
					setDescription('Professional services');
					setHsn('998314');
					setTaxable('10000');
					setPlace('29');
					setSameState(true);
					setOpen(true);
				}}
			>
				<div className="mb-4">
					<Button
						variant="ghost"
						onClick={() => void downloadAuthenticatedCsv('/exports/invoices.csv', 'invoices.csv')}
					>
						Export CSV
					</Button>
				</div>
				{data.length ? (
					<div className="overflow-hidden rounded-3xl border border-line bg-paper">
						<table className="w-full text-left text-sm">
							<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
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
								{data.map((inv) => (
									<tr key={inv.id} className="border-t border-line">
										<td className="px-4 py-3 font-medium">{inv.number}</td>
										<td className="px-4 py-3 text-xs uppercase tracking-wide text-muted">
											{isCredit(inv) ? 'Credit' : 'Tax'}
										</td>
										<td className="px-4 py-3">{inv.client_name}</td>
										<td className="px-4 py-3">₹{Number(inv.total).toLocaleString('en-IN')}</td>
										<td className="px-4 py-3">{inv.payment_status}</td>
										<td className="px-4 py-3">{inv.issue_date}</td>
										<td className="px-4 py-3">
											<div className="flex flex-wrap gap-2">
												<button
													type="button"
													className="text-xs font-semibold text-teal-deep"
													onClick={() => void openAuthenticatedDocument(`/invoices/${inv.id}/pdf`)}
												>
													PDF
												</button>
												{!isCredit(inv) && inv.payment_status !== 'paid' ? (
													<>
														<button
															type="button"
															className="text-xs font-semibold text-teal-deep"
															onClick={() =>
																void pay.mutateAsync({
																	id: inv.id,
																	amount: dueAmount(inv),
																	paid_on: today(),
																	method: 'upi',
																})
															}
														>
															Mark paid
														</button>
														<button
															type="button"
															className="text-xs font-semibold text-teal-deep"
															onClick={async () => {
																setInvoiceDraft(null);
																setPayLink(await v2.paymentLink(inv.id));
															}}
														>
															Pay link
														</button>
														<button
															type="button"
															className="text-xs font-semibold text-teal-deep"
															onClick={async () => {
																setPayLink(null);
																setInvoiceDraft(
																	await v2.aiFollowUp({ entity: 'invoice', entity_id: inv.id }),
																);
															}}
														>
															WhatsApp
														</button>
													</>
												) : null}
												{!isCredit(inv) ? (
													<button
														type="button"
														className="text-xs font-semibold text-teal-deep"
														onClick={() => {
															setCreditFor(inv);
															setCreditAmount(String(dueAmount(inv) || inv.total));
															setCreditReason(`Credit against ${inv.number}`);
														}}
													>
														Credit note
													</button>
												) : null}
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				) : null}
			</ModulePage>
			{open ? (
				<Modal
					title="Create GST invoice"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						await create.mutateAsync({
							client_id: clientId,
							number,
							issue_date: issueDate,
							place_of_supply: place,
							lines: [
								{
									description,
									hsn_sac: hsn,
									quantity: 1,
									rate: linePreview.value,
									taxable_value: linePreview.value,
									cgst_rate: sameState ? 9 : 0,
									sgst_rate: sameState ? 9 : 0,
									igst_rate: sameState ? 0 : 18,
									cgst_amount: linePreview.cgst,
									sgst_amount: linePreview.sgst,
									igst_amount: linePreview.igst,
								},
							],
						});
						setOpen(false);
					}}
				>
					<Field label="Client">
						<Select value={clientId} onChange={(e) => setClientId(e.target.value)}>
							{(clients.data ?? []).map((c) => (
								<option key={c.id} value={c.id}>
									{c.name}
								</option>
							))}
						</Select>
					</Field>
					<Field label="Invoice number">
						<Input value={number} onChange={(e) => setNumber(e.target.value)} />
					</Field>
					<Field label="Issue date">
						<Input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
					</Field>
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
					<Field label="Line description">
						<Input value={description} onChange={(e) => setDescription(e.target.value)} />
					</Field>
					<Field label="HSN/SAC">
						<Input value={hsn} onChange={(e) => setHsn(e.target.value)} />
					</Field>
					<Field label="Taxable value (₹)">
						<Input type="number" value={taxable} onChange={(e) => setTaxable(e.target.value)} />
					</Field>
					<p className="rounded-xl bg-mist px-3 py-2 text-xs text-muted">
						CGST ₹{linePreview.cgst.toFixed(2)} · SGST ₹{linePreview.sgst.toFixed(2)} · IGST ₹
						{linePreview.igst.toFixed(2)} · Total ₹{linePreview.total.toFixed(2)}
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
						await credit.mutateAsync({
							id: creditFor.id,
							amount: Number(creditAmount),
							reason: creditReason || undefined,
							issue_date: today(),
						});
						setCreditFor(null);
					}}
				>
					<Field label="Amount (₹)">
						<Input type="number" value={creditAmount} onChange={(e) => setCreditAmount(e.target.value)} />
					</Field>
					<Field label="Reason">
						<Textarea value={creditReason} onChange={(e) => setCreditReason(e.target.value)} />
					</Field>
				</Modal>
			) : null}
			{payLink ? (
				<Modal
					title="Payment link"
					onClose={() => setPayLink(null)}
					submitLabel="Close"
					onSubmit={() => setPayLink(null)}
				>
					<p className="text-sm text-muted">{payLink.message}</p>
					<p className="font-display text-2xl font-bold">
						₹{Number(payLink.amount).toLocaleString('en-IN')}
					</p>
					<div className="flex flex-wrap gap-3 text-sm">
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
						{payLink.razorpay_stub_url ? (
							<a
								href={payLink.razorpay_stub_url}
								target="_blank"
								rel="noreferrer"
								className="font-semibold text-teal-deep underline"
							>
								Razorpay stub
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
					{invoiceDraft.actions
						.filter((a) => a.href && a.href !== '#')
						.map((a) => (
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
		</>
	);
}

export function AtsPage() {
	const jobs = useSafeQuery(['jobs'], v2.jobs, [] as Job[]);
	const candidates = useSafeQuery(['candidates'], v2.candidates, [] as Candidate[]);
	const createJob = useApiMutation(v2.createJob, ['jobs', 'home']);
	const updateJob = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Job>) => v2.updateJob(id, body),
		['jobs', 'home'],
	);
	const createCandidate = useApiMutation(v2.createCandidate, ['candidates', 'home']);
	const updateCandidate = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Candidate>) => v2.updateCandidate(id, body),
		['candidates', 'home'],
	);
	const [jobOpen, setJobOpen] = useState(false);
	const [candOpen, setCandOpen] = useState(false);
	const [notesOpen, setNotesOpen] = useState<Candidate | null>(null);
	const [candDraft, setCandDraft] = useState<AiFollowUp | null>(null);
	const [jobTitle, setJobTitle] = useState('');
	const [jobDescription, setJobDescription] = useState('');
	const [cand, setCand] = useState({
		name: '',
		email: '',
		phone: '',
		job_id: '',
		stage: 'applied',
		notes: '',
	});
	const [notes, setNotes] = useState('');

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
			>
				<div className="space-y-6">
					<div className="flex justify-end">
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
					</div>
					{(jobs.data?.length ?? 0) > 0 ? (
						<div className="grid gap-3 md:grid-cols-2">
							{(jobs.data ?? []).map((job) => (
								<div key={job.id} className="rounded-3xl border border-line bg-paper p-4">
									<p className="font-display text-lg font-bold">{job.title}</p>
									<p className="text-xs text-muted">{job.status}</p>
									{job.description ? <p className="mt-2 text-sm text-muted">{job.description}</p> : null}
									{job.status === 'open' ? (
										<button
											type="button"
											className="mt-3 text-xs font-semibold text-coral"
											onClick={() => void updateJob.mutateAsync({ id: job.id, status: 'closed' })}
										>
											Close opening
										</button>
									) : null}
								</div>
							))}
						</div>
					) : null}
					{(candidates.data?.length ?? 0) > 0 ? (
						<div className="overflow-hidden rounded-3xl border border-line bg-paper">
							<table className="w-full text-left text-sm">
								<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
									<tr>
										<th className="px-4 py-3">Candidate</th>
										<th className="px-4 py-3">Stage</th>
										<th className="px-4 py-3">Email</th>
										<th className="px-4 py-3" />
									</tr>
								</thead>
								<tbody>
									{(candidates.data ?? []).map((c) => (
										<tr key={c.id} className="border-t border-line">
											<td className="px-4 py-3 font-medium">{c.name}</td>
											<td className="px-4 py-3">
												<Select
													value={c.stage}
													onChange={(e) =>
														void updateCandidate.mutateAsync({ id: c.id, stage: e.target.value })
													}
												>
													{ATS_STAGES.map((s) => (
														<option key={s} value={s}>
															{s}
														</option>
													))}
												</Select>
											</td>
											<td className="px-4 py-3">{c.email ?? '—'}</td>
											<td className="px-4 py-3">
												<div className="flex flex-wrap gap-2">
													<button
														type="button"
														className="text-xs font-semibold text-teal-deep"
														onClick={() => {
															setNotesOpen(c);
															setNotes(c.notes ?? '');
														}}
													>
														{c.notes ? 'Notes' : 'Add notes'}
													</button>
													<button
														type="button"
														className="text-xs font-semibold text-teal-deep"
														onClick={async () => {
															setCandDraft(
																await v2.aiFollowUp({ entity: 'candidate', entity_id: c.id }),
															);
														}}
													>
														WhatsApp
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
			{candDraft ? (
				<Modal
					title="WhatsApp draft"
					onClose={() => setCandDraft(null)}
					submitLabel="Close"
					onSubmit={() => setCandDraft(null)}
				>
					<p className="text-sm font-semibold text-teal-deep">{candDraft.summary}</p>
					<p className="whitespace-pre-wrap text-sm">{candDraft.message}</p>
					{candDraft.actions
						.filter((a) => a.href && a.href !== '#')
						.map((a) => (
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
		address: { line1: '' },
		bank_upi: { upi: '', whatsapp: '', bank_account: '', ifsc: '' },
	};
	const { data } = useSafeQuery(['organization'], v2.organization, empty);
	const update = useApiMutation(v2.updateOrganization, ['organization']);
	const [form, setForm] = useState<Organization | null>(null);
	const current = form ?? data ?? empty;
	const bank = current.bank_upi ?? {};
	const address = current.address ?? {};

	return (
		<ModulePage
			eyebrow="Settings"
			title="Company master"
			description="GSTIN, address, UPI, and WhatsApp for invoices and nudges."
		>
			<div className="max-w-xl space-y-3 rounded-3xl border border-line bg-paper p-5">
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
				<Field label="Address line">
					<Input
						value={address.line1 ?? ''}
						onChange={(e) =>
							setForm({ ...current, address: { ...address, line1: e.target.value } })
						}
					/>
				</Field>
				<Field label="UPI VPA">
					<Input
						value={bank.upi ?? ''}
						onChange={(e) =>
							setForm({ ...current, bank_upi: { ...bank, upi: e.target.value } })
						}
						placeholder="company@upi"
					/>
				</Field>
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
				<Field label="WhatsApp business number">
					<Input
						value={bank.whatsapp ?? ''}
						onChange={(e) =>
							setForm({ ...current, bank_upi: { ...bank, whatsapp: e.target.value } })
						}
						placeholder="+91…"
					/>
				</Field>
				<Button
					variant="dark"
					disabled={update.isPending}
					onClick={() => void update.mutateAsync(current)}
				>
					{update.isPending ? 'Saving…' : 'Save company profile'}
				</Button>
			</div>

			<UsersSection />
		</ModulePage>
	);
}

function UsersSection() {
	const { data = [] } = useSafeQuery(['users'], v2.users, [] as OrgUser[]);
	const create = useApiMutation(v2.createUser, ['users']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<OrgUser>) => v2.updateUser(id, body),
		['users'],
	);
	const remove = useApiMutation(v2.deleteUser, ['users']);
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState({ name: '', email: '', role: 'member' });

	return (
		<div className="mt-8 max-w-xl space-y-3">
			<div className="flex items-end justify-between gap-3">
				<div>
					<p className="text-xs font-semibold uppercase tracking-wide text-muted">Users</p>
					<p className="mt-1 text-sm text-muted">Owner / Member seats for a 2–3 person team.</p>
				</div>
				<Button variant="ghost" onClick={() => setOpen(true)}>
					Invite
				</Button>
			</div>
			{data.length ? (
				<div className="overflow-hidden rounded-3xl border border-line bg-paper">
					<table className="w-full text-left text-sm">
						<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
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
										<Select
											value={user.role}
											onChange={(e) => void update.mutateAsync({ id: user.id, role: e.target.value })}
										>
											<option value="owner">owner</option>
											<option value="member">member</option>
										</Select>
									</td>
									<td className="px-4 py-3">{user.email}</td>
									<td className="px-4 py-3">
										<button
											type="button"
											className="text-xs font-semibold text-coral"
											onClick={() => void remove.mutateAsync(user.id)}
										>
											Remove
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			) : (
				<p className="rounded-3xl border border-dashed border-line px-4 py-6 text-sm text-muted">
					No seats loaded yet — invite your co-founder.
				</p>
			)}
			{open ? (
				<Modal
					title="Invite user"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						await create.mutateAsync(form);
						setOpen(false);
						setForm({ name: '', email: '', role: 'member' });
					}}
				>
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
