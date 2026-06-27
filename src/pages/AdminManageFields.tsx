/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Administration ManageFields Component
 */

import React from 'react';

import ManageFieldsComponent from 'app-ui/components/Admin/ManageFields/ManageFieldCard';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const AdminManageFields = () => (
	<ModulePageHeader
		title='Manage Fields'
		subTitle='Configure custom fields for CRM and activity records'
		breadcrumb={MODULE_BREADCRUMBS.adminFields}
	>
		<ManageFieldsComponent />
	</ModulePageHeader>
);

export default AdminManageFields;
