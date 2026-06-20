/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description MailBox Templates Component
 */

import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';
import { Card } from 'antd';

import TemplatesComponent from 'app-ui/components/MailBox/Templates/Templates';
/**
 * MailBox Templates component
 */
const MailBoxTemplates = () => {
	return (
		<PageHeader title='Templates'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<TemplatesComponent />
			</Card>
		</PageHeader>
	);
};

export default MailBoxTemplates;
