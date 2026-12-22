import { useMemo, useState } from 'react';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import { apiErrorMessage, v2, type Deal, type Lead } from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

const STAGES = ['qualified', 'proposal', 'negotiation', 'won', 'lost'] as const;

export function DealsPage() {
	const { data = [], isLoading } = useSafeQuery(['deals'], v2.deals, [] as Deal[]);
	const leads = useSafeQuery(['leads'], v2.leads, [] as Lead[]);
	const create = useApiMutation(v2.createDeal, ['deals']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Deal>) => v2.updateDeal(id, body),
		['deals'],
	);
	const remove = useApiMutation(v2.deleteDeal, ['deals']);
	const [open, setOpen] = useState(false);
	const [title, setTitle] = useState('');
	const [leadId, setLeadId] = useState('');
	const [amount, setAmount] = useState('');
	const [notes, setNotes] = useState('');
	const [dealError, setDealError] = useState('');

	const columns = useMemo(
		() =>
			STAGES.map((stage) => ({
				stage,
				items: data.filter((deal) => deal.stage === stage),
			})),
		[data],
	);

	const openTotal = data
		.filter((deal) => deal.stage !== 'won' && deal.stage !== 'lost')
		.reduce((sum, deal) => sum + Number(deal.amount ?? 0), 0);

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Deals"
				description="A single pipeline on top of leads: qualified through won or lost."
				actionLabel="New deal"
				onAction={() => setOpen(true)}
				toolbar={<p className="text-xs text-muted">Open pipeline ₹{openTotal.toLocaleString('en-IN')}</p>}
				isEmpty={!isLoading && !data.length}
				emptyTitle="No deals yet"
				emptyBody="Create a deal from a lead and move it across the pipeline."
			>
				{dealError ? <p className="mb-3 text-sm text-red-700">{dealError}</p> : null}
				<div className="grid gap-3 md:grid-cols-5">
					{columns.map((column) => (
						<section key={column.stage} className="data-panel min-h-40 px-3 py-3">
							<p className="text-xs font-bold uppercase tracking-wide text-muted">{column.stage}</p>
							<ul className="mt-2 space-y-2">
								{column.items.map((deal) => (
									<li key={deal.id} className="rounded-xl border border-line px-3 py-2">
										<p className="text-sm font-semibold">{deal.title}</p>
										<p className="text-xs text-muted">
											{deal.lead_name || 'No lead'}
											{deal.amount != null ? ` · ₹${Number(deal.amount).toLocaleString('en-IN')}` : ''}
										</p>
										<Select
											className="mt-2"
											value={deal.stage}
											onChange={(e) => {
												setDealError('');
												void update.mutateAsync({ id: deal.id, stage: e.target.value }).catch((err: unknown) => {
													setDealError(apiErrorMessage(err, 'Could not move this deal'));
												});
											}}
										>
											{STAGES.map((stage) => (
												<option key={stage} value={stage}>
													{stage}
												</option>
											))}
										</Select>
										<button
											type="button"
											className="link-danger mt-2 text-xs"
											onClick={() => {
												if (!window.confirm(`Delete deal “${deal.title}”?`)) return;
												void remove.mutateAsync(deal.id);
											}}
										>
											Delete
										</button>
									</li>
								))}
							</ul>
						</section>
					))}
				</div>
			</ModulePage>
			{open ? (
				<Modal
					title="New deal"
					onClose={() => setOpen(false)}
					busy={create.isPending}
					onSubmit={async () => {
						if (!title.trim()) {
							setDealError('Add a deal title.');
							return;
						}
						setDealError('');
						try {
							await create.mutateAsync({
								title: title.trim(),
								lead_id: leadId || undefined,
								amount: amount ? Number(amount) : undefined,
								notes: notes.trim() || undefined,
								stage: 'qualified',
							});
							setTitle('');
							setLeadId('');
							setAmount('');
							setNotes('');
							setOpen(false);
						} catch (err) {
							setDealError(apiErrorMessage(err, 'Could not save this deal'));
						}
					}}
				>
					<div className="space-y-3">
						{dealError ? <p className="text-sm text-red-700">{dealError}</p> : null}
						<Field label="Title">
							<Input value={title} onChange={(e) => setTitle(e.target.value)} />
						</Field>
						<Field label="Lead">
							<Select value={leadId} onChange={(e) => setLeadId(e.target.value)}>
								<option value="">No lead</option>
								{(leads.data ?? []).map((lead) => (
									<option key={lead.id} value={lead.id}>
										{lead.name}
									</option>
								))}
							</Select>
						</Field>
						<Field label="Amount (INR)">
							<Input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" />
						</Field>
						<Field label="Notes">
							<Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
						</Field>
					</div>
				</Modal>
			) : null}
		</>
	);
}
