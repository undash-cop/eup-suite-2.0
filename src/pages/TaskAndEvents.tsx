/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Tasks and Events Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import TaskAndEventsComponent from 'app-ui/components/TaskAndEvents/TaskAndEvents';
/**
 * Tasks and Events component
 */
const TaskAndEvents = () => {
	return (
		<PageHeader title='Tasks And Events'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<TaskAndEventsComponent />
			</Card>
		</PageHeader>
	);
};

export default TaskAndEvents;
