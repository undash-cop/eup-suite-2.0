/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Accounts Assets Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import AssetsComponent from 'app-ui/components/Accounts/Assets/Assets';
/**
 * Accounts Assets component
 */
const AccountsAssets = () => {
	return (
		<PageHeader title='Assets'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<AssetsComponent />
			</Card>
		</PageHeader>
	);
};

export default AccountsAssets;
