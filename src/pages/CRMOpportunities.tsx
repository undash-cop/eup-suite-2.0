/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Opportunities Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import OpportunitiesComponent from 'app-ui/components/CRM/Opportunities/Opportunities';
/**
 * Opportunities component
 */
const CRMOpportunities = () => {
	return (
		<PageHeader title='Opportunities'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<OpportunitiesComponent />
			</Card>
		</PageHeader>
	);
};

export default CRMOpportunities;
