/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Accounts Payment Gateway Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import PaymentGatewayComponent from 'app-ui/components/Accounts/PaymentGateway/PaymentGateway';
/**
 * Accounts Payment Gateway component
 */
const AccountsPaymentGateway = () => {
	return (
		<PageHeader title='Payment Gateway'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<PaymentGatewayComponent />
			</Card>
		</PageHeader>
	);
};

export default AccountsPaymentGateway;
