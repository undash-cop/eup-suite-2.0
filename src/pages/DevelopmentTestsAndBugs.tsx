/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Development Tests And Bugs Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import TestsAndBugsComponent from 'app-ui/components/Development/TestsAndBugs/TestsAndBugs';
/**
 * Development Tests And Bugs component
 */
const DevelopmentTestsAndBugs = () => {
	return (
		<PageHeader title='Tests And Bugs Report'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<TestsAndBugsComponent />
			</Card>
		</PageHeader>
	);
};

export default DevelopmentTestsAndBugs;
