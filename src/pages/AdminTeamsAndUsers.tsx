/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Administration Teams And Users Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import TeamsAndUsersComponent from 'app-ui/components/Admin/TeamsAndUsers/TeamsAndUsers';
/**
 * Administration Teams And Users component
 */
const AdminTeamsAndUsers = () => {
	return (
		<PageHeader title='Teams & Users'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<TeamsAndUsersComponent />
			</Card>
		</PageHeader>
	);
};

export default AdminTeamsAndUsers;
