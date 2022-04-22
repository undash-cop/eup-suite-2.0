/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Help Center Mail Queries Component
 */

import React from 'react';
import { PageHeader, Card } from 'antd';

import MailQueriesComponent from 'app-ui/components/HelpCenter/MailQueries/MailQueries';
/**
 * Help Center Mail Queries component
 */
const HelpCenterMailQueries = () => {
	return (
		<PageHeader title='Mail Queries'>
			<Card style={{ alignItems: 'center', textAlign: 'center' }}>
				<MailQueriesComponent />
			</Card>
		</PageHeader>
	);
};

export default HelpCenterMailQueries;
