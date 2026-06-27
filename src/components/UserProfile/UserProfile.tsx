/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description User profile — personal details and workspace overview
 */

import React, { useEffect, useMemo, useState } from 'react';
import _ from 'lodash';
import moment from 'moment-timezone';
import { Form, Card, Input, Select, Button, Modal, Row, Col, Tag, Tabs, Empty } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';
import { useValues } from 'kea';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import useCurrentUser from 'hooks/useCurrentUser';
import useTasks from 'hooks/useTasks';
import useProjects from 'hooks/useProjects';
import appLogic from 'logics/appLogic';
import useUpdateUserInfo from 'hooks/useUpdateUserInfo';
import { GENDER_OPTIONS } from 'app-ui/utils/constants';

import ProfileTasks from './Tasks';
import ProfileProjects from './Projects';

const ALL_GENDER_OPTIONS = _.map(GENDER_OPTIONS, (value) => ({ label: value, value }));
const TIMEZONE_OPTIONS = _.map(moment.tz.names(), (value) => ({
	label: value,
	value,
}));

const UserProfile: React.FC = () => {
	const [form] = Form.useForm();
	const updateUserInfo = useUpdateUserInfo();
	const userResult = useCurrentUser();
	const tasksResult = useTasks();
	const projectsResult = useProjects();
	const { realmRoles } = useValues(appLogic);
	const { data } = userResult;
	const [activeTabKey, setActiveTabKey] = useState('tasks');

	useEffect(() => {
		if (data) {
			form.setFieldsValue({ ...data });
		}
	}, [data, form]);

	const userTasks = useMemo(() => {
		if (!data?.email) {
			return [];
		}
		return _.filter(tasksResult.data, (task) => task.owner === data.email && task.activitytype === 'task');
	}, [data?.email, tasksResult.data]);

	const userProjects = useMemo(() => {
		if (!data?.email) {
			return [];
		}
		return _.filter(projectsResult.data, (project) => project.owner === data.email);
	}, [data?.email, projectsResult.data]);

	const tabItems = useMemo(() => {
		const items = [];
		if (_.includes(realmRoles, 'view-task-and-events')) {
			items.push({
				key: 'tasks',
				label: `Tasks (${userTasks.length})`,
				children: <ProfileTasks tasks={userTasks} />,
			});
		}
		if (_.includes(realmRoles, 'view-development')) {
			items.push({
				key: 'projects',
				label: `Projects (${userProjects.length})`,
				children: <ProfileProjects projects={userProjects} />,
			});
		}
		return items;
	}, [realmRoles, userTasks, userProjects]);

	useEffect(() => {
		if (tabItems.length && !_.find(tabItems, { key: activeTabKey })) {
			setActiveTabKey(tabItems[0].key);
		}
	}, [activeTabKey, tabItems]);

	const handleSubmit = (values: Partial<Users>) => {
		if (!data?.id) {
			return;
		}

		Modal.confirm({
			title: 'Save profile changes?',
			content: 'You may need to refresh the app for updates to appear everywhere.',
			okText: 'Save',
			onOk: async () => {
				return await updateUserInfo.mutateAsync({
					id: data.id,
					payload: values,
				});
			},
		});
	};

	const displayName = data?.firstname
		? `${data.firstname}${data.lastname ? ` ${data.lastname}` : ''}`
		: data?.email || 'Your profile';

	return (
		<QueryBoundary {...userResult}>
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>{displayName}</p>
					<p className='eup-module__toolbar-meta'>
						{data?.jobtitle || 'Team member'}
						{data?.dateadded ? ` · Member since ${data.dateadded}` : ''}
					</p>
				</div>
				{data?.status ? (
					<Tag icon={<CheckCircleOutlined />} color='success'>
						Active
					</Tag>
				) : null}
			</div>

			<Row gutter={[16, 16]} className='eup-profile__layout'>
				<Col xs={24} xl={10}>
					<Card className='eup-profile__form-card' title='Personal details' bordered={false}>
						<Form layout='vertical' form={form} onFinish={handleSubmit} className='eup-admin-form'>
							<Row gutter={[12, 0]}>
								<Col xs={24} sm={12}>
									<Form.Item name='firstname' label='First name' rules={[{ required: true }]}>
										<Input placeholder='First name' />
									</Form.Item>
								</Col>
								<Col xs={24} sm={12}>
									<Form.Item name='lastname' label='Last name'>
										<Input placeholder='Last name' />
									</Form.Item>
								</Col>
							</Row>
							<Form.Item name='jobtitle' label='Job title'>
								<Input placeholder='Job title' readOnly />
							</Form.Item>
							<Form.Item name='email' label='Email'>
								<Input placeholder='Email' type='email' readOnly />
							</Form.Item>
							<Row gutter={[12, 0]}>
								<Col xs={24} sm={12}>
									<Form.Item name='phone' label='Phone'>
										<Input placeholder='Phone number' />
									</Form.Item>
								</Col>
								<Col xs={24} sm={12}>
									<Form.Item name='gender' label='Gender'>
										<Select options={ALL_GENDER_OPTIONS} placeholder='Select gender' allowClear />
									</Form.Item>
								</Col>
							</Row>
							<Row gutter={[12, 0]}>
								<Col xs={24} sm={12}>
									<Form.Item name='dob' label='Date of birth'>
										<Input type='date' />
									</Form.Item>
								</Col>
								<Col xs={24} sm={12}>
									<Form.Item name='timezone' label='Timezone'>
										<Select options={TIMEZONE_OPTIONS} showSearch />
									</Form.Item>
								</Col>
							</Row>
							<Form.Item label='Mailing address'>
								<div className='eup-profile__address'>
									<Form.Item name={['address', 'address1']} rules={[{ required: true, message: 'Address is required' }]}>
										<Input placeholder='Address line 1' />
									</Form.Item>
									<Form.Item name={['address', 'address2']}>
										<Input placeholder='Address line 2' />
									</Form.Item>
									<Row gutter={12}>
										<Col span={12}>
											<Form.Item name={['address', 'city']} rules={[{ required: true, message: 'City is required' }]}>
												<Input placeholder='City' />
											</Form.Item>
										</Col>
										<Col span={12}>
											<Form.Item name={['address', 'state']} rules={[{ required: true, message: 'State is required' }]}>
												<Input placeholder='State' />
											</Form.Item>
										</Col>
									</Row>
									<Row gutter={12}>
										<Col span={12}>
											<Form.Item
												name={['address', 'country']}
												rules={[{ required: true, message: 'Country is required' }]}
											>
												<Input placeholder='Country' />
											</Form.Item>
										</Col>
										<Col span={12}>
											<Form.Item
												name={['address', 'zipcode']}
												rules={[{ required: true, message: 'Zip code is required' }]}
											>
												<Input placeholder='Zip code' />
											</Form.Item>
										</Col>
									</Row>
								</div>
							</Form.Item>
							<Form.Item>
								<Button type='primary' htmlType='submit'>
									Save changes
								</Button>
							</Form.Item>
						</Form>
					</Card>
				</Col>
				<Col xs={24} xl={14}>
					<Card className='eup-profile__activity-card' title='Your workspace' bordered={false}>
						{tabItems.length ? (
							<Tabs className='eup-admin-tabs' activeKey={activeTabKey} items={tabItems} onChange={setActiveTabKey} />
						) : (
							<div className='eup-module__empty'>
								<Empty description='No linked modules for your role' />
							</div>
						)}
					</Card>
				</Col>
			</Row>
		</QueryBoundary>
	);
};

export default UserProfile;
