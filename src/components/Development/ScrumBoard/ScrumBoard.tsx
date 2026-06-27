/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Development Scrum Board component
 */

import React, { useState, useMemo } from 'react';
import { Empty, Button, Select, Modal, Form } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import _ from 'lodash';
import { useQueryClient } from 'react-query';

import useProjects from 'hooks/useProjects';
import ScrumBoardKanban from './ScrumBoardKanban';
import ScrumBoardForm from './ScrumBoardForm';
import useUpdateScrumCard from 'hooks/useUpdateScrumCard';
import useAddScrumCard from 'hooks/useAddScrumCard';
import useDeleteScrumCard from 'hooks/useDeleteScrumCard';
import QueryBoundary from 'app-ui/components/QueryBoundary/QueryBoundary';
import { CACHE_KEY_SCRUM_BOARD } from 'app-ui/hooks/useScrumBoard';
import { ScrumBoard } from 'app-ui/client/api';

const ScrumBoard: React.FC = () => {
	const queryClient = useQueryClient();
	const [visible, setVisible] = useState(false);
	const [selectedProject, setProject] = useState(0);
	const [form] = Form.useForm();
	const [selectedCard, setCard] = useState<Record<string, any>>();
	const projectsResult = useProjects();
	const updateScrumCard = useUpdateScrumCard();
	const addScrumCard = useAddScrumCard();
	const deleteScrumCard = useDeleteScrumCard();
	const projects = projectsResult.data ?? [];

	const options = useMemo(
		() =>
			_.map(projects, (project) => ({
				value: project.id,
				label: project.name,
			})),
		[projects],
	);

	const handleCardClick = (data: any) => {
		setCard(data);
		setVisible(true);
	};

	const handleClick = () => {
		setCard(undefined);
		setVisible(true);
	};

	const handleSubmit = (value: ScrumBoard) => {
		if (value.members) {
			value.members = _.join(value.members, ',');
		}
		if (value.tags) {
			value.tags = _.join(value.tags, ',');
		}
		value.projectid = selectedProject;
		if (!selectedCard) {
			const payload = {
				payload: _.omit(value, 'id') as ScrumBoard,
			};
			addScrumCard.mutate(payload, {
				onSuccess: () => {
					void queryClient.invalidateQueries(CACHE_KEY_SCRUM_BOARD);
					setVisible(false);
					form.resetFields();
				},
			});
		} else {
			const payload = {
				id: value.id as number,
				payload: value as ScrumBoard,
			};

			updateScrumCard.mutate(payload, {
				onSuccess: () => {
					setVisible(false);
					void queryClient.invalidateQueries(CACHE_KEY_SCRUM_BOARD);
					form.resetFields();
				},
			});
		}
	};

	const handleDelete = (id: number) => {
		if (id) {
			deleteScrumCard.mutate(
				{ id },
				{
					onSuccess: () => {
						setVisible(false);
						void queryClient.invalidateQueries(CACHE_KEY_SCRUM_BOARD);
						form.resetFields();
					},
				},
			);
		}
	};

	const handleProjectChange = (value: number) => {
		setProject(value);
	};

	const handleCancel = () => {
		setCard(undefined);
		setVisible(false);
		form.resetFields();
	};

	const handleOk = () => {
		setCard(undefined);
		setVisible(false);
		form.submit();
	};

	return (
		<QueryBoundary {...projectsResult}>
			<div className='eup-module__toolbar'>
				<div>
					<p className='eup-module__toolbar-title'>Kanban board</p>
					<p className='eup-module__toolbar-meta'>Select a project to view and manage sprint cards</p>
				</div>
				<div className='eup-scrum__toolbar-actions'>
					<Select
						className='eup-scrum__project-select'
						placeholder='Select project…'
						options={options}
						value={selectedProject || undefined}
						onChange={handleProjectChange}
						allowClear
						onClear={() => setProject(0)}
					/>
					<Button
						type='primary'
						icon={<PlusOutlined />}
						disabled={!selectedProject}
						onClick={handleClick}
					>
						New card
					</Button>
				</div>
			</div>

			{_.isEmpty(projects) ? (
				<div className='eup-module__empty'>
					<Empty description='Create a project first to use the scrum board' />
				</div>
			) : !selectedProject ? (
				<div className='eup-module__empty'>
					<Empty description='Select a project to load the board' />
				</div>
			) : (
				<ScrumBoardKanban selectedProject={selectedProject} handleCardClick={handleCardClick} />
			)}

			<Modal
				open={visible}
				title={selectedCard ? selectedCard?.title : 'New card'}
				footer={[
					<Button key='delete' danger hidden={!selectedCard} onClick={() => handleDelete(selectedCard?.id)}>
						Delete
					</Button>,
					<Button key='back' onClick={handleCancel}>
						Cancel
					</Button>,
					<Button
						key='submit'
						type='primary'
						loading={updateScrumCard.isLoading || addScrumCard.isLoading}
						onClick={handleOk}
					>
						{selectedCard?.title ? 'Save changes' : 'Add card'}
					</Button>,
				]}
				onCancel={handleCancel}
				destroyOnClose
			>
				<ScrumBoardForm form={form} record={selectedCard} onSubmit={handleSubmit} />
			</Modal>
		</QueryBoundary>
	);
};

export default ScrumBoard;
