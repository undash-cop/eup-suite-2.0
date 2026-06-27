/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Administration Organization component
 */

import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import moment from 'moment-timezone';
import { Form, Card, Input, Select, Button, Upload, Modal, Row, Col, Image, Tag } from 'antd';
import { PlusOutlined, CheckCircleOutlined } from '@ant-design/icons';
import ImgCrop from 'antd-img-crop';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import useOrganization from 'hooks/useOrganization';
import useUpdateOrganization from 'hooks/useUpdateOrganization';
import { NO_OF_EMPLOYEES, ORG_STATUS } from 'app-ui/utils/constants';
import { convertBase64 } from 'app-ui/utils/common';
import { UploadFile } from 'antd/es/upload/interface';

const EMPLOYEES_OPTIONS = _.map(NO_OF_EMPLOYEES, (value) => ({ label: value, value }));
const ORG_STATUS_OPTIONS = _.map(ORG_STATUS, (value) => ({ label: value, value }));
const TIMEZONE_OPTIONS = _.map(moment.tz.names(), (value) => ({
	label: value,
	value,
}));

const OrganizationDetails: React.FC = () => {
	const [form] = Form.useForm();
	const updateOrganization = useUpdateOrganization();
	const [logo, setLogo] = useState('');
	const organizationResult = useOrganization();
	const { data } = organizationResult;

	useEffect(() => {
		if (data?.logo) {
			setLogo(data.logo);
		}
	}, [data?.logo]);

	useEffect(() => {
		const tenant = _.last(_.split(data?.domain, '@'));
		form.setFieldsValue({
			...data,
			timezone: data?.timezone ?? moment.tz.guess(),
			domain: data?.domain ?? tenant,
		});
	}, [data, form]);

	const handleSubmit = (values: Partial<Organization>) => {
		Modal.confirm({
			title: 'Warning',
			content: (
				<p>
					You are about to update organization level settings. If you do so, you have to relaunch the app to
					reflect the changes at all places.
				</p>
			),
			onOk: async () => {
				values.logo = logo;
				return await updateOrganization.mutateAsync({
					id: data?.id,
					values,
				});
			},
		});
	};

	const uploadButton = (
		<div>
			<PlusOutlined />
			<div style={{ marginTop: 8 }}>Upload</div>
		</div>
	);

	const beforeUploadLogo = async (file: UploadFile) => {
		const base64: any = await convertBase64(file);
		setLogo(base64);
		return true;
	};

	if (_.isEmpty(data)) {
		return (
			<QueryBoundary {...organizationResult}>
				<div />
			</QueryBoundary>
		);
	}

	return (
		<QueryBoundary {...organizationResult}>
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>Company profile</p>
					<p className='eup-module__toolbar-meta'>Update branding, contact details, and workspace settings</p>
				</div>
				<div className='eup-admin-org__meta'>
					<span>Customer since {organizationResult.data?.dateadded || '—'}</span>
					{organizationResult.data?.verified ? (
						<Tag icon={<CheckCircleOutlined />} color='success'>
							Verified
						</Tag>
					) : null}
				</div>
			</div>

			<Card className='eup-admin-org__form-card' bordered={false}>
				<Form layout='vertical' form={form} onFinish={handleSubmit} className='eup-admin-form'>
					<Row gutter={[24, 0]} align='middle'>
						<Col xs={24} lg={12}>
							<Form.Item name='companyname' label='Company Name' required>
								<Input placeholder="Enter organization's name" />
							</Form.Item>
							<Form.Item name='domain' label='Company Domain'>
								<Input placeholder="Enter company's web domain" />
							</Form.Item>
						</Col>
						<Col xs={24} sm={12} lg={6}>
							{!_.isEmpty(logo) && (
								<div className='eup-admin-org__logo-preview'>
									<span className='eup-admin-org__logo-label'>Current logo</span>
									<Image src={logo} width={96} height={96} className='eup-admin-org__logo-image' />
								</div>
							)}
						</Col>
						<Col xs={24} sm={12} lg={6}>
							<Form.Item name='logo' label={`Upload ${logo ? 'new ' : ''}company logo`}>
								<ImgCrop aspect={1} showGrid rotationSlider maxZoom={5} modalTitle='Edit logo'>
									<Upload
										name='logo'
										listType='picture-card'
										maxCount={1}
										showUploadList={false}
										beforeUpload={beforeUploadLogo}
									>
										{uploadButton}
									</Upload>
								</ImgCrop>
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={[24, 0]}>
						<Col xs={24} md={12} lg={6}>
							<Form.Item name='mainphone' label='Company main phone' required>
								<Input placeholder="Enter organization's main phone number" />
							</Form.Item>
						</Col>
						<Col xs={24} md={12} lg={6}>
							<Form.Item name='noofemployees' label='Total employees'>
								<Select options={EMPLOYEES_OPTIONS} placeholder='Select employee count' />
							</Form.Item>
						</Col>
						<Col xs={24} md={12} lg={6}>
							<Form.Item name='timezone' label='Timezone'>
								<Select options={TIMEZONE_OPTIONS} showSearch />
							</Form.Item>
						</Col>
						<Col xs={24} md={12} lg={6}>
							<Form.Item name='regno' label='Registration number'>
								<Input placeholder="Enter company's registration number" />
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={[24, 0]}>
						<Col xs={24} lg={12}>
							<Form.Item name='companyaddress' label='Company address'>
								<Input.TextArea rows={3} placeholder='Used in email footer' />
							</Form.Item>
						</Col>
						<Col xs={24} lg={12}>
							<Form.Item
								name='status'
								label='Organization Status'
								help={
									<span>
										Note: Incase need to delete organization and close the account change status to
										&apos;Archive&apos;.
									</span>
								}
							>
								<Select options={ORG_STATUS_OPTIONS} placeholder='Enter the Organization status' />
							</Form.Item>
						</Col>
					</Row>
					<Form.Item>
						<Button type='primary' htmlType={'submit'}>
							Save
						</Button>
					</Form.Item>
				</Form>
			</Card>
		</QueryBoundary>
	);
};

export default OrganizationDetails;
