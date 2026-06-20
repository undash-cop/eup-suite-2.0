/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Cloud Directory Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';


import CloudDirectoryComponent from 'app-ui/components/CloudDirectory/CloudDirectory';
/**
 * Cloud Directory component
 */
const CloudDirectory = () => {
	return (
		<PageHeader title='Cloud Directories'>
			<CloudDirectoryComponent />
		</PageHeader>
	);
};

export default CloudDirectory;
