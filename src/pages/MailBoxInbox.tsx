/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description MailBox Inbox Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import InboxComponent from 'app-ui/components/MailBox/Inbox/Inbox';
/**
 * MailBox Inbox component
 */
const MailBoxInbox = () => {
	return (
		<PageHeader title='Inbox'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<InboxComponent />
			</Card>
		</PageHeader>
	);
};

export default MailBoxInbox;
