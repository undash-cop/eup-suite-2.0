/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Dashboard Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import DashboardComponent from 'app-ui/components/Dashboard/Dashboard';
/**
 * Dashboard component
 */
const Dashboard = () => {
	return (
		<PageHeader title='Dashboard'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<DashboardComponent />
			</Card>
		</PageHeader>
	);
};

export default Dashboard;
