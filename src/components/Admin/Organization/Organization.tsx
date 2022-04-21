/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Administration Organization component
 */

import React, { useEffect } from 'react';
import _ from 'lodash';
import moment from 'moment-timezone';
import { Skeleton, Form, Card, Input, Select, Button, Upload, Modal, Typography, Row, Col } from 'antd';
import { PlusOutlined, CheckCircleOutlined } from '@ant-design/icons';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import useOrganization from 'hooks/useOrganization';
import useUpdateOrganization from 'hooks/useUpdateOrganization';
import { NO_OF_EMPLOYEES, ORG_STATUS } from 'app-ui/utils/constants';

const EMPLOYEES_OPTIONS = _.map(NO_OF_EMPLOYEES, (value) => ({ label: value, value }));
const ORG_STATUS_OPTIONS = _.map(ORG_STATUS, (value) => ({ label: value, value }));
const TIMEZONE_OPTIONS = _.map(moment.tz.names(), (value) => ({
	label: value,
	value,
}));

const OrganizationDetails: React.FC = () => {
	const [form] = Form.useForm();
	const updateOrganization = useUpdateOrganization();

	const organizationResult = useOrganization();
	const { data } = organizationResult;

	useEffect(() => {
		const tenant = _.last(_.split(data?.domain, '@'));
		form.setFieldsValue({
			...data,
			timezone: data?.timezone ?? moment.tz.guess(),
			domain: data?.domain ?? tenant,
		});
	}, [data]);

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

	if (_.isEmpty(data)) {
		return <Skeleton />;
	}

	return (
		<QueryBoundary {...organizationResult}>
			<Card
				className='organization-card'
				title={<Typography.Title level={4}>Company Information</Typography.Title>}
				extra={
					<span>
						Customer Since: {organizationResult.data?.dateadded}
						{'   '}
						{organizationResult.data?.verified && (
							<CheckCircleOutlined style={{ color: '#52c41a', fontSize: '16px' }} />
						)}
					</span>
				}
			>
				<Form layout='vertical' form={form} onFinish={handleSubmit}>
					<Row gutter={64}>
						<Col span={12}>
							<Form.Item name='companyname' label='Company Name' required>
								<Input placeholder="Enter organization's name" />
							</Form.Item>
							<Form.Item name='domain' label='Company Domain'>
								<Input placeholder="Enter Company's Web Domain" />
							</Form.Item>
						</Col>

						<Col span={6}>
							<Form.Item name='logo' label='Upload Company Logo'>
								<Upload name='avatar' listType='picture-card' maxCount={1}>
									{uploadButton}
								</Upload>
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={64}>
						<Col span={6}>
							<Form.Item name='mainphone' label='Company Main Phone' required>
								<Input placeholder="Enter organization's Main Phone Number" />
							</Form.Item>
						</Col>
						<Col span={6}>
							<Form.Item name='noofemployees' label='Total No. of Employees'>
								<Select options={EMPLOYEES_OPTIONS} placeholder='Enter the Employee count' />
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={64}>
						<Col span={6}>
							<Form.Item name='timezone' label='Timezone'>
								<Select options={TIMEZONE_OPTIONS} showSearch />
							</Form.Item>
						</Col>
						<Col span={6}>
							<Form.Item name='regno' label='Company Registration Number'>
								<Input placeholder="Enter Company's Registration Number" />
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={64}>
						<Col span={12}>
							<Form.Item name='companyaddress' label='Company Address'>
								<Input.TextArea placeholder='To be used in email footer' />
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={64}>
						<Col span={12}>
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
