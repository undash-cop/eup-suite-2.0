/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Recruitment Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import RecruitmentComponent from 'app-ui/components/CRM/Recruitment/Recruitment';
/**
 * Recruitment component
 */
const CRMRecruitment = () => {
	return (
		<PageHeader title='Recruitment'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<RecruitmentComponent />
			</Card>
		</PageHeader>
	);
};

export default CRMRecruitment;
