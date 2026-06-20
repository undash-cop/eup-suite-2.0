/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description MailBox Trash Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import TrashComponent from 'app-ui/components/MailBox/Trash/Trash';
/**
 * MailBox Trash component
 */
const MailBoxTrash = () => {
	return (
		<PageHeader title='Trash'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<TrashComponent />
			</Card>
		</PageHeader>
	);
};

export default MailBoxTrash;
