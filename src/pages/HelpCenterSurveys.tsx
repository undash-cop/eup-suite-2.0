/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Help Center Surveys Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import SurveysComponent from 'app-ui/components/HelpCenter/Surveys/Surveys';
/**
 * Help Center Surveys component
 */
const HelpCenterSurveys = () => {
	return (
		<PageHeader title='Surveys & Feedbacks'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<SurveysComponent />
			</Card>
		</PageHeader>
	);
};

export default HelpCenterSurveys;
