import React, { useEffect, useMemo } from 'react';
import { Form, Input, Row, Col, Select, Tag } from 'antd';
import { FormInstance } from 'antd/lib/form/Form';
import _ from 'lodash';

import useUsers from 'hooks/useUsers';
import { SCRUM_TAGS, SCRUM_BOARD_COLUMNS } from 'utils/constants';

const { Option } = Select;

interface IProps {
	record?: any;
	form: FormInstance;
	onSubmit: (values: any) => void;
}

const tagRender = (props: any) => {
	const { label, value, closable, onClose } = props;
	const onPreventMouseDown = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
	};
	return (
		<Tag
			color={_.get(_.first(_.filter(SCRUM_TAGS, (tag) => tag.name === label)), ['color'], '')}
			onMouseDown={onPreventMouseDown}
			closable={closable}
			onClose={onClose}
			style={{ marginRight: 3 }}
		>
			{value}
		</Tag>
	);
};

const ScrumBoardForm: React.FC<IProps> = ({ onSubmit, record, form }) => {
	const { data } = useUsers();
	useEffect(() => {
		form.resetFields();
		if (record) {
			if (record?.members) {
				record.members = _.split(record?.members, ',');
			}
			if (record?.tags) {
				record.tags = _.split(record?.tags, ',');
			}
			const formField = {
				...record,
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
				<Col span={24}>
					<Form.Item
						name={'title'}
						label='Card Title'
						rules={[{ required: true, message: 'Card Title is required' }]}
					>
						<Input />
					</Form.Item>
				</Col>
				<Col span={8} style={{ display: 'none' }}>
					<Form.Item name={'id'} label='Card ID'>
						<Input hidden />
					</Form.Item>
				</Col>
			</Row>
			<Row>
				<Col span={24}>
					<Form.Item name={'description'} label='Description'>
						<Input.TextArea placeholder='Type The Card Description' style={{ height: 150 }} />
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={24}>
					<Form.Item name={'tags'} label='Tags'>
						<Select
							mode='multiple'
							showArrow
							tagRender={tagRender}
							style={{ width: '100%' }}
							value={record?.tags}
						>
							{_.map(SCRUM_TAGS, (tag, i) => {
								return (
									<Option key={`${i}-tags`} value={tag.name}>
										{tag.name}
									</Option>
								);
							})}
						</Select>
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={24}>
					<Form.Item name={'members'} label='Assigned To'>
						<Select
							options={options}
							mode='multiple'
							allowClear
							style={{ width: '100%' }}
							value={record?.members}
						/>
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={12}>
					<Form.Item name={'duedate'} label='Card Due Date'>
						<Input type={'date'} />
					</Form.Item>
				</Col>
				<Col span={8}>
					<Form.Item
						name={'status'}
						label='Stage'
						rules={[{ required: true, message: 'Card Stage is required' }]}
					>
						<Select
							options={_.map(SCRUM_BOARD_COLUMNS, (val) => {
								return { value: val.name, label: val.name };
							})}
							value={record?.status}
						/>
					</Form.Item>
				</Col>
			</Row>
		</Form>
	);
};

export default ScrumBoardForm;
