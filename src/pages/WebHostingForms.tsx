/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Web Hosting Forms Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import FormsComponent from 'app-ui/components/WebHosting/Forms/Forms';
/**
 * Web Hosting Forms component
 */
const WebHostingForms = () => {
	return (
		<PageHeader title='Forms & Response'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<FormsComponent />
			</Card>
		</PageHeader>
	);
};

export default WebHostingForms;
