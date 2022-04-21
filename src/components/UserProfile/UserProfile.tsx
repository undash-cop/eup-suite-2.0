/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the User Profile component
 */

import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import moment from 'moment-timezone';
import { Skeleton, Form, Card, Input, Select, Button, Modal, Typography, Row, Col } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import useCurrentUser from 'hooks/useCurrentUser';
import appLogic from 'logics/appLogic';
import useUpdateUserInfo from 'hooks/useUpdateUserInfo';
import { GENDER_OPTIONS } from 'app-ui/utils/constants';
import { useValues } from 'kea';

import Articles from './Articles';
import Projects from './Projects';
import Tasks from './Tasks';
import MyTimeOff from './MyTimeOff';

const ALL_GENDER_OPTIONS = _.map(GENDER_OPTIONS, (value) => ({ label: value, value }));
const TIMEZONE_OPTIONS = _.map(moment.tz.names(), (value) => ({
	label: value,
	value,
}));

const contentListNoTitle: any = {
	article: <Articles />,
	project: <Projects />,
	tasks: <Tasks />,
	my_time_off: <MyTimeOff />,
};

const UserProfile: React.FC = () => {
	const [activeTabKey, setActiveTabKey] = useState('article');
	const [form] = Form.useForm();
	const updateUserInfo = useUpdateUserInfo();
	const userResult = useCurrentUser();
	const { realmRoles } = useValues(appLogic);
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

	const onTabChange = (key: string) => {
		setActiveTabKey(key);
	};

	let tabListNoTitle = [
		{
			key: 'article',
			tab: 'Articles (4)',
			role: 'view-task-and-events',
		},
		{
			key: 'project',
			tab: 'Projects (3)',
			role: 'view-development',
		},
		{
			key: 'tasks',
			tab: 'Tasks (15)',
			role: 'view-task-and-events',
		},
		{
			key: 'my_time_off',
			tab: 'My Time Off',
			role: 'view-time-off',
		},
	];

	tabListNoTitle = _.filter(tabListNoTitle, (tab) => _.includes(realmRoles, tab['role']));
	if (_.isEmpty(data)) {
		return <Skeleton />;
	}

	return (
		<QueryBoundary {...userResult}>
			<Row gutter={12} style={{ marginTop: '10px' }}>
				<Col span={8}>
					<Card
						className='user-profile-card'
						title={<Typography.Title level={5}>User Information</Typography.Title>}
						extra={
							<span>
								User Since: {userResult.data?.dateadded}
								{'   '}
								{userResult.data?.status && (
									<CheckCircleOutlined style={{ color: '#52c41a', fontSize: '16px' }} />
								)}
							</span>
						}
						bodyStyle={{ padding: 0 }}
					></Card>
					<Card hoverable>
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
										<Input.Group>
											<Row gutter={12} style={{ marginBottom: '10px' }}>
												<Col span={24}>
													<Form.Item
														name={['address', 'address1']}
														noStyle
														rules={[{ required: true, message: 'Address1 is required' }]}
													>
														<Input placeholder='Enter Your Address1' />
													</Form.Item>
												</Col>
											</Row>
											<Row gutter={12} style={{ marginBottom: '10px' }}>
												<Col span={24}>
													<Form.Item name={['address', 'address2']} noStyle>
														<Input placeholder='Enter Your Address 2' />
													</Form.Item>
												</Col>
											</Row>
											<Row gutter={12} style={{ marginBottom: '10px' }}>
												<Col span={12}>
													<Form.Item
														name={['address', 'city']}
														noStyle
														rules={[{ required: true, message: 'City is required' }]}
													>
														<Input placeholder='Enter Your City' />
													</Form.Item>
												</Col>
												<Col span={12}>
													<Form.Item
														name={['address', 'state']}
														noStyle
														rules={[{ required: true, message: 'State is required' }]}
													>
														<Input placeholder='Enter Your State' />
													</Form.Item>
												</Col>
											</Row>
											<Row gutter={12} style={{ marginBottom: '10px' }}>
												<Col span={12}>
													<Form.Item
														name={['address', 'country']}
														noStyle
														rules={[{ required: true, message: 'Country is required' }]}
													>
														<Input placeholder='Enter Your Country' />
													</Form.Item>
												</Col>
												<Col span={12}>
													<Form.Item
														name={['address', 'zipcode']}
														noStyle
														rules={[{ required: true, message: 'Zipcode is required' }]}
													>
														<Input placeholder='Enter Your Zipcode' />
													</Form.Item>
												</Col>
											</Row>
										</Input.Group>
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
				<Col span={16}>
					<Card
						style={{ width: '100%' }}
						tabList={tabListNoTitle}
						activeTabKey={activeTabKey}
						onTabChange={(key) => {
							onTabChange(key);
						}}
						type={'inner'}
					>
						{contentListNoTitle[activeTabKey]}
					</Card>
				</Col>
			</Row>
		</QueryBoundary>
	);
};

export default UserProfile;
