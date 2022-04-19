/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description CloudDirectory Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import CloudDirectoryComponent from 'app-ui/components/CloudDirectory/CloudDirectory';
/**
 * CloudDirectory component
 */
const CloudDirectory = () => {
	return (
		<PageHeader title='Cloud Directories'>
			<Card style={{ alignItems: 'center' }}>
				<CloudDirectoryComponent />
			</Card>
		</PageHeader>
	);
};

export default CloudDirectory;
