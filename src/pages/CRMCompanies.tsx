/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Companies Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import CompaniesComponent from 'app-ui/components/CRM/Companies/Companies';
/**
 * Companies component
 */
const CRMCompanies = () => {
	return (
		<PageHeader title='Companies'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<CompaniesComponent />
			</Card>
		</PageHeader>
	);
};

export default CRMCompanies;
