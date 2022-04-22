/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Cloud Directory Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import CloudDirectoryComponent from 'app-ui/components/CloudDirectory/CloudDirectory';
/**
 * Cloud Directory component
 */
const CloudDirectory = () => {
	return (
		<PageHeader title='Cloud Directories'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<CloudDirectoryComponent />
			</Card>
		</PageHeader>
	);
};

export default CloudDirectory;
