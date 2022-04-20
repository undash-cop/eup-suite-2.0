import React, { useEffect } from 'react';
import { Form, Input } from 'antd';
import { FormInstance } from 'antd/lib/form/Form';

interface IProps {
	record?: ManageFieldsNS.IActivity;
	form: FormInstance<ManageFieldsNS.IActivityFormData>;
	onSubmit: (values: ManageFieldsNS.IActivityFormData) => void;
}

const ActivityForm: React.FC<IProps> = ({ onSubmit, record, form }) => {
	useEffect(() => {
		form.setFieldsValue({ name: record?.name });
	}, [record]);

	return (
		<Form form={form} layout='vertical' onFinish={onSubmit}>
			<Form.Item name={'name'}>
				<Input placeholder='Enter Activity’s such as Submissions, Placed etc' />
			</Form.Item>
		</Form>
	);
};

export default ActivityForm;
