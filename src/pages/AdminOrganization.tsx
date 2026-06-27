/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Administration Organization Component
 */

import React from 'react';

import OrganizationComponent from 'app-ui/components/Admin/Organization/Organization';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const AdminOrganization = () => (
	<ModulePageHeader
		title='Organization Profile'
		subTitle='Company details, branding, and workspace settings'
		breadcrumb={MODULE_BREADCRUMBS.adminOrganization}
	>
		<OrganizationComponent />
	</ModulePageHeader>
);

export default AdminOrganization;
