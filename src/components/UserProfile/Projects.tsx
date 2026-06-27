import React from 'react';
import { Empty, List, Tag } from 'antd';
import { Link } from 'react-router-dom';

interface ProfileProjectsProps {
	projects: Projects[];
}

const ProfileProjects: React.FC<ProfileProjectsProps> = ({ projects }) => {
	if (!projects.length) {
		return (
			<div className='eup-module__empty'>
				<Empty description='No projects owned by you yet' />
			</div>
		);
	}

	return (
		<List
			className='eup-profile__list'
			dataSource={projects}
			rowKey={(item) => String(item.id ?? item.name)}
			renderItem={(project) => (
				<List.Item>
					<List.Item.Meta
						title={
							<Link to='/ui/development/projects' className='eup-profile__list-link'>
								{project.name}
							</Link>
						}
						description={project.description || 'No description'}
					/>
					<div className='eup-profile__list-meta'>
						{project.status ? <Tag>{project.status}</Tag> : null}
						<span>
							{project.startdate || '—'} – {project.enddate || 'Ongoing'}
						</span>
					</div>
				</List.Item>
			)}
		/>
	);
};

export default ProfileProjects;
