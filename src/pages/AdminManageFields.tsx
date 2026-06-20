/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Administration ManageFields Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import ManageFieldsComponent from 'app-ui/components/Admin/ManageFields/ManageFieldCard';
/**
 * Administration ManageFields component
 */
const AdminManageFields = () => {
	return (
		<PageHeader title='Manage Fields'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<ManageFieldsComponent />
			</Card>
		</PageHeader>
	);
};

export default AdminManageFields;
