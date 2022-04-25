/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Development Projects component
 */

import React, { useState } from 'react';
import _ from 'lodash';
import { Space, Empty, Card, Col, Row, Avatar, Button, Modal } from 'antd';
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';
import { useForm } from 'antd/lib/form/Form';
import { useQueryClient } from 'react-query';
import randomColor from 'randomcolor';

import useProjects, { CACHE_KEY_PROJECTS } from 'hooks/useProjects';
import useUsers from 'app-ui/hooks/useUsers';
import useUpdateProject from 'hooks/useUpdateProject';
import useCreateProject from 'app-ui/hooks/useCreateProject';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import ProjectForm from './ProjectForm';
import moment from 'moment';

const { Meta } = Card;

const Projects: React.FC = () => {
	const queryClient = useQueryClient();
	const [visible, setVisible] = useState(false);
	const [record, setRecord] = useState<Projects>();
	const [form] = useForm();

	const userResult = useUsers();
	const projectsResult = useProjects();
	const updateProject = useUpdateProject();
	const createProject = useCreateProject();
	const { data } = projectsResult;

	const handleSubmit = (value: Projects) => {
		if (value.startdate) {
			value.startdate = moment(value.startdate).format('YYYY-MM-DD');
		}
		if (value.enddate) {
			value.enddate = moment(value.enddate).format('YYYY-MM-DD');
		}
		if (!record) {
			value.color = randomColor({ luminosity: 'dark' });
			const payload = {
				payload: _.omit(value, 'id'),
			};
			createProject.mutate(payload, {
				onSuccess: () => {
					void queryClient.invalidateQueries(CACHE_KEY_PROJECTS);
					setVisible(false);
					form.resetFields();
				},
			});
		} else {
			const payload = {
				id: value.id,
				payload: value,
			};

			updateProject.mutate(payload, {
				onSuccess: () => {
					setVisible(false);
					void queryClient.invalidateQueries(CACHE_KEY_PROJECTS);
					form.resetFields();
				},
			});
		}
	};

	const handleEdit = (value: Projects) => {
		setRecord(value);
		setVisible(true);
	};

	const handleCancel = () => {
		setRecord(undefined);
		setVisible(false);
		form.resetFields();
	};

	const handleClick = () => {
		setRecord(undefined);
		setVisible(true);
	};

	const handleOk = () => {
		form.submit();
	};

	if (_.isEmpty(projectsResult)) {
		return (
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<Space direction='vertical'>
					<Empty />
				</Space>
			</Card>
		);
	}

	return (
		<QueryBoundary {...projectsResult}>
			<Card title={'Projects list'} extra={<Button onClick={handleClick}> Project +</Button>}>
				<Row gutter={16}>
					{_.map(data, (d, i) => {
						return (
							<Col span={8} key={i}>
								<Card
									bodyStyle={{ minHeight: '30vh' }}
									actions={[
										<SettingOutlined key='setting' />,
										<EditOutlined key='edit' onClick={() => handleEdit(d)} />,
										<EllipsisOutlined key='ellipsis' />,
									]}
								>
									<Meta
										avatar={
											<Avatar
												style={{ backgroundColor: d.color ? d.color : '#1890ff' }}
												src={d?.logo}
											>
												{d.shortname}
											</Avatar>
										}
										title={d.name}
										description={
											<div style={{ display: 'grid' }}>
												<span style={{ whiteSpace: 'pre-line' }}>{d.description}</span>
												<span style={{ whiteSpace: 'pre-line', marginTop: '10px' }}>
													Owner:{' '}
													{_.get(
														_.find(userResult.data, (user) => user.email === d.owner),
														['name'],
													)}
												</span>
												<span style={{ whiteSpace: 'pre-line' }}>
													Duration: {d.startdate} - {d.enddate ? d.enddate : 'Unknown'}
												</span>
											</div>
										}
									/>
								</Card>
							</Col>
						);
					})}
				</Row>
			</Card>
			<Modal
				visible={visible}
				title={record ? 'Update Project' : 'Add New Project'}
				okText={record ? 'Update Project' : 'Add Project'}
				okButtonProps={{ loading: updateProject.isLoading || createProject.isLoading }}
				onOk={handleOk}
				onCancel={handleCancel}
			>
				<ProjectForm form={form} record={record} onSubmit={handleSubmit} />
			</Modal>
		</QueryBoundary>
	);
};

export default Projects;
