/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description E-Commerce Banners Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import BannersComponent from 'app-ui/components/ECommerce/Banners/Banners';
/**
 * E-Commerce Banners component
 */
const ECommerceBanners = () => {
	return (
		<PageHeader title='Product Banners'>
			<Card style={{ alignItems: 'center' }}>
				<BannersComponent />
			</Card>
		</PageHeader>
	);
};

export default ECommerceBanners;
