/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Accounts Payroll Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import PayrollComponent from 'app-ui/components/Accounts/Payroll/Payroll';
/**
 * Accounts Payroll component
 */
const AccountsPayroll = () => {
	return (
		<PageHeader title='Payroll'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<PayrollComponent />
			</Card>
		</PageHeader>
	);
};

export default AccountsPayroll;
