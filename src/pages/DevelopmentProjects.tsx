/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Development Projects Component
 */

import React from 'react';

import ProjectsComponent from 'app-ui/components/Development/Projects/Projects';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const DevelopmentProjects = () => (
	<ModulePageHeader
		title='Projects'
		subTitle='Track delivery timelines, owners, and project metadata'
		breadcrumb={MODULE_BREADCRUMBS.projects}
		shellClassName='eup-projects'
	>
		<ProjectsComponent />
	</ModulePageHeader>
);

export default DevelopmentProjects;
