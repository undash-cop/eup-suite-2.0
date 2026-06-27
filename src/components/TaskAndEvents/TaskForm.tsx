import React, { useEffect, useMemo, useState } from 'react';
import { Form, Input, Row, Col, Select, DatePicker } from 'antd';
import { FormInstance } from 'antd/es/form';
import _ from 'lodash';

import useUsers from 'hooks/useUsers';
import { TAGS_DATA, TASKS_STATUS } from 'utils/constants';
import { TIMEZONE_OPTIONS } from 'utils/timezones';
import { isOutsideTaskCalendarRange } from 'utils/dayjs';

const { RangePicker } = DatePicker;

const ACTIVITY_TYPE = _.map(TAGS_DATA, (tag) => ({
	label: tag.title,
	value: tag.type,
}));

interface IProps {
	record?: Tasks;
	form: FormInstance;
	onSubmit: (values: Tasks) => void;
}

const TaskForm: React.FC<IProps> = ({ onSubmit, record, form }) => {
	const { data } = useUsers();
	const [type, setType] = useState('task');
	useEffect(() => {
		form.resetFields();
		if (record) {
			if (record?.attendees) {
				record.attendees = _.split(record?.attendees, ',');
			}
			const formField = {
				...record,
			};
			form.setFieldsValue(formField);
		} else {
			const formField = {
				activitytype: 'task',
				timezone: 'Asia/Kolkota',
				remindbefore: 30,
				status: 'Pending',
			};
			form.setFieldsValue(formField);
		}
	}, [record]);

	const options = useMemo(
		() =>
			_.map(data, (user) => ({
				value: user.email,
				label: user.name,
			})),
		[data],
	);

	return (
		<Form form={form} layout='vertical' onFinish={onSubmit}>
			<Row gutter={24}>
				<Col span={16}>
					<Form.Item
						name={'title'}
						label={`${_.upperFirst(type)} Title`}
						rules={[{ required: true, message: `${_.upperFirst(type)} title is required` }]}
					>
						<Input />
					</Form.Item>
				</Col>
				<Col span={8}>
					<Form.Item name={'activitytype'} label='Activity Type'>
						<Select
							options={ACTIVITY_TYPE}
							showSearch
							onChange={(val) => {
								setType(val);
							}}
						/>
					</Form.Item>
				</Col>
				<Col span={8} style={{ display: 'none' }}>
					<Form.Item name={'id'} label='ID'>
						<Input hidden />
					</Form.Item>
				</Col>
			</Row>
			<Row>
				<Col span={24}>
					<Form.Item name={'description'} label='Description'>
						<Input.TextArea placeholder='Type the Description' />
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={16}>
					<Form.Item name={'range'} label={`${_.upperFirst(type)} Scheduled`}>
						<RangePicker
							value={record?.range}
							showSecond={false}
							showTime
							showNow
							disabledDate={(current) => !!current && isOutsideTaskCalendarRange(current)}
						/>
					</Form.Item>
				</Col>
				<Col span={8}>
					<Form.Item name='timezone' label='Timezone'>
						<Select options={TIMEZONE_OPTIONS} showSearch />
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={16}>
					<Form.Item name={'location'} label='Location'>
						<Input />
					</Form.Item>
				</Col>
				<Col span={8}>
					<Form.Item name={'remindbefore'} label='Remind Before'>
						<Input suffix={'Mins'} />
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={12}>
					<Form.Item name={'owner'} label='Owner'>
						<Select options={options} value={record?.owner} />
					</Form.Item>
				</Col>
				<Col span={12}>
					<Form.Item name={'status'} label='Status'>
						<Select options={TASKS_STATUS} />
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={24}>
					<Form.Item name={'attendees'} label='Attendees List'>
						<Select
							options={options}
							mode='multiple'
							allowClear
							style={{ width: '100%' }}
							value={record?.attendees}
						/>
					</Form.Item>
				</Col>
			</Row>
		</Form>
	);
};

export default TaskForm;
