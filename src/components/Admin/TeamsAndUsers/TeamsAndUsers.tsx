/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Administration Teams And Users component
 */

import React from 'react';
import { Tabs } from 'antd';

import ManageTeams from './ManageTeams';
import Users from './Users';

const TeamsAndUsers: React.FC = () => {
	return (
		<Tabs
			className='eup-admin-tabs'
			defaultActiveKey='all-users'
			items={[
				{
					key: 'all-users',
					label: 'All users',
					children: <Users />,
				},
				{
					key: 'teams',
					label: 'Teams',
					children: <ManageTeams />,
				},
			]}
		/>
	);
};

export default TeamsAndUsers;
