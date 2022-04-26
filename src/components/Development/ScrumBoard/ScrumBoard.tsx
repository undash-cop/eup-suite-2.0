/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Development Scrum Board component
 */

import React, { useState, useMemo } from 'react';
import { Space, Empty, Card, Button, Select, Modal } from 'antd';
import _ from 'lodash';

import useProjects from 'hooks/useProjects';
import ScrumBoardKanban from './ScrumBoardKanban';

const ScrumBoard: React.FC = () => {
	const [selectedProject, setProject] = useState();
	const [selectedCard, setCard] = useState<Record<string, any>>();
	const { data } = useProjects();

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
	};

	const handleChange = (value: any) => {
		setProject(value);
	};

	const handleCancel = () => {
		setCard(undefined);
	};

	const handleOk = () => {
		setCard(undefined);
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
							value={selectedProject}
							onChange={handleChange}
						/>
						<Button disabled>Card +</Button>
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
				visible={!_.isEmpty(selectedCard)}
				title={selectedCard ? selectedCard?.title : 'New Card'}
				// okText={record ? 'Update Project' : 'Add Project'}
				// okButtonProps={{ loading: updateProject.isLoading || createProject.isLoading }}
				onOk={handleOk}
				onCancel={handleCancel}
			>
				{selectedCard?.content}
			</Modal>
		</div>
	);
};

export default ScrumBoard;
