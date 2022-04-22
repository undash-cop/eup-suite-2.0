/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Accounts Clients Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import ClientsComponent from 'app-ui/components/Accounts/Clients/Clients';
/**
 * Accounts Clients component
 */
const AccountsClients = () => {
	return (
		<PageHeader title='Clients'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<ClientsComponent />
			</Card>
		</PageHeader>
	);
};

export default AccountsClients;
