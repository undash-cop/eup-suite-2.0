/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Tasks and Events Component
 */

import React from 'react';

import TaskAndEventsComponent from 'app-ui/components/TaskAndEvents/TaskAndEvents';
import ModulePageHeader from 'components/common/ModulePageHeader';
import { MODULE_BREADCRUMBS } from 'config/breadcrumbConfig';

const TaskAndEvents = () => (
	<ModulePageHeader
		title='Tasks & Events'
		subTitle='Plan work, meetings, and milestones on a shared calendar'
		breadcrumb={MODULE_BREADCRUMBS.tasks}
		shellClassName='eup-tasks'
	>
		<TaskAndEventsComponent />
	</ModulePageHeader>
);

export default TaskAndEvents;
