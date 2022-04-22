/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description MailBox Draft Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import DraftComponent from 'app-ui/components/MailBox/Draft/Draft';
/**
 * MailBox Draft component
 */
const MailBoxDraft = () => {
	return (
		<PageHeader title='Draft'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<DraftComponent />
			</Card>
		</PageHeader>
	);
};

export default MailBoxDraft;
