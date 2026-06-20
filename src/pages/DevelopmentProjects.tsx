/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Development Projects Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';


import ProjectsComponent from 'app-ui/components/Development/Projects/Projects';
/**
 * Development Projects component
 */
const DevelopmentProjects = () => {
	return (
		<PageHeader title='Projects'>
			<ProjectsComponent />
		</PageHeader>
	);
};

export default DevelopmentProjects;
