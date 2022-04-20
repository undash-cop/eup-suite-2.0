import React, { useEffect } from 'react';
import { Button, Form, Input } from 'antd';
import { useForm } from 'antd/lib/form/Form';

interface IEntityFormProps {
	onSubmit: (values: ManageFieldsNS.IEntityFormData) => void;
	loading: boolean;
	entityName?: string;
}

const EntityForm: React.FC<IEntityFormProps> = ({ onSubmit, entityName, loading }) => {
	const [form] = useForm();

	useEffect(() => {
		form.setFieldsValue({ entityName });
	}, [entityName]);

	return (
		<Form form={form} onFinish={onSubmit}>
			<Form.Item name={'entityName'}>
				<Input />
			</Form.Item>
			<Form.Item>
				<Button type='primary' htmlType='submit' loading={loading}>
					Save
				</Button>
			</Form.Item>
		</Form>
	);
};

export default EntityForm;
