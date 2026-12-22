import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { apiErrorMessage, v2, type Board, type ProjectRisk } from '@/lib/api';
import { useApiMutation, useSafeQuery } from '@/lib/query';

export function ProjectBoardPage() {
	const { projectId = '' } = useParams();
	const board = useSafeQuery(
		['board', projectId],
		() => v2.board(projectId),
		{ project_id: projectId, columns: [], cards: [] } as Board,
	);
	const [risk, setRisk] = useState<ProjectRisk | null>(null);

	useEffect(() => {
		if (!projectId) return;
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
	const addColumn = useApiMutation(
		(data: { title: string; position?: number }) => v2.addBoardColumn(projectId, data),
		['board'],
	);
	const addCard = useApiMutation(
		(data: { column_id: string; title: string; description?: string }) =>
			v2.addBoardCard(projectId, data),
		['board'],
	);
	const moveCard = useApiMutation(
		({ id, column_id }: { id: string; column_id: string }) =>
			v2.moveBoardCard(id, { column_id, position: 0 }),
		['board'],
	);
	const removeCard = useApiMutation(v2.deleteBoardCard, ['board']);
	const removeColumn = useApiMutation(v2.deleteBoardColumn, ['board']);

	const [open, setOpen] = useState(false);
	const [columnOpen, setColumnOpen] = useState(false);
	const [columnId, setColumnId] = useState('');
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [columnTitle, setColumnTitle] = useState('');
	const [boardError, setBoardError] = useState('');

	const data = board.data;

	return (
		<div className="space-y-6">
			<div className="flex flex-wrap items-end justify-between gap-3">
				<div>
					<Link to="/app/projects" className="text-xs font-semibold uppercase tracking-wide text-teal-deep">
						← Projects
					</Link>
					<h1 className="font-display mt-2 text-3xl font-bold">Scrum board</h1>
					<p className="mt-1 text-muted">Move cards across columns as delivery progresses.</p>
					{risk ? (
						<p className="mt-3 max-w-2xl text-sm text-muted">
							<span
								className="status-chip mr-2"
								data-tone={
									risk.risk_level === 'high' ? 'bad' : risk.risk_level === 'medium' ? 'warn' : 'ok'
								}
							>
								{risk.risk_level} risk
							</span>
							{risk.summary}
						</p>
					) : null}
					{boardError ? <p className="mt-3 text-sm text-red-800">{boardError}</p> : null}
				</div>
				<div className="flex flex-wrap gap-2">
					<Button variant="ghost" onClick={() => { setColumnTitle(''); setColumnOpen(true); }}>
						Add column
					</Button>
					<Button
						variant="dark"
						onClick={() => {
							setColumnId(data?.columns[0]?.id ?? '');
							setTitle('');
							setDescription('');
							setOpen(true);
						}}
					>
						Add card
					</Button>
				</div>
			</div>

			<div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
				{(data?.columns ?? []).map((column) => {
					const cards = (data?.cards ?? []).filter((c) => c.column_id === column.id);
					return (
						<section key={column.id} className="data-panel p-4">
							<div className="flex items-start justify-between gap-2">
								<p className="text-xs font-semibold uppercase tracking-wide text-muted">{column.title}</p>
								<button
									type="button"
									className="link-danger"
									onClick={() => {
										if (!window.confirm(`Remove the ${column.title} column and its cards?`)) return;
										setBoardError('');
										void removeColumn.mutateAsync(column.id).catch((err: unknown) =>
											setBoardError(apiErrorMessage(err, 'Could not remove this column')),
										);
									}}
								>
									Remove
								</button>
							</div>
							<div className="mt-3 space-y-2">
								{cards.map((card) => (
									<article key={card.id} className="rounded-2xl border border-line bg-mist/40 p-3">
										<p className="font-semibold">{card.title}</p>
										{card.description ? (
											<p className="mt-1 text-xs text-muted">{card.description}</p>
										) : null}
										<div className="mt-3 flex flex-wrap gap-1">
											{(data?.columns ?? [])
												.filter((c) => c.id !== column.id)
												.map((target) => (
													<button
														key={target.id}
														type="button"
														className="rounded-lg bg-paper px-2 py-1 text-[11px] font-semibold"
														onClick={() =>
															void moveCard.mutateAsync({ id: card.id, column_id: target.id }).catch((err: unknown) =>
																setBoardError(apiErrorMessage(err, 'Could not move this card')),
															)
														}
													>
														→ {target.title}
													</button>
												))}
											<button
												type="button"
												className="rounded-lg px-2 py-1 text-[11px] font-semibold text-coral"
												onClick={() => {
													if (!window.confirm(`Delete ${card.title}?`)) return;
													setBoardError('');
													void removeCard.mutateAsync(card.id).catch((err: unknown) =>
														setBoardError(apiErrorMessage(err, 'Could not delete this card')),
													);
												}}
											>
												Delete
											</button>
										</div>
									</article>
								))}
								{!cards.length ? <p className="text-xs text-muted">No cards</p> : null}
							</div>
						</section>
					);
				})}
			</div>

			{open ? (
				<Modal
					title="Add board card"
					onClose={() => setOpen(false)}
					onSubmit={async () => {
						setBoardError('');
						try {
							await addCard.mutateAsync({
								column_id: columnId,
								title,
								description: description || undefined,
							});
							setOpen(false);
						} catch (err) {
							setBoardError(apiErrorMessage(err, 'Could not add this card'));
						}
					}}
					busy={addCard.isPending}
				>
					<Field label="Column">
						<select
							className="w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-sm"
							value={columnId}
							onChange={(e) => setColumnId(e.target.value)}
						>
							{(data?.columns ?? []).map((c) => (
								<option key={c.id} value={c.id}>
									{c.title}
								</option>
							))}
						</select>
					</Field>
					<Field label="Title">
						<Input value={title} onChange={(e) => setTitle(e.target.value)} />
					</Field>
					<Field label="Description">
						<Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
					</Field>
				</Modal>
			) : null}

			{columnOpen ? (
				<Modal
					title="Add column"
					onClose={() => setColumnOpen(false)}
					busy={addColumn.isPending}
					onSubmit={async () => {
						setBoardError('');
						try {
							await addColumn.mutateAsync({
								title: columnTitle,
								position: data?.columns.length ?? 0,
							});
							setColumnOpen(false);
						} catch (err) {
							setBoardError(apiErrorMessage(err, 'Could not add this column'));
						}
					}}
				>
					<Field label="Column title">
						<Input value={columnTitle} onChange={(e) => setColumnTitle(e.target.value)} />
					</Field>
				</Modal>
			) : null}
		</div>
	);
}
