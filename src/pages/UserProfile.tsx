/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description User Profile Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import UserProfileComponent from 'app-ui/components/UserProfile/UserProfile';
/**
 * User Profile component
 */
const UserProfile = () => {
	return (
		<PageHeader title='User Profile'>
			<Card style={{ alignItems: 'center' }}>
				<UserProfileComponent />
			</Card>
		</PageHeader>
	);
};

export default UserProfile;
