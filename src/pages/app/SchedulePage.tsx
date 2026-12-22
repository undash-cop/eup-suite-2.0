import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import {
	apiErrorMessage,
	v2,
	type AvailabilityWindow,
	type Booking,
	type BookingPage,
	type Job,
} from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

const WEEKDAYS = [
	{ value: 0, label: 'Mon' },
	{ value: 1, label: 'Tue' },
	{ value: 2, label: 'Wed' },
	{ value: 3, label: 'Thu' },
	{ value: 4, label: 'Fri' },
	{ value: 5, label: 'Sat' },
	{ value: 6, label: 'Sun' },
];

const DEFAULT_AVAILABILITY: AvailabilityWindow[] = WEEKDAYS.slice(0, 5).map((d) => ({
	weekday: d.value,
	start: '10:00',
	end: '17:00',
}));

function publicLink(id: string) {
	return `${window.location.origin}/b/${id}`;
}

function formatWhen(iso: string, timeZone = 'Asia/Kolkata') {
	return new Date(iso).toLocaleString('en-IN', {
		timeZone,
		dateStyle: 'medium',
		timeStyle: 'short',
	});
}

export function SchedulePage() {
	const pages = useSafeQuery(['booking-pages'], v2.bookingPages, [] as BookingPage[]);
	const bookings = useSafeQuery(['bookings'], v2.bookings, [] as Booking[]);
	const jobs = useSafeQuery(['jobs'], v2.jobs, [] as Job[]);
	const create = useApiMutation(v2.createBookingPage, ['booking-pages']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<BookingPage>) => v2.updateBookingPage(id, body),
		['booking-pages'],
	);
	const remove = useApiMutation(v2.deleteBookingPage, ['booking-pages', 'bookings']);
	const cancel = useApiMutation(v2.cancelBooking, ['bookings', 'booking-pages']);

	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<BookingPage | null>(null);
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [duration, setDuration] = useState('30');
	const [buffer, setBuffer] = useState('0');
	const [timezone, setTimezone] = useState('Asia/Kolkata');
	const [location, setLocation] = useState('');
	const [pipelineTarget, setPipelineTarget] = useState<'lead' | 'candidate'>('lead');
	const [jobId, setJobId] = useState('');
	const [daysOn, setDaysOn] = useState<number[]>([0, 1, 2, 3, 4]);
	const [startTime, setStartTime] = useState('10:00');
	const [endTime, setEndTime] = useState('17:00');
	const [inboxFor, setInboxFor] = useState<BookingPage | null>(null);
	const [inboxRows, setInboxRows] = useState<Booking[]>([]);
	const [inboxBusy, setInboxBusy] = useState(false);
	const [scheduleError, setScheduleError] = useState('');

	const upcoming = useMemo(
		() =>
			(bookings.data ?? [])
				.filter((b) => b.status === 'confirmed' && new Date(b.ends_at).getTime() >= Date.now())
				.slice(0, 12),
		[bookings.data],
	);

	const openCreate = () => {
		setEditing(null);
		setTitle('');
		setDescription('');
		setDuration('30');
		setBuffer('0');
		setTimezone('Asia/Kolkata');
		setLocation('');
		setPipelineTarget('lead');
		setJobId(jobs.data?.[0]?.id ?? '');
		setDaysOn([0, 1, 2, 3, 4]);
		setStartTime('10:00');
		setEndTime('17:00');
		setOpen(true);
	};

	const openEdit = (page: BookingPage) => {
		setEditing(page);
		setTitle(page.title);
		setDescription(page.description ?? '');
		setDuration(String(page.duration_minutes || 30));
		setBuffer(String(page.buffer_minutes || 0));
		setTimezone(page.timezone || 'Asia/Kolkata');
		setLocation(page.location ?? '');
		setPipelineTarget(page.pipeline_target === 'candidate' ? 'candidate' : 'lead');
		setJobId(page.job_id ?? jobs.data?.[0]?.id ?? '');
		const avail = page.availability?.length ? page.availability : DEFAULT_AVAILABILITY;
		setDaysOn(avail.map((a) => a.weekday));
		setStartTime(avail[0]?.start || '10:00');
		setEndTime(avail[0]?.end || '17:00');
		setOpen(true);
	};

	const buildAvailability = (): AvailabilityWindow[] =>
		daysOn
			.slice()
			.sort((a, b) => a - b)
			.map((weekday) => ({ weekday, start: startTime, end: endTime }));

	const openInbox = async (page: BookingPage) => {
		setInboxFor(page);
		setInboxBusy(true);
		try {
			setInboxRows(await v2.pageBookings(page.id));
		} catch {
			setInboxRows([]);
		} finally {
			setInboxBusy(false);
		}
	};

	const toggleDay = (day: number) => {
		setDaysOn((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
	};

	return (
		<>
			<ModulePage
				eyebrow="Grow"
				title="Schedule"
				description="Calendly-style booking links that drop guests into Leads or ATS and create a meeting task."
				actionLabel="New booking page"
				onAction={openCreate}
				isEmpty={!pages.isLoading && !pages.data?.length}
				emptyTitle="No booking pages yet"
				emptyBody="Publish a discovery or interview link — guests pick a slot and land in your pipeline."
			>
				{scheduleError ? <p className="mb-3 text-sm text-red-800">{scheduleError}</p> : null}
				{upcoming.length ? (
					<div className="mb-6 data-panel p-4">
						<p className="text-xs font-semibold uppercase tracking-wide text-muted">Upcoming</p>
						<ul className="mt-3 space-y-2">
							{upcoming.map((b) => (
								<li key={b.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
									<span>
										<span className="font-medium">{b.guest_name}</span>
										<span className="text-muted"> · {formatWhen(b.starts_at)}</span>
									</span>
									<div className="flex gap-2">
										{b.lead_id ? (
											<Link className="link-action" to="/app/leads">
												Lead
											</Link>
										) : null}
										{b.candidate_id ? (
											<Link className="link-action" to="/app/ats">
												ATS
											</Link>
										) : null}
										<button
											type="button"
											className="link-danger"
											onClick={() => {
												if (!window.confirm(`Cancel the booking for ${b.guest_name}?`)) return;
												setScheduleError('');
												void cancel.mutateAsync(b.id).catch((err: unknown) =>
													setScheduleError(apiErrorMessage(err, 'Could not cancel this booking')),
												);
											}}
										>
											Cancel
										</button>
									</div>
								</li>
							))}
						</ul>
					</div>
				) : null}

				<div className="space-y-3">
					{(pages.data ?? []).map((page) => (
						<div
							key={page.id}
							className="flex flex-wrap items-center justify-between gap-3 data-panel px-4 py-4"
						>
							<div>
								<p className="font-semibold">{page.title}</p>
								<p className="text-xs text-muted">
									<span
										className="status-chip mr-2"
										data-tone={page.is_published ? 'ok' : 'neutral'}
									>
										{page.is_published ? 'Published' : 'Draft'}
									</span>
									{page.duration_minutes} min · {page.pipeline_target} pipeline · /b/
									{page.id.slice(0, 8)}…
								</p>
							</div>
							<div className="flex flex-wrap gap-2">
								<Button
									variant="ghost"
									onClick={() => void navigator.clipboard.writeText(publicLink(page.id))}
								>
									Copy link
								</Button>
								<Button variant="ghost" onClick={() => openEdit(page)}>
									Edit
								</Button>
								<Button variant="ghost" onClick={() => void openInbox(page)}>
									Bookings
								</Button>
								<Button
									variant="ghost"
									onClick={() => {
										setScheduleError('');
										void update
											.mutateAsync({ id: page.id, is_published: !page.is_published })
											.catch((err: unknown) =>
												setScheduleError(apiErrorMessage(err, 'Could not update this booking page')),
											);
									}}
								>
									{page.is_published ? 'Unpublish' : 'Publish'}
								</Button>
								<Button
									variant="ghost"
									onClick={() => {
										if (!window.confirm(`Delete booking page “${page.title}” and its bookings?`)) return;
										setScheduleError('');
										void remove.mutateAsync(page.id).catch((err: unknown) =>
											setScheduleError(apiErrorMessage(err, 'Could not delete this booking page')),
										);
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
					title={editing ? `Edit · ${editing.title}` : 'New booking page'}
					onClose={() => setOpen(false)}
					busy={create.isPending || update.isPending}
					onSubmit={async () => {
						const body = {
							title: title.trim() || 'Meeting',
							description: description.trim() || undefined,
							duration_minutes: Number(duration) || 30,
							buffer_minutes: Number(buffer) || 0,
							timezone,
							location: location.trim() || undefined,
							pipeline_target: pipelineTarget,
							job_id: pipelineTarget === 'candidate' ? jobId || undefined : undefined,
							availability: buildAvailability(),
						};
						setScheduleError('');
						try {
							if (editing) {
								await update.mutateAsync({ id: editing.id, ...body });
							} else {
								await create.mutateAsync({ ...body, is_published: false });
							}
							setOpen(false);
						} catch (err) {
							setScheduleError(apiErrorMessage(err, 'Could not save this booking page'));
						}
					}}
				>
					{scheduleError ? <p className="text-sm text-red-800">{scheduleError}</p> : null}
					<Field label="Title">
						<Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Discovery call" />
					</Field>
					<Field label="Description">
						<Textarea
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							placeholder="What guests should expect"
						/>
					</Field>
					<div className="grid gap-3 sm:grid-cols-2">
						<Field label="Duration (minutes)">
							<Input value={duration} onChange={(e) => setDuration(e.target.value)} />
						</Field>
						<Field label="Buffer (minutes)">
							<Input value={buffer} onChange={(e) => setBuffer(e.target.value)} />
						</Field>
					</div>
					<Field label="Timezone">
						<Input value={timezone} onChange={(e) => setTimezone(e.target.value)} />
					</Field>
					<Field label="Location / meet link">
						<Input
							value={location}
							onChange={(e) => setLocation(e.target.value)}
							placeholder="Google Meet / Zoom / phone"
						/>
					</Field>
					<Field label="Pipeline">
						<Select
							value={pipelineTarget}
							onChange={(e) => setPipelineTarget(e.target.value as 'lead' | 'candidate')}
						>
							<option value="lead">CRM lead (stage → contacted)</option>
							<option value="candidate">ATS candidate (stage → interview)</option>
						</Select>
					</Field>
					{pipelineTarget === 'candidate' ? (
						<Field label="Job opening">
							<Select value={jobId} onChange={(e) => setJobId(e.target.value)}>
								{(jobs.data ?? []).map((job) => (
									<option key={job.id} value={job.id}>
										{job.title}
									</option>
								))}
							</Select>
						</Field>
					) : null}
					<div>
						<p className="mb-2 text-xs font-semibold text-muted">Available days</p>
						<div className="flex flex-wrap gap-2">
							{WEEKDAYS.map((d) => (
								<button
									key={d.value}
									type="button"
									className={
										daysOn.includes(d.value)
											? 'rounded-[var(--radius-control)] border border-teal bg-mist px-2.5 py-1 text-xs font-semibold text-teal-deep'
											: 'rounded-[var(--radius-control)] border border-line px-2.5 py-1 text-xs font-semibold text-muted'
									}
									onClick={() => toggleDay(d.value)}
								>
									{d.label}
								</button>
							))}
						</div>
					</div>
					<div className="grid gap-3 sm:grid-cols-2">
						<Field label="Day starts">
							<Input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
						</Field>
						<Field label="Day ends">
							<Input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
						</Field>
					</div>
				</Modal>
			) : null}

			{inboxFor ? (
				<Modal
					title={`Bookings · ${inboxFor.title}`}
					onClose={() => setInboxFor(null)}
					busy={inboxBusy}
					submitLabel="Close"
					onSubmit={() => setInboxFor(null)}
				>
					{inboxBusy ? (
						<p className="text-sm text-muted">Loading…</p>
					) : inboxRows.length ? (
						<div className="data-panel overflow-x-auto">
							<table className="data-table">
								<thead>
									<tr>
										<th className="px-3 py-2">When</th>
										<th className="px-3 py-2">Guest</th>
										<th className="px-3 py-2">Status</th>
										<th className="px-3 py-2" />
									</tr>
								</thead>
								<tbody>
									{inboxRows.map((row) => (
										<tr key={row.id} className="border-t border-line">
											<td className="px-3 py-2 text-xs whitespace-nowrap">
												{formatWhen(row.starts_at, inboxFor.timezone)}
											</td>
											<td className="px-3 py-2 text-sm">
												<p className="font-medium">{row.guest_name}</p>
												<p className="text-xs text-muted">{row.guest_email ?? row.guest_phone ?? '—'}</p>
											</td>
											<td className="px-3 py-2 capitalize text-xs">{row.status}</td>
											<td className="px-3 py-2">
												{row.status === 'confirmed' ? (
													<button
														type="button"
														className="link-danger text-xs"
														onClick={() => {
															if (!window.confirm(`Cancel the booking for ${row.guest_name}?`)) return;
															setScheduleError('');
															void cancel
																.mutateAsync(row.id)
																.then(() => openInbox(inboxFor))
																.catch((err: unknown) =>
																	setScheduleError(apiErrorMessage(err, 'Could not cancel this booking')),
																);
														}}
													>
														Cancel
													</button>
												) : null}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : (
						<p className="text-sm text-muted">No bookings yet on this page.</p>
					)}
				</Modal>
			) : null}
		</>
	);
}
