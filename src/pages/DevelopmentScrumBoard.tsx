/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Development Scrum Board Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';


import ScrumBoardComponent from 'app-ui/components/Development/ScrumBoard/ScrumBoard';
/**
 * Development Scrum Board component
 */
const DevelopmentScrumBoard = () => {
	return (
		<PageHeader title='Scrum Board'>
			<ScrumBoardComponent />
		</PageHeader>
	);
};

export default DevelopmentScrumBoard;
