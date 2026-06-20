/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description E-Commerce Sellers Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import SellersComponent from 'app-ui/components/ECommerce/Sellers/Sellers';
/**
 * E-Commerce Sellers component
 */
const ECommerceSellers = () => {
	return (
		<PageHeader title='Sellers / Merchants'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<SellersComponent />
			</Card>
		</PageHeader>
	);
};

export default ECommerceSellers;
