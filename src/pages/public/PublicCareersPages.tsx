import { useState, type FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Field';
import { ApiError, apiErrorMessage, v2, type PublicCareerRole } from '@/lib/api';
import { useSafeQuery } from '@/lib/query';

const WORKPLACE: Record<string, string> = { onsite: 'On-site', hybrid: 'Hybrid', remote: 'Remote' };
const EMPLOYMENT: Record<string, string> = {
	full_time: 'Full-time',
	part_time: 'Part-time',
	contract: 'Contract',
	internship: 'Internship',
};

function roleMeta(job: PublicCareerRole) {
	return [job.department, job.location, WORKPLACE[job.workplace_type ?? ''], EMPLOYMENT[job.employment_type ?? ''], job.experience]
		.filter(Boolean)
		.join(' · ');
}

function roleSalary(job: PublicCareerRole) {
	if (job.salary_min == null && job.salary_max == null) return '';
	const money = (value: number) => `₹${value.toLocaleString('en-IN')}`;
	const range =
		job.salary_min != null && job.salary_max != null
			? `${money(job.salary_min)}–${money(job.salary_max)}`
			: money((job.salary_min ?? job.salary_max) as number);
	return `${range} ${job.salary_period === 'monthly' ? 'per month' : 'per year'}`;
}

function RoleSections({ job }: { job: PublicCareerRole }) {
	const sections = [
		['Role overview', job.description],
		['Responsibilities', job.responsibilities],
		['Requirements', job.requirements],
		['Nice to have', job.nice_to_have],
		['Benefits', job.benefits],
	] as const;
	return (
		<div className="space-y-3">
			{roleMeta(job) ? <p className="text-sm text-muted">{roleMeta(job)}</p> : null}
			{roleSalary(job) ? <p className="text-sm font-medium">{roleSalary(job)}</p> : null}
			{sections.map(([title, body]) =>
				body ? (
					<div key={title}>
						<p className="text-xs font-semibold tracking-wide text-muted">{title}</p>
						<p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink">{body}</p>
					</div>
				) : null,
			)}
		</div>
	);
}

function shellClass(embed: boolean) {
	return embed
		? 'flex min-h-0 items-start justify-center bg-transparent px-2 py-2'
		: 'atmosphere flex min-h-screen items-center justify-center px-4 py-10';
}

function Brand({ logo, name, embed }: { logo?: string | null; name?: string; embed: boolean }) {
	return (
		<>
			{logo ? <img src={logo} alt="" className="h-10 w-auto max-w-[160px] object-contain" /> : null}
			{name ? <p className="eyebrow">{name}</p> : embed ? null : <p className="eyebrow">Careers</p>}
		</>
	);
}

export function PublicCareersPage() {
	const { orgId = '' } = useParams();
	const [search] = useSearchParams();
	const embed = search.get('embed') === '1';
	const careers = useSafeQuery(['public-careers', orgId], () => v2.publicCareers(orgId), null);

	if (careers.isLoading) {
		return (
			<div className={shellClass(embed)}>
				<p className="text-muted">Loading openings…</p>
			</div>
		);
	}
	if (careers.isError || !careers.data) {
		return (
			<div className={`${shellClass(embed)} text-center`}>
				<div>
					<p className="font-display text-2xl font-bold">Careers unavailable</p>
					<p className="mt-2 text-muted">This careers page could not be loaded.</p>
				</div>
			</div>
		);
	}

	const jobs = careers.data.jobs;
	return (
		<div className={shellClass(embed)}>
			<div className={`w-full max-w-xl space-y-4 ${embed ? 'p-2' : 'data-panel p-6'}`}>
				<Brand logo={careers.data.org_logo_url} name={careers.data.org_name} embed={embed} />
				<h1 className={`font-display font-bold ${embed ? 'text-xl' : 'text-2xl'}`}>Open roles</h1>
				{jobs.length === 0 ? (
					<p className="text-sm text-muted">No openings are published right now.</p>
				) : (
					<ul className="space-y-3">
						{jobs.map((job) => (
							<li key={job.id} className="rounded-[var(--radius-control)] border border-line p-4">
								<p className="font-display text-lg font-bold">{job.title}</p>
								{roleMeta(job) ? <p className="mt-1 text-xs text-muted">{roleMeta(job)}</p> : null}
								{job.description ? (
									<p className="mt-1 line-clamp-3 text-sm text-muted">{job.description}</p>
								) : null}
								<Link
									to={`/careers/${orgId}/${job.id}${embed ? '?embed=1' : ''}`}
									className="link-action mt-3 inline-block"
								>
									View role and apply
								</Link>
							</li>
						))}
					</ul>
				)}
				<p className="pt-1 text-center text-xs text-muted">
					Powered by{' '}
					<a href="https://eup.undash-cop.com" className="font-semibold text-teal-deep">
						EUP Suite
					</a>
				</p>
			</div>
		</div>
	);
}

export function PublicCareerJobPage() {
	const { orgId = '', jobId = '' } = useParams();
	const [search] = useSearchParams();
	const embed = search.get('embed') === '1';
	const job = useSafeQuery(['public-career-job', orgId, jobId], () => v2.publicCareerJob(orgId, jobId), null);
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [phone, setPhone] = useState('');
	const [note, setNote] = useState('');
	const [portfolio, setPortfolio] = useState('');
	const [resume, setResume] = useState<File | null>(null);
	const [consent, setConsent] = useState(false);
	const [done, setDone] = useState(false);
	const [error, setError] = useState('');
	const [busy, setBusy] = useState(false);

	const onSubmit = async (event: FormEvent) => {
		event.preventDefault();
		if (!resume) {
			setError('Attach a PDF, DOC, or DOCX resume.');
			return;
		}
		if (!consent) {
			setError('Consent is required to send this application.');
			return;
		}
		setBusy(true);
		setError('');
		const body = new FormData();
		body.set('name', name);
		body.set('email', email);
		body.set('phone', phone);
		body.set('note', note);
		body.set('portfolio_url', portfolio);
		body.set('consent', 'true');
		body.set('_hp', '');
		body.set('resume', resume);
		try {
			await v2.applyPublicCareer(orgId, jobId, body);
			setDone(true);
		} catch (err) {
			setError(
				err instanceof ApiError
					? apiErrorMessage(err, 'Could not send this application.')
					: 'Could not send this application.',
			);
		} finally {
			setBusy(false);
		}
	};

	if (job.isLoading) {
		return (
			<div className={shellClass(embed)}>
				<p className="text-muted">Loading role…</p>
			</div>
		);
	}
	if (job.isError || !job.data) {
		return (
			<div className={`${shellClass(embed)} text-center`}>
				<div>
					<p className="font-display text-2xl font-bold">Role unavailable</p>
					<p className="mt-2 text-muted">This opening is not published.</p>
				</div>
			</div>
		);
	}

	return (
		<div className={shellClass(embed)}>
			<form
				onSubmit={(event) => void onSubmit(event)}
				className={`w-full max-w-2xl space-y-4 ${embed ? 'p-2' : 'data-panel p-6'}`}
			>
				<Brand logo={job.data.org_logo_url} name={job.data.org_name} embed={embed} />
				<h1 className={`font-display font-bold ${embed ? 'text-xl' : 'text-2xl'}`}>{job.data.title}</h1>
				<RoleSections job={job.data} />
				<Link to={`/careers/${orgId}${embed ? '?embed=1' : ''}`} className="link-action inline-block">
					All open roles
				</Link>
				{done ? (
					<p className="rounded-[var(--radius-control)] bg-mist px-3 py-3 text-sm">
						Thanks — we received your application.
					</p>
				) : (
					<>
						<input
							type="text"
							name="_hp"
							tabIndex={-1}
							autoComplete="off"
							aria-hidden="true"
							className="absolute -left-[9999px] h-0 w-0 opacity-0"
							defaultValue=""
						/>
						<Field label="Name">
							<Input required value={name} onChange={(e) => setName(e.target.value)} />
						</Field>
						<Field label="Email">
							<Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
						</Field>
						<Field label="Phone">
							<Input value={phone} onChange={(e) => setPhone(e.target.value)} />
						</Field>
						<Field label="Note">
							<Textarea value={note} onChange={(e) => setNote(e.target.value)} />
						</Field>
						<Field label="Portfolio or LinkedIn">
							<Input
								type="url"
								placeholder="https://"
								value={portfolio}
								onChange={(e) => setPortfolio(e.target.value)}
							/>
						</Field>
						<Field label="Resume (PDF, DOC, or DOCX, up to 5 MB)">
							<input
								required
								type="file"
								accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
								onChange={(e) => setResume(e.target.files?.[0] ?? null)}
							/>
						</Field>
						<label className="flex items-start gap-2 text-sm">
							<input
								type="checkbox"
								className="mt-1"
								checked={consent}
								onChange={(e) => setConsent(e.target.checked)}
							/>
							<span>I agree that {job.data.org_name} may keep this application and resume for hiring.</span>
						</label>
						{error ? <p className="text-sm text-coral">{error}</p> : null}
						<Button type="submit" variant="dark" disabled={busy} className="w-full">
							{busy ? 'Sending…' : 'Send application'}
						</Button>
					</>
				)}
			</form>
		</div>
	);
}
