import { Button, Form, Input } from 'antd';
import useUpdateMetadata from 'app-ui/hooks/mutate/useUpdateMetadata';
import { createPath } from 'app-ui/utils/generatePageRoutes';
import _ from 'lodash';
import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface EditDocumentFormProps {
	documentId: string | null;
	documentType: string | null;
	isNewUpload: boolean | null;
}

const EditDocumentForm: React.FC<EditDocumentFormProps> = ({ documentId }) => {
	const [form] = Form.useForm();
	const [disabled, setDisabled] = useState(true);

	const { mutate, isLoading } = useUpdateMetadata();
	const navigate = useNavigate();

	const getChanges = () => {
		const data = _.pickBy(form?.getFieldsValue(), (val) => !_.isUndefined(val));
		return data;
	};

	const setButtonState = (): void => {
		const changes = getChanges();
		setDisabled(!changes.name && !changes.description);
	};

	const submitData = (): void => {
		form.validateFields().then(() => {
			const data = { ...getChanges(), document_id: documentId };
			mutate(data, {
				onSuccess: () => {
					navigate(createPath('/add-document'));
				},
			});
		});
	};

	return (
		<Form
			className='manage-content-form'
			labelCol={{ span: 8 }}
			form={form}
			onValuesChange={setButtonState}
			layout='vertical'
		>
			<Form.Item label='Document Name' name='name' rules={[{ required: true, message: 'Name is required' }]}>
				<Input />
			</Form.Item>
			<Form.Item label='Description' name='description'>
				<Input />
			</Form.Item>
			<Button key='submit' type='primary' onClick={submitData} disabled={disabled} loading={isLoading}>
				Submit
			</Button>
		</Form>
	);
};

export default EditDocumentForm;
