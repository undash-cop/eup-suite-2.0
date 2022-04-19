/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Administration ManageFields Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import ManageFieldsComponent from 'app-ui/components/Admin/ManageFields/ManageFields';
/**
 * Administration ManageFields component
 */
const AdminManageFields = () => {
	return (
		<PageHeader title='Manage Fields'>
			<Card style={{ alignItems: 'center' }}>
				<ManageFieldsComponent />
			</Card>
		</PageHeader>
	);
};

export default AdminManageFields;
