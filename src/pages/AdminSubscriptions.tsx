/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Administration Subscriptions Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import SubscriptionsComponent from 'app-ui/components/Admin/Subscriptions/Subscriptions';
/**
 * Administration Subscriptions component
 */
const AdminSubscriptions = () => {
	return (
		<PageHeader title='Manage Subscriptions'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<SubscriptionsComponent />
			</Card>
		</PageHeader>
	);
};

export default AdminSubscriptions;
