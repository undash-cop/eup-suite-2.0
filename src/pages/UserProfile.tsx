/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description User Profile Component
 */

import React from 'react';

import UserProfileComponent from 'app-ui/components/UserProfile/UserProfile';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const UserProfile = () => (
	<ModulePageHeader
		title='User Profile'
		subTitle='Personal details, timezone, and activity overview'
		breadcrumb={MODULE_BREADCRUMBS.profile}
		shellClassName='eup-profile'
	>
		<UserProfileComponent />
	</ModulePageHeader>
);

export default UserProfile;
