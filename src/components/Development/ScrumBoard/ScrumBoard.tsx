/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Development Scrum Board component
 */

import React, { useState, useMemo } from 'react';
import { Space, Empty, Card, Button, Select, Modal } from 'antd';
import _ from 'lodash';
import { useForm } from 'antd/lib/form/Form';
import { useQueryClient } from 'react-query';

import useProjects from 'hooks/useProjects';
import ScrumBoardKanban from './ScrumBoardKanban';
import ScrumBoardForm from './ScrumBoardForm';
import useUpdateScrumCard from 'hooks/useUpdateScrumCard';
import useAddScrumCard from 'hooks/useAddScrumCard';
import useDeleteScrumCard from 'hooks/useDeleteScrumCard';
import { CACHE_KEY_SCRUM_BOARD } from 'app-ui/hooks/useScrumBoard';
import { ScrumBoard } from 'app-ui/client/api';

const ScrumBoard: React.FC = () => {
	const queryClient = useQueryClient();
	const [visible, setVisible] = useState(false);
	const [selectedProject, setProject] = useState(0);
	const [form] = useForm();
	const [selectedCard, setCard] = useState<Record<string, any>>();
	const { data } = useProjects();
	const updateScrumCard = useUpdateScrumCard();
	const addScrumCard = useAddScrumCard();
	const deleteScrumCard = useDeleteScrumCard();

	const options = useMemo(
		() =>
			_.map(data, (user) => ({
				value: user.id,
				label: user.name,
			})),
		[data],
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

	if (_.isEmpty(data)) {
		return (
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<Space direction='vertical'>
					<Empty />
				</Space>
			</Card>
		);
	}

	return (
		<div>
			<Card
				title={'Project Scrum Board'}
				extra={
					<Space>
						<Select
							options={options}
							style={{ width: 240 }}
							value={selectedProject ? selectedProject : undefined}
							onChange={handleProjectChange}
						/>
						<Button disabled={!selectedProject} onClick={handleClick}>
							Card +
						</Button>
					</Space>
				}
				bodyStyle={{ display: 'flex', height: '100%', overflow: 'scroll' }}
			>
				{!selectedProject ? (
					<Card style={{ alignItems: 'center', textAlign: 'center', width: '100%' }}>
						<Space direction='vertical'>
							<Empty />
						</Space>
					</Card>
				) : (
					<ScrumBoardKanban selectedProject={selectedProject} handleCardClick={handleCardClick} />
				)}
			</Card>
			<Modal
				visible={visible}
				title={selectedCard ? selectedCard?.title : 'New Card'}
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
						{selectedCard?.title ? 'Update Card' : 'Add Card'}
					</Button>,
				]}
				onCancel={handleCancel}
			>
				<ScrumBoardForm form={form} record={selectedCard} onSubmit={handleSubmit} />
			</Modal>
		</div>
	);
};

export default ScrumBoard;
