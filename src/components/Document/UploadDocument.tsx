/**
 * @author Sanjay <sanjay.krishnamurthy@undash-cop.com>
 * @description Upload Document
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button } from 'antd';
import _ from 'lodash';

import useUploadFile from 'hooks/mutate/useUploadFile';
import FileUpload from 'app-ui/lib/antd/FileUpload';
import { generateEditDocumentPath } from 'app-ui/utils/generatePageRoutes';

const UploadDocument: React.FC = () => {
	const [form] = Form.useForm();
	const [disabled, setDisabled] = useState(true);

	const { mutate, isLoading } = useUploadFile();
	const navigate = useNavigate();

	const getChanges = () => {
		const data = _.pickBy(form?.getFieldsValue(), (val) => !_.isUndefined(val));
		return data;
	};

	const setButtonState = (): void => {
		const changes = getChanges();
		setDisabled(!changes.file);
	};

	const submitData = (): void => {
		form.validateFields().then(() => {
			mutate(getChanges(), {
				onSuccess: ({ document_id, content_type, url }) => {
					navigate(generateEditDocumentPath(document_id, content_type, true, url));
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
			<Form.Item name='file'>
				<FileUpload
					id='new-document-file'
					accept='pdf'
					showType={false}
					onChange={(file) => {
						form.setFieldsValue({ file: file });
					}}
				/>
			</Form.Item>
			<Button key='submit' type='primary' onClick={submitData} disabled={disabled} loading={isLoading}>
				Submit
			</Button>
		</Form>
	);
};

export default UploadDocument;
