/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description E-Commerce Orders Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import OrdersComponent from 'app-ui/components/ECommerce/Orders/Orders';
/**
 * E-Commerce Orders component
 */
const ECommerceOrders = () => {
	return (
		<PageHeader title='Orders'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<OrdersComponent />
			</Card>
		</PageHeader>
	);
};

export default ECommerceOrders;
