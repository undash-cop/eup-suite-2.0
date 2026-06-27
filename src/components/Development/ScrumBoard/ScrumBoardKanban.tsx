import React, { useState } from 'react';
import { Card, Avatar, Tooltip } from 'antd';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import classNames from 'classnames';
import randomColor from 'randomcolor';
import _ from 'lodash';
import { useQueryClient } from 'react-query';

import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import useScrumBoard, { CACHE_KEY_SCRUM_BOARD } from 'hooks/useScrumBoard';
import useUpdateScrumCard from 'hooks/useUpdateScrumCard';
import useUsers from 'hooks/useUsers';

interface IProjectProps {
	selectedProject: number;
	handleCardClick: (item: any) => void;
}

const ScrumBoardKanban: React.FC<IProjectProps> = ({ selectedProject, handleCardClick }) => {
	const queryClient = useQueryClient();
	const [columns, setColumns] = useState({});
	const scrumResult = useScrumBoard(selectedProject, {
		onSuccess: (res: any) => {
			setColumns(res);
		},
	});
	const updateScrumCard = useUpdateScrumCard();
	const { data } = useUsers();

	const onDragEnd = (result: any, columns: any) => {
		if (!result.destination) return;
		const { source, destination } = result;
		if (source.droppableId !== destination.droppableId) {
			const sourceColumn = columns[source.droppableId];
			const destColumn = columns[destination.droppableId];
			const sourceItems = [...sourceColumn.items];
			const destItems = [...destColumn.items];
			const [removed] = sourceItems.splice(source.index, 1);
			destItems.splice(destination.index, 0, removed);
			const payload = {
				id: parseInt(result.draggableId),
				payload: { status: destColumn.name },
			};
			updateScrumCard.mutate(payload, {
				onSuccess: () => {
					setColumns({
						...columns,
						[source.droppableId]: { ...sourceColumn, items: sourceItems },
						[destination.droppableId]: {
							...destColumn,
							items: destItems,
						},
					});
					void queryClient.invalidateQueries(CACHE_KEY_SCRUM_BOARD);
				},
			});
		} else {
			const column = columns[source.droppableId];
			const copiedItems = [...column.items];
			const [removed] = copiedItems.splice(source.index, 1);
			copiedItems.splice(destination.index, 0, removed);
			setColumns({ ...columns, [source.droppableId]: { ...column, items: copiedItems } });
		}
	};

	return (
		<QueryBoundary {...scrumResult}>
			<div className='eup-scrum__board'>
				<DragDropContext onDragEnd={(result) => onDragEnd(result, columns)}>
					{_.map(columns, (column: any, id) => (
						<div className='eup-scrum__column' key={id}>
							<h4 className='eup-scrum__column-title'>{column?.name}</h4>
							<div className='eup-scrum__column-body'>
								<Droppable droppableId={id}>
									{(provided, snapshot) => {
										return (
											<div
												{...provided.droppableProps}
												ref={provided.innerRef}
												className={classNames('eup-scrum__droppable', {
													'eup-scrum__droppable--active': snapshot.isDraggingOver,
												})}
											>
												{_.map(column.items, (item, index: number) => (
													<Draggable key={item.id} draggableId={`${item.id}`} index={index}>
														{(provided, snapshot) => (
															<div
																ref={provided.innerRef}
																{...provided.draggableProps}
																{...provided.dragHandleProps}
																className='eup-scrum__card-wrap'
																style={provided.draggableProps.style}
															>
																<Card
																	className={classNames('eup-scrum__card', {
																		'eup-scrum__card--dragging': snapshot.isDragging,
																	})}
																	title={item.title}
																	size='small'
																	onClick={() => handleCardClick(item)}
																>
																	<p className='eup-scrum__card-text'>{item.description}</p>
																	<Avatar.Group className='eup-scrum__members'>
																		{_.map(_.split(item.members, ','), (mem, i) => {
																			const color = randomColor({
																				luminosity: 'dark',
																			});
																			return (
																				<Tooltip
																					title={_.get(
																						_.first(
																							_.filter(
																								data,
																								(d) => d.email === mem,
																							),
																						),
																						['name'],
																						mem,
																					)}
																					key={`avatar-${i}`}
																				>
																					<Avatar style={{ backgroundColor: color }}>
																						{_.join(
																							_.map(
																								_.split(mem, ' '),
																								(m) =>
																									_.upperCase(m[0]),
																							),
																							'',
																						)}
																					</Avatar>
																				</Tooltip>
																			);
																		})}
																	</Avatar.Group>
																</Card>
															</div>
														)}
													</Draggable>
												))}
												{provided.placeholder}
											</div>
										);
									}}
								</Droppable>
							</div>
						</div>
					))}
				</DragDropContext>
			</div>
		</QueryBoundary>
	);
};

export default ScrumBoardKanban;
