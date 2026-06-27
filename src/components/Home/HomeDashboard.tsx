import React, { useMemo } from 'react';
import { Card, Col, Row, List, Button, Typography } from 'antd';
import {
	ScheduleOutlined,
	TeamOutlined,
	ProjectOutlined,
	FormOutlined,
	ArrowRightOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { generatePath } from 'react-router';
import _ from 'lodash';
import dayjs from 'utils/dayjs';
import { useValues } from 'kea';

import QueryBoundary from 'components/QueryBoundary/QueryBoundary';
import appLogic from 'logics/appLogic';
import useContacts from 'hooks/useContacts';
import useTasks from 'hooks/useTasks';
import useProjects from 'hooks/useProjects';
import useForms from 'hooks/useForms';
import useModuleAccess from 'hooks/useModuleAccess';
import { ENTITY } from 'utils/constants';

const { Text } = Typography;

interface StatCardProps {
	label: string;
	value: number | string;
	meta: string;
	icon: React.ReactNode;
	to: string;
	accent?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, meta, icon, to, accent = '#0f766e' }) => (
	<Link to={to} className='eup-home-stat'>
		<Card className='eup-home-stat__card' bordered={false}>
			<div className='eup-home-stat__icon' style={{ color: accent, background: `${accent}14` }}>
				{icon}
			</div>
			<div>
				<p className='eup-home-stat__label'>{label}</p>
				<p className='eup-home-stat__value'>{value}</p>
				<p className='eup-home-stat__meta'>{meta}</p>
			</div>
		</Card>
	</Link>
);

const HomeDashboard: React.FC = () => {
	const { userDetails, organization, accessableFeatures } = useValues(appLogic);
	const { canViewContacts, canViewTasks, canViewProjects, canViewForms } = useModuleAccess();

	const contactsResult = useContacts();
	const tasksResult = useTasks();
	const projectsResult = useProjects();
	const formsResult = useForms();

	const upcomingTasks = useMemo(() => {
		if (!canViewTasks) {
			return [];
		}
		return _.take(
			_.orderBy(
				_.filter(tasksResult.data, (task) => task.activitytype === 'task'),
				[(task) => dayjs(task.startdate).valueOf()],
				['asc'],
			),
			5,
		);
	}, [canViewTasks, tasksResult.data]);

	const quickLinks = useMemo(
		() =>
			_.filter(accessableFeatures, (feature) => feature.url && feature.url !== '/home' && feature.visible !== false).slice(
				0,
				6,
			),
		[accessableFeatures],
	);

	const isLoading =
		(canViewContacts && contactsResult.isLoading) ||
		(canViewTasks && tasksResult.isLoading) ||
		(canViewProjects && projectsResult.isLoading) ||
		(canViewForms && formsResult.isLoading);

	const greeting = userDetails?.name ? `Welcome back, ${userDetails.name.split(' ')[0]}` : 'Welcome back';

	return (
		<QueryBoundary isLoading={isLoading}>
			<div className='eup-home'>
				<div className='eup-module__toolbar eup-home__hero'>
					<div>
						<p className='eup-module__toolbar-title'>{greeting}</p>
						<p className='eup-module__toolbar-meta'>
							{organization?.companyname ? `${organization.companyname} · ` : ''}
							Your operations overview across tasks, CRM, and delivery
						</p>
					</div>
					{canViewTasks ? (
						<Link to='/ui/task_and_events'>
							<Button type='primary' icon={<ArrowRightOutlined />}>
								Go to tasks
							</Button>
						</Link>
					) : null}
				</div>

				<Row gutter={[16, 16]} className='eup-home__stats'>
					{canViewContacts ? (
						<Col xs={24} sm={12} xl={6}>
							<StatCard
								label='Contacts'
								value={contactsResult.data?.length ?? 0}
								meta='Active relationships'
								icon={<TeamOutlined />}
								to='/ui/crm/contacts'
							/>
						</Col>
					) : null}
					{canViewTasks ? (
						<Col xs={24} sm={12} xl={6}>
							<StatCard
								label='Tasks & events'
								value={tasksResult.data?.length ?? 0}
								meta='Scheduled work items'
								icon={<ScheduleOutlined />}
								to='/ui/task_and_events'
								accent='#0284c7'
							/>
						</Col>
					) : null}
					{canViewProjects ? (
						<Col xs={24} sm={12} xl={6}>
							<StatCard
								label='Projects'
								value={projectsResult.data?.length ?? 0}
								meta='Delivery initiatives'
								icon={<ProjectOutlined />}
								to='/ui/development/projects'
								accent='#7c3aed'
							/>
						</Col>
					) : null}
					{canViewForms ? (
						<Col xs={24} sm={12} xl={6}>
							<StatCard
								label='Forms'
								value={formsResult.data?.length ?? 0}
								meta='Published intake flows'
								icon={<FormOutlined />}
								to='/ui/web_hosting/forms_and_responses'
								accent='#d97706'
							/>
						</Col>
					) : null}
				</Row>

				<Row gutter={[16, 16]}>
					{canViewTasks ? (
						<Col xs={24} lg={14}>
							<Card className='eup-home-panel' title='Upcoming tasks' bordered={false}>
								<List
									dataSource={upcomingTasks}
									locale={{ emptyText: 'No upcoming tasks scheduled' }}
									renderItem={(task) => (
										<List.Item
											actions={[
												<Link key='open' to='/ui/task_and_events'>
													Open
												</Link>,
											]}
										>
											<List.Item.Meta
												title={task.title}
												description={
													task.startdate
														? dayjs(task.startdate).format('MMM D, YYYY · h:mm A')
														: 'No date set'
												}
											/>
										</List.Item>
									)}
								/>
							</Card>
						</Col>
					) : null}
					<Col xs={24} lg={canViewTasks ? 10 : 24}>
						<Card className='eup-home-panel' title='Quick links' bordered={false}>
							<div className='eup-home-links'>
								{quickLinks.map((feature) => (
									<Link key={feature.key} to={`/ui${feature.url}`} className='eup-home-links__item'>
										<span>{feature.title}</span>
										<ArrowRightOutlined />
									</Link>
								))}
							</div>
							{!quickLinks.length ? (
								<Text type='secondary'>Modules you have access to will appear here.</Text>
							) : null}
						</Card>
					</Col>
				</Row>

				{canViewContacts ? (
					<Card className='eup-home-panel' title='Recent contacts' bordered={false}>
						<List
							grid={{ gutter: 16, xs: 1, sm: 2, lg: 3 }}
							dataSource={_.take(contactsResult.data, 6)}
							renderItem={(contact) => (
								<List.Item>
									<Link
										to={generatePath(ENTITY.contact.url, { id: String(contact.id) })}
										className='eup-home-contact'
									>
										<strong>{contact.fullname}</strong>
										<span>{contact.email1 || contact.phone1 || '—'}</span>
									</Link>
								</List.Item>
							)}
						/>
					</Card>
				) : null}
			</div>
		</QueryBoundary>
	);
};

export default HomeDashboard;
