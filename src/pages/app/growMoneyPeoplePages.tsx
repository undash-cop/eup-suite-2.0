import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import {
	v2,
	type Candidate,
	type Client,
	type FormDef,
	type Invoice,
	type Job,
	type Lead,
	type MarketingList,
	type Organization,
} from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

const LEAD_STAGES = ['new', 'contacted', 'qualified', 'won', 'lost'];
const ATS_STAGES = ['applied', 'screening', 'interview', 'offer', 'hired', 'rejected'];

function today() {
	return new Date().toISOString().slice(0, 10);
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
											<button
												type="button"
												className="text-xs font-semibold text-coral"
												onClick={() => void remove.mutateAsync(lead.id)}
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
		</>
	);
}

export function FormsPage() {
	const { data = [] } = useSafeQuery(['forms'], v2.forms, [] as FormDef[]);
	const create = useApiMutation(v2.createForm, ['forms']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<FormDef>) => v2.updateForm(id, body),
		['forms'],
	);
	const remove = useApiMutation(v2.deleteForm, ['forms']);
	const [open, setOpen] = useState(false);
	const [title, setTitle] = useState('');

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Forms & Capture"
				description="Publish capture forms that feed leads."
				actionLabel="New form"
				onAction={() => {
					setTitle('');
					setOpen(true);
				}}
			>
				{data.length ? (
					<div className="space-y-3">
						{data.map((form) => (
							<div key={form.id} className="flex items-center justify-between rounded-3xl border border-line bg-paper px-4 py-4">
								<div>
									<p className="font-semibold">{form.title}</p>
									<p className="text-xs text-muted">{form.is_published ? 'Published' : 'Draft'}</p>
								</div>
								<div className="flex gap-2">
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
							fields: [
								{ key: 'name', label: 'Name', type: 'text' },
								{ key: 'email', label: 'Email', type: 'email' },
								{ key: 'phone', label: 'Phone', type: 'tel' },
							],
						});
						setOpen(false);
					}}
				>
					<Field label="Title">
						<Input value={title} onChange={(e) => setTitle(e.target.value)} />
					</Field>
				</Modal>
			) : null}
		</>
	);
}

export function MarketingPage() {
	const { data = [] } = useSafeQuery(['marketing'], v2.marketingLists, [] as MarketingList[]);
	const create = useApiMutation(v2.createMarketingList, ['marketing']);
	const [open, setOpen] = useState(false);
	const [name, setName] = useState('');

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Marketing lite"
				description="Simple lists for nurture — not an ad platform."
				actionLabel="New list"
				onAction={() => setOpen(true)}
			>
				{data.length ? (
					<div className="grid gap-3 sm:grid-cols-2">
						{data.map((list) => (
							<div key={list.id} className="rounded-3xl border border-line bg-paper p-4">
								<p className="font-display text-lg font-bold">{list.name}</p>
								<p className="mt-1 text-sm text-muted">{list.member_count} members</p>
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
	const [open, setOpen] = useState(false);
	const [clientId, setClientId] = useState('');
	const [number, setNumber] = useState('');
	const [issueDate, setIssueDate] = useState('');
	const [description, setDescription] = useState('Professional services');
	const [hsn, setHsn] = useState('998314');
	const [taxable, setTaxable] = useState('10000');
	const [place, setPlace] = useState('29');
	const sameState = true;

	const linePreview = useMemo(() => {
		const value = Number(taxable) || 0;
		const half = sameState ? value * 0.09 : 0;
		const igst = sameState ? 0 : value * 0.18;
		return { value, cgst: half, sgst: half, igst, total: value + half + half + igst };
	}, [taxable, sameState]);

	return (
		<>
			<ModulePage
				eyebrow="Money"
				title="GST Invoices"
				description="HSN/SAC lines with CGST/SGST/IGST breakup and payment status."
				actionLabel="Create invoice"
				onAction={() => {
					setClientId(clients.data?.[0]?.id ?? '');
					setNumber(`INV-${Date.now().toString().slice(-6)}`);
					setIssueDate(today());
					setDescription('Professional services');
					setHsn('998314');
					setTaxable('10000');
					setPlace('29');
					setOpen(true);
				}}
			>
				{data.length ? (
					<div className="overflow-hidden rounded-3xl border border-line bg-paper">
						<table className="w-full text-left text-sm">
							<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
								<tr>
									<th className="px-4 py-3">Number</th>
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
										<td className="px-4 py-3">{inv.client_name}</td>
										<td className="px-4 py-3">₹{Number(inv.total).toLocaleString('en-IN')}</td>
										<td className="px-4 py-3">{inv.payment_status}</td>
										<td className="px-4 py-3">{inv.issue_date}</td>
										<td className="px-4 py-3">
											{inv.payment_status !== 'paid' ? (
												<button
													type="button"
													className="text-xs font-semibold text-teal-deep"
													onClick={() =>
														void pay.mutateAsync({
															id: inv.id,
															amount: Number(inv.total),
															paid_on: today(),
															method: 'upi',
														})
													}
												>
													Mark paid
												</button>
											) : (
												'—'
											)}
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
		</>
	);
}

export function AtsPage() {
	const jobs = useSafeQuery(['jobs'], v2.jobs, [] as Job[]);
	const candidates = useSafeQuery(['candidates'], v2.candidates, [] as Candidate[]);
	const createJob = useApiMutation(v2.createJob, ['jobs', 'home']);
	const createCandidate = useApiMutation(v2.createCandidate, ['candidates', 'home']);
	const updateCandidate = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Candidate>) => v2.updateCandidate(id, body),
		['candidates', 'home'],
	);
	const [jobOpen, setJobOpen] = useState(false);
	const [candOpen, setCandOpen] = useState(false);
	const [jobTitle, setJobTitle] = useState('');
	const [cand, setCand] = useState({ name: '', email: '', phone: '', job_id: '', stage: 'applied' });

	return (
		<>
			<ModulePage
				eyebrow="People"
				title="ATS"
				description="Lean hiring pipeline from applied to hired."
				actionLabel="Post opening"
				onAction={() => setJobOpen(true)}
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
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : null}
				</div>
			</ModulePage>
			{jobOpen ? (
				<Modal
					title="Post opening"
					onClose={() => setJobOpen(false)}
					busy={createJob.isPending}
					onSubmit={async () => {
						await createJob.mutateAsync({ title: jobTitle, status: 'open' });
						setJobOpen(false);
						setJobTitle('');
					}}
				>
					<Field label="Role title">
						<Input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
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
				</Modal>
			) : null}
		</>
	);
}

export function SettingsPage() {
	const { data } = useSafeQuery(
		['organization'],
		v2.organization,
		{ legal_name: 'Your Pvt Ltd', gstin: null, cin: null } as Organization,
	);
	const update = useApiMutation(v2.updateOrganization, ['organization']);
	const [form, setForm] = useState<Organization | null>(null);
	const current = form ?? data ?? { legal_name: '', gstin: '', cin: '', state_code: '', trade_name: '' };

	return (
		<ModulePage
			eyebrow="Settings"
			title="Company & users"
			description="GSTIN, CIN, and company master for Indian Pvt Ltd invoicing."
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
				<Button
					variant="dark"
					disabled={update.isPending}
					onClick={() => void update.mutateAsync(current)}
				>
					{update.isPending ? 'Saving…' : 'Save company profile'}
				</Button>
			</div>
		</ModulePage>
	);
}
