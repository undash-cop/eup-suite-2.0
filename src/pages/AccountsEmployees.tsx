/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Accounts Employees Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import EmployeesComponent from 'app-ui/components/Accounts/Employees/Employees';
/**
 * Accounts Employees component
 */
const AccountsEmployees = () => {
	return (
		<PageHeader title='Employees Directory'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<EmployeesComponent />
			</Card>
		</PageHeader>
	);
};

export default AccountsEmployees;
