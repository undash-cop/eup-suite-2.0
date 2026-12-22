import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import { apiErrorMessage, v2, type Client, type Estimate, type Organization } from '@/lib/api';
import { supplyDefaults } from '@/lib/gst';
import { indiaDateKey } from '@/lib/indiaDate';
import { useApiMutation, useSafeQuery } from '@/lib/query';

type DraftLine = { description: string; hsn_sac: string; qty: string; rate: string };

function blankLine(): DraftLine {
	return { description: '', hsn_sac: '', qty: '1', rate: '' };
}

function today() {
	return indiaDateKey();
}

const STATUSES = ['draft', 'sent', 'accepted', 'declined', 'converted'] as const;

export function EstimatesPage() {
	const clients = useSafeQuery(['clients'], v2.clients, [] as Client[]);
	const org = useSafeQuery(['organization'], v2.organization, null as Organization | null);
	const { data = [], isLoading } = useSafeQuery(['estimates'], v2.estimates, [] as Estimate[]);
	const create = useApiMutation(v2.createEstimate, ['estimates']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Estimate>) => v2.updateEstimate(id, body),
		['estimates'],
	);
	const remove = useApiMutation(v2.deleteEstimate, ['estimates']);
	const convert = useApiMutation(v2.convertEstimate, ['estimates', 'invoices', 'home', 'invoice-series']);

	const [open, setOpen] = useState(false);
	const [clientId, setClientId] = useState('');
	const [issueDate, setIssueDate] = useState('');
	const [validUntil, setValidUntil] = useState('');
	const [notes, setNotes] = useState('');
	const [place, setPlace] = useState('29');
	const [sameState, setSameState] = useState(true);
	const [lines, setLines] = useState<DraftLine[]>([blankLine()]);
	const [detail, setDetail] = useState<Estimate | null>(null);
	const [formError, setFormError] = useState('');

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

	const applyClientTax = (id: string) => {
		const client = (clients.data ?? []).find((row) => row.id === id);
		const next = supplyDefaults(org.data?.state_code, client?.state_code);
		setPlace(next.place);
		setSameState(next.sameState);
	};

	const openCreate = () => {
		const firstId = clients.data?.[0]?.id ?? '';
		setClientId(firstId);
		setIssueDate(today());
		setValidUntil('');
		setNotes('');
		applyClientTax(firstId);
		setLines([blankLine()]);
		setFormError('');
		setOpen(true);
	};

	const updateLine = (index: number, patch: Partial<DraftLine>) => {
		setLines((prev) => prev.map((line, i) => (i === index ? { ...line, ...patch } : line)));
	};

	return (
		<>
			<ModulePage
				eyebrow="Money"
				title="Estimates"
				description="Zoho-style quotations with GST lines — convert an accepted estimate into a tax invoice."
				actionLabel="New estimate"
				onAction={openCreate}
				toolbar={
					<Link className="link-action text-sm" to="/app/invoices">
						GST Invoices →
					</Link>
				}
				isEmpty={!isLoading && !data.length}
				emptyTitle="No estimates yet"
				emptyBody="Create a multi-line GST estimate, mark it sent/accepted, then convert to an invoice."
			>
				{formError ? <p className="mb-3 text-sm text-red-700">{formError}</p> : null}
				<div className="data-panel">
					<table className="data-table">
						<thead>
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
							{data.map((est) => (
								<tr key={est.id} className="border-t border-line">
									<td className="px-4 py-3 font-medium">{est.number}</td>
									<td className="px-4 py-3">{est.client_name}</td>
									<td className="px-4 py-3">₹{Number(est.total).toLocaleString('en-IN')}</td>
									<td className="px-4 py-3">
										{est.status === 'converted' ? (
											<span className="status-chip" data-tone="ok">
												converted
											</span>
										) : (
											<Select
												value={est.status}
												onChange={(e) => {
													setFormError('');
													void update.mutateAsync({ id: est.id, status: e.target.value }).catch((err: unknown) => {
														setFormError(apiErrorMessage(err, 'Could not update this estimate'));
													});
												}}
											>
												{STATUSES.filter((s) => s !== 'converted').map((s) => (
													<option key={s} value={s}>
														{s}
													</option>
												))}
											</Select>
										)}
									</td>
									<td className="px-4 py-3">{est.issue_date}</td>
									<td className="px-4 py-3">
										<div className="flex flex-wrap gap-2">
											<button
												type="button"
												className="link-action"
												onClick={async () => setDetail(await v2.estimate(est.id))}
											>
												View
											</button>
											{est.status !== 'converted' && est.status !== 'declined' ? (
												<button
													type="button"
													className="link-action"
													disabled={convert.isPending}
													onClick={() => {
													setFormError('');
													void convert.mutateAsync(est.id).catch((err: unknown) => {
														setFormError(apiErrorMessage(err, 'Could not convert this estimate'));
													});
												}}
												>
													Convert to invoice
												</button>
											) : null}
											{est.invoice_id ? (
												<Link className="link-action" to="/app/invoices">
													Invoice
												</Link>
											) : null}
											{est.status !== 'converted' ? (
												<button
													type="button"
													className="link-danger"
													onClick={() => {
														if (!window.confirm(`Delete estimate ${est.number}?`)) return;
														void remove.mutateAsync(est.id);
													}}
												>
													Delete
												</button>
											) : null}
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
					title="New GST estimate"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						setFormError('');
						try {
						await create.mutateAsync({
							client_id: clientId,
							issue_date: issueDate,
							valid_until: validUntil || undefined,
							place_of_supply: place,
							notes: notes.trim() || undefined,
							status: 'draft',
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
							setFormError(apiErrorMessage(err, 'Could not save this estimate'));
						}
					}}
				>
					{formError ? <p className="text-sm text-red-700">{formError}</p> : null}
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
					<div className="grid gap-3 sm:grid-cols-2">
						<Field label="Issue date">
							<Input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
						</Field>
						<Field label="Valid until">
							<Input type="date" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
						</Field>
					</div>
					<div className="grid gap-3 sm:grid-cols-2">
						<Field label="Place of supply">
							<Input value={place} onChange={(e) => setPlace(e.target.value)} />
						</Field>
						<Field label="Tax">
							<Select
								value={sameState ? 'intra' : 'inter'}
								onChange={(e) => setSameState(e.target.value === 'intra')}
							>
								<option value="intra">Intra-state (CGST+SGST)</option>
								<option value="inter">Inter-state (IGST)</option>
							</Select>
						</Field>
					</div>
					<p className="text-xs font-semibold text-muted">Lines</p>
					{lines.map((line, index) => (
						<div key={index} className="space-y-2 rounded-[var(--radius-control)] border border-line p-3">
							<Field label="Description">
								<Input
									value={line.description}
									onChange={(e) => updateLine(index, { description: e.target.value })}
								/>
							</Field>
							<div className="grid gap-2 sm:grid-cols-3">
								<Field label="HSN/SAC">
									<Input
										value={line.hsn_sac}
										onChange={(e) => updateLine(index, { hsn_sac: e.target.value })}
									/>
								</Field>
								<Field label="Qty">
									<Input value={line.qty} onChange={(e) => updateLine(index, { qty: e.target.value })} />
								</Field>
								<Field label="Rate">
									<Input
										value={line.rate}
										onChange={(e) => updateLine(index, { rate: e.target.value })}
									/>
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
					))}
					<Button variant="ghost" onClick={() => setLines((prev) => [...prev, blankLine()])}>
						Add line
					</Button>
					<p className="text-sm text-muted">
						Taxable ₹{linePreview.value.toLocaleString('en-IN')} · Tax ₹
						{(linePreview.cgst + linePreview.sgst + linePreview.igst).toLocaleString('en-IN')} · Total ₹
						{linePreview.total.toLocaleString('en-IN')}
					</p>
					<Field label="Notes">
						<Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
					</Field>
				</Modal>
			) : null}

			{detail ? (
				<Modal title={`Estimate ${detail.number}`} onClose={() => setDetail(null)} submitLabel="Close" onSubmit={() => setDetail(null)}>
					<p className="text-sm">
						{detail.client_name} · {detail.status} · ₹{Number(detail.total).toLocaleString('en-IN')}
					</p>
					<ul className="mt-3 space-y-2 text-sm">
						{(detail.lines ?? []).map((line) => (
							<li key={line.id} className="rounded-[var(--radius-control)] border border-line px-3 py-2">
								{line.description} · qty {Number(line.quantity)} × ₹
								{Number(line.rate).toLocaleString('en-IN')} = ₹
								{Number(line.taxable_value).toLocaleString('en-IN')}
							</li>
						))}
					</ul>
					{detail.notes ? <p className="mt-3 text-sm text-muted">{detail.notes}</p> : null}
				</Modal>
			) : null}
		</>
	);
}
