/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description MailBox Sent Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import SentComponent from 'app-ui/components/MailBox/Sent/Sent';
/**
 * MailBox Sent component
 */
const MailBoxSent = () => {
	return (
		<PageHeader title='Sent'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<SentComponent />
			</Card>
		</PageHeader>
	);
};

export default MailBoxSent;
