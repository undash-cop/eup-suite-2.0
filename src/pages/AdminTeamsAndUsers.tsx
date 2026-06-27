/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Administration Teams And Users Component
 */

import React from 'react';

import TeamsAndUsersComponent from 'app-ui/components/Admin/TeamsAndUsers/TeamsAndUsers';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const AdminTeamsAndUsers = () => (
	<ModulePageHeader
		title='Teams & Users'
		subTitle='Manage groups, roles, and member access'
		breadcrumb={MODULE_BREADCRUMBS.adminTeams}
	>
		<TeamsAndUsersComponent />
	</ModulePageHeader>
);

export default AdminTeamsAndUsers;
