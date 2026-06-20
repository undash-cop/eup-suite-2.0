/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Web Hosting Website Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';


import WebsiteComponent from 'app-ui/components/WebHosting/Website/Website';
/**
 * Web Hosting Website component
 */
const WebHostingWebsite = () => {
	return (
		<PageHeader title='Website Preview'>
			<WebsiteComponent />
		</PageHeader>
	);
};

export default WebHostingWebsite;
