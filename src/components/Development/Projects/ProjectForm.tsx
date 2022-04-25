import React, { useEffect, useMemo } from 'react';
import { Form, Input, Row, Col, Select } from 'antd';
import { FormInstance } from 'antd/lib/form/Form';
import _ from 'lodash';

import useUsers from 'hooks/useUsers';

interface IProps {
	record?: Projects;
	form: FormInstance;
	onSubmit: (values: Projects) => void;
}

const ProjectForm: React.FC<IProps> = ({ onSubmit, record, form }) => {
	const { data } = useUsers();
	useEffect(() => {
		form.resetFields();
		if (record) {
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
				<Col span={16}>
					<Form.Item
						name={'name'}
						label='Project Name'
						rules={[{ required: true, message: 'Project Name is required' }]}
					>
						<Input />
					</Form.Item>
				</Col>
				<Col span={8}>
					<Form.Item name={'shortname'} label='Project Short Name'>
						<Input />
					</Form.Item>
				</Col>
				<Col span={8} style={{ display: 'none' }}>
					<Form.Item name={'id'} label='Project ID'>
						<Input hidden />
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={12}>
					<Form.Item name={'startdate'} label='Project Start Date'>
						<Input type={'date'} />
					</Form.Item>
				</Col>
				<Col span={12}>
					<Form.Item name={'enddate'} label='Project End Date'>
						<Input type={'date'} />
					</Form.Item>
				</Col>
			</Row>
			<Row>
				<Col span={24}>
					<Form.Item name={'description'} label='Description'>
						<Input.TextArea placeholder='Type The Project Description' />
					</Form.Item>
				</Col>
			</Row>
			<Row gutter={24}>
				<Col span={12}>
					<Form.Item name={'owner'} label='Project Owner'>
						<Select options={options} value={record?.owner} />
					</Form.Item>
				</Col>
			</Row>
		</Form>
	);
};

export default ProjectForm;
