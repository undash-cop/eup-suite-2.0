/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Help Center Call Center Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import CallCenterComponent from 'app-ui/components/HelpCenter/CallCenter/CallCenter';
/**
 * Help Center Call Center component
 */
const HelpCenterCallCenter = () => {
	return (
		<PageHeader title='Call Center'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<CallCenterComponent />
			</Card>
		</PageHeader>
	);
};

export default HelpCenterCallCenter;
