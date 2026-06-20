/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description E-Commerce Customers Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import CustomersComponent from 'app-ui/components/ECommerce/Customers/Customers';
/**
 * E-Commerce Customers component
 */
const ECommerceCustomers = () => {
	return (
		<PageHeader title='Customers'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<CustomersComponent />
			</Card>
		</PageHeader>
	);
};

export default ECommerceCustomers;
