/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Accounts Invoice Builder Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import InvoiceBuilderComponent from 'app-ui/components/Accounts/InvoiceBuilder/InvoiceBuilder';
/**
 * Accounts Invoice Builder component
 */
const AccountsInvoiceBuilder = () => {
	return (
		<PageHeader title='Invoice Builder'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<InvoiceBuilderComponent />
			</Card>
		</PageHeader>
	);
};

export default AccountsInvoiceBuilder;
