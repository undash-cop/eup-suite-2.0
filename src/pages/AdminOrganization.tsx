/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Administration Organization Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import OrganizationComponent from 'app-ui/components/Admin/Organization/Organization';
/**
 * Administration Organization component
 */
const AdminOrganization = () => {
	return (
		<PageHeader title='Organization Profile'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<OrganizationComponent />
			</Card>
		</PageHeader>
	);
};

export default AdminOrganization;
