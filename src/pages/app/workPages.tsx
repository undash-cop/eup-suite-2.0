import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { ModulePage } from '@/components/ui/ModulePage';
import { v2, type Project, type Task, type TimesheetEntry } from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

function RowActions({ onEdit, onDelete }: { onEdit?: () => void; onDelete?: () => void }) {
	return (
		<div className="flex gap-2">
			{onEdit ? (
				<button type="button" className="text-xs font-semibold text-teal-deep" onClick={onEdit}>
					Edit
				</button>
			) : null}
			{onDelete ? (
				<button type="button" className="text-xs font-semibold text-coral" onClick={onDelete}>
					Delete
				</button>
			) : null}
		</div>
	);
}

export function TasksPage() {
	const { data = [] } = useSafeQuery(['tasks'], v2.tasks, [] as Task[]);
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

	const startCreate = () => {
		setEditing(null);
		setTitle('');
		setStatus('open');
		setDue('');
		setDescription('');
		setOpen(true);
	};
	const startEdit = (task: Task) => {
		setEditing(task);
		setTitle(task.title);
		setStatus(task.status);
		setDue(task.due_at ? task.due_at.slice(0, 16) : '');
		setDescription(task.description ?? '');
		setOpen(true);
	};
	const save = async () => {
		const payload = {
			title,
			status,
			description: description || undefined,
			due_at: due ? new Date(due).toISOString() : undefined,
		};
		if (editing) await update.mutateAsync({ id: editing.id, ...payload });
		else await create.mutateAsync(payload);
		setOpen(false);
	};

	return (
		<>
			<ModulePage
				eyebrow="Work"
				title="Tasks & Events"
				description="Create, track, and close founder to-dos."
				actionLabel="New task"
				onAction={startCreate}
			>
				{data.length ? (
					<div className="overflow-hidden rounded-3xl border border-line bg-paper">
						<table className="w-full text-left text-sm">
							<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
								<tr>
									<th className="px-4 py-3">Title</th>
									<th className="px-4 py-3">Status</th>
									<th className="px-4 py-3">Due</th>
									<th className="px-4 py-3" />
								</tr>
							</thead>
							<tbody>
								{data.map((task) => (
									<tr key={task.id} className="border-t border-line">
										<td className="px-4 py-3 font-medium">{task.title}</td>
										<td className="px-4 py-3">{task.status}</td>
										<td className="px-4 py-3">{task.due_at ? new Date(task.due_at).toLocaleString() : '—'}</td>
										<td className="px-4 py-3">
											<RowActions
												onEdit={() => startEdit(task)}
												onDelete={() => void remove.mutateAsync(task.id)}
											/>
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
					<Field label="Notes">
						<Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
					</Field>
				</Modal>
			) : null}
		</>
	);
}

export function ProjectsPage() {
	const { data = [] } = useSafeQuery(['projects'], v2.projects, [] as Project[]);
	const create = useApiMutation(v2.createProject, ['projects', 'home']);
	const remove = useApiMutation(v2.deleteProject, ['projects', 'home']);
	const [open, setOpen] = useState(false);
	const [name, setName] = useState('');
	const [shortName, setShortName] = useState('');
	const [description, setDescription] = useState('');

	const save = async () => {
		await create.mutateAsync({
			name,
			short_name: shortName || undefined,
			description: description || undefined,
		});
		setOpen(false);
		setName('');
		setShortName('');
		setDescription('');
	};

	return (
		<>
			<ModulePage
				eyebrow="Work"
				title="Projects"
				description="Client and internal delivery containers — open a board to run work."
				actionLabel="New project"
				onAction={() => setOpen(true)}
			>
				{data.length ? (
					<div className="grid gap-3 md:grid-cols-2">
						{data.map((project) => (
							<div key={project.id} className="rounded-3xl border border-line bg-paper p-5">
								<p className="font-display text-xl font-bold">{project.name}</p>
								<p className="mt-1 text-sm text-muted">
									{project.short_name ?? 'No code'} · {project.status}
								</p>
								<div className="mt-4 flex flex-wrap gap-2">
									<Link to={`/app/projects/${project.id}/board`}>
										<Button variant="dark">Open board</Button>
									</Link>
									<Button variant="ghost" onClick={() => void remove.mutateAsync(project.id)}>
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
					title="New project"
					onClose={() => setOpen(false)}
					onSubmit={() => void save()}
					busy={create.isPending}
				>
					<Field label="Name">
						<Input value={name} onChange={(e) => setName(e.target.value)} />
					</Field>
					<Field label="Short code">
						<Input value={shortName} onChange={(e) => setShortName(e.target.value)} placeholder="ACME" />
					</Field>
					<Field label="Description">
						<Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
					</Field>
				</Modal>
			) : null}
		</>
	);
}

export function TimesheetsPage() {
	const projects = useSafeQuery(['projects'], v2.projects, [] as Project[]);
	const { data = [] } = useSafeQuery(['timesheets'], v2.timesheets, [] as TimesheetEntry[]);
	const create = useApiMutation(v2.createTimesheet, ['timesheets', 'home']);
	const remove = useApiMutation(v2.deleteTimesheet, ['timesheets', 'home']);
	const [open, setOpen] = useState(false);
	const [projectId, setProjectId] = useState('');
	const [workDate, setWorkDate] = useState('');
	const [hours, setHours] = useState('1');
	const [billable, setBillable] = useState(true);
	const [note, setNote] = useState('');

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

	return (
		<>
			<ModulePage
				eyebrow="Work"
				title="Timesheets"
				description="Log billable hours against projects for GST invoicing later."
				actionLabel="Log time"
				onAction={() => {
					setProjectId(projects.data?.[0]?.id ?? '');
					setWorkDate(new Date().toISOString().slice(0, 10));
					setHours('1');
					setBillable(true);
					setNote('');
					setOpen(true);
				}}
			>
				{data.length ? (
					<div className="overflow-hidden rounded-3xl border border-line bg-paper">
						<table className="w-full text-left text-sm">
							<thead className="bg-mist/80 text-xs uppercase tracking-wide text-muted">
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
								{data.map((row) => (
									<tr key={row.id} className="border-t border-line">
										<td className="px-4 py-3">{row.work_date}</td>
										<td className="px-4 py-3">{projectName(row.project_id)}</td>
										<td className="px-4 py-3">{row.hours}</td>
										<td className="px-4 py-3">{row.billable ? 'Yes' : 'No'}</td>
										<td className="px-4 py-3">{row.note ?? '—'}</td>
										<td className="px-4 py-3">
											<RowActions onDelete={() => void remove.mutateAsync(row.id)} />
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				) : null}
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
		</>
	);
}
