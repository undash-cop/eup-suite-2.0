/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Development Projects Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import ProjectsComponent from 'app-ui/components/Development/Projects/Projects';
/**
 * Development Projects component
 */
const DevelopmentProjects = () => {
	return (
		<PageHeader title='Projects'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<ProjectsComponent />
			</Card>
		</PageHeader>
	);
};

export default DevelopmentProjects;
