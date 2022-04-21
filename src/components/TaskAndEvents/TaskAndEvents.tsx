/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Task And Events component
 */

import React from 'react';
import { Calendar, Space, Alert, Row, Col, List, Avatar, Typography, Card, Select, Radio, Tag, Button } from 'antd';
import moment from 'moment';
import _ from 'lodash';

const { CheckableTag } = Tag;

const tagsData = [
	{ title: 'Holidays List', color: '#87d068' },
	{ title: 'Upcoming Events', color: '#2db7f5' },
	{ title: 'My Tasks', color: '#f50' },
	{ title: 'Meetings', color: '#108ee9' },
];

const data = [
	{
		title: 'Ant Design Title 1',
	},
	{
		title: 'Ant Design Title 2',
	},
	{
		title: 'Ant Design Title 3',
	},
	{
		title: 'Ant Design Title 4',
	},
	{
		title: 'Ant Design Title 5',
	},
	{
		title: 'Ant Design Title 6',
	},
	{
		title: 'Ant Design Title 7',
	},
	{
		title: 'Ant Design Title 8',
	},
];
class TaskAndEvents extends React.Component<unknown, any> {
	constructor(props: unknown) {
		super(props);
		this.state = {
			value: moment(),
			selectedValue: moment(),
			selectedTags: _.map(tagsData, (tag) => tag.title),
		};
	}

	onSelect = (value: Moment) => {
		this.setState({
			value,
			selectedValue: value,
		});
	};
	handleChange(tag: any, checked: any) {
		const { selectedTags } = this.state;
		const nextSelectedTags = checked ? [...selectedTags, tag] : selectedTags.filter((t: any) => t !== tag);
		this.setState({ selectedTags: nextSelectedTags });
	}

	onPanelChange = (value: Moment) => {
		this.setState({ value });
	};
	render() {
		const { value, selectedValue, selectedTags } = this.state;

		return (
			<Space direction='vertical'>
				<Row gutter={16}>
					<Col span={18}>
						<Calendar
							value={value}
							onSelect={this.onSelect}
							onPanelChange={this.onPanelChange}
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
											<Alert
												message={`Today: ${
													selectedValue && selectedValue.format('YYYY-MM-DD')
												}`}
											/>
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
													<Radio.Group
														onChange={(e) => onTypeChange(e.target.value)}
														value={type}
													>
														<Radio.Button value='month'>Month</Radio.Button>
														<Radio.Button value='year'>Year</Radio.Button>
													</Radio.Group>
												</Col>
											</Row>
										</Space>
										<Row style={{ margin: '2% 0' }}>
											<Col span={16}>
												<span style={{ marginRight: 8 }}>Calendars:</span>
												{tagsData.map((tag) => (
													<CheckableTag
														key={tag.title}
														checked={selectedTags.indexOf(tag.title) > -1}
														onChange={(checked) => this.handleChange(tag.title, checked)}
														style={{
															backgroundColor: _.includes(selectedTags, tag.title)
																? tag.color
																: '#fff',
														}}
													>
														{tag.title}
													</CheckableTag>
												))}
											</Col>
											<Col span={8} style={{ textAlign: 'end' }}>
												<Button size={'small'}>Add New Task</Button>
											</Col>
										</Row>
									</div>
								);
							}}
						/>
					</Col>
					<Col span={6}>
						<Card
							title={<Typography.Title level={4}>Todays Tasks:</Typography.Title>}
							size={'small'}
							style={{ height: '50vh', maxHeight: '50vh' }}
						>
							<List
								itemLayout='horizontal'
								dataSource={data}
								size={'small'}
								style={{ overflow: 'overlay', height: '40vh', display: 'block', maxHeight: '40vh' }}
								renderItem={(item) => (
									<List.Item>
										<List.Item.Meta
											style={{
												whiteSpace: 'nowrap',
												overflow: 'hidden',
												textOverflow: 'ellipsis',
											}}
											avatar={<Avatar src='https://joeschmoe.io/api/v1/random' />}
											title={<a href='https://ant.design'>{item.title}</a>}
											description='Ant Design, a design language for background applications, is refined by Ant UED Team'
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
								dataSource={data}
								size={'small'}
								style={{ overflow: 'overlay', height: '40vh', display: 'block', maxHeight: '40vh' }}
								renderItem={(item) => (
									<List.Item>
										<List.Item.Meta
											style={{
												whiteSpace: 'nowrap',
												overflow: 'hidden',
												textOverflow: 'ellipsis',
											}}
											avatar={<Avatar src='https://joeschmoe.io/api/v1/random' />}
											title={<a href='https://ant.design'>{item.title}</a>}
											description='Ant Design, a design language for background applications, is refined by Ant UED Team'
										/>
									</List.Item>
								)}
							/>
						</Card>
					</Col>
				</Row>
			</Space>
		);
	}
}

export default TaskAndEvents;
