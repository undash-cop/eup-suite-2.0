/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Task And Events component
 */

import React, { useState } from 'react';
import {
	Empty,
	Calendar,
	Space,
	Alert,
	Row,
	Col,
	List,
	Avatar,
	Typography,
	Card,
	Select,
	Tag,
	Button,
	Badge,
	Segmented,
	Modal,
} from 'antd';
import moment from 'moment';
import _ from 'lodash';
import { PushpinOutlined } from '@ant-design/icons';
import { useQueryClient } from 'react-query';
import { useForm } from 'antd/lib/form/Form';

import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { ISO_DATE_FORMAT, TAGS_DATA } from 'utils/constants';
import TaskForm from './TaskForm';
import useTasks, { CACHE_KEY_TASKS } from 'hooks/useTasks';
import useAddTask from 'hooks/useAddTask';
import useUpdateTask from 'hooks/useUpdateTask';
import { Task } from 'app-ui/client/api';

const { CheckableTag } = Tag;

const TaskAndEvents: React.FC = () => {
	const queryClient = useQueryClient();
	const [value, setValue] = useState(moment());
	const [form] = useForm();
	const [visible, setVisible] = useState(false);
	const [record, setRecord] = useState<Tasks>();
	const [openRightNav, setRightNav] = useState(true);
	const [selectedValue, setSelectedValue] = useState(moment());
	const [selectedTags, setSelectedTags] = useState(_.map(TAGS_DATA, (tag) => tag.type));

	const taskResult = useTasks();
	const addTask = useAddTask();
	const updateTask = useUpdateTask();
	const { data } = taskResult;
	const tasks = _.filter(
		data,
		(d) => d.activitytype === 'task' && moment(d?.startdate).isSameOrAfter(moment(), 'date'),
	);
	const events = _.filter(
		data,
		(d) =>
			moment(d?.startdate).isSameOrAfter(moment()) &&
			(d.activitytype === 'event' || d.activitytype === 'holiday'),
	);

	const onSelect = (value: Moment) => {
		setValue(value);
		setSelectedValue(value);
	};

	const handleRightNavChange = () => {
		setRightNav(!openRightNav);
	};

	const handleChange = (tag: string, checked: boolean) => {
		const nextSelectedTags = checked ? [...selectedTags, tag] : _.filter(selectedTags, (t: string) => t !== tag);
		setSelectedTags(nextSelectedTags);
	};

	const onPanelChange = (value: Moment) => {
		setValue(value);
	};
	const handleSubmit = (value: Tasks) => {
		if (value?.range) {
			value.startdate = value?.range?.[0];
			value.enddate = value?.range?.[1];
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

	const dateCellRender = (value: moment.Moment) => {
		let listData = _.get(
			_.groupBy(data, (d) => moment(d.startdate).format('YYYY-MM-DD')),
			value.format(ISO_DATE_FORMAT),
			[],
		);
		listData = _.filter(listData, (d) => _.includes(selectedTags, d.activitytype));

		return (
			<ul className='events'>
				{_.map(listData, (item: Tasks) => (
					<li key={item.title}>
						<Button
							size={'small'}
							type={item.activitytype === 'holiday' ? 'default' : 'text'}
							style={{
								color: '#fff',
								backgroundColor:
									item.activitytype === 'holiday'
										? _.get(
												_.first(_.filter(TAGS_DATA, (d) => d.type === item.activitytype)),
												'color',
												'#fff',
										  )
										: '#fff',
								fontSize: '10px',
								marginBottom: '1px',
								width: '100%',
								padding: 0,
								textAlign: 'left',
							}}
							onClick={() => handleEdit(item)}
						>
							{item.activitytype === 'holiday' ? (
								<Typography.Text style={{ color: '#fff', paddingLeft: '10px' }}>
									{item.title}
								</Typography.Text>
							) : (
								<Badge
									// type={'ghost'}
									size={'small'}
									color={_.get(
										_.first(_.filter(TAGS_DATA, (d) => d.type === item.activitytype)),
										'color',
										'#fff',
									)}
									style={{
										backgroundColor: '#fff',
										width: '100%',
									}}
									text={item.title}
								/>
							)}
						</Button>
					</li>
				))}
			</ul>
		);
	};

	if (_.isEmpty(taskResult)) {
		return (
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<Space direction='vertical'>
					<Empty />
				</Space>
			</Card>
		);
	}

	return (
		<QueryBoundary {...taskResult}>
			<Space direction='vertical'>
				<Row gutter={16}>
					<Col span={openRightNav ? 18 : 24}>
						<Calendar
							value={value}
							onSelect={onSelect}
							onPanelChange={onPanelChange}
							dateCellRender={dateCellRender}
							headerRender={({ value, type, onChange, onTypeChange }) => {
								const start = 0;
								const end = 12;
								const monthOptions = [];

								const current = value.clone();
								const localeData = value.localeData();
								const months = [];
								for (let i = 0; i < 12; i++) {
									current.month(i);
									months.push(localeData.monthsShort(current));
								}

								for (let index = start; index < end; index++) {
									monthOptions.push(
										<Select.Option className='month-item' key={`${index}`}>
											{months[index]}
										</Select.Option>,
									);
								}
								const month = value.month();

								const year = value.year();
								const options = [];
								for (let i = year - 2; i < year + 15; i += 1) {
									options.push(
										<Select.Option key={i} value={i} className='year-item'>
											{i}
										</Select.Option>,
									);
								}
								return (
									<div style={{ padding: 8 }}>
										<Space style={{ justifyContent: 'space-between', width: '100%' }}>
											<Space>
												<Alert
													message={`Today: ${
														selectedValue && selectedValue.format('YYYY-MM-DD')
													}`}
												/>
											</Space>
											<Row gutter={8}>
												<Col>
													<Select
														dropdownMatchSelectWidth={false}
														className='my-year-select'
														onChange={(newYear) => {
															const now = value.clone().year(parseInt(newYear));
															onChange(now);
														}}
														value={String(year)}
													>
														{options}
													</Select>
												</Col>
												{type === 'month' && (
													<Col>
														<Select
															dropdownMatchSelectWidth={false}
															value={String(month)}
															onChange={(selectedMonth) => {
																const newValue = value.clone();
																newValue.month(parseInt(selectedMonth, 10));
																onChange(newValue);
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
														{openRightNav ? 'Hide' : 'Show'} Today&apos;s Tasks
													</Button>
												</Col>
											</Row>
										</Space>
										<Row style={{ margin: '2% 0' }}>
											<Col span={16}>
												<span style={{ marginRight: 8 }}>Calendars:</span>
												{TAGS_DATA.map((tag) => (
													<CheckableTag
														key={tag.type}
														checked={selectedTags.indexOf(tag.type) > -1}
														onChange={(checked) => handleChange(tag.type, checked)}
														style={{
															backgroundColor: _.includes(selectedTags, tag.type)
																? tag.color
																: '#fff',
														}}
													>
														{tag.title}
													</CheckableTag>
												))}
											</Col>
											<Col span={8} style={{ textAlign: 'end' }}>
												<Button size={'small'} onClick={handleClick}>
													Add New Task
												</Button>
											</Col>
										</Row>
									</div>
								);
							}}
						/>
					</Col>
					<Col span={openRightNav ? 6 : 0}>
						<Card
							title={<Typography.Title level={4}>Todays Tasks:</Typography.Title>}
							size={'small'}
							style={{ height: '50vh', maxHeight: '50vh' }}
						>
							<List
								itemLayout='horizontal'
								dataSource={tasks}
								size={'small'}
								style={{
									overflow: 'overlay',
									height: '40vh',
									display: 'block',
									maxHeight: '40vh',
									textAlign: 'initial',
								}}
								renderItem={(item) => (
									<List.Item onClick={() => handleEdit(item)}>
										<List.Item.Meta
											style={{
												whiteSpace: 'nowrap',
												overflow: 'hidden',
												textOverflow: 'ellipsis',
											}}
											avatar={
												<Avatar style={{ backgroundColor: '#f56a00' }}>
													{_.upperCase(_.get(item, ['owner', 0], 'T'))}
												</Avatar>
											}
											title={item.title}
											description={
												<div>
													<span>{item.description}</span>
													<p>
														{item.startdate
															? moment(_.get(item, ['startdate'])).format('hh:mm A')
															: ''}{' '}
														-{' '}
														{item.startdate
															? moment(_.get(item, ['enddate'])).format('hh:mm A')
															: ''}
													</p>
												</div>
											}
										/>
									</List.Item>
								)}
							/>
						</Card>
						<Card
							title={<Typography.Title level={4}>Upcoming Events:</Typography.Title>}
							size={'small'}
							style={{ height: '50vh', maxHeight: '50vh', marginTop: '10px' }}
						>
							<List
								itemLayout='horizontal'
								dataSource={events}
								size={'small'}
								style={{
									overflow: 'overlay',
									height: '40vh',
									display: 'block',
									maxHeight: '40vh',
									textAlign: 'initial',
								}}
								renderItem={(item) => (
									<List.Item>
										<List.Item.Meta
											style={{
												whiteSpace: 'nowrap',
												overflow: 'hidden',
												textOverflow: 'ellipsis',
											}}
											avatar={
												<Avatar style={{ backgroundColor: '#87d068' }}>
													{_.upperCase(_.get(item, ['owner', 0], 'T'))}
												</Avatar>
											}
											title={item.title}
											description={item.description}
										/>
									</List.Item>
								)}
							/>
						</Card>
					</Col>
				</Row>
			</Space>
			<Modal
				visible={visible}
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
