/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Administration Teams And Users component
 */

import React from 'react';
import { Card, Typography, Tabs } from 'antd';

import ManageTeams from './ManageTeams';
import Users from './Users';

const TeamsAndUsers: React.FC = () => {
	return (
		<Card
			title={
				<>
					<Typography.Title level={4}>Manage Teams & Add Users</Typography.Title>
					<Typography.Text>Create teams, define permissions & add members to teams </Typography.Text>
				</>
			}
			bordered={false}
		>
			<Tabs defaultActiveKey={'all-users'}>
				<Tabs.TabPane tab={'All Users'} key={'all-users'}>
					<Users />
				</Tabs.TabPane>
				<Tabs.TabPane tab={'Teams'} key={'teams'}>
					<ManageTeams />
				</Tabs.TabPane>
			</Tabs>
		</Card>
	);
};

export default TeamsAndUsers;
