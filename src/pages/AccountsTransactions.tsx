/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Accounts Transactions Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import TransactionsComponent from 'app-ui/components/Accounts/Transactions/Transactions';
/**
 * Accounts Transactions component
 */
const AccountsTransactions = () => {
	return (
		<PageHeader title='Transactions'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<TransactionsComponent />
			</Card>
		</PageHeader>
	);
};

export default AccountsTransactions;
