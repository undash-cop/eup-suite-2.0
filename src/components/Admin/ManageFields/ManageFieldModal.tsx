import React, { useEffect } from 'react';
import _ from 'lodash';
import { Modal, Switch, Form, Select, Row, Col, Input, Button } from 'antd';

interface IProps {
	record: ManageFieldsNS.EntityDefinition;
	visible: string;
	onSubmit: (fields: ManageFieldsNS.IFormData) => void;
	onClose: () => void;
}

const dataTypes = ['Text', 'Number', 'Email', 'Phone', 'List', 'Date', 'Currency', 'RichText', 'Tags'];
const options = _.map(dataTypes, (item: string) => ({ label: item, value: _.toLower(item) }));

const ManageFieldModal: React.FC<IProps> = ({ record, onSubmit, visible, onClose }) => {
	const [form] = Form.useForm<ManageFieldsNS.IFormData>();
	const regex = new RegExp('^[a-zA-Z][a-zA-Z0-9_ ]+[a-zA-Z0-9_]$');

	useEffect(() => {
		form.setFieldsValue(record);
	}, [record]);

	const handleSubmit = (fields: ManageFieldsNS.IFormData) => {
		onSubmit(fields);
		form.resetFields();
	};

	const handleCancel = () => {
		form.resetFields();
		onClose();
	};

	const handleChange = () => {
		const defaults = form.getFieldValue('default');
		const intersection = _.intersection(_.castArray(form.getFieldValue('default')), form.getFieldValue('values'));
		if (!(_.xor(intersection, defaults).length === 0)) {
			form.setFieldsValue({
				default: intersection,
			});
		}
	};

	return (
		<Modal
			title={visible === 'edit' ? 'Edit Custom Field' : 'Create Custom Field'}
			visible={!!visible}
			footer={null}
			maskClosable={false}
			onCancel={handleCancel}
		>
			<Form layout='vertical' form={form} onChange={handleChange} onFinish={handleSubmit}>
				<Form.Item
					label={'Screen Label'}
					name={'displayname'}
					rules={[
						{
							required: true,
							message: 'invalid name',
							pattern: regex,
						},
					]}
				>
					<Input placeholder='Upto 30 characters' />
				</Form.Item>
				<Form.Item label={'Description (Not shown on screen)'} name={'description'}>
					<Input placeholder='Upto 150 characters' maxLength={150} />
				</Form.Item>
				{!record.isrequired && (
					<>
						<Form.Item
							label={'Data Types (You cannot edit this once created)'}
							rules={[{ required: true, message: 'Field Type is required' }]}
							name={'datatype'}
						>
							<Select showSearch placeholder='Select' options={options} disabled={visible === 'edit'} />
						</Form.Item>
						<Form.Item shouldUpdate noStyle={true}>
							{() => {
								if (form.getFieldValue('datatype') === 'list') {
									return (
										<>
											<Form.Item
												label='List Type'
												rules={[{ required: true }]}
												name={'listtype'}
												shouldUpdate
												noStyle
											>
												<Select disabled={record.id ? true : false}>
													{_.map(
														['Single-Selection Drop-Down', 'Multiple-Selections Drop-Down'],
														(item) => (
															<Select.Option value={item}>{item}</Select.Option>
														),
													)}
												</Select>
											</Form.Item>
											<Form.Item shouldUpdate noStyle>
												{() => {
													return (
														<Form.Item
															label='Values'
															rules={[{ required: true }]}
															name={'values'}
														>
															<Select mode='tags' placeholder='enter Values' />
														</Form.Item>
													);
												}}
											</Form.Item>

											<Form.Item shouldUpdate noStyle>
												{() => {
													const listType = form.getFieldValue('listtype');
													const values = form.getFieldValue('values');

													return (
														<Form.Item label={'Default Value'} name={'default'}>
															<Select
																placeholder='select a default value'
																mode={
																	listType === 'Single-Selection Drop-Down'
																		? undefined
																		: 'multiple'
																}
															>
																{_.map(values, (item) => (
																	<Select.Option value={item}>{item}</Select.Option>
																))}
															</Select>
														</Form.Item>
													);
												}}
											</Form.Item>
										</>
									);
								}
							}}
						</Form.Item>

						<Row>
							<Col xs={12}>
								<Form.Item
									valuePropName='checked'
									name={'isrequired'}
									label={'Required to create a record'}
								>
									<Switch size='small' />
								</Form.Item>
							</Col>
						</Row>
					</>
				)}

				<Form.Item>
					<Button htmlType={'submit'} type='primary'>
						Save
					</Button>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default ManageFieldModal;
