/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the User Profile component
 */

import React, { useEffect } from 'react';
import _ from 'lodash';
import moment from 'moment-timezone';
import { Form, Card, Input, Select, Button, Modal, Typography, Row, Col } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import useCurrentUser from 'hooks/useCurrentUser';
import useUpdateUserInfo from 'hooks/useUpdateUserInfo';
import { GENDER_OPTIONS } from 'app-ui/utils/constants';

const ALL_GENDER_OPTIONS = _.map(GENDER_OPTIONS, (value) => ({ label: value, value }));
const TIMEZONE_OPTIONS = _.map(moment.tz.names(), (value) => ({
	label: value,
	value,
}));

const UserProfile: React.FC = () => {
	const [form] = Form.useForm();
	const updateUserInfo = useUpdateUserInfo();

	const userResult = useCurrentUser();
	const { data } = userResult;

	useEffect(() => {
		form.setFieldsValue({
			...data,
		});
	}, [data]);

	const handleSubmit = (values: Partial<Users>) => {
		if (!data?.id) {
			console.error('Id not Found');
			return;
		}

		Modal.confirm({
			title: 'Warning',
			content: (
				<p>
					You are about to update user level settings. If you do so, you have to relaunch the app to reflect
					the changes at all places.
				</p>
			),
			onOk: async () => {
				return await updateUserInfo.mutateAsync({
					id: data?.id,
					payload: values,
				});
			},
		});
	};

	return (
		<QueryBoundary {...userResult}>
			<Card
				className='user-profile-card'
				title={<Typography.Title level={4}>User Information</Typography.Title>}
				extra={
					<span>
						User Since: {userResult.data?.dateadded}
						{'   '}
						{userResult.data?.status && (
							<CheckCircleOutlined style={{ color: '#52c41a', fontSize: '16px' }} />
						)}
					</span>
				}
			>
				<Row gutter={12}>
					<Col span={8}>
						<Card>
							<Form layout='vertical' form={form} onFinish={handleSubmit}>
								<Row gutter={12}>
									<Col span={12}>
										<Form.Item name='firstname' label='First Name' required>
											<Input placeholder='Enter Your First Name' />
										</Form.Item>
									</Col>
									<Col span={12}>
										<Form.Item name='lastname' label='Last Name'>
											<Input placeholder='Enter Your Last Name' />
										</Form.Item>
									</Col>
								</Row>
								<Row gutter={12}>
									<Col span={24}>
										<Form.Item name='jobtitle' label='Job Title' required>
											<Input placeholder='Enter Job Title' readOnly />
										</Form.Item>
									</Col>
								</Row>
								<Row gutter={12}>
									<Col span={24}>
										<Form.Item name='email' label='Email Phone' required>
											<Input placeholder='Enter Email ID' type='email' readOnly />
										</Form.Item>
									</Col>
								</Row>
								<Row gutter={12}>
									<Col span={12}>
										<Form.Item name='phone' label='Phone Number' required>
											<Input placeholder='Enter Phone Number' />
										</Form.Item>
									</Col>
									<Col span={12}>
										<Form.Item name='gender' label='Gender'>
											<Select options={ALL_GENDER_OPTIONS} placeholder='Enter your gender' />
										</Form.Item>
									</Col>
								</Row>
								<Row gutter={12}>
									<Col span={12}>
										<Form.Item name='dob' label='Date Of Birth'>
											<Input placeholder='Enter Your Date of Birth' type={'date'} />
										</Form.Item>
									</Col>
									<Col span={12}>
										<Form.Item name='timezone' label='Timezone'>
											<Select options={TIMEZONE_OPTIONS} showSearch />
										</Form.Item>
									</Col>
								</Row>
								<Row gutter={12}>
									<Col span={24}>
										<Form.Item name='address' label='Your Mailing Address'>
											<Input.TextArea placeholder='To be used for any physical transactions' />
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
					</Col>
				</Row>
			</Card>
		</QueryBoundary>
	);
};

export default UserProfile;
