/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description User Profile Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';


import UserProfileComponent from 'app-ui/components/UserProfile/UserProfile';
/**
 * User Profile component
 */
const UserProfile = () => {
	return (
		<PageHeader title='User Profile'>
			<UserProfileComponent />
		</PageHeader>
	);
};

export default UserProfile;
