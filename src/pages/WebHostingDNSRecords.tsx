/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Web Hosting DNS Records Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import DNSRecordsComponent from 'app-ui/components/WebHosting/DNSRecords/DNSRecords';
/**
 * Web Hosting DNS Records component
 */
const WebHostingDNSRecords = () => {
	return (
		<PageHeader title='DNS Records'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<DNSRecordsComponent />
			</Card>
		</PageHeader>
	);
};

export default WebHostingDNSRecords;
