/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Development Scrum Board Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import ScrumBoardComponent from 'app-ui/components/Development/ScrumBoard/ScrumBoard';
/**
 * Development Scrum Board component
 */
const DevelopmentScrumBoard = () => {
	return (
		<PageHeader title='Scrum Board'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<ScrumBoardComponent />
			</Card>
		</PageHeader>
	);
};

export default DevelopmentScrumBoard;
