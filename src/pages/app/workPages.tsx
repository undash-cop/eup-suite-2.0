import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import {
	downloadAuthenticatedCsv,
	v2,
	type Client,
	type OrgUser,
	type Project,
	type ProjectRisk,
	type Task,
	type TimesheetEntry,
	type TimesheetInvoiceSuggest,
} from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

function RowActions({ onEdit, onDelete }: { onEdit?: () => void; onDelete?: () => void }) {
	return (
		<div className="flex gap-2">
			{onEdit ? (
				<button type="button" className="link-action" onClick={onEdit}>
					Edit
				</button>
			) : null}
			{onDelete ? (
				<button type="button" className="link-danger" onClick={onDelete}>
					Delete
				</button>
			) : null}
		</div>
	);
}

type TaskDueFilter = 'all' | 'this_week' | 'later' | 'overdue';

function parseTagsInput(value: string): string[] {
	return value
		.split(',')
		.map((t) => t.trim())
		.filter(Boolean);
}

function indiaDateKey(value: Date) {
	return value.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

function indiaClock(value: Date) {
	const parts = new Intl.DateTimeFormat('en-GB', {
		timeZone: 'Asia/Kolkata',
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
	}).formatToParts(value);
	const hour = parts.find((part) => part.type === 'hour')?.value ?? '00';
	const minute = parts.find((part) => part.type === 'minute')?.value ?? '00';
	return `${hour}:${minute}`;
}

function indiaDayStart(now = new Date()) {
	return new Date(`${indiaDateKey(now)}T00:00:00+05:30`);
}

function indiaWeekEnd(now = new Date()) {
	const weekday = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'short' }).format(now);
	const order = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
	const index = Math.max(0, order.indexOf(weekday));
	const [year, month, day] = indiaDateKey(now).split('-').map(Number);
	const endKey = new Date(Date.UTC(year, month - 1, day + (6 - index))).toISOString().slice(0, 10);
	return new Date(`${endKey}T23:59:59.999+05:30`);
}

function taskDueBucket(task: Task, now = new Date()): 'overdue' | 'this_week' | 'later' | 'none' {
	if (!task.due_at) return 'none';
	const due = new Date(task.due_at);
	if (Number.isNaN(due.getTime())) return 'none';
	if (due < indiaDayStart(now) && task.status !== 'done' && task.status !== 'cancelled') return 'overdue';
	if (due <= indiaWeekEnd(now)) return 'this_week';
	return 'later';
}

function pad2(value: number) {
	return String(value).padStart(2, '0');
}

function localDateKey(value: Date) {
	return indiaDateKey(value);
}

function toDatetimeLocal(iso: string) {
	const value = new Date(iso);
	if (Number.isNaN(value.getTime())) return '';
	return `${indiaDateKey(value)}T${indiaClock(value)}`;
}

function formatIndiaDue(iso: string) {
	return new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
}

function dueAtTen(day: Date) {
	return `${localDateKey(day)}T10:00`;
}

