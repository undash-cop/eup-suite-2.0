/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Administration Organization component
 */

// import React from 'react';
// import { Space, Card, Col, Row, Descriptions } from 'antd';

// import useOrganization from 'hooks/useOrganization';

// class Organization extends React.Component<any, OrganizationNS.IOrganizationState> {
// 	constructor(props: any) {
// 		super(props);
// 		this.state = {
// 			organization: {},
// 			loading: false,
// 		};
// 	}
// 	componentDidMount() {
// 		const organizationResult = useOrganization();
// 		this.setState({ organization: organizationResult });
// 	}
// 	render() {
// 		return (
// 			<div>
// 				<Row gutter={16}>
// 					<Col flex={3}>
// 						<Card title={'Organization Details'} loading={this.state.loading}>
// 							<Descriptions layout='vertical'>
// 								<Descriptions.Item label='UserName'>Zhou Maomao</Descriptions.Item>
// 								<Descriptions.Item label='Telephone'>1810000000</Descriptions.Item>
// 								<Descriptions.Item label='Live'>Hangzhou, Zhejiang</Descriptions.Item>
// 								<Descriptions.Item label='Address' span={2}>
// 									No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China
// 								</Descriptions.Item>
// 								<Descriptions.Item label='Remark'>empty</Descriptions.Item>
// 							</Descriptions>
// 						</Card>
// 					</Col>
// 					<Col flex={2}>
// 						<Card title={'Organization Activities'}></Card>
// 					</Col>
// 				</Row>
// 				<Space direction='vertical'></Space>
// 			</div>
// 		);
// 	}
// }

// export default Organization;

import React, { useEffect } from 'react';
import _ from 'lodash';
import moment from 'moment-timezone';
import { Form, Card, Input, Select, Button, Upload, Modal, Typography, Row, Col } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import useOrganization from 'hooks/useOrganization';
import useUpdateOrganization from 'hooks/useUpdateOrganization';
import { DATE_FORMATS, TIME_FORMATS, NO_OF_EMPLOYEES } from 'app-ui/utils/constants';

const DATE_FORMAT_OPTIONS = _.map(DATE_FORMATS, (value) => ({ label: value, value }));
const TIME_FORMAT_OPTIONS = _.map(TIME_FORMATS, (value, key) => ({
	label: key,
	value,
}));
const EMPLOYEES_OPTIONS = _.map(NO_OF_EMPLOYEES, (value) => ({ label: value, value }));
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

	return (
		<QueryBoundary {...organizationResult}>
			<Card
				className='organization-card'
				title={<Typography.Title level={4}>Company Information</Typography.Title>}
			>
				<Form layout='vertical' form={form} onFinish={handleSubmit}>
					<Row gutter={64}>
						<Col span={12}>
							<Form.Item name='name' label='Company Name'>
								<Input placeholder="Enter organization's name" />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='companydomain' label='Company Domain'>
								<Input placeholder="Enter Company's Web Domain" />
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={64}>
						<Col span={12}>
							<Form.Item name='noofemployees' label='Total No. of Employees'>
								<Select options={EMPLOYEES_OPTIONS} placeholder='Enter the Employee count' />
							</Form.Item>
							<Form.Item name='companyaddress' label='Company Address'>
								<Input.TextArea placeholder='To be used in email footer' />
							</Form.Item>
						</Col>
						<Col span={6}>
							<Form.Item name='upload' label='Upload Company Logo'>
								<Upload name='avatar' listType='picture-card' maxCount={1}>
									{uploadButton}
								</Upload>
							</Form.Item>
						</Col>
					</Row>
					<Typography.Title level={5} style={{ margin: '10px 0' }}>
						Date & Time Zone Settings
					</Typography.Title>
					<Row gutter={64}>
						<Col span={12}>
							<Form.Item name='dateformat' label='Date Format'>
								<Select options={DATE_FORMAT_OPTIONS} />
							</Form.Item>
							<Form.Item name='timezone' label='Timezone'>
								<Select options={TIMEZONE_OPTIONS} showSearch />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='timeformat' label='Time Format'>
								<Select options={TIME_FORMAT_OPTIONS} />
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
