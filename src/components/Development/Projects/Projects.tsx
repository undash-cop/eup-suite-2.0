/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Development Projects component
 */

import React, { useState } from 'react';
import _ from 'lodash';
import { Empty, Card, Col, Row, Avatar, Button, Modal, Form } from 'antd';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useQueryClient } from 'react-query';
import randomColor from 'randomcolor';
import dayjs from 'utils/dayjs';

import useProjects, { CACHE_KEY_PROJECTS } from 'hooks/useProjects';
import useUsers from 'app-ui/hooks/useUsers';
import useUpdateProject from 'hooks/useUpdateProject';
import useCreateProject from 'app-ui/hooks/useCreateProject';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import ProjectForm from './ProjectForm';

const Projects: React.FC = () => {
	const queryClient = useQueryClient();
	const [visible, setVisible] = useState(false);
	const [record, setRecord] = useState<Projects>();
	const [form] = Form.useForm();

	const userResult = useUsers();
	const projectsResult = useProjects();
	const updateProject = useUpdateProject();
	const createProject = useCreateProject();
	const { data } = projectsResult;
	const projects = data ?? [];

	const handleSubmit = (value: Projects) => {
		if (value.startdate) {
			value.startdate = dayjs(value.startdate).format('YYYY-MM-DD');
		}
		if (value.enddate) {
			value.enddate = dayjs(value.enddate).format('YYYY-MM-DD');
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

	return (
		<QueryBoundary {...projectsResult}>
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>{projects.length} projects</p>
					<p className='eup-module__toolbar-meta'>Create and edit delivery projects for your team</p>
				</div>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleClick}>
					New project
				</Button>
			</div>

			{_.isEmpty(projects) ? (
				<div className='eup-module__empty'>
					<Empty description='No projects yet'>
						<Button type='primary' icon={<PlusOutlined />} onClick={handleClick}>
							Create your first project
						</Button>
					</Empty>
				</div>
			) : (
				<Row gutter={[16, 16]}>
					{_.map(projects, (project) => (
						<Col xs={24} md={12} xl={8} key={project.id ?? project.name}>
							<Card
								className='eup-projects__card'
								actions={[
									<Button
										key='edit'
										type='text'
										icon={<EditOutlined />}
										onClick={() => handleEdit(project)}
									>
										Edit
									</Button>,
								]}
							>
								<div className='eup-projects__card-header'>
									<Avatar
										className='eup-projects__avatar'
										style={{ backgroundColor: project.color || '#0f766e' }}
										src={project?.logo}
									>
										{project.shortname}
									</Avatar>
									<div className='eup-projects__card-title'>
										<h3>{project.name}</h3>
										{project.description ? <p>{project.description}</p> : null}
									</div>
								</div>
								<dl className='eup-projects__meta'>
									<div>
										<dt>Owner</dt>
										<dd>
											{_.get(
												_.find(userResult.data, (user) => user.email === project.owner),
												['name'],
												project.owner || '—',
											)}
										</dd>
									</div>
									<div>
										<dt>Duration</dt>
										<dd>
											{project.startdate || '—'} – {project.enddate || 'Ongoing'}
										</dd>
									</div>
								</dl>
							</Card>
						</Col>
					))}
				</Row>
			)}

			<Modal
				open={visible}
				title={record ? 'Update project' : 'New project'}
				okText={record ? 'Save changes' : 'Create project'}
				okButtonProps={{ loading: updateProject.isLoading || createProject.isLoading }}
				onOk={handleOk}
				onCancel={handleCancel}
				destroyOnClose
			>
				<ProjectForm form={form} record={record} onSubmit={handleSubmit} />
			</Modal>
		</QueryBoundary>
	);
};

export default Projects;
