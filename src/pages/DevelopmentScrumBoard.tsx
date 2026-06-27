/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Development Scrum Board Component
 */

import React from 'react';

import ScrumBoardComponent from 'app-ui/components/Development/ScrumBoard/ScrumBoard';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const DevelopmentScrumBoard = () => (
	<ModulePageHeader
		title='Scrum Board'
		subTitle='Move cards across columns and manage sprint work'
		breadcrumb={MODULE_BREADCRUMBS.scrumBoard}
		shellClassName='eup-scrum'
	>
		<ScrumBoardComponent />
	</ModulePageHeader>
);

export default DevelopmentScrumBoard;
