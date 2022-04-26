import React, { useState } from 'react';
import { Card, Avatar, Divider, Tooltip } from 'antd';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import randomColor from 'randomcolor';
import _ from 'lodash';

import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import useScrumBoard from 'app-ui/hooks/useScrumBoard';

interface IProjectProps {
	selectedProject: number;
	handleCardClick: (item: any) => void;
}

const onDragEnd = (result: any, columns: any, setColumns: any) => {
	if (!result.destination) return;
	const { source, destination } = result;
	if (source.droppableId !== destination.droppableId) {
		const sourceColumn = columns[source.droppableId];
		const destColumn = columns[destination.droppableId];
		const sourceItems = [...sourceColumn.items];
		const destItems = [...destColumn.items];
		const [removed] = sourceItems.splice(source.index, 1);
		destItems.splice(destination.index, 0, removed);
		setColumns({
			...columns,
			[source.droppableId]: { ...sourceColumn, items: sourceItems },
			[destination.droppableId]: {
				...destColumn,
				items: destItems,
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

const ScrumBoardKanban: React.FC<IProjectProps> = ({ selectedProject, handleCardClick }) => {
	const [columns, setColumns] = useState({});
	const scrumResult = useScrumBoard(selectedProject, {
		onSuccess: (res: any) => {
			setColumns(res);
		},
	});

	return (
		<QueryBoundary {...scrumResult}>
			<div style={{ display: 'flex' }}>
				<DragDropContext onDragEnd={(result) => onDragEnd(result, columns, setColumns)}>
					{_.map(columns, (column: any, id) => {
						return (
							<div style={{ display: 'flex', flexDirection: 'column', width: '100%' }} key={id}>
								<h4>{column?.name}</h4>
								<div style={{ margin: 8 }}>
									<Droppable droppableId={id}>
										{(provided, snapshot) => {
											return (
												<div
													{...provided.droppableProps}
													ref={provided.innerRef}
													style={{
														background: snapshot.isDraggingOver ? '#f6ffed' : '#e6f7ff',
														padding: 4,
														width: 250,
														minHeight: 500,
													}}
												>
													{_.map(column.items, (item, index: number) => {
														return (
															<Draggable
																key={item.id}
																draggableId={`${item.id}`}
																index={index}
															>
																{(provided, spanshot) => {
																	return (
																		<div
																			ref={provided.innerRef}
																			{...provided.draggableProps}
																			{...provided.dragHandleProps}
																			style={{
																				userSelect: 'none',
																				padding: 4,
																				margin: '0 0 4px 0',
																				minHeight: '130px',
																				color: 'white',
																				...provided.draggableProps.style,
																			}}
																		>
																			<Card
																				title={`${item.title}`}
																				headStyle={{ padding: '0 10px' }}
																				style={{
																					background: spanshot.isDragging
																						? '#bae7ff'
																						: '#fffbe6',
																				}}
																				bodyStyle={{
																					height: '110px',
																					padding: '10px',
																				}}
																				onClick={() => handleCardClick(item)}
																			>
																				<p className='card-text-scrum-board'>
																					{item.description}
																				</p>

																				<Divider style={{ margin: '10px 0' }} />
																				<Avatar.Group>
																					{_.map(
																						_.split(item.members, ','),
																						(mem, i) => {
																							const color = randomColor({
																								luminosity: 'dark',
																							});
																							return (
																								<Tooltip
																									title={mem}
																									key={`avatar-${i}`}
																								>
																									<Avatar
																										style={{
																											backgroundColor:
																												color,
																										}}
																									>
																										{_.join(
																											_.map(
																												_.split(
																													mem,
																													' ',
																												),
																												(m) =>
																													_.upperCase(
																														m[0],
																													),
																											),
																											'',
																										)}
																									</Avatar>
																								</Tooltip>
																							);
																						},
																					)}
																				</Avatar.Group>
																			</Card>
																		</div>
																	);
																}}
															</Draggable>
														);
													})}
												</div>
											);
											{
												provided.placeholder;
											}
										}}
									</Droppable>
								</div>
							</div>
						);
					})}
				</DragDropContext>
			</div>
		</QueryBoundary>
	);
};

export default ScrumBoardKanban;
