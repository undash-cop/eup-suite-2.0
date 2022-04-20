import React, { useEffect, useMemo } from 'react';
import _ from 'lodash';
import { Form, Input, Select, Row, Col } from 'antd';
import { FormInstance } from 'antd/lib/form/Form';

import useTeams from 'hooks/useTeams';

interface IProps {
	record?: User;
	form: FormInstance;
	teamName?: string;
	onSubmit: (values: AccountSetupNS.IUserFormData) => void;
}

const UserForm: React.FC<IProps> = ({ onSubmit, record, form, teamName }) => {
	const { data } = useTeams();

	useEffect(() => {
		form.resetFields();
		if (record) {
			const formField = {
				...record,
				team: record?.groups,
				firstName: record?.firstName,
				lastName: record?.lastName,
			};
			form.setFieldsValue(formField);
		} else {
			if (teamName) {
				form.setFieldsValue({ team: _.castArray(teamName) });
			}
		}
	}, [record]);

	const options = useMemo(
		() =>
			_.map(data, (group) => ({
				value: group.name,
				label: group.name,
			})),
		[data],
	);

	return (
		<Form form={form} layout='vertical' onFinish={onSubmit}>
			<Row gutter={24}>
				<Col span={12}>
					<Form.Item
						name={'firstName'}
						label='First Name'
						rules={[{ required: true, message: 'First Name is required' }]}
					>
						<Input disabled={!!record} />
					</Form.Item>
				</Col>
				<Col span={12}>
					<Form.Item name={'lastName'} label='Last Name'>
						<Input disabled={!!record} />
					</Form.Item>
				</Col>
			</Row>
			<Form.Item
				name={'email'}
				label='Email'
				rules={[{ type: 'email' }, { required: true, message: 'Email is required' }]}
			>
				<Input disabled={!!record} placeholder='Type The Email ID Of The User' />
			</Form.Item>
			<Form.Item name={'team'} label='Team'>
				<Select disabled={!record && !!teamName} mode='multiple' options={options} />
			</Form.Item>
		</Form>
	);
};

export default UserForm;
