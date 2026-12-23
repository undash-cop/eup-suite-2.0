import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import {
	apiErrorMessage,
	openCandidateResume,
	v2,
	type AiFollowUp,
	type BookingPage,
	type Candidate,
	type CandidateStageEvent,
	type Job,
	type Organization,
} from '@/lib/api';
import { cn } from '@/lib/cn';
import { followUpActions } from '@/lib/indiaDate';
import { useApiMutation, useSafeQuery } from '@/lib/query';

const ATS_STAGES = ['applied', 'screening', 'interview', 'offer', 'hired', 'rejected'] as const;
const WORKPLACE_TYPES = [
	{ value: 'onsite', label: 'On-site' },
	{ value: 'hybrid', label: 'Hybrid' },
	{ value: 'remote', label: 'Remote' },
] as const;
const EMPLOYMENT_TYPES = [
	{ value: 'full_time', label: 'Full-time' },
	{ value: 'part_time', label: 'Part-time' },
	{ value: 'contract', label: 'Contract' },
	{ value: 'internship', label: 'Internship' },
] as const;

type JobDraft = {
	title: string;
	department: string;
	location: string;
	workplace_type: string;
	employment_type: string;
	experience: string;
	salary_min: string;
	salary_max: string;
	salary_period: string;
	salary_visible: boolean;
	description: string;
	responsibilities: string;
	requirements: string;
	nice_to_have: string;
	benefits: string;
};

const emptyJob = (): JobDraft => ({
	title: '',
	department: '',
	location: '',
	workplace_type: '',
	employment_type: 'full_time',
	experience: '',
	salary_min: '',
	salary_max: '',
	salary_period: 'annual',
	salary_visible: false,
	description: '',
	responsibilities: '',
	requirements: '',
	nice_to_have: '',
	benefits: '',
});

function jobDraft(job?: Job | null): JobDraft {
	if (!job) return emptyJob();
	return {
		title: job.title,
		department: job.department ?? '',
		location: job.location ?? '',
		workplace_type: job.workplace_type ?? '',
		employment_type: job.employment_type ?? '',
		experience: job.experience ?? '',
		salary_min: job.salary_min != null ? String(job.salary_min) : '',
		salary_max: job.salary_max != null ? String(job.salary_max) : '',
		salary_period: job.salary_period || 'annual',
		salary_visible: Boolean(job.salary_visible),
		description: job.description ?? '',
		responsibilities: job.responsibilities ?? '',
		requirements: job.requirements ?? '',
		nice_to_have: job.nice_to_have ?? '',
		benefits: job.benefits ?? '',
	};
}

function jobPayload(draft: JobDraft) {
	const amount = (value: string) => (value.trim() ? Number(value) : null);
	return {
		title: draft.title.trim(),
		department: draft.department.trim() || null,
		location: draft.location.trim() || null,
		workplace_type: draft.workplace_type || null,
		employment_type: draft.employment_type || null,
		experience: draft.experience.trim() || null,
		salary_min: amount(draft.salary_min),
		salary_max: amount(draft.salary_max),
		salary_period: draft.salary_period || 'annual',
		salary_visible: draft.salary_visible,
		description: draft.description.trim() || null,
		responsibilities: draft.responsibilities.trim() || null,
		requirements: draft.requirements.trim() || null,
		nice_to_have: draft.nice_to_have.trim() || null,
		benefits: draft.benefits.trim() || null,
	};
}

function labelFor(options: ReadonlyArray<{ value: string; label: string }>, value?: string | null) {
	return options.find((item) => item.value === value)?.label ?? value ?? '';
}

function formatSalary(job: Pick<Job, 'salary_min' | 'salary_max' | 'salary_period'>) {
	if (job.salary_min == null && job.salary_max == null) return '';
	const money = (value: number) => `₹${value.toLocaleString('en-IN')}`;
	const range =
		job.salary_min != null && job.salary_max != null
			? `${money(job.salary_min)}–${money(job.salary_max)}`
			: money((job.salary_min ?? job.salary_max) as number);
	return `${range} ${job.salary_period === 'monthly' ? 'per month' : 'per year'}`;
}

