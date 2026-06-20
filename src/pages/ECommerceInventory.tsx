/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description E-Commerce Inventory Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import InventoryComponent from 'app-ui/components/ECommerce/Inventory/Inventory';
/**
 * E-Commerce Inventory component
 */
const ECommerceInventory = () => {
	return (
		<PageHeader title='Inventory Management'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<InventoryComponent />
			</Card>
		</PageHeader>
	);
};

export default ECommerceInventory;
