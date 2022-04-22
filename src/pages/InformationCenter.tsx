/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Information Center Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import InformationCenterComponent from 'app-ui/components/InformationCenter/InformationCenter';
/**
 * Information Center component
 */
const InformationCenter = () => {
	return (
		<PageHeader title='Information Center'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<InformationCenterComponent />
			</Card>
		</PageHeader>
	);
};

export default InformationCenter;
