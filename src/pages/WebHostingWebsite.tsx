/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Web Hosting Website Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import WebsiteComponent from 'app-ui/components/WebHosting/Website/Website';
/**
 * Web Hosting Website component
 */
const WebHostingWebsite = () => {
	return (
		<PageHeader title='Website Preview'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<WebsiteComponent />
			</Card>
		</PageHeader>
	);
};

export default WebHostingWebsite;
