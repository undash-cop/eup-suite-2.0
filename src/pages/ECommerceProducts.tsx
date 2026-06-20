/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description E-Commerce Products Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import ProductsComponent from 'app-ui/components/ECommerce/Products/Products';
/**
 * E-Commerce Products component
 */
const ECommerceProducts = () => {
	return (
		<PageHeader title='Products'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<ProductsComponent />
			</Card>
		</PageHeader>
	);
};

export default ECommerceProducts;