function jobMeta(job: Job) {
	return [
		job.department,
		job.location,
		labelFor(WORKPLACE_TYPES, job.workplace_type),
		labelFor(EMPLOYMENT_TYPES, job.employment_type),
		job.experience,
	]
		.filter(Boolean)
		.join(' · ');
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

function AtsNav() {
	const items = [
		{ to: '/app/ats', label: 'Hiring summary', end: true },
		{ to: '/app/ats/jobs', label: 'Openings' },
		{ to: '/app/ats/candidates', label: 'Candidates' },
	];
	return (
		<nav className="mb-5 flex flex-wrap gap-1 border-b border-line pb-3" aria-label="ATS">
			{items.map((item) => (
				<NavLink
					key={item.to}
					to={item.to}
					end={item.end}
					className={({ isActive }) =>
						cn(
							'rounded-[var(--radius-control)] px-3 py-2 text-sm font-semibold transition',
							isActive ? 'bg-ink text-paper' : 'text-ink-soft hover:bg-mist',
						)
					}
				>
					{item.label}
				</NavLink>
			))}
		</nav>
	);
}

function BookingBanner() {
	const pages = useSafeQuery(['booking-pages'], v2.bookingPages, [] as BookingPage[]);
	const published = (pages.data ?? []).filter((page) => page.is_published && page.pipeline_target === 'candidate');
	if (!published.length) {
		return (
			<div className="mb-4 rounded-[var(--radius-control)] border border-line bg-mist/60 px-4 py-3 text-sm">
				<span className="text-muted">Share a Calendly-style link so guests book into this pipeline — </span>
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
				{published.map((page) => (
					<li key={page.id} className="flex flex-wrap items-center gap-3">
						<span>{page.title}</span>
						<button
							type="button"
							className="link-action"
							onClick={() => void navigator.clipboard.writeText(`${window.location.origin}/b/${page.id}`)}
						>
							Copy booking link
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

function JobFields({ draft, setDraft }: { draft: JobDraft; setDraft: (draft: JobDraft) => void }) {
	const set = (patch: Partial<JobDraft>) => setDraft({ ...draft, ...patch });
	return (
		<div className="space-y-3">
			<Field label="Role title">
				<Input value={draft.title} onChange={(e) => set({ title: e.target.value })} />
			</Field>
			<div className="grid gap-3 sm:grid-cols-2">
				<Field label="Department">
					<Input value={draft.department} onChange={(e) => set({ department: e.target.value })} />
				</Field>
				<Field label="Location">
					<Input value={draft.location} onChange={(e) => set({ location: e.target.value })} placeholder="Bengaluru" />
				</Field>
				<Field label="Workplace">
					<Select value={draft.workplace_type} onChange={(e) => set({ workplace_type: e.target.value })}>
						<option value="">Not set</option>
						{WORKPLACE_TYPES.map((item) => (
							<option key={item.value} value={item.value}>
								{item.label}
							</option>
						))}
					</Select>
				</Field>
				<Field label="Employment type">
					<Select value={draft.employment_type} onChange={(e) => set({ employment_type: e.target.value })}>
						<option value="">Not set</option>
						{EMPLOYMENT_TYPES.map((item) => (
							<option key={item.value} value={item.value}>
								{item.label}
							</option>
						))}
					</Select>
				</Field>
				<Field label="Experience">
					<Input
						value={draft.experience}
						onChange={(e) => set({ experience: e.target.value })}
						placeholder="2–4 years"
					/>
				</Field>
				<Field label="Salary period">
					<Select value={draft.salary_period} onChange={(e) => set({ salary_period: e.target.value })}>
						<option value="annual">Annual CTC</option>
						<option value="monthly">Monthly</option>
					</Select>
				</Field>
				<Field label="Salary minimum (INR)">
					<Input
						inputMode="numeric"
						value={draft.salary_min}
						onChange={(e) => set({ salary_min: e.target.value })}
					/>
				</Field>
				<Field label="Salary maximum (INR)">
					<Input
						inputMode="numeric"
						value={draft.salary_max}
						onChange={(e) => set({ salary_max: e.target.value })}
					/>
				</Field>
			</div>
			<label className="flex items-start gap-2 text-sm">
				<input
					type="checkbox"
					className="mt-1"
					checked={draft.salary_visible}
					onChange={(e) => set({ salary_visible: e.target.checked })}
				/>
				<span>Show the salary range on the public careers page</span>
			</label>
			<Field label="Role overview">
				<Textarea value={draft.description} onChange={(e) => set({ description: e.target.value })} />
			</Field>
			<Field label="Responsibilities">
				<Textarea value={draft.responsibilities} onChange={(e) => set({ responsibilities: e.target.value })} />
			</Field>
			<Field label="Requirements">
				<Textarea value={draft.requirements} onChange={(e) => set({ requirements: e.target.value })} />
			</Field>
			<Field label="Nice to have">
				<Textarea value={draft.nice_to_have} onChange={(e) => set({ nice_to_have: e.target.value })} />
			</Field>
			<Field label="Benefits">
				<Textarea value={draft.benefits} onChange={(e) => set({ benefits: e.target.value })} />
			</Field>
		</div>
	);
}

function JobDescription({ job }: { job: Job }) {
	const sections = [
		['Role overview', job.description],
		['Responsibilities', job.responsibilities],
		['Requirements', job.requirements],
		['Nice to have', job.nice_to_have],
		['Benefits', job.benefits],
	] as const;
	return (
		<div className="space-y-4">
			{jobMeta(job) ? <p className="text-sm text-muted">{jobMeta(job)}</p> : null}
			{formatSalary(job) ? (
				<p className="text-sm">
					{formatSalary(job)}
					{job.salary_visible ? ' · shown on the careers page' : ' · internal only'}
				</p>
			) : null}
			{sections.map(([title, body]) =>
				body ? (
					<div key={title}>
						<p className="text-xs font-semibold tracking-wide text-muted">{title}</p>
						<p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">{body}</p>
					</div>
				) : null,
			)}
		</div>
	);
}

function useAtsData() {
	const jobs = useSafeQuery(['jobs'], v2.jobs, [] as Job[]);
	const candidates = useSafeQuery(['candidates'], v2.candidates, [] as Candidate[]);
	const organization = useSafeQuery(['organization'], v2.organization, null as Organization | null);
	return { jobs, candidates, organization };
}

function daysOpen(createdAt?: string | null) {
	if (!createdAt) return null;
	const started = new Date(createdAt).getTime();
	if (Number.isNaN(started)) return null;
	return Math.max(0, Math.round((Date.now() - started) / 86_400_000));
}

export function AtsSummaryPage() {
	const navigate = useNavigate();
	const { jobs, candidates } = useAtsData();
	const rows = candidates.data ?? [];
	const openings = jobs.data ?? [];
	const openJobs = openings.filter((job) => job.status === 'open');
	const active = rows.filter((candidate) => candidate.stage !== 'hired' && candidate.stage !== 'rejected');
	const scored = rows.filter((candidate) => candidate.match_score != null);
	const average =
		scored.length > 0
			? Math.round(scored.reduce((sum, candidate) => sum + (candidate.match_score ?? 0), 0) / scored.length)
			: null;
	const weekAgo = Date.now() - 7 * 86_400_000;
	const newThisWeek = rows.filter((candidate) => candidate.created_at && new Date(candidate.created_at).getTime() >= weekAgo);
	const attention = openJobs.filter((job) => {
		const applicants = rows.filter((candidate) => candidate.job_id === job.id);
		return applicants.length === 0 || !job.is_published;
	});
	const recent = [...rows].slice(0, 6);

	return (
		<ModulePage
			eyebrow="People"
			title="Hiring summary"
			description="Open roles, pipeline stages, and candidates who need a next step."
			actionLabel="Post opening"
			onAction={() => navigate('/app/ats/jobs?new=1')}
		>
			<AtsNav />
			{!jobs.isLoading && !candidates.isLoading && openings.length === 0 && rows.length === 0 ? (
				<div className="data-panel px-6 py-12 text-center">
					<p className="font-display text-xl font-bold">No hiring activity yet</p>
					<p className="mx-auto mt-2 max-w-md text-sm text-muted">
						Post a role, then review applicants from the openings and candidates pages.
					</p>
				</div>
			) : null}
			<BookingBanner />
			<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
				{[
					['Open roles', jobs.isLoading ? '…' : String(openJobs.length)],
					['Active candidates', candidates.isLoading ? '…' : String(active.length)],
					['New this week', candidates.isLoading ? '…' : String(newThisWeek.length)],
					['Average match', candidates.isLoading ? '…' : average == null ? '—' : String(average)],
				].map(([label, value]) => (
					<div key={label} className="data-panel p-4">
						<p className="text-xs font-semibold tracking-wide text-muted">{label}</p>
						<p className="font-display mt-2 text-2xl font-bold">{value}</p>
					</div>
				))}
			</div>
			<div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
				<div className="data-panel p-4">
					<p className="font-display text-lg font-bold">Pipeline</p>
					<ul className="mt-3 space-y-2">
						{ATS_STAGES.map((stage) => {
							const count = rows.filter((candidate) => candidate.stage === stage).length;
							return (
								<li key={stage} className="flex items-center justify-between gap-3 text-sm">
									<Link className="capitalize link-action" to={`/app/ats/candidates?stage=${stage}`}>
										{stage}
									</Link>
									<span className="font-semibold">{candidates.isLoading ? '…' : count}</span>
								</li>
							);
						})}
					</ul>
				</div>
				<div className="data-panel p-4">
					<p className="font-display text-lg font-bold">Needs attention</p>
					{jobs.isLoading || candidates.isLoading ? (
						<p className="mt-3 text-sm text-muted">Loading hiring activity…</p>
					) : attention.length === 0 ? (
						<p className="mt-3 text-sm text-muted">Every open role is published and has applicants.</p>
					) : (
						<ul className="mt-3 space-y-2">
							{attention.map((job) => {
								const count = rows.filter((candidate) => candidate.job_id === job.id).length;
								return (
									<li key={job.id} className="text-sm">
										<Link className="link-action" to={`/app/ats/jobs/${job.id}`}>
											{job.title}
										</Link>
										<p className="text-xs text-muted">
											{count === 0 ? 'No candidates yet' : 'Not on the careers page'}
											{daysOpen(job.created_at) != null ? ` · open ${daysOpen(job.created_at)} days` : ''}
										</p>
									</li>
								);
							})}
						</ul>
					)}
				</div>
			</div>
			<div className="mt-6 data-panel overflow-hidden">
				<div className="border-b border-line px-4 py-3">
					<p className="font-display text-lg font-bold">Recent candidates</p>
				</div>
				{candidates.isLoading ? (
					<p className="px-4 py-6 text-sm text-muted">Loading candidates…</p>
				) : recent.length === 0 ? (
					<p className="px-4 py-6 text-sm text-muted">No candidates yet.</p>
				) : (
					<ul>
						{recent.map((candidate) => (
							<li key={candidate.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-sm">
								<div>
									<Link className="font-medium link-action" to={`/app/ats/candidates/${candidate.id}`}>
										{candidate.name}
									</Link>
									<p className="text-xs text-muted">
										{openings.find((job) => job.id === candidate.job_id)?.title ?? 'Role'} · {candidate.stage}
									</p>
								</div>
								<span className="text-xs text-muted">
									{candidate.match_score != null ? `Match ${candidate.match_score}` : 'Not scored'}
								</span>
							</li>
						))}
					</ul>
				)}
			</div>
		</ModulePage>
	);
}

export function AtsJobsPage() {
	const navigate = useNavigate();
	const { jobs, candidates, organization } = useAtsData();
	const createJob = useApiMutation(v2.createJob, ['jobs', 'home']);
	const updateJob = useApiMutation(({ id, ...body }: { id: string } & Partial<Job>) => v2.updateJob(id, body), [
		'jobs',
		'home',
	]);
	const deleteJob = useApiMutation(v2.deleteJob, ['jobs', 'home', 'candidates']);
	const [draft, setDraft] = useState<JobDraft | null>(null);
	const [editing, setEditing] = useState<Job | null>(null);
	const [error, setError] = useState('');

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		if (params.get('new') === '1') setDraft(emptyJob());
	}, []);

	return (
		<ModulePage
			eyebrow="People"
			title="Openings"
			description="Post a role with the details candidates expect: location, employment type, responsibilities, and requirements."
			actionLabel="Post opening"
			onAction={() => {
				setError('');
				setEditing(null);
				setDraft(emptyJob());
			}}
		>
			<AtsNav />
			{!jobs.isLoading && (jobs.data?.length ?? 0) === 0 ? (
				<p className="mb-4 text-sm text-muted">No openings yet. Post a role with a structured job description.</p>
			) : null}
			{organization.data?.id ? (
				<div className="mb-4 flex flex-wrap gap-3 text-sm">
					<a className="link-action" href={`/careers/${organization.data.id}`} target="_blank" rel="noreferrer">
						Open careers page
					</a>
					<button
						type="button"
						className="link-action"
						onClick={() => void navigator.clipboard.writeText(`${window.location.origin}/careers/${organization.data?.id}`)}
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
								<div>
									<Link className="font-display text-lg font-bold" to={`/app/ats/jobs/${job.id}`}>
										{job.title}
									</Link>
									{jobMeta(job) ? <p className="mt-1 text-xs text-muted">{jobMeta(job)}</p> : null}
								</div>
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
								<Link className="link-action" to={`/app/ats/jobs/${job.id}`}>
									View role
								</Link>
								<button
									type="button"
									className="link-action"
									onClick={() => {
										setEditing(job);
										setDraft(jobDraft(job));
										setError('');
									}}
								>
									Edit
								</button>
								{job.status === 'open' ? (
									<button
										type="button"
										className="link-action"
										onClick={() => void updateJob.mutateAsync({ id: job.id, is_published: !job.is_published })}
									>
										{job.is_published ? 'Unpublish' : 'Publish to careers'}
									</button>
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
										if (!window.confirm(`Delete opening “${job.title}”?`)) return;
										void deleteJob.mutateAsync(job.id);
									}}
								>
									Delete
								</button>
							</div>
						</div>
					);
				})}
			</div>
			{draft ? (
				<Modal
					title={editing ? `Edit · ${editing.title}` : 'Post opening'}
					onClose={() => {
						setDraft(null);
						setEditing(null);
					}}
					busy={createJob.isPending || updateJob.isPending}
					onSubmit={async () => {
						setError('');
						try {
							if (editing) {
								await updateJob.mutateAsync({ id: editing.id, ...jobPayload(draft) });
							} else {
								const created = await createJob.mutateAsync({ ...jobPayload(draft), status: 'open' });
								navigate(`/app/ats/jobs/${created.id}`);
							}
							setDraft(null);
							setEditing(null);
						} catch (err) {
							setError(apiErrorMessage(err, 'Could not save this opening'));
						}
					}}
				>
					<JobFields draft={draft} setDraft={setDraft} />
					{error ? <p className="text-sm text-coral">{error}</p> : null}
				</Modal>
			) : null}
		</ModulePage>
	);
}

export function AtsJobPage() {
	const { jobId = '' } = useParams();
	const { jobs, candidates, organization } = useAtsData();
	const updateJob = useApiMutation(({ id, ...body }: { id: string } & Partial<Job>) => v2.updateJob(id, body), [
		'jobs',
		'home',
	]);
	const job = (jobs.data ?? []).find((item) => item.id === jobId) ?? null;
	const applicants = (candidates.data ?? []).filter((candidate) => candidate.job_id === jobId);
	const [draft, setDraft] = useState<JobDraft | null>(null);
	const [error, setError] = useState('');

	if (!jobs.isLoading && !job) {
		return (
			<ModulePage eyebrow="People" title="Opening" description="This opening is not in the workspace.">
				<AtsNav />
				<Link className="link-action" to="/app/ats/jobs">
					Back to openings
				</Link>
			</ModulePage>
		);
	}

	return (
		<ModulePage
			eyebrow="People"
			title={job?.title ?? 'Opening'}
			description="Structured job description, careers publishing, and applicants for this role."
			actionLabel="Edit opening"
			onAction={() => job && setDraft(jobDraft(job))}
		>
			<AtsNav />
			{job ? (
				<div className="space-y-6">
					<div className="data-panel p-4">
						<div className="flex flex-wrap items-center gap-3">
							<span className="status-chip" data-tone={job.status === 'open' ? 'ok' : 'neutral'}>
								{job.status}
							</span>
							<span className="text-xs text-muted">
								{job.is_published ? 'Published on the careers page' : 'Not on the careers page'}
							</span>
						</div>
						<div className="mt-4">
							<JobDescription job={job} />
						</div>
						<div className="mt-4 flex flex-wrap gap-3">
							{job.status === 'open' ? (
								<button
									type="button"
									className="link-action"
									onClick={() => void updateJob.mutateAsync({ id: job.id, is_published: !job.is_published })}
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
											void navigator.clipboard.writeText(careersEmbedSnippet(organization.data!.id!, job.id))
										}
									>
										Copy role embed
									</button>
								</>
							) : null}
							<Link className="link-action" to={`/app/ats/candidates?job=${job.id}`}>
								View candidates
							</Link>
						</div>
					</div>
					<div className="data-panel overflow-hidden">
						<div className="border-b border-line px-4 py-3">
							<p className="font-display text-lg font-bold">Applicants</p>
							<p className="text-xs text-muted">{applicants.length} for this role</p>
						</div>
						{applicants.length === 0 ? (
							<p className="px-4 py-6 text-sm text-muted">No candidates yet.</p>
						) : (
							<ul>
								{applicants.map((candidate) => (
									<li
										key={candidate.id}
										className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-sm"
									>
										<Link className="link-action font-medium" to={`/app/ats/candidates/${candidate.id}`}>
											{candidate.name}
										</Link>
										<span className="capitalize text-muted">{candidate.stage}</span>
										<span>{candidate.match_score != null ? candidate.match_score : '—'}</span>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			) : (
				<p className="text-sm text-muted">Loading opening…</p>
			)}
			{draft && job ? (
				<Modal
					title={`Edit · ${job.title}`}
					onClose={() => setDraft(null)}
					busy={updateJob.isPending}
					onSubmit={async () => {
						setError('');
						try {
							await updateJob.mutateAsync({ id: job.id, ...jobPayload(draft) });
							setDraft(null);
						} catch (err) {
							setError(apiErrorMessage(err, 'Could not save this opening'));
						}
					}}
				>
					<JobFields draft={draft} setDraft={setDraft} />
					{error ? <p className="text-sm text-coral">{error}</p> : null}
				</Modal>
			) : null}
		</ModulePage>
	);
}

function useCandidateActions() {
	const candidates = useSafeQuery(['candidates'], v2.candidates, [] as Candidate[]);
	const updateCandidate = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Candidate>) => v2.updateCandidate(id, body),
		['candidates', 'home', 'users'],
	);
	const [summaryBusy, setSummaryBusy] = useState(false);
	const [evalOpen, setEvalOpen] = useState<Candidate | null>(null);
	const requestedEval = useRef(new Set<string>());

	useEffect(() => {
		const pending = (candidates.data ?? []).filter(
			(candidate) =>
				candidate.stage === 'applied' && (!candidate.ai_eval_status || candidate.ai_eval_status === 'pending'),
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

	const rerunSummary = async (candidate: Candidate) => {
		setSummaryBusy(true);
		try {
			await v2.evaluateCandidate(candidate.id);
			let latest = candidate;
			for (let attempt = 0; attempt < 45; attempt += 1) {
				await new Promise((resolve) => window.setTimeout(resolve, 1500));
				const rows = await v2.candidates();
				latest = rows.find((row) => row.id === candidate.id) ?? latest;
				if (latest.ai_eval_status && latest.ai_eval_status !== 'pending') break;
			}
			await candidates.refetch();
			setEvalOpen(latest);
			return latest;
		} finally {
			setSummaryBusy(false);
		}
	};

	return { candidates, updateCandidate, summaryBusy, evalOpen, setEvalOpen, rerunSummary };
}

export function AtsCandidatesPage() {
	const { jobs, candidates } = useAtsData();
	const actions = useCandidateActions();
	const createCandidate = useApiMutation(v2.createCandidate, ['candidates', 'home']);
	const deleteCandidate = useApiMutation(v2.deleteCandidate, ['candidates', 'home']);
	const hire = useApiMutation(
		({ id, ...body }: { id: string; role?: string; email?: string; name?: string }) => v2.hireCandidate(id, body),
		['candidates', 'users', 'home'],
	);
	const params = new URLSearchParams(window.location.search);
	const [jobFilter, setJobFilter] = useState(params.get('job') ?? 'all');
	const [stageFilter, setStageFilter] = useState(params.get('stage') ?? 'all');
	const [candOpen, setCandOpen] = useState(false);
	const [cand, setCand] = useState({ name: '', email: '', phone: '', job_id: '', stage: 'applied', notes: '' });
	const [hireOpen, setHireOpen] = useState<Candidate | null>(null);
	const [hireEmail, setHireEmail] = useState('');
	const [hireRole, setHireRole] = useState('member');
	const [notesOpen, setNotesOpen] = useState<Candidate | null>(null);
	const [notes, setNotes] = useState('');
	const [candDraft, setCandDraft] = useState<AiFollowUp | null>(null);
	const [candDraftPhone, setCandDraftPhone] = useState<string | null>(null);

	const visible = (candidates.data ?? []).filter((candidate) => {
		if (jobFilter !== 'all' && candidate.job_id !== jobFilter) return false;
		if (stageFilter !== 'all' && candidate.stage !== stageFilter) return false;
		return true;
	});
	const jobTitle = useMemo(() => {
		const map = new Map<string, string>();
		for (const job of jobs.data ?? []) map.set(job.id, job.title);
		return map;
	}, [jobs.data]);

	return (
		<ModulePage
			eyebrow="People"
			title="Candidates"
			description="Move people through applied, screening, interview, offer, and hired."
			actionLabel="Add candidate"
			onAction={() => {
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
			<AtsNav />
			{!candidates.isLoading && (candidates.data?.length ?? 0) === 0 ? (
				<p className="mb-4 text-sm text-muted">No candidates yet. Add someone, or publish an opening on the careers page.</p>
			) : null}
			<div className="data-panel overflow-hidden">
				<div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-4 py-3">
					<p className="text-xs text-muted">{visible.length} shown</p>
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
						{visible.map((candidate) => (
							<tr key={candidate.id} className="border-t border-line align-top">
								<td className="px-4 py-3">
									<Link className="font-medium link-action" to={`/app/ats/candidates/${candidate.id}`}>
										{candidate.name}
									</Link>
									<p className="text-xs text-muted">{candidate.email ?? 'No email'}</p>
								</td>
								<td className="px-4 py-3 text-sm">{jobTitle.get(candidate.job_id) ?? '—'}</td>
								<td className="px-4 py-3">
									{candidate.ai_eval_status === 'pending' ? (
										<span className="text-xs text-muted">Evaluating…</span>
									) : candidate.match_score != null ? (
										<button type="button" className="text-left" onClick={() => actions.setEvalOpen(candidate)}>
											<span
												className="status-chip"
												data-tone={
													candidate.match_score >= 70 ? 'ok' : candidate.match_score >= 40 ? 'warn' : 'bad'
												}
											>
												{candidate.match_score}
											</span>
										</button>
									) : (
										<span className="text-xs text-muted">—</span>
									)}
								</td>
								<td className="px-4 py-3">
									<Select
										value={candidate.stage}
										onChange={(e) => void actions.updateCandidate.mutateAsync({ id: candidate.id, stage: e.target.value })}
									>
										{ATS_STAGES.map((stage) => (
											<option key={stage} value={stage}>
												{stage}
											</option>
										))}
									</Select>
								</td>
								<td className="px-4 py-3">
									<div className="flex max-w-xs flex-wrap gap-x-3 gap-y-1">
										<Link className="link-action" to={`/app/ats/candidates/${candidate.id}`}>
											Open
										</Link>
										{candidate.has_resume ? (
											<button
												type="button"
												className="link-action"
												disabled={actions.summaryBusy || candidate.ai_eval_status === 'pending'}
												onClick={() => void actions.rerunSummary(candidate)}
											>
												{candidate.ai_summary ? 'Re-run AI summary' : 'Run AI summary'}
											</button>
										) : null}
										<button
											type="button"
											className="link-action"
											onClick={() => {
												setNotesOpen(candidate);
												setNotes(candidate.notes ?? '');
											}}
										>
											{candidate.notes ? 'Notes' : 'Add notes'}
										</button>
										{!candidate.linked_user_id && candidate.stage !== 'rejected' ? (
											<button
												type="button"
												className="link-action"
												onClick={() => {
													setHireOpen(candidate);
													setHireEmail(candidate.email ?? '');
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
												setCandDraftPhone(candidate.phone ?? null);
												setCandDraft(await v2.aiFollowUp({ entity: 'candidate', entity_id: candidate.id }));
											}}
										>
											WhatsApp
										</button>
										<button
											type="button"
											className="link-danger"
											onClick={() => {
												if (window.confirm(`Delete candidate “${candidate.name}”?`)) {
													void deleteCandidate.mutateAsync(candidate.id);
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
			{actions.evalOpen ? <SummaryModal candidate={actions.evalOpen} onClose={() => actions.setEvalOpen(null)} /> : null}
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
							{(jobs.data ?? []).map((job) => (
								<option key={job.id} value={job.id}>
									{job.title}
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
					busy={actions.updateCandidate.isPending}
					onSubmit={async () => {
						await actions.updateCandidate.mutateAsync({ id: notesOpen.id, notes });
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
			{candDraft ? (
				<Modal title="WhatsApp draft" onClose={() => setCandDraft(null)} submitLabel="Close" onSubmit={() => setCandDraft(null)}>
					<p className="text-sm font-semibold text-teal-deep">{candDraft.summary}</p>
					<p className="whitespace-pre-wrap text-sm">{candDraft.message}</p>
					{followUpActions(candDraft, candDraftPhone).map((action) => (
						<a
							key={action.title}
							href={action.href}
							target="_blank"
							rel="noreferrer"
							className="mr-3 text-xs font-semibold text-teal-deep underline"
						>
							{action.title}
						</a>
					))}
				</Modal>
			) : null}
		</ModulePage>
	);
}

function SummaryModal({ candidate, onClose }: { candidate: Candidate; onClose: () => void }) {
	return (
		<Modal title={`Match · ${candidate.name}`} onClose={onClose} submitLabel="Close" onSubmit={onClose}>
			<p className="text-sm font-semibold">
				Score {candidate.match_score ?? '—'}
				{candidate.ai_eval_status === 'fallback' ? ' · AI unavailable, keyword match' : ''}
			</p>
			{candidate.ai_evaluated_at ? (
				<p className="mt-1 text-xs text-muted">
					Updated {new Date(candidate.ai_evaluated_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
				</p>
			) : null}
			<p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink">
				{candidate.ai_summary || 'No summary yet.'}
			</p>
		</Modal>
	);
}

export function AtsCandidatePage() {
	const { candidateId = '' } = useParams();
	const { jobs, candidates } = useAtsData();
	const actions = useCandidateActions();
	const candidate = (candidates.data ?? []).find((item) => item.id === candidateId) ?? null;
	const job = (jobs.data ?? []).find((item) => item.id === candidate?.job_id) ?? null;
	const history = useSafeQuery(
		['candidate-history', candidateId],
		() => v2.candidateHistory(candidateId),
		[] as CandidateStageEvent[],
	);
	const [notes, setNotes] = useState('');
	const [notesOpen, setNotesOpen] = useState(false);

	useEffect(() => {
		setNotes(candidate?.notes ?? '');
	}, [candidate?.notes]);

	if (!candidates.isLoading && !candidate) {
		return (
			<ModulePage eyebrow="People" title="Candidate" description="This candidate is not in the workspace.">
				<AtsNav />
				<Link className="link-action" to="/app/ats/candidates">
					Back to candidates
				</Link>
			</ModulePage>
		);
	}

	return (
		<ModulePage
			eyebrow="People"
			title={candidate?.name ?? 'Candidate'}
			description="Resume match, notes, and stage history for this applicant."
		>
			<AtsNav />
			{candidate ? (
				<div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
					<div className="data-panel space-y-4 p-4">
						<p className="text-sm text-muted">
							{job ? (
								<Link className="link-action" to={`/app/ats/jobs/${job.id}`}>
									{job.title}
								</Link>
							) : (
								'Role'
							)}
							{' · '}
							{candidate.email ?? 'No email'}
							{candidate.phone ? ` · ${candidate.phone}` : ''}
						</p>
						<Field label="Stage">
							<Select
								value={candidate.stage}
								onChange={(e) =>
									void actions.updateCandidate.mutateAsync({ id: candidate.id, stage: e.target.value }).then(() => history.refetch?.())
								}
							>
								{ATS_STAGES.map((stage) => (
									<option key={stage} value={stage}>
										{stage}
									</option>
								))}
							</Select>
						</Field>
						<div>
							<p className="text-xs font-semibold tracking-wide text-muted">Match</p>
							{candidate.ai_eval_status === 'pending' ? (
								<p className="mt-1 text-sm text-muted">Evaluating…</p>
							) : (
								<p className="mt-1 text-sm">
									{candidate.match_score != null ? `Score ${candidate.match_score}` : 'Not scored yet'}
								</p>
							)}
							{candidate.ai_summary ? (
								<p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{candidate.ai_summary}</p>
							) : null}
						</div>
						<div className="flex flex-wrap gap-3">
							{candidate.has_resume ? (
								<button type="button" className="link-action" onClick={() => void openCandidateResume(candidate.id)}>
									Open resume
								</button>
							) : null}
							{candidate.has_resume ? (
								<button
									type="button"
									className="link-action"
									disabled={actions.summaryBusy || candidate.ai_eval_status === 'pending'}
									onClick={() => void actions.rerunSummary(candidate)}
								>
									{candidate.ai_summary ? 'Re-run AI summary' : 'Run AI summary'}
								</button>
							) : null}
							<button
								type="button"
								className="link-action"
								onClick={() => {
									setNotes(candidate.notes ?? '');
									setNotesOpen(true);
								}}
							>
								{candidate.notes ? 'Edit notes' : 'Add notes'}
							</button>
							{candidate.portfolio_url ? (
								<a className="link-action" href={candidate.portfolio_url} target="_blank" rel="noreferrer">
									Portfolio
								</a>
							) : null}
						</div>
						{candidate.notes ? <p className="whitespace-pre-wrap text-sm">{candidate.notes}</p> : null}
					</div>
					<div className="data-panel p-4">
						<p className="font-display text-lg font-bold">Stage history</p>
						{(history.data ?? []).length === 0 ? (
							<p className="mt-3 text-sm text-muted">No stage changes recorded yet. Current stage: {candidate.stage}.</p>
						) : (
							<ul className="mt-3 space-y-2">
								{(history.data ?? []).map((event) => (
									<li key={event.id} className="text-sm">
										<p className="capitalize">
											{event.from_stage ?? 'new'} → {event.to_stage}
										</p>
										{event.created_at ? (
											<p className="text-xs text-muted">
												{new Date(event.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
											</p>
										) : null}
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			) : (
				<p className="text-sm text-muted">Loading candidate…</p>
			)}
			{actions.evalOpen ? <SummaryModal candidate={actions.evalOpen} onClose={() => actions.setEvalOpen(null)} /> : null}
			{notesOpen && candidate ? (
				<Modal
					title={`Notes · ${candidate.name}`}
					onClose={() => setNotesOpen(false)}
					busy={actions.updateCandidate.isPending}
					onSubmit={async () => {
						await actions.updateCandidate.mutateAsync({ id: candidate.id, notes });
						setNotesOpen(false);
					}}
				>
					<Field label="Interview / screening notes">
						<Textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
					</Field>
				</Modal>
			) : null}
		</ModulePage>
	);
}
