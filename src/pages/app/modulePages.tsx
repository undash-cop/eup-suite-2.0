import { useQuery } from '@tanstack/react-query';
import { ModulePage } from '@/components/ui/ModulePage';
import { ApiError, v2 } from '@/lib/api';

function useListQuery<T>(key: string, loader: () => Promise<T[]>) {
	return useQuery({
		queryKey: [key],
		queryFn: async () => {
			try {
				return await loader();
			} catch (err) {
				if (err instanceof ApiError) {
					return [] as T[];
				}
				throw err;
			}
		},
	});
}

function SimpleTable({
	headers,
	rows,
}: {
	headers: string[];
	rows: string[][];
}) {
	if (!rows.length) {
		return null;
	}
	return (
		<div className="overflow-hidden rounded-3xl border border-line bg-paper">
			<table className="w-full text-left text-sm">
				<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
					<tr>
						{headers.map((h) => (
							<th key={h} className="px-4 py-3 font-semibold">
								{h}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, i) => (
						<tr key={i} className="border-t border-line">
							{row.map((cell, j) => (
								<td key={j} className="px-4 py-3">
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export function TasksPage() {
	const { data = [] } = useListQuery('tasks', v2.tasks);
	return (
		<ModulePage
			eyebrow="Work"
			title="Tasks & Events"
			description="Founder-ready execution — owners, due dates, and what matters today."
			actionLabel="New task"
			emptyTitle="No tasks yet"
			emptyBody="Add the first task for your Pvt Ltd and keep the day moving."
		>
			{data.length ? (
				<SimpleTable
					headers={['Title', 'Status', 'Due']}
					rows={data.map((t) => [t.title, t.status, t.due_at ?? '—'])}
				/>
			) : null}
		</ModulePage>
	);
}

export function ProjectsPage() {
	const { data = [] } = useListQuery('projects', v2.projects);
	return (
		<ModulePage
			eyebrow="Work"
			title="Projects"
			description="Client and internal delivery containers with boards underneath."
			actionLabel="New project"
		>
			{data.length ? (
				<SimpleTable
					headers={['Name', 'Status', 'Code']}
					rows={data.map((p) => [p.name, p.status, p.short_name ?? '—'])}
				/>
			) : null}
		</ModulePage>
	);
}

export function TimesheetsPage() {
	const { data = [] } = useListQuery('timesheets', v2.timesheets);
	return (
		<ModulePage
			eyebrow="Work"
			title="Timesheets"
			description="Log hours against projects. Billable time feeds GST invoices later."
			actionLabel="Log time"
		>
			{data.length ? (
				<SimpleTable
					headers={['Date', 'Hours', 'Billable', 'Note']}
					rows={data.map((e) => [
						e.work_date,
						String(e.hours),
						e.billable ? 'Yes' : 'No',
						e.note ?? '—',
					])}
				/>
			) : null}
		</ModulePage>
	);
}

export function LeadsPage() {
	const { data = [] } = useListQuery('leads', v2.leads);
	return (
		<ModulePage
			eyebrow="Grow"
			title="Leads & Contacts"
			description="CRM lite — capture, stage, and follow up without HubSpot weight."
			actionLabel="Add lead"
		>
			{data.length ? (
				<SimpleTable
					headers={['Name', 'Stage', 'Email', 'Source']}
					rows={data.map((l) => [l.name, l.stage, l.email ?? '—', l.source ?? '—'])}
				/>
			) : null}
		</ModulePage>
	);
}

export function FormsPage() {
	const { data = [] } = useListQuery('forms', v2.forms);
	return (
		<ModulePage
			eyebrow="Grow"
			title="Forms & Capture"
			description="Publish forms that land as leads or ATS candidates."
			actionLabel="New form"
		>
			{data.length ? (
				<SimpleTable
					headers={['Title', 'Published']}
					rows={data.map((f) => [f.title, f.is_published ? 'Yes' : 'No'])}
				/>
			) : null}
		</ModulePage>
	);
}

export function MarketingPage() {
	const { data = [] } = useListQuery('marketing', v2.marketingLists);
	return (
		<ModulePage
			eyebrow="Grow"
			title="Marketing lite"
			description="Lists, tags, and nurture notes — not an ad platform."
			actionLabel="New list"
		>
			{data.length ? (
				<SimpleTable
					headers={['List', 'Members']}
					rows={data.map((m) => [m.name, String(m.member_count)])}
				/>
			) : null}
		</ModulePage>
	);
}

export function ClientsPage() {
	const { data = [] } = useListQuery('clients', v2.clients);
	return (
		<ModulePage
			eyebrow="Money"
			title="Clients"
			description="Bill-to parties with GSTIN — ready for invoices."
			actionLabel="Add client"
		>
			{data.length ? (
				<SimpleTable
					headers={['Name', 'GSTIN']}
					rows={data.map((c) => [c.name, c.gstin ?? '—'])}
				/>
			) : null}
		</ModulePage>
	);
}

export function InvoicesPage() {
	const { data = [] } = useListQuery('invoices', v2.invoices);
	return (
		<ModulePage
			eyebrow="Money"
			title="GST Invoices"
			description="Invoice series, HSN/SAC, CGST/SGST/IGST breakup, payment status."
			actionLabel="Create invoice"
		>
			{data.length ? (
				<SimpleTable
					headers={['Number', 'Client', 'Total', 'Status', 'Date']}
					rows={data.map((inv) => [
						inv.number,
						inv.client_name,
						`₹${inv.total}`,
						inv.payment_status,
						inv.issue_date,
					])}
				/>
			) : null}
		</ModulePage>
	);
}

export function AtsPage() {
	const jobs = useListQuery('jobs', v2.jobs);
	const candidates = useListQuery('candidates', v2.candidates);
	const hasData = (jobs.data?.length ?? 0) + (candidates.data?.length ?? 0) > 0;

	return (
		<ModulePage
			eyebrow="People"
			title="ATS"
			description="Job openings and a simple candidate pipeline for micro-teams."
			actionLabel="Post opening"
		>
			{hasData ? (
				<div className="space-y-6">
					<SimpleTable
						headers={['Job', 'Status']}
						rows={(jobs.data ?? []).map((j) => [j.title, j.status])}
					/>
					<SimpleTable
						headers={['Candidate', 'Stage']}
						rows={(candidates.data ?? []).map((c) => [c.name, c.stage])}
					/>
				</div>
			) : null}
		</ModulePage>
	);
}

export function SettingsPage() {
	const { data } = useQuery({
		queryKey: ['organization'],
		queryFn: async () => {
			try {
				return await v2.organization();
			} catch (err) {
				if (err instanceof ApiError) {
					return {
						legal_name: 'Your Pvt Ltd',
						gstin: null,
						cin: null,
					};
				}
				throw err;
			}
		},
	});

	return (
		<ModulePage
			eyebrow="Settings"
			title="Company & users"
			description="GSTIN, CIN, bank/UPI, logo, and Owner/Member seats."
		>
			<div className="grid gap-4 rounded-3xl border border-line bg-paper p-5 md:grid-cols-3">
				<div>
					<p className="text-xs uppercase tracking-wide text-muted">Legal name</p>
					<p className="mt-1 font-semibold">{data?.legal_name ?? '—'}</p>
				</div>
				<div>
					<p className="text-xs uppercase tracking-wide text-muted">GSTIN</p>
					<p className="mt-1 font-semibold">{data?.gstin ?? 'Not set'}</p>
				</div>
				<div>
					<p className="text-xs uppercase tracking-wide text-muted">CIN</p>
					<p className="mt-1 font-semibold">{data?.cin ?? 'Not set'}</p>
				</div>
			</div>
		</ModulePage>
	);
}