function monthStart(value: Date) {
	return new Date(value.getFullYear(), value.getMonth(), 1);
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function TaskCalendar({
	month,
	tasks,
	ownerName,
	onMonth,
	onDay,
	onTask,
}: {
	month: Date;
	tasks: Task[];
	ownerName: (id?: string | null) => string;
	onMonth: (next: Date) => void;
	onDay: (day: Date) => void;
	onTask: (task: Task) => void;
}) {
	const todayKey = localDateKey(new Date());
	const first = monthStart(month);
	const [selectedKey, setSelectedKey] = useState(todayKey);
	const lead = (first.getDay() + 6) % 7;
	const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
	const cells: Array<Date | null> = [
		...Array.from({ length: lead }, () => null),
		...Array.from({ length: daysInMonth }, (_, index) => new Date(first.getFullYear(), first.getMonth(), index + 1)),
	];
	while (cells.length % 7 !== 0) cells.push(null);

	const byDay = new Map<string, Task[]>();
	const undated: Task[] = [];
	for (const task of tasks) {
		if (!task.due_at) {
			undated.push(task);
			continue;
		}
		const due = new Date(task.due_at);
		if (Number.isNaN(due.getTime())) {
			undated.push(task);
			continue;
		}
		const key = localDateKey(due);
		const bucket = byDay.get(key) ?? [];
		bucket.push(task);
		byDay.set(key, bucket);
	}

	const label = first.toLocaleString(undefined, { month: 'long', year: 'numeric' });
	const monthPrefix = `${first.getFullYear()}-${pad2(first.getMonth() + 1)}`;
	const activeKey = selectedKey.startsWith(monthPrefix)
		? selectedKey
		: first.getFullYear() === new Date().getFullYear() && first.getMonth() === new Date().getMonth()
			? todayKey
			: localDateKey(first);
	const selectedDay = new Date(`${activeKey}T10:00:00`);
	const selectedTasks = byDay.get(activeKey) ?? [];

	return (
		<div className="space-y-4">
			<div className="data-panel p-3 md:p-4">
				<div className="mb-3 flex flex-wrap items-center justify-between gap-2">
					<p className="font-display text-lg font-bold">{label}</p>
					<div className="flex gap-2">
						<button
							type="button"
							className="status-chip"
							onClick={() => onMonth(new Date(first.getFullYear(), first.getMonth() - 1, 1))}
						>
							Previous
						</button>
						<button type="button" className="status-chip" onClick={() => onMonth(monthStart(new Date()))}>
							Today
						</button>
						<button
							type="button"
							className="status-chip"
							onClick={() => onMonth(new Date(first.getFullYear(), first.getMonth() + 1, 1))}
						>
							Next
						</button>
					</div>
				</div>
				<div className="mb-3 space-y-2 md:hidden">
					<div className="flex items-center justify-between gap-2">
						<p className="text-sm font-semibold">
							{selectedDay.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}
						</p>
						<button type="button" className="status-chip" onClick={() => onDay(selectedDay)}>
							Add task
						</button>
					</div>
					{selectedTasks.length ? (
						<div className="space-y-2">
							{selectedTasks.map((task) => (
								<button
									key={task.id}
									type="button"
									className="flex w-full items-center justify-between rounded-xl border border-line px-3 py-2 text-left"
									onClick={() => onTask(task)}
								>
									<span className="font-medium">{task.title}</span>
									<span className="text-xs text-muted">{ownerName(task.owner_user_id)}</span>
								</button>
							))}
						</div>
					) : (
						<p className="text-sm text-muted">No tasks due this day.</p>
					)}
				</div>
				<div className="grid grid-cols-7 gap-px overflow-hidden rounded-xl border border-line bg-line">
					{WEEKDAYS.map((day) => (
						<div key={day} className="bg-mist px-1 py-2 text-center text-[11px] font-bold uppercase tracking-wide text-muted">
							{day}
						</div>
					))}
					{cells.map((day, index) => {
						if (!day) {
							return <div key={`empty-${index}`} className="min-h-16 bg-paper md:min-h-24" />;
						}
						const key = `${day.getFullYear()}-${pad2(day.getMonth() + 1)}-${pad2(day.getDate())}`;
						const dayTasks = byDay.get(key) ?? [];
						return (
							<div
								key={key}
								className={`min-h-16 p-1 md:min-h-24 ${key === activeKey ? 'bg-mist' : 'bg-paper'} ${key === todayKey ? 'ring-2 ring-inset ring-ink' : ''}`}
							>
								<button
									type="button"
									className="mb-1 flex min-h-8 w-full items-center justify-between rounded-md px-1 text-left text-xs font-semibold text-ink hover:bg-mist"
									onClick={() => {
										setSelectedKey(key);
										if (window.matchMedia('(min-width: 768px)').matches) onDay(day);
									}}
								>
									<span>{day.getDate()}</span>
									{dayTasks.length ? (
										<span className="rounded-full bg-ink px-1.5 text-[10px] text-paper md:hidden">
											{dayTasks.length}
										</span>
									) : null}
								</button>
								<div className="hidden space-y-1 md:block">
									{dayTasks.map((task) => (
										<button
											key={task.id}
											type="button"
											className="block w-full truncate rounded-md bg-mist px-1 py-0.5 text-left text-[11px] font-medium text-ink"
											title={`${task.title} · ${ownerName(task.owner_user_id)}`}
											onClick={() => onTask(task)}
										>
											{task.title}
										</button>
									))}
								</div>
							</div>
						);
					})}
				</div>
				<p className="mt-3 hidden text-xs text-muted md:block">Click a date to add a task due that morning.</p>
				<p className="mt-3 text-xs text-muted md:hidden">Tap a date to see that day’s tasks.</p>
			</div>
			{undated.length ? (
				<div className="data-panel p-4">
					<p className="text-sm font-semibold">No due date</p>
					<div className="mt-2 flex flex-wrap gap-2">
						{undated.map((task) => (
							<button
								key={task.id}
								type="button"
								className="status-chip"
								onClick={() => onTask(task)}
							>
								{task.title}
							</button>
						))}
					</div>
				</div>
			) : null}
		</div>
	);
}

export function TasksPage() {
	const { data = [], isLoading } = useSafeQuery(['tasks'], v2.tasks, [] as Task[]);
	const users = useSafeQuery(['users'], v2.users, [] as OrgUser[]);
	const me = useSafeQuery(['me'], v2.me, {
		id: '',
		email: '',
		name: '',
		role: 'member',
		status: 'active',
	} as OrgUser);
	const ownerName = (id?: string | null) =>
		(users.data ?? []).find((user) => user.id === id)?.name ?? (id ? 'Assigned' : '—');
	const create = useApiMutation(v2.createTask, ['tasks', 'home']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Task>) => v2.updateTask(id, body),
		['tasks', 'home'],
	);
	const remove = useApiMutation(v2.deleteTask, ['tasks', 'home']);
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Task | null>(null);
	const [title, setTitle] = useState('');
	const [status, setStatus] = useState('open');
	const [due, setDue] = useState('');
	const [description, setDescription] = useState('');
	const [tags, setTags] = useState('');
	const [ownerId, setOwnerId] = useState('');
	const [dueFilter, setDueFilter] = useState<TaskDueFilter>('all');
	const [view, setView] = useState<'list' | 'calendar'>('list');
	const [month, setMonth] = useState(() => monthStart(new Date()));
	const assignableUsers = (users.data ?? []).filter(
		(user) => user.status === 'active' || user.id === ownerId,
	);

	const filtered = useMemo(() => {
		if (dueFilter === 'all') return data;
		return data.filter((task) => taskDueBucket(task) === dueFilter);
	}, [data, dueFilter]);

	const startCreate = (day?: Date) => {
		setEditing(null);
		setTitle('');
		setStatus('open');
		setDue(day instanceof Date ? dueAtTen(day) : '');
		setDescription('');
		setTags('');
		setOwnerId(me.data?.id ?? '');
		setOpen(true);
	};
	const startEdit = (task: Task) => {
		setEditing(task);
		setTitle(task.title);
		setStatus(task.status);
		setDue(task.due_at ? toDatetimeLocal(task.due_at) : '');
		setDescription(task.description ?? '');
		setTags((task.tags ?? []).join(', '));
		setOwnerId(task.owner_user_id ?? '');
		setOpen(true);
	};
	const save = async () => {
		const payload = {
			title,
			status,
			description: description || undefined,
			due_at: due ? new Date(`${due}:00+05:30`).toISOString() : undefined,
			tags: parseTagsInput(tags),
			owner_user_id: ownerId || null,
		};
		if (editing) await update.mutateAsync({ id: editing.id, ...payload });
		else await create.mutateAsync(payload);
		setOpen(false);
	};

	const filterChips: Array<{ id: TaskDueFilter; label: string }> = [
		{ id: 'all', label: 'All' },
		{ id: 'this_week', label: 'This week' },
		{ id: 'later', label: 'Later' },
		{ id: 'overdue', label: 'Overdue' },
	];

	return (
		<>
			<ModulePage
				eyebrow="Work"
				title="Tasks & Events"
				description="Create, track, and close founder to-dos on a list or calendar."
				actionLabel="New task"
				onAction={() => startCreate()}
				toolbar={
					<div className="flex flex-wrap gap-2">
						<button
							type="button"
							className={`status-chip ${view === 'list' ? 'bg-ink text-paper' : ''}`}
							onClick={() => setView('list')}
						>
							List
						</button>
						<button
							type="button"
							className={`status-chip ${view === 'calendar' ? 'bg-ink text-paper' : ''}`}
							onClick={() => setView('calendar')}
						>
							Calendar
						</button>
						{filterChips.map((chip) => (
							<button
								key={chip.id}
								type="button"
								className={`status-chip ${dueFilter === chip.id ? 'bg-ink text-paper' : ''}`}
								data-tone={chip.id === 'overdue' && dueFilter !== chip.id ? 'bad' : 'neutral'}
								onClick={() => setDueFilter(chip.id)}
							>
								{chip.label}
							</button>
						))}
					</div>
				}
				isEmpty={view === 'list' && !isLoading && !data.length}
				emptyTitle="No tasks yet"
				emptyBody="Add your first task to keep delivery moving."
			>
				{view === 'list' ? (
					<p className="mb-2 text-xs text-muted md:hidden">Swipe the table sideways to see due dates and actions.</p>
				) : null}
				{view === 'calendar' ? (
					<TaskCalendar
						month={month}
						tasks={filtered}
						ownerName={ownerName}
						onMonth={setMonth}
						onDay={(day) => startCreate(day)}
						onTask={startEdit}
					/>
				) : (
				<div className="data-panel">
					<table className="data-table">
						<thead>
							<tr>
								<th className="px-4 py-3">Title</th>
								<th className="px-4 py-3">Status</th>
								<th className="px-4 py-3">Owner</th>
								<th className="px-4 py-3">Tags</th>
								<th className="px-4 py-3">Due</th>
								<th className="px-4 py-3" />
							</tr>
						</thead>
						<tbody>
							{filtered.map((task) => (
								<tr key={task.id} className="border-t border-line">
									<td className="whitespace-nowrap px-4 py-3 font-medium">{task.title}</td>
									<td className="px-4 py-3">
										<span
											className="status-chip"
											data-tone={task.status === 'done' ? 'ok' : task.status === 'open' ? 'warn' : 'neutral'}
										>
											{task.status}
										</span>
									</td>
									<td className="px-4 py-3">{ownerName(task.owner_user_id)}</td>
									<td className="px-4 py-3">
										{(task.tags ?? []).length ? (
											<div className="flex flex-wrap gap-1">
												{(task.tags ?? []).map((tag) => (
													<span key={tag} className="status-chip normal-case" data-tone="neutral">
														{tag}
													</span>
												))}
											</div>
										) : (
											'—'
										)}
									</td>
									<td className="px-4 py-3">
										{task.due_at ? formatIndiaDue(task.due_at) : '—'}
									</td>
									<td className="px-4 py-3">
										<RowActions
											onEdit={() => startEdit(task)}
											onDelete={() => {
												if (!window.confirm(`Delete task “${task.title}”?`)) return;
												void remove.mutateAsync(task.id);
											}}
										/>
									</td>
								</tr>
							))}
						</tbody>
					</table>
					{data.length && !filtered.length ? (
						<p className="border-t border-line px-4 py-6 text-sm text-muted">
							No tasks match this due filter.
						</p>
					) : null}
				</div>
				)}
			</ModulePage>
			{open ? (
				<Modal
					title={editing ? 'Edit task' : 'New task'}
					onClose={() => setOpen(false)}
					onSubmit={() => void save()}
					busy={create.isPending || update.isPending}
				>
					<Field label="Title">
						<Input value={title} onChange={(e) => setTitle(e.target.value)} required />
					</Field>
					<Field label="Status">
						<Select value={status} onChange={(e) => setStatus(e.target.value)}>
							<option value="open">Open</option>
							<option value="done">Done</option>
							<option value="cancelled">Cancelled</option>
						</Select>
					</Field>
					<Field label="Due">
						<Input type="datetime-local" value={due} onChange={(e) => setDue(e.target.value)} />
					</Field>
					<Field label="Owner">
						<Select value={ownerId} onChange={(e) => setOwnerId(e.target.value)}>
							<option value="">Unassigned</option>
							{assignableUsers.map((user) => (
								<option key={user.id} value={user.id}>
									{user.name}
								</option>
							))}
						</Select>
					</Field>
					<Field label="Tags">
						<Input
							value={tags}
							onChange={(e) => setTags(e.target.value)}
							placeholder="ops, client, follow-up"
						/>
						<p className="mt-1 text-xs text-muted">Comma-separated.</p>
					</Field>
					<Field label="Notes">
						<Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
					</Field>
				</Modal>
			) : null}
		</>
	);
}

