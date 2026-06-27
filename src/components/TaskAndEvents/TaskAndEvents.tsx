/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Task And Events component
 */

import React, { useState } from 'react';
import { Empty, Calendar, Row, Col, List, Avatar, Select, Tag, Button, Badge, Segmented, Modal, Form } from 'antd';
import dayjs, { getTaskCalendarValidRange } from 'utils/dayjs';
import type { Dayjs } from 'dayjs';
import _ from 'lodash';
import { PushpinOutlined } from '@ant-design/icons';
import { useQueryClient } from 'react-query';

import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { TAGS_DATA } from 'utils/constants';
import TaskForm from './TaskForm';
import useTasks, { CACHE_KEY_TASKS } from 'hooks/useTasks';
import useAddTask from 'hooks/useAddTask';
import useUpdateTask from 'hooks/useUpdateTask';
import { Task } from 'app-ui/client/api';

const { CheckableTag } = Tag;

const TaskAndEvents: React.FC = () => {
	const queryClient = useQueryClient();
	const [value, setValue] = useState(dayjs());
	const [form] = Form.useForm();
	const [visible, setVisible] = useState(false);
	const [record, setRecord] = useState<Tasks>();
	const [openRightNav, setRightNav] = useState(true);
	const [selectedValue, setSelectedValue] = useState(dayjs());
	const [selectedTags, setSelectedTags] = useState(_.map(TAGS_DATA, (tag) => tag.type));

	const taskResult = useTasks();
	const addTask = useAddTask();
	const updateTask = useUpdateTask();
	const { data } = taskResult;
	const tasks = _.filter(
		data,
		(d) => d.activitytype === 'task' && dayjs(d?.startdate).isSameOrAfter(dayjs(), 'day'),
	);
	const events = _.filter(
		data,
		(d) =>
			dayjs(d?.startdate).isSameOrAfter(dayjs()) &&
			(d.activitytype === 'event' || d.activitytype === 'holiday'),
	);

	const onSelect = (selected: Dayjs) => {
		setValue(selected);
		setSelectedValue(selected);
	};

	const handleRightNavChange = () => {
		setRightNav(!openRightNav);
	};

	const handleChange = (tag: string, checked: boolean) => {
		const nextSelectedTags = checked ? [...selectedTags, tag] : _.filter(selectedTags, (t: string) => t !== tag);
		setSelectedTags(nextSelectedTags);
	};

	const onPanelChange = (panelValue: Dayjs) => {
		setValue(panelValue);
	};
	const handleSubmit = (value: Tasks) => {
		if (value?.range) {
			value.startdate = value.range[0] ? dayjs(value.range[0]).toISOString() : value.startdate;
			value.enddate = value.range[1] ? dayjs(value.range[1]).toISOString() : value.enddate;
		}
		if (!record) {
			const payload = {
				payload: _.omit(value, 'id') as Task,
			};
			addTask.mutate(payload, {
				onSuccess: () => {
					void queryClient.invalidateQueries(CACHE_KEY_TASKS);
					setVisible(false);
					form.resetFields();
				},
			});
		} else {
			const payload = {
				id: value.id,
				payload: value,
			};

			updateTask.mutate(payload, {
				onSuccess: () => {
					setVisible(false);
					void queryClient.invalidateQueries(CACHE_KEY_TASKS);
					form.resetFields();
				},
			});
		}
	};

	const handleEdit = (value: Tasks) => {
		setRecord(value);
		setVisible(true);
	};

	const handleCancel = () => {
		setRecord(undefined);
		setVisible(false);
		form.resetFields();
	};

	const handleClick = () => {
		setRecord(undefined);
		setVisible(true);
	};

	const handleOk = () => {
		form.submit();
	};

	const dateCellRender = (cellValue: Dayjs) => {
		let listData = _.get(
			_.groupBy(data, (d) => dayjs(d.startdate).format('YYYY-MM-DD')),
			cellValue.format('YYYY-MM-DD'),
			[],
		);
		listData = _.filter(listData, (d) => _.includes(selectedTags, d.activitytype));

		return (
			<ul className='events'>
				{_.map(listData, (item: Tasks) => {
					const tagColor = _.get(
						_.first(_.filter(TAGS_DATA, (d) => d.type === item.activitytype)),
						'color',
						'#0f766e',
					);
					return (
						<li key={item.title}>
							<Button
								size='small'
								type='text'
								className='eup-tasks__event-badge'
								onClick={() => handleEdit(item)}
							>
								<Badge color={tagColor} text={item.title} />
							</Button>
						</li>
					);
				})}
			</ul>
		);
	};

	if (taskResult.isSuccess && _.isEmpty(data)) {
		return (
			<div className='eup-module__empty'>
				<Empty description='No tasks or events yet. Add your first task to get started.' />
				<Button type='primary' onClick={handleClick} style={{ marginTop: 16 }}>
					Add task
				</Button>
			</div>
		);
	}

	return (
		<QueryBoundary {...taskResult}>
			<Row gutter={[16, 16]} className='eup-tasks__layout'>
				<Col xs={24} lg={openRightNav ? 18 : 24}>
					<div className='eup-tasks__calendar-panel'>
						<Calendar
							value={value}
							onSelect={onSelect}
							onPanelChange={onPanelChange}
							validRange={getTaskCalendarValidRange()}
							dateCellRender={dateCellRender}
							headerRender={({ value: headerValue, type, onChange, onTypeChange }) => {
								const start = 0;
								const end = 12;
								const monthOptions = [];
								const months = Array.from({ length: 12 }, (_, i) => dayjs().month(i).format('MMM'));

								for (let index = start; index < end; index++) {
									monthOptions.push(
										<Select.Option className='month-item' key={`${index}`}>
											{months[index]}
										</Select.Option>,
									);
								}
								const month = headerValue.month();
								const year = headerValue.year();
								const [rangeStart, rangeEnd] = getTaskCalendarValidRange();
								const startYear = rangeStart.year();
								const endYear = rangeEnd.year();
								const options = [];
								for (let i = startYear; i <= endYear; i += 1) {
									options.push(
										<Select.Option key={i} value={i} className='year-item'>
											{i}
										</Select.Option>,
									);
								}
								return (
									<div className='eup-tasks__toolbar'>
										<span className='eup-tasks__today-pill'>
											Today: {selectedValue.format('MMM D, YYYY')}
										</span>
										<Row gutter={8} align='middle'>
												<Col>
													<Select
														popupMatchSelectWidth={false}
														className='my-year-select'
														onChange={(newYear) => {
															onChange(headerValue.year(parseInt(String(newYear), 10)));
														}}
														value={String(year)}
													>
														{options}
													</Select>
												</Col>
												{type === 'month' && (
													<Col>
														<Select
															popupMatchSelectWidth={false}
															value={String(month)}
															onChange={(selectedMonth) => {
																onChange(headerValue.month(parseInt(String(selectedMonth), 10)));
															}}
														>
															{monthOptions}
														</Select>
													</Col>
												)}
												<Col>
													<Segmented
														options={[
															{ label: 'Month', value: 'month' },
															{ label: 'Year', value: 'year' },
														]}
														value={type}
														onChange={(value: any) => onTypeChange(value)}
													/>
												</Col>
												<Col>
													<Button onClick={handleRightNavChange} icon={<PushpinOutlined />}>
														{openRightNav ? 'Hide' : 'Show'} sidebar
													</Button>
												</Col>
											</Row>
										<div className='eup-tasks__filters'>
											<span className='eup-tasks__filters-label'>Show:</span>
											{TAGS_DATA.map((tag) => (
												<CheckableTag
													key={tag.type}
													checked={selectedTags.indexOf(tag.type) > -1}
													onChange={(checked) => handleChange(tag.type, checked)}
													style={{
														borderColor: tag.color,
														backgroundColor: _.includes(selectedTags, tag.type) ? tag.color : '#fff',
														color: _.includes(selectedTags, tag.type) ? '#fff' : tag.color,
													}}
												>
													{tag.title}
												</CheckableTag>
											))}
											<Button type='primary' onClick={handleClick} style={{ marginLeft: 'auto' }}>
												Add task
											</Button>
										</div>
									</div>
								);
							}}
						/>
					</div>
				</Col>
				{openRightNav && (
					<Col xs={24} lg={6}>
						<div className='eup-tasks__sidebar-panel'>
							<div className='eup-tasks__sidebar-header'>Today&apos;s tasks</div>
							<div className='eup-tasks__sidebar-body'>
								<List
									itemLayout='horizontal'
									dataSource={tasks}
									size='small'
									locale={{ emptyText: 'No tasks scheduled for today' }}
									renderItem={(item) => (
										<List.Item className='eup-tasks__list-item' onClick={() => handleEdit(item)}>
											<List.Item.Meta
												avatar={
													<Avatar style={{ backgroundColor: '#0f766e' }}>
														{_.upperCase(_.get(item, ['owner', 0], 'T'))}
													</Avatar>
												}
												title={item.title}
												description={
													<>
														{item.description}
														{item.startdate && (
															<div style={{ color: '#64748b', fontSize: 12, marginTop: 4 }}>
																{dayjs(item.startdate).format('h:mm A')}
																{item.enddate ? ` – ${dayjs(item.enddate).format('h:mm A')}` : ''}
															</div>
														)}
													</>
												}
											/>
										</List.Item>
									)}
								/>
							</div>
						</div>
						<div className='eup-tasks__sidebar-panel'>
							<div className='eup-tasks__sidebar-header'>Upcoming events</div>
							<div className='eup-tasks__sidebar-body'>
								<List
									itemLayout='horizontal'
									dataSource={events}
									size='small'
									locale={{ emptyText: 'No upcoming events' }}
									renderItem={(item) => (
										<List.Item className='eup-tasks__list-item'>
											<List.Item.Meta
												avatar={
													<Avatar style={{ backgroundColor: '#0284c7' }}>
														{_.upperCase(_.get(item, ['owner', 0], 'E'))}
													</Avatar>
												}
												title={item.title}
												description={item.description}
											/>
										</List.Item>
									)}
								/>
							</div>
						</div>
					</Col>
				)}
			</Row>
			<Modal
				open={visible}
				title={record ? 'Update Task' : 'Add New Task'}
				okText={record ? 'Update Task' : 'Add Task'}
				okButtonProps={{ loading: updateTask.isLoading || addTask.isLoading }}
				onOk={handleOk}
				onCancel={handleCancel}
			>
				<TaskForm form={form} record={record} onSubmit={handleSubmit} />
			</Modal>
		</QueryBoundary>
	);
};

export default TaskAndEvents;
