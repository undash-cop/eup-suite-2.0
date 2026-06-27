import React from 'react';
import { Empty, List, Tag } from 'antd';
import { Link } from 'react-router-dom';
import dayjs from 'utils/dayjs';

interface ProfileTasksProps {
	tasks: Tasks[];
}

const ProfileTasks: React.FC<ProfileTasksProps> = ({ tasks }) => {
	if (!tasks.length) {
		return (
			<div className='eup-module__empty'>
				<Empty description='No tasks assigned to you yet' />
			</div>
		);
	}

	return (
		<List
			className='eup-profile__list'
			dataSource={tasks}
			rowKey={(item) => String(item.id)}
			renderItem={(task) => (
				<List.Item>
					<List.Item.Meta
						title={
							<Link to='/ui/task_and_events' className='eup-profile__list-link'>
								{task.title}
							</Link>
						}
						description={task.description || 'No description'}
					/>
					<div className='eup-profile__list-meta'>
						{task.status ? <Tag>{task.status}</Tag> : null}
						<span>{task.startdate ? dayjs(task.startdate).format('MMM D, YYYY') : '—'}</span>
					</div>
				</List.Item>
			)}
		/>
	);
};

export default ProfileTasks;