function ProjectRiskBlurb({ projectId }: { projectId: string }) {
	const [risk, setRisk] = useState<ProjectRisk | null>(null);

	useEffect(() => {
		let cancelled = false;
		void (async () => {
			try {
				const result = await v2.projectRisk(projectId);
				if (!cancelled) setRisk(result);
			} catch {
				if (!cancelled) setRisk(null);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [projectId]);

	if (!risk) return null;
	const tone = risk.risk_level === 'high' ? 'bad' : risk.risk_level === 'medium' ? 'warn' : 'ok';
	return (
		<div className="mt-3 rounded-xl bg-mist/70 px-3 py-2 text-xs text-muted">
			<span className="status-chip mr-2" data-tone={tone}>
				{risk.risk_level} risk
			</span>
			{risk.summary.replace(/\*\*/g, '')}
		</div>
	);
}

export function ProjectsPage() {
	const { data = [], isLoading } = useSafeQuery(['projects'], v2.projects, [] as Project[]);
	const clients = useSafeQuery(['clients'], v2.clients, [] as Client[]);
	const create = useApiMutation(v2.createProject, ['projects', 'home']);
	const update = useApiMutation(
		({ id, ...body }: { id: string } & Partial<Project>) => v2.updateProject(id, body),
		['projects', 'home'],
	);
	const remove = useApiMutation(v2.deleteProject, ['projects', 'home']);
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Project | null>(null);
	const [name, setName] = useState('');
	const [shortName, setShortName] = useState('');
	const [description, setDescription] = useState('');
	const [status, setStatus] = useState('active');
	const [clientId, setClientId] = useState('');
	const [hourlyRate, setHourlyRate] = useState('');
	const [projectError, setProjectError] = useState<string>();

	const startCreate = () => {
		setEditing(null);
		setName('');
		setShortName('');
		setDescription('');
		setStatus('active');
		setClientId('');
		setHourlyRate('');
		setOpen(true);
	};
	const startEdit = (project: Project) => {
		setEditing(project);
		setName(project.name);
		setShortName(project.short_name ?? '');
		setDescription(project.description ?? '');
		setStatus(project.status);
		setClientId(project.client_id ?? '');
		setHourlyRate(project.default_hourly_rate != null ? String(project.default_hourly_rate) : '');
		setOpen(true);
	};
	const save = async () => {
		const payload: Partial<Project> & { name: string } = {
			name,
			short_name: shortName || undefined,
			description: description || undefined,
			status,
			client_id: clientId || null,
			default_hourly_rate: hourlyRate ? Number(hourlyRate) : null,
		};
		if (editing) await update.mutateAsync({ id: editing.id, ...payload });
		else await create.mutateAsync(payload);
		setOpen(false);
	};

	const clientName = (id?: string | null) =>
		id ? (clients.data ?? []).find((c) => c.id === id)?.name ?? 'Client' : null;

	return (
		<>
			<ModulePage
				eyebrow="Work"
				title="Projects"
				description="Client and internal delivery containers — open a board to run work."
				actionLabel="New project"
				onAction={startCreate}
				isEmpty={!isLoading && !data.length}
				emptyTitle="No projects yet"
				emptyBody="Create a project to track delivery and billable hours."
			>
				{projectError ? <p className="mb-3 text-sm text-red-700">{projectError}</p> : null}
				<div className="grid gap-3 md:grid-cols-2">
					{data.map((project) => (
						<div key={project.id} className="data-panel p-5">
							<div className="flex flex-wrap items-center gap-2">
								<p className="font-display text-xl font-bold">{project.name}</p>
								<span
									className="status-chip"
									data-tone={project.status === 'active' ? 'ok' : 'neutral'}
								>
									{project.status}
								</span>
							</div>
							<p className="mt-1 text-sm text-muted">
								{project.short_name ?? 'No code'}
								{clientName(project.client_id) ? ` · ${clientName(project.client_id)}` : ''}
								{project.default_hourly_rate != null
									? ` · ₹${Number(project.default_hourly_rate).toLocaleString('en-IN')}/h`
									: ''}
							</p>
							{project.description ? (
								<p className="mt-2 text-sm text-muted">{project.description}</p>
							) : null}
							<ProjectRiskBlurb projectId={project.id} />
							<div className="mt-4 flex flex-wrap gap-2">
								<Link to={`/app/projects/${project.id}/board`}>
									<Button variant="dark">Open board</Button>
								</Link>
								<Button variant="ghost" onClick={() => startEdit(project)}>
									Edit
								</Button>
								<Button
									variant="ghost"
									onClick={() => {
										if (!window.confirm(`Delete project ${project.name}?`)) return;
										setProjectError(undefined);
										void remove.mutateAsync(project.id).catch((err: unknown) => {
											setProjectError(err instanceof Error ? err.message : 'Could not delete the project');
										});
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
					title={editing ? 'Edit project' : 'New project'}
					onClose={() => setOpen(false)}
					onSubmit={() => void save()}
					busy={create.isPending || update.isPending}
				>
					<Field label="Name">
						<Input value={name} onChange={(e) => setName(e.target.value)} />
					</Field>
					<Field label="Short code">
						<Input value={shortName} onChange={(e) => setShortName(e.target.value)} placeholder="ACME" />
					</Field>
					{(clients.data?.length ?? 0) > 0 ? (
						<Field label="Client">
							<Select value={clientId} onChange={(e) => setClientId(e.target.value)}>
								<option value="">No client</option>
								{(clients.data ?? []).map((c) => (
									<option key={c.id} value={c.id}>
										{c.name}
									</option>
								))}
							</Select>
						</Field>
					) : null}
					<Field label="Default hourly rate (₹)">
						<Input
							type="number"
							min="0"
							step="1"
							value={hourlyRate}
							onChange={(e) => setHourlyRate(e.target.value)}
							placeholder="1500"
						/>
					</Field>
					<Field label="Status">
						<Select value={status} onChange={(e) => setStatus(e.target.value)}>
							<option value="active">Active</option>
							<option value="on_hold">On hold</option>
							<option value="done">Done</option>
						</Select>
					</Field>
					<Field label="Description">
						<Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
					</Field>
				</Modal>
			) : null}
		</>
	);
}

function startOfWeek(d: Date) {
	const copy = new Date(d);
	const day = copy.getDay();
	const diff = day === 0 ? -6 : 1 - day;
	copy.setDate(copy.getDate() + diff);
	copy.setHours(0, 0, 0, 0);
	return copy;
}

function isoDate(d: Date) {
	return d.toISOString().slice(0, 10);
}

export function TimesheetsPage() {
	const projects = useSafeQuery(['projects'], v2.projects, [] as Project[]);
	const { data = [], isLoading } = useSafeQuery(['timesheets'], v2.timesheets, [] as TimesheetEntry[]);
	const create = useApiMutation(v2.createTimesheet, ['timesheets', 'home']);
	const remove = useApiMutation(v2.deleteTimesheet, ['timesheets', 'home']);
	const bill = useApiMutation(v2.createInvoiceFromTimesheets, ['timesheets', 'invoices', 'home']);
	const [open, setOpen] = useState(false);
	const [billOpen, setBillOpen] = useState(false);
	const [projectId, setProjectId] = useState('');
	const [workDate, setWorkDate] = useState('');
	const [hours, setHours] = useState('1');
	const [billable, setBillable] = useState(true);
	const [note, setNote] = useState('');
	const [billProjectId, setBillProjectId] = useState('');
	const [billRate, setBillRate] = useState('1500');
	const [billFrom, setBillFrom] = useState('');
	const [billTo, setBillTo] = useState('');
	const [billError, setBillError] = useState<string>();
	const [suggest, setSuggest] = useState<TimesheetInvoiceSuggest | null>(null);
	const [suggestBusy, setSuggestBusy] = useState(false);
	const [weekAnchor] = useState(() => startOfWeek(new Date()));
	const [weekOffset, setWeekOffset] = useState(0);

	const weekStart = useMemo(() => {
		const base = new Date(weekAnchor);
		base.setDate(base.getDate() + weekOffset * 7);
		return base;
	}, [weekAnchor, weekOffset]);
	const weekDays = useMemo(
		() =>
			Array.from({ length: 7 }, (_, i) => {
				const d = new Date(weekStart);
				d.setDate(weekStart.getDate() + i);
				return isoDate(d);
			}),
		[weekStart],
	);
	const weekRows = useMemo(
		() => data.filter((row) => weekDays.includes(row.work_date)),
		[data, weekDays],
	);
	const projectTotals = useMemo(() => {
		const map = new Map<string, { hours: number; billable: number }>();
		for (const row of weekRows) {
			const cur = map.get(row.project_id) ?? { hours: 0, billable: 0 };
			cur.hours += Number(row.hours);
			if (row.billable) cur.billable += Number(row.hours);
			map.set(row.project_id, cur);
		}
		return [...map.entries()];
	}, [weekRows]);
	const weekTotal = weekRows.reduce((sum, row) => sum + Number(row.hours), 0);

	const save = async () => {
		await create.mutateAsync({
			project_id: projectId,
			work_date: workDate,
			hours: Number(hours),
			billable,
			note: note || undefined,
		});
		setOpen(false);
	};

	const projectName = (id: string) => projects.data?.find((p) => p.id === id)?.name ?? id.slice(0, 8);

	const openBill = () => {
		const first = projects.data?.[0];
		setBillProjectId(first?.id ?? '');
		setBillRate(first?.default_hourly_rate != null ? String(first.default_hourly_rate) : '1500');
		setBillFrom(weekDays[0] ?? '');
		setBillTo(weekDays[6] ?? '');
		setSuggest(null);
		setBillError(undefined);
		setBillOpen(true);
	};

	const previewBill = async () => {
		setSuggestBusy(true);
		setBillError(undefined);
		try {
			const result = await v2.suggestTimesheetInvoice({
				project_id: billProjectId,
				hourly_rate: Number(billRate) || undefined,
				work_date_from: billFrom || undefined,
				work_date_to: billTo || undefined,
			});
			setSuggest(result);
		} catch (err) {
			setSuggest(null);
			const body = err && typeof err === 'object' && 'body' in err ? (err as { body?: unknown }).body : null;
			const detail =
				typeof body === 'string'
					? body
					: body && typeof body === 'object'
						? String(
								(body as { error?: unknown; detail?: unknown }).error ??
									(body as { detail?: unknown }).detail ??
									'',
							)
						: '';
			setBillError(detail || (err instanceof Error ? err.message : 'Could not preview unbilled hours'));
		} finally {
			setSuggestBusy(false);
		}
	};

	return (
		<>
			<ModulePage
				eyebrow="Work"
				title="Timesheets"
				description="Weekly hours by project — billable totals feed GST invoicing."
				actionLabel="Log time"
				onAction={() => {
					setProjectId(projects.data?.[0]?.id ?? '');
					setWorkDate(isoDate(new Date()));
					setHours('1');
					setBillable(true);
					setNote('');
					setOpen(true);
				}}
				toolbar={
					<>
						<Button variant="ghost" onClick={() => setWeekOffset((w) => w - 1)}>
							← Prev
						</Button>
						<Button variant="ghost" onClick={() => setWeekOffset(0)}>
							This week
						</Button>
						<Button variant="ghost" onClick={() => setWeekOffset((w) => w + 1)}>
							Next →
						</Button>
						<Button
							variant="ghost"
							onClick={() => void downloadAuthenticatedCsv('/exports/timesheets.csv', 'timesheets.csv')}
						>
							Export CSV
						</Button>
						<Button variant="dark" onClick={openBill}>
							Bill to invoice
						</Button>
						<p className="ml-auto text-sm text-muted">
							{weekDays[0]} → {weekDays[6]} · {weekTotal.toFixed(2)}h
						</p>
					</>
				}
				isEmpty={!isLoading && !weekRows.length}
				emptyTitle="No hours this week"
				emptyBody="Log time against a project — billable hours can become a GST invoice."
			>
				{projectTotals.length ? (
					<div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{projectTotals.map(([id, totals]) => (
							<div key={id} className="rounded-2xl border border-line bg-paper px-4 py-3">
								<p className="font-semibold">{projectName(id)}</p>
								<p className="mt-1 text-sm text-muted">
									{totals.hours.toFixed(2)}h · {totals.billable.toFixed(2)}h billable
								</p>
							</div>
						))}
					</div>
				) : null}
				<div className="data-panel">
					<table className="data-table">
						<thead>
							<tr>
								<th className="px-4 py-3">Date</th>
								<th className="px-4 py-3">Project</th>
								<th className="px-4 py-3">Hours</th>
								<th className="px-4 py-3">Billable</th>
								<th className="px-4 py-3">Note</th>
								<th className="px-4 py-3" />
							</tr>
						</thead>
						<tbody>
							{weekRows.map((row) => (
								<tr key={row.id} className="border-t border-line">
									<td className="px-4 py-3">{row.work_date}</td>
									<td className="px-4 py-3">{projectName(row.project_id)}</td>
									<td className="px-4 py-3">{row.hours}</td>
									<td className="px-4 py-3">
										<span className="status-chip" data-tone={row.billable ? 'ok' : 'neutral'}>
											{row.billable ? 'Billable' : 'Non-billable'}
										</span>
									</td>
									<td className="px-4 py-3">{row.note ?? '—'}</td>
									<td className="px-4 py-3">
										<RowActions
											onDelete={() => {
												if (!window.confirm('Delete this timesheet entry?')) return;
												void remove.mutateAsync(row.id);
											}}
										/>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</ModulePage>
			{open ? (
				<Modal title="Log time" onClose={() => setOpen(false)} onSubmit={() => void save()} busy={create.isPending}>
					<Field label="Project">
						<Select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
							{(projects.data ?? []).map((p) => (
								<option key={p.id} value={p.id}>
									{p.name}
								</option>
							))}
						</Select>
					</Field>
					<Field label="Date">
						<Input type="date" value={workDate} onChange={(e) => setWorkDate(e.target.value)} />
					</Field>
					<Field label="Hours">
						<Input type="number" min="0.25" step="0.25" value={hours} onChange={(e) => setHours(e.target.value)} />
					</Field>
					<Field label="Billable">
						<Select value={billable ? 'yes' : 'no'} onChange={(e) => setBillable(e.target.value === 'yes')}>
							<option value="yes">Yes</option>
							<option value="no">No</option>
						</Select>
					</Field>
					<Field label="Note">
						<Textarea value={note} onChange={(e) => setNote(e.target.value)} />
					</Field>
				</Modal>
			) : null}
			{billOpen ? (
				<Modal
					title="Bill timesheets to invoice"
					onClose={() => setBillOpen(false)}
					busy={bill.isPending || suggestBusy}
					submitLabel="Create invoice"
					onSubmit={async () => {
						setBillError(undefined);
						try {
							await bill.mutateAsync({
								project_id: billProjectId,
								hourly_rate: Number(billRate) || undefined,
								work_date_from: billFrom || undefined,
								work_date_to: billTo || undefined,
							});
							setBillOpen(false);
						} catch (err) {
							const body = err && typeof err === 'object' && 'body' in err ? (err as { body?: unknown }).body : null;
							const detail =
								body && typeof body === 'object'
									? String(
											(body as { error?: unknown; detail?: unknown }).error ??
												(body as { detail?: unknown }).detail ??
												'',
										)
									: '';
							setBillError(detail || (err instanceof Error ? err.message : 'Could not create the invoice'));
						}
					}}
				>
					<Field label="Project">
						<Select
							value={billProjectId}
							onChange={(e) => {
								const id = e.target.value;
								setBillProjectId(id);
								const p = projects.data?.find((x) => x.id === id);
								if (p?.default_hourly_rate != null) setBillRate(String(p.default_hourly_rate));
								setSuggest(null);
							}}
						>
							{(projects.data ?? []).map((p) => (
								<option key={p.id} value={p.id}>
									{p.name}
								</option>
							))}
						</Select>
					</Field>
					<Field label="Hourly rate (₹)">
						<Input type="number" value={billRate} onChange={(e) => setBillRate(e.target.value)} />
					</Field>
					<Field label="From date">
						<Input type="date" value={billFrom} onChange={(e) => setBillFrom(e.target.value)} />
					</Field>
					<Field label="To date">
						<Input type="date" value={billTo} onChange={(e) => setBillTo(e.target.value)} />
					</Field>
					<button type="button" className="link-action text-sm" onClick={() => void previewBill()}>
						{suggestBusy ? 'Previewing…' : 'Preview unbilled hours'}
					</button>
					{suggest ? (
						<p className="rounded-xl bg-mist px-3 py-2 text-xs text-muted">
							{suggest.hours}h @ ₹{Number(suggest.rate).toLocaleString('en-IN')}/h
							{suggest.client_name ? ` · ${suggest.client_name}` : ' · link a client on the project'}
							{' · '}taxable ₹{Number(suggest.taxable_value).toLocaleString('en-IN')}
						</p>
					) : null}
					{billError ? <p className="text-sm text-red-700">{billError}</p> : null}
				</Modal>
			) : null}
		</>
	);
}
